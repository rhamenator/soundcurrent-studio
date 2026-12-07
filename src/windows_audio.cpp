#include "microphone_access.h"
#include "audio_fill_control.h"
#include "source_volume.h"
#include "windows_endpoint_identity.h"
// SPDX-License-Identifier: GPL-3.0-only
#ifdef _WIN32
#define NOMINMAX
#include "windows_audio.h"

#include <windows.h>
#include <audioclient.h>
#include <avrt.h>
#include <endpointvolume.h>
#include <mmdeviceapi.h>
#include <devicetopology.h>
#include <mmreg.h>
#include <propvarutil.h>
#include <initguid.h>
#include <propkeydef.h>
#include <functiondiscoverykeys_devpkey.h>
#include <ksmedia.h>
#include <wrl/client.h>

#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <iomanip>
#include <memory>
#include <optional>
#include <sstream>
#include <stdexcept>

using Microsoft::WRL::ComPtr;

namespace soundcurrent {
namespace {

class Apartment {
public:
    Apartment() {
        const HRESULT result = CoInitializeEx(nullptr, COINIT_MULTITHREADED);
        if (result == RPC_E_CHANGED_MODE) return;
        if (FAILED(result)) throw std::runtime_error("Could not initialize Windows audio COM");
        initialized_ = true;
    }
    ~Apartment() { if (initialized_) CoUninitialize(); }
private:
    bool initialized_ = false;
};

void check(HRESULT result, const char *action) {
    if (SUCCEEDED(result)) return;
    std::ostringstream message;
    message << action << " failed (0x" << std::hex << std::uppercase
            << static_cast<unsigned long>(result) << ")";
    throw std::runtime_error(message.str());
}

std::wstring widen(const std::string &value) {
    return std::wstring(value.begin(), value.end());
}

WAVEFORMATEX stereoFloat48k() {
    WAVEFORMATEX format{};
    format.wFormatTag = WAVE_FORMAT_IEEE_FLOAT;
    format.nChannels = 2;
    format.nSamplesPerSec = 48000;
    format.wBitsPerSample = 32;
    format.nBlockAlign = 8;
    format.nAvgBytesPerSec = 48000 * 8;
    return format;
}

enum class SampleType { Float32, Pcm16, Pcm24, Pcm32 };

SampleType outputSampleType(const WAVEFORMATEX *format) {
    WORD tag = format->wFormatTag;
    if (tag == WAVE_FORMAT_EXTENSIBLE) {
        if (format->cbSize < 22) throw std::runtime_error("Invalid speaker mix format");
        const auto *extended = reinterpret_cast<const WAVEFORMATEXTENSIBLE *>(format);
        if (extended->SubFormat == KSDATAFORMAT_SUBTYPE_IEEE_FLOAT) tag = WAVE_FORMAT_IEEE_FLOAT;
        else if (extended->SubFormat == KSDATAFORMAT_SUBTYPE_PCM) tag = WAVE_FORMAT_PCM;
    }
    if (tag == WAVE_FORMAT_IEEE_FLOAT && format->wBitsPerSample == 32)
        return SampleType::Float32;
    if (tag == WAVE_FORMAT_PCM) {
        if (format->wBitsPerSample == 16) return SampleType::Pcm16;
        if (format->wBitsPerSample == 24) return SampleType::Pcm24;
        if (format->wBitsPerSample == 32) return SampleType::Pcm32;
    }
    throw std::runtime_error("Unsupported speaker mix sample format");
}

void writeSample(BYTE *destination, SampleType type, float sample) {
    const double clipped = std::clamp(static_cast<double>(sample), -1.0, 1.0);
    if (type == SampleType::Float32) {
        std::memcpy(destination, &sample, sizeof(sample));
    } else if (type == SampleType::Pcm16) {
        const auto integer = static_cast<std::int16_t>(std::lrint(clipped * 32767.0));
        std::memcpy(destination, &integer, sizeof(integer));
    } else if (type == SampleType::Pcm24) {
        const auto integer = static_cast<std::int32_t>(std::lrint(clipped * 8388607.0));
        destination[0] = static_cast<BYTE>(integer);
        destination[1] = static_cast<BYTE>(integer >> 8);
        destination[2] = static_cast<BYTE>(integer >> 16);
    } else {
        const auto integer = static_cast<std::int32_t>(std::llrint(clipped * 2147483647.0));
        std::memcpy(destination, &integer, sizeof(integer));
    }
}

void checkFormat(IAudioClient *client, WAVEFORMATEX *format, const char *which) {
    WAVEFORMATEX *closest = nullptr;
    const HRESULT result = client->IsFormatSupported(AUDCLNT_SHAREMODE_SHARED, format, &closest);
    if (closest) CoTaskMemFree(closest);
    if (result != S_OK)
        throw std::runtime_error(std::string(which) + " does not support shared 48 kHz stereo float audio");
}

ComPtr<IMMDeviceEnumerator> enumerator() {
    ComPtr<IMMDeviceEnumerator> result;
    check(CoCreateInstance(__uuidof(MMDeviceEnumerator), nullptr, CLSCTX_ALL,
                           IID_PPV_ARGS(result.GetAddressOf())), "Enumerate audio devices");
    return result;
}

class OutputVolumeLease {
public:
    explicit OutputVolumeLease(IMMDevice *device) {
        check(device->Activate(__uuidof(IAudioEndpointVolume), CLSCTX_ALL, nullptr,
                               reinterpret_cast<void **>(volume_.GetAddressOf())),
              "Read speaker volume");
        check(volume_->GetMasterVolumeLevelScalar(&original_), "Read speaker level");
        check(volume_->GetMute(&wasMuted_), "Read speaker mute");
        try {
            if (original_ < 0.999f)
                check(volume_->SetMasterVolumeLevelScalar(1.0f, nullptr), "Set full speaker level for EQ");
            if (wasMuted_) check(volume_->SetMute(FALSE, nullptr), "Unmute speaker for EQ");
        } catch (...) {
            // A failed constructor has no destructor: undo any partial change.
            // Best effort if the endpoint was disconnected during startup.
            volume_->SetMasterVolumeLevelScalar(original_, nullptr);
            volume_->SetMute(wasMuted_, nullptr);
            throw;
        }
    }
    ~OutputVolumeLease() {
        if (!volume_) return;
        float current = 0.0f;
        const bool levelStillOwned = SUCCEEDED(volume_->GetMasterVolumeLevelScalar(&current)) && current > 0.999f;
        if (levelStillOwned) volume_->SetMasterVolumeLevelScalar(original_, nullptr);
        BOOL muted = FALSE;
        // A changed physical level means the user has taken control of this
        // endpoint. Preserve its current mute state along with that level.
        if (levelStillOwned && wasMuted_ && SUCCEEDED(volume_->GetMute(&muted)) && !muted)
            volume_->SetMute(TRUE, nullptr);
    }
private:
    ComPtr<IAudioEndpointVolume> volume_;
    float original_ = 1.0f;
    BOOL wasMuted_ = FALSE;
};

} // namespace

std::vector<AudioEndpoint> windowsAudioEndpoints(bool capture) {
    Apartment apartment;
    const auto devices = enumerator();
    ComPtr<IMMDeviceCollection> collection;
    check(devices->EnumAudioEndpoints(capture ? eCapture : eRender, DEVICE_STATE_ACTIVE,
                                      collection.GetAddressOf()), "List audio endpoints");
    UINT count = 0;
    check(collection->GetCount(&count), "Count audio endpoints");
    std::vector<AudioEndpoint> result;
    result.reserve(count);
    for (UINT i = 0; i < count; ++i) {
        ComPtr<IMMDevice> device;
        check(collection->Item(i, device.GetAddressOf()), "Read audio endpoint");
        LPWSTR id = nullptr;
        check(device->GetId(&id), "Read audio endpoint ID");
        AudioEndpoint endpoint;
        endpoint.id = id;
        CoTaskMemFree(id);
        ComPtr<IPropertyStore> properties;
        check(device->OpenPropertyStore(STGM_READ, properties.GetAddressOf()),
              "Read audio endpoint properties");
        PROPVARIANT name;
        PropVariantInit(&name);
        check(properties->GetValue(PKEY_Device_FriendlyName, &name), "Read audio endpoint name");
        endpoint.name = name.vt == VT_LPWSTR ? name.pwszVal : L"Unnamed audio endpoint";
        PropVariantClear(&name);
        PROPVARIANT enumeratorName;
        PropVariantInit(&enumeratorName);
        if (SUCCEEDED(properties->GetValue(PKEY_Device_EnumeratorName, &enumeratorName)) &&
            enumeratorName.vt == VT_LPWSTR) {
            const std::wstring_view bus = enumeratorName.pwszVal;
            endpoint.softwareDevice = bus == L"ROOT" || bus == L"SWD";
        }
        PropVariantClear(&enumeratorName);
        PROPVARIANT interfaceName;
        PropVariantInit(&interfaceName);
        if (SUCCEEDED(properties->GetValue(PKEY_DeviceInterface_FriendlyName, &interfaceName)) &&
            interfaceName.vt == VT_LPWSTR) {
            const std::wstring interfaceText = interfaceName.pwszVal;
            auto kind = ManagedEndpointKind::Other;
            if (managedEndpointKind(interfaceText) != ManagedEndpointKind::Other) {
                ComPtr<IDeviceTopology> topology;
                ComPtr<IConnector> connector;
                LPWSTR connectedId = nullptr;
                if (SUCCEEDED(device->Activate(__uuidof(IDeviceTopology), CLSCTX_ALL, nullptr,
                        reinterpret_cast<void **>(topology.GetAddressOf()))) &&
                    SUCCEEDED(topology->GetConnector(0, connector.GetAddressOf())) &&
                    SUCCEEDED(connector->GetDeviceIdConnectedTo(&connectedId))) {
                    kind = managedTopologyKind(interfaceText, connectedId, capture);
                }
                CoTaskMemFree(connectedId);
            }
            endpoint.soundCurrent = kind == ManagedEndpointKind::Playback;
            endpoint.soundCurrentMicFeed = kind == ManagedEndpointKind::MicrophoneFeed;
            endpoint.soundCurrentMicCapture = kind == ManagedEndpointKind::MicrophoneCapture;
            if (endpoint.soundCurrentMicFeed) endpoint.name = L"SoundCurrent Microphone Feed";
            if (endpoint.soundCurrentMicCapture) endpoint.name = L"SoundCurrent Microphone";
            // An unavailable/unknown native topology must never be offered as
            // a physical fallback output, even when its role cannot be resolved.
            endpoint.virtualCable = managedEndpointKind(interfaceText) != ManagedEndpointKind::Other || interfaceText.find(L"VB-Audio") != std::wstring::npos;
        }
        PropVariantClear(&interfaceName);
        ComPtr<IAudioClient> audio;
        if (SUCCEEDED(device->Activate(__uuidof(IAudioClient), CLSCTX_ALL, nullptr,
                                       reinterpret_cast<void **>(audio.GetAddressOf())))) {
            WAVEFORMATEX *mix = nullptr;
            if (SUCCEEDED(audio->GetMixFormat(&mix))) {
                endpoint.channels = mix->nChannels;
                CoTaskMemFree(mix);
            }
        }
        result.push_back(std::move(endpoint));
    }
    return result;
}

std::wstring windowsDefaultEndpointId(bool capture, int role) {
    Apartment apartment;
    const auto devices = enumerator();
    ComPtr<IMMDevice> device;
    check(devices->GetDefaultAudioEndpoint(capture ? eCapture : eRender, static_cast<ERole>(role), device.GetAddressOf()),
          "Read default output endpoint");
    LPWSTR id = nullptr;
    check(device->GetId(&id), "Read default output ID");
    std::wstring result(id);
    CoTaskMemFree(id);
    return result;
}

SystemOutputVolume windowsSystemOutputVolume() {
    Apartment apartment;
    auto devices=enumerator();
    ComPtr<IMMDevice> device;
    check(devices->GetDefaultAudioEndpoint(eRender,eMultimedia,&device),"Read default output endpoint");
    ComPtr<IAudioEndpointVolume> volume;
    check(device->Activate(__uuidof(IAudioEndpointVolume),CLSCTX_ALL,nullptr,
        reinterpret_cast<void **>(volume.GetAddressOf())),"Read speaker volume");
    float level=0;BOOL muted=FALSE;
    check(volume->GetMasterVolumeLevelScalar(&level),"Read speaker volume");
    check(volume->GetMute(&muted),"Read speaker mute");
    return {level,muted!=FALSE};
}
void windowsSetSystemOutputVolume(float level) {
    if(!std::isfinite(level) || level<0 || level>1)throw std::invalid_argument("Invalid system volume");
    Apartment apartment;
    auto devices=enumerator();
    ComPtr<IMMDevice> device;
    check(devices->GetDefaultAudioEndpoint(eRender,eMultimedia,&device),"Read default output endpoint");
    ComPtr<IAudioEndpointVolume> volume;
    check(device->Activate(__uuidof(IAudioEndpointVolume),CLSCTX_ALL,nullptr,
        reinterpret_cast<void **>(volume.GetAddressOf())),"Read speaker volume");
    check(volume->SetMasterVolumeLevelScalar(level,nullptr),"Set output level");
}

std::wstring windowsDefaultOutputId() { return windowsDefaultEndpointId(false); }
std::wstring windowsDefaultInputId() { return windowsDefaultEndpointId(true); }

std::string WindowsBridge::error() const {
    std::lock_guard lock(stateMutex_);
    return error_;
}
std::vector<std::int16_t> WindowsBridge::takeMeterPcm() {
    std::lock_guard lock(meterMutex_);
    std::vector<std::int16_t> result(meterPcm_.begin(), meterPcm_.begin() + meterSamples_);
    meterSamples_ = 0;
    return result;
}

WindowsBridge::~WindowsBridge() { stop(); }

bool WindowsBridge::start(std::wstring captureId, std::wstring outputId, bool microphone, bool renderLoopback, int bufferMs, bool fillControl) {
    if(microphone && !soundcurrent::microphone::allowed()){stop();std::lock_guard lock(stateMutex_);error_="Microphone access is disabled.";return false;}
    if (captureId.empty() || outputId.empty() || worker_.joinable()) return false;
    // Capturing the destination's mix would feed processed audio back into itself.
    if ((renderLoopback && microphone) || captureId == outputId) {
        std::lock_guard lock(stateMutex_);
        error_ = "Invalid audio route: loopback requires a separate render source";
        return false;
    }
    { std::lock_guard lock(stateMutex_); ready_ = false; error_.clear(); }
    stopRequested_ = false;
    running_ = false;
    worker_ = std::thread([this, captureId = std::move(captureId),
                           outputId = std::move(outputId), microphone, renderLoopback, bufferMs, fillControl]() mutable {
        run(std::move(captureId), std::move(outputId), microphone, renderLoopback, bufferMs, fillControl);
    });
    std::unique_lock lock(stateMutex_);
    const bool ready = initialized_.wait_for(lock, std::chrono::seconds(5), [this] {
        return ready_ || !error_.empty();
    }) && ready_;
    lock.unlock();
    if (!ready) stop();
    return ready;
}

void WindowsBridge::stop() {
    stopRequested_ = true;
    if (worker_.joinable()) worker_.join();
    running_ = false;
    peak_ = 0.0f;
    processingChannels_ = 0;
    { std::lock_guard lock(meterMutex_); meterSamples_ = 0; }
}

bool WindowsBridge::setProfile(std::span<const EqBand> bands, double postGainDb,
                               int balancePercent, bool enabled, bool automaticHeadroom) {
    StereoEqualizer validator(48000);
    if (!validator.setProfile(bands, postGainDb, balancePercent, enabled, automaticHeadroom)) return false;
    Profile proposed;
    proposed.count = bands.size();
    std::copy(bands.begin(), bands.end(), proposed.bands.begin());
    proposed.postGainDb = postGainDb;
    proposed.balancePercent = balancePercent;
    proposed.enabled = enabled;
    proposed.automaticHeadroom = automaticHeadroom;
    std::lock_guard guard(profileMutex_);
    profile_ = proposed;
    ++profileVersion_;
    return true;
}

bool WindowsBridge::setStudio(const studio::EngineSettings &settings, std::span<const double> matrix) {
    if (running_ && settings.channels.size() != processingChannels_) return false;
    try {
        studio::AudioEngine validate(48000, settings.channels.size());
        studio::ChannelRouter router(settings.channels.size(), settings.channels.size());
        if (!validate.configure(settings) || !router.setMatrix(matrix)) return false;
        auto proposed = std::make_shared<Profile::Studio>();
        proposed->settings = settings; proposed->matrix.assign(matrix.begin(), matrix.end());
        std::lock_guard guard(profileMutex_); profile_.studio = std::move(proposed); ++profileVersion_;
        return true;
    } catch (const std::exception &) { return false; }
}
std::vector<float> WindowsBridge::channelLevels() {
    std::lock_guard lock(meterMutex_); auto result = channelPeaks_;
    std::fill(channelPeaks_.begin(), channelPeaks_.end(), 0.0f); return result;
}

void WindowsBridge::run(std::wstring captureId, std::wstring outputId, bool microphone, bool renderLoopback, int bufferMs, bool fillControl) {
    try {
        Apartment apartment;
        const auto devices = enumerator();
        ComPtr<IMMDevice> captureDevice, outputDevice;
        check(devices->GetDevice(captureId.c_str(), captureDevice.GetAddressOf()),
              "Open cable recording endpoint");
        check(devices->GetDevice(outputId.c_str(), outputDevice.GetAddressOf()),
              "Open speaker endpoint");
        ComPtr<IAudioClient> captureAudio, outputAudio;
        check(captureDevice->Activate(__uuidof(IAudioClient), CLSCTX_ALL, nullptr,
                                      reinterpret_cast<void **>(captureAudio.GetAddressOf())),
              "Open cable capture stream");
        check(outputDevice->Activate(__uuidof(IAudioClient), CLSCTX_ALL, nullptr,
                                     reinterpret_cast<void **>(outputAudio.GetAddressOf())),
              "Open speaker render stream");
        auto captureFormat = stereoFloat48k();
        std::unique_ptr<WAVEFORMATEX, decltype(&CoTaskMemFree)> loopbackFormat(nullptr, CoTaskMemFree);
        std::shared_ptr<const Profile::Studio> initialStudio;
        { std::lock_guard lock(profileMutex_); if (!microphone) initialStudio = profile_.studio; }
        const std::size_t processingChannels = initialStudio ? initialStudio->settings.channels.size() : 2;
        processingChannels_ = processingChannels;
        if (microphone) {
            WAVEFORMATEX *mix = nullptr;
            check(captureAudio->GetMixFormat(&mix), "Read microphone mix format");
            if (mix->nChannels == 1) {
                captureFormat.nChannels = 1;
                captureFormat.nBlockAlign = 4;
                captureFormat.nAvgBytesPerSec = 48000 * 4;
            }
            CoTaskMemFree(mix);
        } else if (renderLoopback) {
            // WASAPI loopback uses the source endpoint's exact mix format.
            WAVEFORMATEX *mix = nullptr;
            check(captureAudio->GetMixFormat(&mix), "Read virtual output mix format");
            loopbackFormat.reset(mix);
            if (!mix || !mix->nChannels || mix->nChannels > studio::maxChannels ||
                (!initialStudio && mix->nChannels != 2) || mix->nSamplesPerSec != 48000 ||
                mix->nBlockAlign != mix->nChannels * 4 || outputSampleType(mix) != SampleType::Float32)
                throw std::runtime_error("Virtual output requires a supported 48 kHz float channel layout");
            captureFormat = *mix;
        } else if (initialStudio) {
            WAVEFORMATEX *mix = nullptr;
            check(captureAudio->GetMixFormat(&mix), "Read cable channel layout");
            const auto channels = mix->nChannels; CoTaskMemFree(mix);
            if (!channels || channels > studio::maxChannels) throw std::runtime_error("Unsupported cable channel count");
            captureFormat.nChannels = channels; captureFormat.nBlockAlign = channels * 4;
            captureFormat.nAvgBytesPerSec = captureFormat.nSamplesPerSec * captureFormat.nBlockAlign;
        } else checkFormat(captureAudio.Get(), &captureFormat, "Cable recording endpoint");
        WAVEFORMATEXTENSIBLE studioCapture{};
        studioCapture.Format = captureFormat;
        studioCapture.Format.wFormatTag = WAVE_FORMAT_EXTENSIBLE;
        studioCapture.Format.cbSize = 22;
        studioCapture.Samples.wValidBitsPerSample = 32;
        studioCapture.SubFormat = KSDATAFORMAT_SUBTYPE_IEEE_FLOAT;
        if (initialStudio) {
            WAVEFORMATEX *mix = nullptr;
            check(captureAudio->GetMixFormat(&mix), "Read cable speaker mask");
            if (mix->wFormatTag == WAVE_FORMAT_EXTENSIBLE && mix->cbSize >= 22)
                studioCapture.dwChannelMask = reinterpret_cast<WAVEFORMATEXTENSIBLE *>(mix)->dwChannelMask;
            else if (captureFormat.nChannels == 2) studioCapture.dwChannelMask = SPEAKER_FRONT_LEFT | SPEAKER_FRONT_RIGHT;
            CoTaskMemFree(mix);
        }
        WAVEFORMATEX *mixFormatRaw = nullptr;
        check(outputAudio->GetMixFormat(&mixFormatRaw), "Read speaker mix format");
        std::unique_ptr<WAVEFORMATEX, decltype(&CoTaskMemFree)> outputFormat(mixFormatRaw, CoTaskMemFree);
        if (!outputFormat || outputFormat->nChannels < processingChannels || outputFormat->nChannels > studio::maxChannels ||
            outputFormat->nSamplesPerSec < 8000 || outputFormat->nSamplesPerSec > 384000 ||
            outputFormat->nBlockAlign != outputFormat->nChannels * outputFormat->wBitsPerSample / 8)
            throw std::runtime_error("Unsupported speaker channel layout or sample rate");
        const auto sampleType = outputSampleType(outputFormat.get());
        OutputVolumeLease volume(outputDevice.Get());
        // Loopback samples can continue while the source endpoint is muted, so
        // honor its mute explicitly. Its volume depends on the driver: with
        // software volume (SoundCurrent Audio) Windows has already applied it,
        // but a driver that applies volume itself hands loopback full-level
        // audio, so the user's level is applied here.
        ComPtr<IAudioEndpointVolume> loopbackVolume;
        if (renderLoopback)
            check(captureDevice->Activate(__uuidof(IAudioEndpointVolume), CLSCTX_ALL, nullptr,
                reinterpret_cast<void **>(loopbackVolume.GetAddressOf())), "Read loopback mute control");
        DWORD sourceHardware = 0;
        const bool applySourceVolume = loopbackVolume &&
            SUCCEEDED(loopbackVolume->QueryHardwareSupport(&sourceHardware)) &&
            (sourceHardware & ENDPOINT_HARDWARE_SUPPORT_VOLUME);
        auto readSourceGain = [&](float fallback) {
            float scalar = 1.0f, decibels = 0.0f;
            return SUCCEEDED(loopbackVolume->GetMasterVolumeLevelScalar(&scalar)) &&
                   SUCCEEDED(loopbackVolume->GetMasterVolumeLevel(&decibels))
                ? loopback::sourceVolumeGain(scalar, decibels) : fallback;
        };
        float sourceGain = applySourceVolume ? readSourceGain(1.0f) : 1.0f;
        const REFERENCE_TIME bufferTime = buffering::windowsDuration(bufferMs);
        check(captureAudio->Initialize(AUDCLNT_SHAREMODE_SHARED,
                                        renderLoopback ? AUDCLNT_STREAMFLAGS_LOOPBACK :
                                        ((microphone || initialStudio) ? AUDCLNT_STREAMFLAGS_AUTOCONVERTPCM | AUDCLNT_STREAMFLAGS_SRC_DEFAULT_QUALITY : 0),
                                        bufferTime, 0, renderLoopback ? loopbackFormat.get() :
                                        (initialStudio ? &studioCapture.Format : &captureFormat), nullptr), "Initialize audio capture");
        check(outputAudio->Initialize(AUDCLNT_SHAREMODE_SHARED, 0, bufferTime, 0,
                                       outputFormat.get(), nullptr), "Initialize speaker output");
        UINT32 captureBufferFrames = 0, outputBufferFrames = 0;
        check(captureAudio->GetBufferSize(&captureBufferFrames), "Size capture buffer");
        check(outputAudio->GetBufferSize(&outputBufferFrames), "Size output buffer");
        ComPtr<IAudioCaptureClient> reader;
        ComPtr<IAudioRenderClient> writer;
        check(captureAudio->GetService(IID_PPV_ARGS(reader.GetAddressOf())),
              "Read cable capture interface");
        check(outputAudio->GetService(IID_PPV_ARGS(writer.GetAddressOf())),
              "Read speaker render interface");
        std::vector<float> scratch(std::max<UINT32>(captureBufferFrames, 1) * processingChannels);
        std::vector<float> routed(scratch.size());
        constexpr std::size_t ringCapacity = 48000;
        std::vector<float> ring(ringCapacity * processingChannels);
        std::size_t readPosition = 0, writePosition = 0, queued = 0;
        double resamplePhase = 0.0;
        const double sourceFramesPerOutputFrame = 48000.0 / outputFormat->nSamplesPerSec;
        // Third-party virtual devices only: trim their startup backlog and
        // steer out clock drift. SoundCurrent's own route keeps the plain FIFO.
        std::optional<buffering::FillControl> fill;
        if (fillControl) fill.emplace(buffering::fillTargetFrames(bufferMs, 48000));
        StereoEqualizer eq(48000);
        std::unique_ptr<studio::AudioEngine> studioEngine;
        std::unique_ptr<studio::ChannelRouter> studioRouter;
        if (initialStudio) {
            studioEngine = std::make_unique<studio::AudioEngine>(48000, processingChannels);
            studioRouter = std::make_unique<studio::ChannelRouter>(processingChannels, processingChannels);
        }
        { std::lock_guard lock(meterMutex_); channelPeaks_.assign(processingChannels, 0.0f); }
        unsigned long long appliedVersion = 0;
        DWORD mmcssTask = 0;
        HANDLE mmcss = AvSetMmThreadCharacteristicsW(L"Pro Audio", &mmcssTask);
        check(outputAudio->Start(), "Start speaker output");
        check(captureAudio->Start(), "Start cable capture");
        { std::lock_guard lock(stateMutex_); ready_ = true; running_ = true; }
        initialized_.notify_all();
        if (status_) status_(L"Processing audio through the selected output");
        while (!stopRequested_ && (!microphone || soundcurrent::microphone::allowed())) {
            BOOL sourceMuted = FALSE;
            if (loopbackVolume) check(loopbackVolume->GetMute(&sourceMuted), "Read loopback mute");
            const float targetGain = applySourceVolume ? readSourceGain(sourceGain) : 1.0f;
            Profile pending;
            bool changed = false;
            if (profileMutex_.try_lock()) {
                if (profileVersion_ != appliedVersion) {
                    pending = profile_;
                    appliedVersion = profileVersion_;
                    changed = true;
                }
                profileMutex_.unlock();
            }
            if (changed && studioEngine) {
                std::string error;
                if (!pending.studio || pending.studio->settings.channels.size() != processingChannels ||
                    !studioEngine->configure(pending.studio->settings, &error) || !studioRouter->setMatrix(pending.studio->matrix))
                    throw std::runtime_error(error.empty() ? "Turn playback off before changing the live layout" : error);
            } else if (changed && !eq.setProfile(std::span(pending.bands.data(), pending.count),
                                          pending.postGainDb, pending.balancePercent,
                                          pending.enabled, pending.automaticHeadroom))
                throw std::runtime_error("The selected EQ settings are invalid");

            UINT32 packetFrames = 0;
            check(reader->GetNextPacketSize(&packetFrames), "Read cable packet size");
            while (packetFrames) {
                BYTE *data = nullptr;
                DWORD flags = 0;
                check(reader->GetBuffer(&data, &packetFrames, &flags, nullptr, nullptr),
                      "Read cable audio");
                if (packetFrames > captureBufferFrames)
                    throw std::runtime_error("Cable packet exceeds its capture buffer");
                const std::size_t samples = static_cast<std::size_t>(packetFrames) * processingChannels;
                if (flags & AUDCLNT_BUFFERFLAGS_SILENT) std::fill_n(scratch.data(), samples, 0.0f);
                else if (studioEngine) {
                    const auto *input = reinterpret_cast<const float *>(data);
                    for (UINT32 f = 0; f < packetFrames; ++f) for (std::size_t c = 0; c < processingChannels; ++c)
                        scratch[f * processingChannels + c] = c < captureFormat.nChannels ? input[f * captureFormat.nChannels + c] : 0.0f;
                } else if (captureFormat.nChannels == 1) {
                    const auto *mono = reinterpret_cast<const float *>(data);
                    for (UINT32 i = 0; i < packetFrames; ++i)
                        scratch[i * 2] = scratch[i * 2 + 1] = mono[i];
                } else std::memcpy(scratch.data(), data, samples * sizeof(float));
                if (studioEngine) {
                    auto block = std::span(scratch).first(samples), destination = std::span(routed).first(samples);
                    studioRouter->process(block, destination); const auto report = studioEngine->process(destination);
                    std::copy(destination.begin(), destination.end(), block.begin()); peak_ = float(report.peakBeforeClip);
                } else peak_ = eq.process(scratch.data(), packetFrames);
                if (sourceMuted) { std::fill_n(scratch.data(), samples, 0.0f); peak_ = 0.0f; }
                else if (sourceGain != 1.0f || targetGain != 1.0f) {
                    loopback::rampGain(scratch.data(), packetFrames, processingChannels, sourceGain, targetGain);
                    peak_ = peak_ * targetGain;
                }
                sourceGain = targetGain;
                if (!microphone && meterMutex_.try_lock()) {
                    if (studioEngine) for (std::size_t c = 0; c < processingChannels; ++c)
                            channelPeaks_[c] = sourceMuted ? 0.0f : std::max(channelPeaks_[c], studioEngine->channelPeaks()[c]);
                    // Only the visible UI consumes this bounded tap. Never block audio.
                    constexpr std::size_t limit = 32768;
                    if (meterSamples_ + packetFrames * 2 > limit) meterSamples_ = 0;
                    if (packetFrames * 2 <= limit) for (UINT32 f = 0; f < packetFrames; ++f) for (std::size_t c = 0; c < 2; ++c)
                        meterPcm_[meterSamples_++] = static_cast<std::int16_t>(std::lround(
                            std::clamp(scratch[f * processingChannels + std::min(c, processingChannels - 1)], -1.0f, 1.0f) * 32767.0f));
                    meterMutex_.unlock();
                }
                for (UINT32 frame = 0; frame < packetFrames; ++frame) {
                    if (queued == ringCapacity) {
                        readPosition = (readPosition + 1) % ringCapacity;
                        --queued;
                    }
                    std::copy_n(scratch.data() + frame * processingChannels, processingChannels,
                                ring.data() + writePosition * processingChannels);
                    writePosition = (writePosition + 1) % ringCapacity;
                    ++queued;
                }
                check(reader->ReleaseBuffer(packetFrames), "Release cable audio");
                check(reader->GetNextPacketSize(&packetFrames), "Read next cable packet size");
            }

            double sourceStep = sourceFramesPerOutputFrame;
            if (fill) {
                const auto discard = std::min(fill->excess(queued), queued);
                readPosition = (readPosition + discard) % ringCapacity;
                queued -= discard;
                sourceStep *= fill->rate(queued);
            }

            UINT32 padding = 0;
            check(outputAudio->GetCurrentPadding(&padding), "Read output buffer level");
            const UINT32 writable = outputBufferFrames - padding;
            if (writable) {
                BYTE *raw = nullptr;
                check(writer->GetBuffer(writable, &raw), "Write speaker buffer");
                const std::size_t bytesPerSample = outputFormat->wBitsPerSample / 8;
                for (UINT32 frame = 0; frame < writable; ++frame) {
                    BYTE *destination = raw + static_cast<std::size_t>(frame) * outputFormat->nBlockAlign;
                    std::memset(destination, 0, outputFormat->nBlockAlign);
                    if (queued >= 2) {
                        const auto next = (readPosition + 1) % ringCapacity;
                        for (std::size_t c = 0; c < processingChannels; ++c) {
                            const auto sample = float(ring[readPosition * processingChannels + c] * (1.0 - resamplePhase) +
                                                      ring[next * processingChannels + c] * resamplePhase);
                            writeSample(destination + c * bytesPerSample, sampleType, sourceMuted ? 0.0f : sample);
                        }
                        resamplePhase += sourceStep;
                        while (resamplePhase >= 1.0 && queued) {
                            readPosition = (readPosition + 1) % ringCapacity;
                            --queued;
                            resamplePhase -= 1.0;
                        }
                    }
                }
                check(writer->ReleaseBuffer(writable, 0), "Release speaker buffer");
            }
            Sleep(buffering::pollMs(bufferMs));
        }
        captureAudio->Stop();
        outputAudio->Stop();
        if (mmcss) AvRevertMmThreadCharacteristics(mmcss);
        if (status_) status_(L"Equalizer stopped; normal output is available");
    } catch (const std::exception &error) {
        { std::lock_guard lock(stateMutex_); error_ = error.what(); }
        initialized_.notify_all();
        if (status_) status_(L"Audio bridge error: " + widen(error.what()));
    }
    running_ = false;
    peak_ = 0.0f;
}

} // namespace soundcurrent
#endif
