// SPDX-License-Identifier: GPL-3.0-only
// One-shot, UAC-elevated CAPX property writer. This executable never registers
// an APO or edits endpoint/driver configuration.
#include "apo_api.h"
#include "dsp.h"
#include <mmdeviceapi.h>
#include <functiondiscoverykeys_devpkey.h>
#include <propvarutil.h>
#include <shlobj.h>
#include <sddl.h>
#include <wrl/client.h>
#include <array>
#include <cstddef>
#include <cstring>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

using Microsoft::WRL::ComPtr;

namespace {
std::wstring currentUserSid() {
    HANDLE token = nullptr;
    if (!OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &token))
        throw std::runtime_error("Cannot inspect the current Windows user token.");
    TOKEN_USER *user = nullptr;
    DWORD bytes = 0;
    GetTokenInformation(token, TokenUser, nullptr, 0, &bytes);
    if (GetLastError() != ERROR_INSUFFICIENT_BUFFER || !bytes) {
        CloseHandle(token);
        throw std::runtime_error("Cannot read the current Windows user identity.");
    }
    user = static_cast<TOKEN_USER *>(LocalAlloc(LPTR, bytes));
    if (!user || !GetTokenInformation(token, TokenUser, user, bytes, &bytes)) {
        if (user) LocalFree(user);
        CloseHandle(token);
        throw std::runtime_error("Cannot read the current Windows user identity.");
    }
    LPWSTR text = nullptr;
    const BOOL converted = ConvertSidToStringSidW(user->User.Sid, &text);
    LocalFree(user);
    CloseHandle(token);
    if (!converted) throw std::runtime_error("Cannot format the Windows user identity.");
    std::wstring result(text);
    LocalFree(text);
    return result;
}

bool elevated() {
    HANDLE token = nullptr;
    if (!OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &token)) return false;
    TOKEN_ELEVATION state{};
    DWORD bytes = 0;
    const BOOL ok = GetTokenInformation(token, TokenElevation, &state, sizeof(state), &bytes);
    CloseHandle(token);
    return ok && state.TokenIsElevated != 0;
}

std::filesystem::path profilePath() {
    PWSTR raw = nullptr;
    const HRESULT hr = SHGetKnownFolderPath(FOLDERID_LocalAppData, KF_FLAG_DEFAULT, nullptr, &raw);
    if (FAILED(hr) || !raw) throw std::runtime_error("Cannot locate this user's local app-data folder.");
    std::filesystem::path result(raw);
    CoTaskMemFree(raw);
    return result / L"SoundCurrent" / L"native-apo-profile.bin";
}

bool validProfile(const NativeProfile &profile) {
    if (profile.bytes != sizeof(NativeProfile) || profile.version != 1 ||
        profile.count > std::size(profile.bands) || profile.enabled > 1 ||
        profile.automaticHeadroom > 1 || profile.balance < -100 ||
        profile.balance > 100) return false;

    std::array<soundcurrent::EqBand, 64> bands{};
    for (UINT32 i = 0; i < profile.count; ++i) {
        const auto &source = profile.bands[i];
        if (source.type > static_cast<std::uint32_t>(soundcurrent::FilterType::HighPass))
            return false;
        bands[i] = {source.frequency, source.gainDb, source.q,
                    static_cast<soundcurrent::FilterType>(source.type)};
    }
    soundcurrent::PreparedEqProfile prepared;
    if (!soundcurrent::prepareEqProfile({bands.data(), profile.count}, 48000,
            profile.gain, profile.balance, profile.enabled != 0,
            profile.automaticHeadroom != 0, prepared)) return false;
    soundcurrent::EnhancementSettings effects;
    std::copy(std::begin(profile.effects), std::end(profile.effects), effects.values.begin());
    return effects.valid();
}

NativeProfile readProfile() {
    const auto path = profilePath();
    HANDLE file = CreateFileW(path.c_str(), GENERIC_READ, FILE_SHARE_READ, nullptr,
                              OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL | FILE_FLAG_OPEN_REPARSE_POINT,
                              nullptr);
    if (file == INVALID_HANDLE_VALUE)
        throw std::runtime_error("No pending SoundCurrent APO profile was found for this user.");
    BY_HANDLE_FILE_INFORMATION info{};
    LARGE_INTEGER length{};
    const bool safeFile = GetFileInformationByHandle(file, &info) &&
        GetFileSizeEx(file, &length) && !(info.dwFileAttributes & FILE_ATTRIBUTE_REPARSE_POINT) &&
        length.QuadPart == static_cast<LONGLONG>(sizeof(NativeProfile));
    if (!safeFile) {
        CloseHandle(file);
        throw std::runtime_error("The pending APO profile file is invalid.");
    }
    NativeProfile profile{};
    DWORD read = 0;
    const BOOL ok = ReadFile(file, &profile, sizeof(profile), &read, nullptr);
    CloseHandle(file);
    if (!ok || read != sizeof(profile) || !validProfile(profile))
        throw std::runtime_error("The pending APO profile failed validation.");
    return profile;
}

ComPtr<IMMDevice> getEndpoint(const std::wstring &id) {
    if (id.empty() || id.size() > 512)
        throw std::runtime_error("A valid playback endpoint ID is required.");
    ComPtr<IMMDeviceEnumerator> enumerator;
    HRESULT hr = CoCreateInstance(__uuidof(MMDeviceEnumerator), nullptr, CLSCTX_INPROC_SERVER,
                                  IID_PPV_ARGS(&enumerator));
    if (FAILED(hr)) throw std::runtime_error("Could not connect to Windows audio endpoints.");
    ComPtr<IMMDevice> endpoint;
    hr = enumerator->GetDevice(id.c_str(), &endpoint);
    if (FAILED(hr)) throw std::runtime_error("The selected playback endpoint is unavailable.");
    return endpoint;
}

void applyProfile(const std::wstring &endpointId, const std::wstring &expectedSid) {
    if (!elevated()) throw std::runtime_error("Apply this APO profile through the UAC prompt.");
    if (expectedSid.empty() || currentUserSid() != expectedSid)
        throw std::runtime_error("Elevation used a different Windows account; no profile was written.");

    const NativeProfile profile = readProfile();
    auto endpoint = getEndpoint(endpointId);
    PROPVARIANT context{};
    PropVariantInit(&context);
    HRESULT hr = InitPropVariantFromCLSID(SoundCurrentNativePropertyStoreContext, &context);
    if (FAILED(hr)) throw std::runtime_error("Could not create the SoundCurrent APO context.");

    ComPtr<IAudioSystemEffectsPropertyStore> effectsStore;
    hr = endpoint->Activate(__uuidof(IAudioSystemEffectsPropertyStore), CLSCTX_ALL, &context,
                            reinterpret_cast<void **>(effectsStore.GetAddressOf()));
    PropVariantClear(&context);
    if (FAILED(hr) || !effectsStore)
        throw std::runtime_error("This endpoint has no installed SoundCurrent APO settings store.");

    ComPtr<IPropertyStore> userStore;
    hr = effectsStore->OpenUserPropertyStore(STGM_READWRITE, &userStore);
    if (FAILED(hr) || !userStore)
        throw std::runtime_error("Windows denied profile writes to this endpoint's APO settings store.");

    PROPVARIANT value{};
    PropVariantInit(&value);
    value.vt = VT_BLOB;
    value.blob.cbSize = sizeof(profile);
    value.blob.pBlobData = static_cast<BYTE *>(CoTaskMemAlloc(sizeof(profile)));
    if (!value.blob.pBlobData)
        throw std::runtime_error("Not enough memory to submit the APO profile.");
    std::memcpy(value.blob.pBlobData, &profile, sizeof(profile));
    hr = userStore->SetValue(SoundCurrentNativeProfileKey, value);
    PropVariantClear(&value);
    if (FAILED(hr) || FAILED(userStore->Commit()))
        throw std::runtime_error("Windows could not save the APO profile.");

    PROPVARIANT verify{};
    PropVariantInit(&verify);
    hr = userStore->GetValue(SoundCurrentNativeProfileKey, &verify);
    const bool matches = SUCCEEDED(hr) && verify.vt == VT_BLOB &&
        verify.blob.cbSize == sizeof(profile) && verify.blob.pBlobData &&
        std::memcmp(verify.blob.pBlobData, &profile, sizeof(profile)) == 0;
    PropVariantClear(&verify);
    if (!matches) throw std::runtime_error("The saved APO profile did not pass read-back verification.");
    std::wcout << L"SoundCurrent APO profile saved and verified for the selected playback endpoint.\n";
}

void listEndpoints() {
    ComPtr<IMMDeviceEnumerator> enumerator;
    HRESULT hr = CoCreateInstance(__uuidof(MMDeviceEnumerator), nullptr, CLSCTX_INPROC_SERVER,
                                  IID_PPV_ARGS(&enumerator));
    if (FAILED(hr)) throw std::runtime_error("Could not connect to Windows audio endpoints.");
    ComPtr<IMMDeviceCollection> endpoints;
    hr = enumerator->EnumAudioEndpoints(eRender, DEVICE_STATE_ACTIVE, &endpoints);
    if (FAILED(hr) || !endpoints) throw std::runtime_error("Could not enumerate playback endpoints.");
    UINT count = 0;
    endpoints->GetCount(&count);
    for (UINT i = 0; i < count; ++i) {
        ComPtr<IMMDevice> endpoint;
        if (FAILED(endpoints->Item(i, &endpoint)) || !endpoint) continue;
        LPWSTR rawId = nullptr;
        if (FAILED(endpoint->GetId(&rawId)) || !rawId) continue;
        std::wstring id(rawId);
        CoTaskMemFree(rawId);
        ComPtr<IPropertyStore> properties;
        PROPVARIANT name{};
        PropVariantInit(&name);
        if (SUCCEEDED(endpoint->OpenPropertyStore(STGM_READ, &properties)) && properties)
            properties->GetValue(PKEY_Device_FriendlyName, &name);
        std::wcout << (name.vt == VT_LPWSTR ? name.pwszVal : L"(unnamed)") << L"\n"
                   << id << L"\n";
        PropVariantClear(&name);
    }
}
}

int wmain(int argc, wchar_t **argv) {
    if (argc == 2 && std::wstring(argv[1]) == L"--list") {
        const HRESULT init = CoInitializeEx(nullptr, COINIT_MULTITHREADED);
        if (FAILED(init)) return 1;
        try { listEndpoints(); CoUninitialize(); return 0; }
        catch (const std::exception &error) {
            std::cerr << error.what() << "\n"; CoUninitialize(); return 2;
        }
    }
    if (argc != 4 || std::wstring(argv[1]) != L"--apply") {
        std::wcerr << L"Usage: soundcurrent-native-apo-profile-writer --list\n"
                   << L"       soundcurrent-native-apo-profile-writer --apply <endpoint-id> <requesting-user-sid>\n";
        return 1;
    }
    const HRESULT init = CoInitializeEx(nullptr, COINIT_MULTITHREADED);
    if (FAILED(init)) return 1;
    try {
        applyProfile(argv[2], argv[3]);
        CoUninitialize();
        return 0;
    } catch (const std::exception &error) {
        std::cerr << error.what() << "\n";
        CoUninitialize();
        return 2;
    }
}
