// SPDX-License-Identifier: GPL-3.0-only
#include "apo_api.h"
#include <mmreg.h>
#include <audiomediatype.h>
#include <audioenginebaseapo.h>
#include <audioengineextensionapo.h>
#include <mmdeviceapi.h>
#include <propvarutil.h>
#include <propsys.h>
#include "processor.h"
#include <algorithm>
#include <array>
#include <cmath>
#include <cstring>
#include <mutex>
#include <new>

namespace {
std::atomic<unsigned> objects{0}, serverLocks{0};

bool format(IAudioMediaType *media, UNCOMPRESSEDAUDIOFORMAT &f) {
    if (!media || FAILED(media->GetUncompressedAudioFormat(&f))) return false;
    return f.guidFormatType == NativeFloatSubtype && f.dwSamplesPerFrame == 2 &&
        f.dwBytesPerSampleContainer == 4 && f.dwValidBitsPerSample == 32 &&
        std::isfinite(f.fFramesPerSecond) && f.fFramesPerSecond >= 8000 &&
        f.fFramesPerSecond <= 384000 && std::floor(f.fFramesPerSecond) == f.fFramesPerSecond &&
        (f.dwChannelMask == 0 || f.dwChannelMask == 3);
}

HRESULT negotiate(IAudioMediaType *opposite, IAudioMediaType *requested,
                  IAudioMediaType **supported) {
    if (!supported) return E_POINTER;
    *supported = nullptr;
    UNCOMPRESSEDAUDIOFORMAT f{}, other{};
    if (!format(requested, f) || (opposite && (!format(opposite, other) ||
        f.fFramesPerSecond != other.fFramesPerSecond || f.dwChannelMask != other.dwChannelMask)))
        return APOERR_FORMAT_NOT_SUPPORTED;
    requested->AddRef();
    *supported = requested;
    return S_OK;
}

bool structurallyValid(const NativeProfile &profile) {
    if (profile.bytes != sizeof(NativeProfile) || profile.version != 1 ||
        profile.count > 64 || profile.enabled > 1 || profile.automaticHeadroom > 1 ||
        !std::isfinite(profile.gain) || profile.balance < -100 || profile.balance > 100)
        return false;
    for (UINT32 i = 0; i < profile.count; ++i) {
        const auto &band = profile.bands[i];
        if (band.type > 3 || !std::isfinite(band.frequency) ||
            !std::isfinite(band.gainDb) || !std::isfinite(band.q)) return false;
    }
    soundcurrent::EnhancementSettings effects;
    std::copy(std::begin(profile.effects), std::end(profile.effects), effects.values.begin());
    return effects.valid();
}

class Apo final : public IAudioProcessingObject,
                  public IAudioProcessingObjectConfiguration,
                  public IAudioProcessingObjectRT,
                  public IAudioSystemEffects3,
                  public IAudioProcessingObjectNotifications,
                  public ISoundCurrentNativeControl {
    std::atomic<ULONG> refs_{1};
    std::atomic<bool> locked_{false};
    bool initialized_ = false;
    UINT32 maxFrames_ = 0;
    soundcurrent::native::Processor processor_;

    // Settings/control state is only read or written on non-RT threads. APOProcess
    // consumes prepared data through Processor's single-attempt bounded mailbox.
    std::mutex stateMutex_;
    NativeProfile pendingProfile_{};
    bool hasPendingProfile_ = false;
    IMMDevice *endpoint_ = nullptr;
    IPropertyStore *userStore_ = nullptr;
    HANDLE effectsChangedEvent_ = nullptr;
    HANDLE controllableEffectsChangedEvent_ = nullptr;

    void closeHandle(HANDLE &handle) {
        if (handle) { CloseHandle(handle); handle = nullptr; }
    }

    HRESULT updateEvent(HANDLE &current, HANDLE requested) {
        closeHandle(current);
        if (!requested) return S_OK;
        if (!DuplicateHandle(GetCurrentProcess(), requested, GetCurrentProcess(), &current,
                             EVENT_MODIFY_STATE, FALSE, 0))
            return HRESULT_FROM_WIN32(GetLastError());
        return S_OK;
    }

    bool duplicatePendingProfile(NativeProfile &out) {
        std::lock_guard lock(stateMutex_);
        if (!hasPendingProfile_) return false;
        out = pendingProfile_;
        return true;
    }

    HRESULT queueProfile(const NativeProfile &profile) {
        if (!structurallyValid(profile)) return E_INVALIDARG;
        std::lock_guard lock(stateMutex_);
        const bool wasEnabled = hasPendingProfile_ && pendingProfile_.enabled != 0;
        const bool locked = locked_.load(std::memory_order_acquire);
        if (locked && !submitProfile(profile)) return E_INVALIDARG;
        pendingProfile_ = profile;
        hasPendingProfile_ = true;
        if (wasEnabled != (profile.enabled != 0)) {
            if (effectsChangedEvent_) SetEvent(effectsChangedEvent_);
            if (controllableEffectsChangedEvent_) SetEvent(controllableEffectsChangedEvent_);
        }
        return S_OK;
    }

    bool submitProfile(const NativeProfile &profile) {
        std::array<soundcurrent::EqBand, 64> bands{};
        for (UINT32 i = 0; i < profile.count; ++i) {
            const auto &b = profile.bands[i];
            bands[i] = {b.frequency, b.gainDb, b.q,
                        static_cast<soundcurrent::FilterType>(b.type)};
        }
        soundcurrent::EnhancementSettings effects;
        std::copy(std::begin(profile.effects), std::end(profile.effects), effects.values.begin());
        return processor_.submit({bands.data(), profile.count}, profile.gain, profile.balance,
                                 profile.enabled != 0, profile.automaticHeadroom != 0, effects);
    }

    void readStoredProfile(IPropertyStore *store) {
        if (!store) return;
        PROPVARIANT value{};
        PropVariantInit(&value);
        if (SUCCEEDED(store->GetValue(SoundCurrentNativeProfileKey, &value)) &&
            value.vt == VT_BLOB && value.blob.cbSize == sizeof(NativeProfile) &&
            value.blob.pBlobData) {
            NativeProfile profile{};
            std::memcpy(&profile, value.blob.pBlobData, sizeof(profile));
            if (structurallyValid(profile)) {
                std::lock_guard lock(stateMutex_);
                pendingProfile_ = profile;
                hasPendingProfile_ = true;
            }
        }
        PropVariantClear(&value);
    }

public:
    Apo() { ++objects; }
    ~Apo() {
        closeHandle(effectsChangedEvent_);
        closeHandle(controllableEffectsChangedEvent_);
        if (userStore_) userStore_->Release();
        if (endpoint_) endpoint_->Release();
        --objects;
    }

    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID iid, void **out) override {
        if (!out) return E_POINTER;
        *out = nullptr;
        if (iid == __uuidof(IUnknown) || iid == __uuidof(IAudioProcessingObject))
            *out = static_cast<IAudioProcessingObject *>(this);
        else if (iid == __uuidof(IAudioProcessingObjectConfiguration))
            *out = static_cast<IAudioProcessingObjectConfiguration *>(this);
        else if (iid == __uuidof(IAudioProcessingObjectRT))
            *out = static_cast<IAudioProcessingObjectRT *>(this);
        else if (iid == __uuidof(IAudioSystemEffects))
            *out = static_cast<IAudioSystemEffects *>(this);
        else if (iid == __uuidof(IAudioSystemEffects2))
            *out = static_cast<IAudioSystemEffects2 *>(this);
        else if (iid == __uuidof(IAudioSystemEffects3))
            *out = static_cast<IAudioSystemEffects3 *>(this);
        else if (iid == __uuidof(IAudioProcessingObjectNotifications))
            *out = static_cast<IAudioProcessingObjectNotifications *>(this);
        else if (iid == __uuidof(ISoundCurrentNativeControl))
            *out = static_cast<ISoundCurrentNativeControl *>(this);
        else return E_NOINTERFACE;
        AddRef();
        return S_OK;
    }

    ULONG STDMETHODCALLTYPE AddRef() override { return ++refs_; }
    ULONG STDMETHODCALLTYPE Release() override {
        const auto count = --refs_;
        if (!count) delete this;
        return count;
    }

    HRESULT STDMETHODCALLTYPE Initialize(UINT32 size, BYTE *data) override {
        if (initialized_) return APOERR_ALREADY_INITIALIZED;
        if (size && !data) return E_POINTER;
        if (!size && data) return E_INVALIDARG;
        if (size < sizeof(APOInitBaseStruct)) return E_INVALIDARG;

        APOInitBaseStruct base{};
        std::memcpy(&base, data, sizeof(base));
        if (base.cbSize != size) return E_INVALIDARG;
        if (base.clsid != CLSID_SoundCurrentNative) return APOERR_INVALID_APO_CLSID;

        if (size == sizeof(APOInitSystemEffects3)) {
            const auto *init = reinterpret_cast<const APOInitSystemEffects3 *>(data);
            if (!init->pDeviceCollection) return E_INVALIDARG;
            UINT32 count = 0;
            HRESULT hr = init->pDeviceCollection->GetCount(&count);
            if (FAILED(hr)) return hr;
            if (!count) return E_UNEXPECTED;
            hr = init->pDeviceCollection->Item(count - 1, &endpoint_);
            if (FAILED(hr)) return hr;

            PROPVARIANT context{};
            PropVariantInit(&context);
            hr = InitPropVariantFromCLSID(SoundCurrentNativePropertyStoreContext, &context);
            if (SUCCEEDED(hr)) {
                IAudioSystemEffectsPropertyStore *effectsStore = nullptr;
                hr = endpoint_->Activate(__uuidof(IAudioSystemEffectsPropertyStore), CLSCTX_ALL,
                                         &context, reinterpret_cast<void **>(&effectsStore));
                if (SUCCEEDED(hr) && effectsStore) {
                    // The audio engine only consumes settings. Ordinary user
                    // clients are read-only; writes belong in the elevated,
                    // installer-managed control path.
                    hr = effectsStore->OpenUserPropertyStore(STGM_READ, &userStore_);
                    effectsStore->Release();
                }
            }
            PropVariantClear(&context);
            if (FAILED(hr)) return hr;
            readStoredProfile(userStore_);
        } else if (size != sizeof(APOInitBaseStruct) &&
                   size != sizeof(APOInitSystemEffects) &&
                   size != sizeof(APOInitSystemEffects2)) {
            return E_INVALIDARG;
        }

        initialized_ = true;
        return S_OK;
    }

    HRESULT STDMETHODCALLTYPE Reset() override {
        if (locked_.load(std::memory_order_acquire)) return APOERR_APO_LOCKED;
        processor_.reset();
        return S_OK;
    }
    HRESULT STDMETHODCALLTYPE GetLatency(HNSTIME *time) override {
        if (!time) return E_POINTER;
        *time = 0;
        return S_OK;
    }
    HRESULT STDMETHODCALLTYPE GetInputChannelCount(UINT32 *channels) override {
        if (!channels) return E_POINTER;
        *channels = 2;
        return S_OK;
    }

    HRESULT STDMETHODCALLTYPE GetRegistrationProperties(APO_REG_PROPERTIES **out) override {
        if (!out) return E_POINTER;
        *out = nullptr;
        constexpr UINT32 count = 7;
        const auto bytes = sizeof(APO_REG_PROPERTIES) + (count - 1) * sizeof(IID);
        auto *p = static_cast<APO_REG_PROPERTIES *>(CoTaskMemAlloc(bytes));
        if (!p) return E_OUTOFMEMORY;
        std::memset(p, 0, bytes);
        p->clsid = CLSID_SoundCurrentNative;
        p->Flags = static_cast<APO_FLAG>(APO_FLAG_DEFAULT | APO_FLAG_INPLACE);
        wcscpy_s(p->szFriendlyName, L"SoundCurrent native stereo processor (experimental)");
        wcscpy_s(p->szCopyrightInfo, L"SoundCurrent contributors; GPL-3.0-only");
        p->u32MajorVersion = 1;
        p->u32MinorVersion = 0;
        p->u32MinInputConnections = p->u32MaxInputConnections = 1;
        p->u32MinOutputConnections = p->u32MaxOutputConnections = 1;
        p->u32MaxInstances = UINT32_MAX;
        p->u32NumAPOInterfaces = count;
        p->iidAPOInterfaceList[0] = __uuidof(IAudioProcessingObject);
        p->iidAPOInterfaceList[1] = __uuidof(IAudioProcessingObjectConfiguration);
        p->iidAPOInterfaceList[2] = __uuidof(IAudioProcessingObjectRT);
        p->iidAPOInterfaceList[3] = __uuidof(IAudioSystemEffects);
        p->iidAPOInterfaceList[4] = __uuidof(IAudioSystemEffects2);
        p->iidAPOInterfaceList[5] = __uuidof(IAudioSystemEffects3);
        p->iidAPOInterfaceList[6] = __uuidof(IAudioProcessingObjectNotifications);
        *out = p;
        return S_OK;
    }

    HRESULT STDMETHODCALLTYPE IsInputFormatSupported(IAudioMediaType *op, IAudioMediaType *req,
                                                       IAudioMediaType **out) override {
        return negotiate(op, req, out);
    }
    HRESULT STDMETHODCALLTYPE IsOutputFormatSupported(IAudioMediaType *op, IAudioMediaType *req,
                                                        IAudioMediaType **out) override {
        return negotiate(op, req, out);
    }

    HRESULT STDMETHODCALLTYPE LockForProcess(UINT32 ni, APO_CONNECTION_DESCRIPTOR **in,
                                              UINT32 no, APO_CONNECTION_DESCRIPTOR **out) override {
        if (!initialized_) return APOERR_NOT_INITIALIZED;
        if (locked_.load(std::memory_order_acquire)) return APOERR_APO_LOCKED;
        if (ni != 1 || no != 1) return APOERR_NUM_CONNECTIONS_INVALID;
        if (!in || !out || !in[0] || !out[0]) return E_POINTER;
        if (in[0]->u32Signature != APO_CONNECTION_DESCRIPTOR_SIGNATURE ||
            out[0]->u32Signature != APO_CONNECTION_DESCRIPTOR_SIGNATURE) return E_INVALIDARG;
        UNCOMPRESSEDAUDIOFORMAT a{}, b{};
        if (!format(in[0]->pFormat, a) || !format(out[0]->pFormat, b) ||
            a.fFramesPerSecond != b.fFramesPerSecond || a.dwChannelMask != b.dwChannelMask)
            return APOERR_INVALID_CONNECTION_FORMAT;
        if (!in[0]->u32MaxFrameCount || out[0]->u32MaxFrameCount < in[0]->u32MaxFrameCount)
            return APOERR_INVALID_OUTPUT_MAXFRAMECOUNT;
        try {
            if (!processor_.prepare(static_cast<int>(a.fFramesPerSecond), 2,
                                    in[0]->u32MaxFrameCount)) return E_INVALIDARG;
        } catch (const std::bad_alloc &) { return E_OUTOFMEMORY; }
        catch (...) { return E_FAIL; }
        maxFrames_ = in[0]->u32MaxFrameCount;
        {
            std::lock_guard lock(stateMutex_);
            if (hasPendingProfile_) (void)submitProfile(pendingProfile_);
            locked_.store(true, std::memory_order_release);
        }
        return S_OK;
    }

    HRESULT STDMETHODCALLTYPE UnlockForProcess() override {
        std::lock_guard lock(stateMutex_);
        if (!locked_.load(std::memory_order_acquire)) return APOERR_ALREADY_UNLOCKED;
        locked_.store(false, std::memory_order_release);
        return S_OK;
    }
    UINT32 STDMETHODCALLTYPE CalcInputFrames(UINT32 frames) override { return frames; }
    UINT32 STDMETHODCALLTYPE CalcOutputFrames(UINT32 frames) override { return frames; }

    void STDMETHODCALLTYPE APOProcess(UINT32 ni, APO_CONNECTION_PROPERTY **in,
                                      UINT32 no, APO_CONNECTION_PROPERTY **out) override {
        if (no != 1 || !out || !out[0]) return;
        auto *destination = out[0];
        const APO_CONNECTION_PROPERTY saved = (ni == 1 && in && in[0]) ? *in[0] : APO_CONNECTION_PROPERTY{};
        destination->u32ValidFrameCount = 0;
        destination->u32BufferFlags = BUFFER_INVALID;
        if (!locked_.load(std::memory_order_acquire) || ni != 1 || !in || !in[0] ||
            saved.u32Signature != APO_CONNECTION_PROPERTY_SIGNATURE ||
            destination->u32Signature != APO_CONNECTION_PROPERTY_SIGNATURE) return;
        const auto *source = &saved;
        if (source->u32ValidFrameCount > maxFrames_ ||
            (source->u32BufferFlags != BUFFER_VALID && source->u32BufferFlags != BUFFER_SILENT)) return;
        const bool silent = source->u32BufferFlags == BUFFER_SILENT;
        if (!processor_.process(reinterpret_cast<const float *>(source->pBuffer),
                                reinterpret_cast<float *>(destination->pBuffer),
                                source->u32ValidFrameCount, silent)) return;
        destination->u32ValidFrameCount = source->u32ValidFrameCount;
        destination->u32BufferFlags = silent && !processor_.enabled() ? BUFFER_SILENT : BUFFER_VALID;
    }

    HRESULT STDMETHODCALLTYPE GetEffectsList(LPGUID *ids, UINT *count, HANDLE event) override {
        if (!ids || !count) return E_POINTER;
        *ids = nullptr;
        *count = 0;
        std::lock_guard lock(stateMutex_);
        HRESULT hr = updateEvent(effectsChangedEvent_, event);
        if (FAILED(hr)) return hr;
        if (!hasPendingProfile_ || !pendingProfile_.enabled) return S_OK;
        auto *result = static_cast<GUID *>(CoTaskMemAlloc(sizeof(GUID)));
        if (!result) return E_OUTOFMEMORY;
        *result = CLSID_SoundCurrentNative;
        *ids = result;
        *count = 1;
        return S_OK;
    }

    HRESULT STDMETHODCALLTYPE GetControllableSystemEffectsList(AUDIO_SYSTEMEFFECT **effects,
                                                                UINT *count, HANDLE event) override {
        if (!effects || !count) return E_POINTER;
        *effects = nullptr;
        *count = 0;
        std::lock_guard lock(stateMutex_);
        HRESULT hr = updateEvent(controllableEffectsChangedEvent_, event);
        if (FAILED(hr)) return hr;
        auto *result = static_cast<AUDIO_SYSTEMEFFECT *>(CoTaskMemAlloc(sizeof(AUDIO_SYSTEMEFFECT)));
        if (!result) return E_OUTOFMEMORY;
        result->id = CLSID_SoundCurrentNative;
        result->state = hasPendingProfile_ && pendingProfile_.enabled
            ? AUDIO_SYSTEMEFFECT_STATE_ON : AUDIO_SYSTEMEFFECT_STATE_OFF;
        result->canSetState = TRUE;
        *effects = result;
        *count = 1;
        return S_OK;
    }

    HRESULT STDMETHODCALLTYPE SetAudioSystemEffectState(GUID effectId,
                                                          AUDIO_SYSTEMEFFECT_STATE state) override {
        if (effectId != CLSID_SoundCurrentNative) return E_NOTFOUND;
        if (state != AUDIO_SYSTEMEFFECT_STATE_ON && state != AUDIO_SYSTEMEFFECT_STATE_OFF)
            return E_INVALIDARG;
        std::lock_guard lock(stateMutex_);
        if (!hasPendingProfile_) pendingProfile_ = NativeProfile{};
        NativeProfile next = pendingProfile_;
        next.enabled = state == AUDIO_SYSTEMEFFECT_STATE_ON ? 1u : 0u;
        if (locked_.load(std::memory_order_acquire) && !submitProfile(next))
            return E_INVALIDARG;
        const bool changed = !hasPendingProfile_ || pendingProfile_.enabled != next.enabled;
        pendingProfile_ = next;
        hasPendingProfile_ = true;
        if (changed && effectsChangedEvent_) SetEvent(effectsChangedEvent_);
        if (changed && controllableEffectsChangedEvent_) SetEvent(controllableEffectsChangedEvent_);
        return S_OK;
    }

    HRESULT STDMETHODCALLTYPE GetApoNotificationRegistrationInfo(
        APO_NOTIFICATION_DESCRIPTOR **notifications, DWORD *count) override {
        if (!notifications || !count) return E_POINTER;
        *notifications = nullptr;
        *count = 0;
        if (!endpoint_ || !userStore_) return S_OK; // Windows 10 legacy initialization.
        auto *descriptor = static_cast<APO_NOTIFICATION_DESCRIPTOR *>(
            CoTaskMemAlloc(sizeof(APO_NOTIFICATION_DESCRIPTOR)));
        if (!descriptor) return E_OUTOFMEMORY;
        std::memset(descriptor, 0, sizeof(*descriptor));
        descriptor->type = APO_NOTIFICATION_TYPE_SYSTEM_EFFECTS_PROPERTY_CHANGE;
        descriptor->audioSystemEffectsPropertyChange.device = endpoint_;
        endpoint_->AddRef();
        descriptor->audioSystemEffectsPropertyChange.propertyStoreContext =
            SoundCurrentNativePropertyStoreContext;
        *notifications = descriptor;
        *count = 1;
        return S_OK;
    }

    void STDMETHODCALLTYPE HandleNotification(APO_NOTIFICATION *notification) override {
        if (!notification || notification->type !=
            APO_NOTIFICATION_TYPE_SYSTEM_EFFECTS_PROPERTY_CHANGE) return;
        const auto &change = notification->audioSystemEffectsPropertyChange;
        if (change.propertyStoreContext != SoundCurrentNativePropertyStoreContext ||
            change.propertyStoreType != AUDIO_SYSTEMEFFECTS_PROPERTYSTORE_TYPE_USER ||
            !IsEqualPropertyKey(change.propertyKey, SoundCurrentNativeProfileKey) ||
            !change.propertyStore) return;
        PROPVARIANT value{};
        PropVariantInit(&value);
        if (SUCCEEDED(change.propertyStore->GetValue(SoundCurrentNativeProfileKey, &value)) &&
            value.vt == VT_BLOB && value.blob.cbSize == sizeof(NativeProfile) &&
            value.blob.pBlobData) {
            NativeProfile profile{};
            std::memcpy(&profile, value.blob.pBlobData, sizeof(profile));
            (void)queueProfile(profile);
        }
        PropVariantClear(&value);
    }

    HRESULT STDMETHODCALLTYPE SetProfile(const NativeProfile *profile) override {
        if (!profile) return E_POINTER;
        return queueProfile(*profile);
    }
};

class Factory final : public IClassFactory {
    std::atomic<ULONG> refs_{1};
public:
    Factory() { ++objects; }
    ~Factory() { --objects; }
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID iid, void **out) override {
        if (!out) return E_POINTER;
        *out = nullptr;
        if (iid != __uuidof(IUnknown) && iid != __uuidof(IClassFactory)) return E_NOINTERFACE;
        *out = static_cast<IClassFactory *>(this);
        AddRef();
        return S_OK;
    }
    ULONG STDMETHODCALLTYPE AddRef() override { return ++refs_; }
    ULONG STDMETHODCALLTYPE Release() override {
        const auto count = --refs_;
        if (!count) delete this;
        return count;
    }
    HRESULT STDMETHODCALLTYPE CreateInstance(IUnknown *outer, REFIID iid, void **out) override {
        if (!out) return E_POINTER;
        *out = nullptr;
        if (outer) return CLASS_E_NOAGGREGATION;
        auto *instance = new (std::nothrow) Apo;
        if (!instance) return E_OUTOFMEMORY;
        const auto hr = instance->QueryInterface(iid, out);
        instance->Release();
        return hr;
    }
    HRESULT STDMETHODCALLTYPE LockServer(BOOL lock) override {
        if (lock) ++serverLocks;
        else if (serverLocks) --serverLocks;
        return S_OK;
    }
};
}

extern "C" HRESULT __stdcall DllGetClassObject(REFCLSID clsid, REFIID iid, void **out) {
    if (!out) return E_POINTER;
    *out = nullptr;
    if (clsid != CLSID_SoundCurrentNative) return CLASS_E_CLASSNOTAVAILABLE;
    auto *factory = new (std::nothrow) Factory;
    if (!factory) return E_OUTOFMEMORY;
    const auto hr = factory->QueryInterface(iid, out);
    factory->Release();
    return hr;
}

extern "C" HRESULT __stdcall DllCanUnloadNow() {
    return objects == 0 && serverLocks == 0 ? S_OK : S_FALSE;
}
