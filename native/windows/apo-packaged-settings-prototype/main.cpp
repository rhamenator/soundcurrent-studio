// SPDX-License-Identifier: GPL-3.0-only
// Small full-trust MSIX prototype for the restricted CAPX settings capability.
#include <windows.h>
#include <mmdeviceapi.h>
#include <functiondiscoverykeys_devpkey.h>
#include <propvarutil.h>
#include <propsys.h>
#include <wrl/client.h>
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstring>
#include <string>
#include <vector>

using Microsoft::WRL::ComPtr;

namespace {
constexpr GUID propertyContext{0x70298f6b,0x831a,0x4e17,{0x94,0x36,0x38,0x3d,0x2b,0x3b,0xc5,0x10}};
constexpr PROPERTYKEY profileKey{{0x3dcd31aa,0xdfc0,0x44e8,{0x8f,0x74,0x2e,0xe1,0x68,0x2a,0x37,0x91}},1};

struct NativeBand {
    double frequency;
    double gainDb;
    double q;
    std::uint32_t type;
};
struct NativeProfile {
    std::uint32_t bytes;
    std::uint32_t version;
    std::uint32_t count;
    std::uint32_t enabled;
    std::uint32_t automaticHeadroom;
    std::int32_t balance;
    double gain;
    NativeBand bands[64];
    double effects[16];
};
static_assert(sizeof(NativeProfile) == 2208);

constexpr int idEndpoint = 1001;
constexpr int idRefresh = 1002;
constexpr int idRead = 1003;
constexpr int idWrite = 1004;
constexpr int idOutput = 1005;
HWND windowHandle, endpointCombo, outputBox;
std::vector<std::wstring> endpointIds;

std::wstring hresultText(HRESULT hr) {
    wchar_t buffer[32]{};
    swprintf_s(buffer, L"0x%08X", static_cast<unsigned>(hr));
    return buffer;
}

std::wstring endpointName(IMMDevice *device) {
    ComPtr<IPropertyStore> properties;
    if (FAILED(device->OpenPropertyStore(STGM_READ, &properties)) || !properties)
        return L"(name unavailable)";
    PROPVARIANT value{};
    PropVariantInit(&value);
    std::wstring name = L"(unnamed endpoint)";
    if (SUCCEEDED(properties->GetValue(PKEY_Device_FriendlyName, &value)) &&
        value.vt == VT_LPWSTR && value.pwszVal)
        name = value.pwszVal;
    PropVariantClear(&value);
    return name;
}

bool enumerateEndpoints() {
    endpointIds.clear();
    SendMessageW(endpointCombo, CB_RESETCONTENT, 0, 0);
    ComPtr<IMMDeviceEnumerator> enumerator;
    HRESULT hr = CoCreateInstance(__uuidof(MMDeviceEnumerator), nullptr, CLSCTX_INPROC_SERVER,
                                  IID_PPV_ARGS(&enumerator));
    if (FAILED(hr)) {
        SetWindowTextW(outputBox, (L"Could not connect to Windows audio: " + hresultText(hr)).c_str());
        return false;
    }
    ComPtr<IMMDeviceCollection> devices;
    hr = enumerator->EnumAudioEndpoints(eRender, DEVICE_STATE_ACTIVE, &devices);
    if (FAILED(hr) || !devices) {
        SetWindowTextW(outputBox, (L"Could not enumerate playback endpoints: " + hresultText(hr)).c_str());
        return false;
    }
    UINT count = 0;
    devices->GetCount(&count);
    std::wstring defaultId;
    ComPtr<IMMDevice> defaultDevice;
    if (SUCCEEDED(enumerator->GetDefaultAudioEndpoint(eRender, eMultimedia, &defaultDevice)) &&
        defaultDevice) {
        LPWSTR id = nullptr;
        if (SUCCEEDED(defaultDevice->GetId(&id)) && id) {
            defaultId = id;
            CoTaskMemFree(id);
        }
    }
    for (UINT index = 0; index < count; ++index) {
        ComPtr<IMMDevice> device;
        if (FAILED(devices->Item(index, &device)) || !device) continue;
        LPWSTR id = nullptr;
        if (FAILED(device->GetId(&id)) || !id) continue;
        endpointIds.emplace_back(id);
        const std::wstring label = endpointName(device.Get()) + L"  [" + id + L"]";
        const auto item = SendMessageW(endpointCombo, CB_ADDSTRING, 0,
                                       reinterpret_cast<LPARAM>(label.c_str()));
        SendMessageW(endpointCombo, CB_SETITEMDATA, item, endpointIds.size() - 1);
        if (endpointIds.back() == defaultId)
            SendMessageW(endpointCombo, CB_SETCURSEL, item, 0);
        CoTaskMemFree(id);
    }
    if (!endpointIds.empty() && SendMessageW(endpointCombo, CB_GETCURSEL, 0, 0) == CB_ERR)
        SendMessageW(endpointCombo, CB_SETCURSEL, 0, 0);
    SetWindowTextW(outputBox,
        endpointIds.empty()
            ? L"No active playback endpoints were found."
            : L"Choose an endpoint. Read checks for the SoundCurrent context; Write stores a disabled, flat profile.");
    return true;
}

bool selectedEndpoint(ComPtr<IMMDevice> &endpoint) {
    const LRESULT row = SendMessageW(endpointCombo, CB_GETCURSEL, 0, 0);
    if (row == CB_ERR) {
        SetWindowTextW(outputBox, L"Select an active playback endpoint first.");
        return false;
    }
    const auto index = static_cast<std::size_t>(SendMessageW(endpointCombo, CB_GETITEMDATA, row, 0));
    if (index >= endpointIds.size()) {
        SetWindowTextW(outputBox, L"The selected endpoint is no longer available; refresh the list.");
        return false;
    }
    ComPtr<IMMDeviceEnumerator> enumerator;
    HRESULT hr = CoCreateInstance(__uuidof(MMDeviceEnumerator), nullptr, CLSCTX_INPROC_SERVER,
                                  IID_PPV_ARGS(&enumerator));
    if (SUCCEEDED(hr)) hr = enumerator->GetDevice(endpointIds[index].c_str(), &endpoint);
    if (FAILED(hr) || !endpoint) {
        SetWindowTextW(outputBox, (L"Could not open the selected endpoint: " + hresultText(hr)).c_str());
        return false;
    }
    return true;
}

bool openUserStore(IMMDevice *endpoint, ComPtr<IPropertyStore> &userStore) {
    PROPVARIANT activation{};
    PropVariantInit(&activation);
    HRESULT hr = InitPropVariantFromCLSID(propertyContext, &activation);
    ComPtr<IAudioSystemEffectsPropertyStore> effects;
    if (SUCCEEDED(hr))
        hr = endpoint->Activate(__uuidof(IAudioSystemEffectsPropertyStore), CLSCTX_ALL,
                                &activation, reinterpret_cast<void **>(effects.GetAddressOf()));
    PropVariantClear(&activation);
    if (FAILED(hr) || !effects) {
        SetWindowTextW(outputBox, (L"This endpoint does not expose the SoundCurrent CAPX property store. "
            L"An APO/device package must create it first. HRESULT " + hresultText(hr)).c_str());
        return false;
    }
    hr = effects->OpenUserPropertyStore(STGM_READ, &userStore);
    if (FAILED(hr) || !userStore) {
        SetWindowTextW(outputBox, (L"Could not open the SoundCurrent user property store: " +
            hresultText(hr) + L". Check package identity and capability approval.").c_str());
        return false;
    }
    return true;
}

NativeProfile flatDisabledProfile() {
    NativeProfile profile{};
    profile.bytes = sizeof(profile);
    profile.version = 1;
    profile.count = 0;
    profile.enabled = 0;
    profile.automaticHeadroom = 1;
    profile.gain = 0.0;
    profile.effects[0] = 0.0; // clarity
    profile.effects[1] = 0.0; // ambience
    profile.effects[2] = 0.0; // surround
    profile.effects[3] = 0.0; // dynamic boost
    profile.effects[4] = 0.0; // bass boost
    profile.effects[5] = 3000.0;
    profile.effects[6] = 90.0;
    profile.effects[7] = 1.2;
    profile.effects[8] = 0.45;
    profile.effects[9] = 1.6;
    profile.effects[10] = -24.0;
    profile.effects[11] = 3.0;
    profile.effects[12] = 10.0;
    profile.effects[13] = 180.0;
    profile.effects[14] = 9.0;
    profile.effects[15] = -1.0;
    return profile;
}

void readProfile() {
    ComPtr<IMMDevice> endpoint;
    if (!selectedEndpoint(endpoint)) return;
    ComPtr<IPropertyStore> store;
    if (!openUserStore(endpoint.Get(), store)) return;
    PROPVARIANT value{};
    PropVariantInit(&value);
    const HRESULT hr = store->GetValue(profileKey, &value);
    if (FAILED(hr)) {
        SetWindowTextW(outputBox, (L"SoundCurrent profile value is not present: " + hresultText(hr)).c_str());
    } else if (value.vt != VT_BLOB || value.blob.cbSize != sizeof(NativeProfile) ||
               !value.blob.pBlobData) {
        SetWindowTextW(outputBox, L"A profile value exists, but its format is not this prototype's versioned NativeProfile blob.");
    } else {
        NativeProfile profile{};
        std::memcpy(&profile, value.blob.pBlobData, sizeof(profile));
        wchar_t summary[256]{};
        swprintf_s(summary, L"Read profile v%u: %u bands, enabled=%s, post gain=%.1f dB.\r\n"
                            L"The package accessed the CAPX store without a UAC prompt.",
                   profile.version, profile.count, profile.enabled ? L"yes" : L"no", profile.gain);
        SetWindowTextW(outputBox, summary);
    }
    PropVariantClear(&value);
}

void writeDisabledProfile() {
    if (MessageBoxW(windowHandle,
        L"This replaces SoundCurrent's profile on the selected endpoint with a flat, disabled profile. Continue?",
        L"Write disabled SoundCurrent profile", MB_ICONWARNING | MB_YESNO | MB_DEFBUTTON2) != IDYES)
        return;
    ComPtr<IMMDevice> endpoint;
    if (!selectedEndpoint(endpoint)) return;
    PROPVARIANT activation{};
    PropVariantInit(&activation);
    HRESULT hr = InitPropVariantFromCLSID(propertyContext, &activation);
    ComPtr<IAudioSystemEffectsPropertyStore> effects;
    if (SUCCEEDED(hr))
        hr = endpoint->Activate(__uuidof(IAudioSystemEffectsPropertyStore), CLSCTX_ALL,
                                &activation, reinterpret_cast<void **>(effects.GetAddressOf()));
    PropVariantClear(&activation);
    if (FAILED(hr) || !effects) {
        SetWindowTextW(outputBox, (L"This endpoint has no SoundCurrent CAPX property store: " +
            hresultText(hr)).c_str());
        return;
    }
    ComPtr<IPropertyStore> store;
    hr = effects->OpenUserPropertyStore(STGM_READWRITE, &store);
    if (FAILED(hr) || !store) {
        SetWindowTextW(outputBox, (L"Write access was denied. Verify the packaged capability "
            L"and the endpoint's SoundCurrent APO store. HRESULT " + hresultText(hr)).c_str());
        return;
    }

    const NativeProfile profile = flatDisabledProfile();
    PROPVARIANT value{};
    PropVariantInit(&value);
    value.vt = VT_BLOB;
    value.blob.cbSize = sizeof(profile);
    value.blob.pBlobData = static_cast<BYTE *>(CoTaskMemAlloc(sizeof(profile)));
    if (!value.blob.pBlobData) {
        SetWindowTextW(outputBox, L"Could not allocate the disabled profile blob.");
        return;
    }
    std::memcpy(value.blob.pBlobData, &profile, sizeof(profile));
    hr = store->SetValue(profileKey, value);
    PropVariantClear(&value);
    if (SUCCEEDED(hr)) hr = store->Commit();
    if (FAILED(hr)) {
        SetWindowTextW(outputBox, (L"Could not write the disabled profile: " + hresultText(hr)).c_str());
        return;
    }
    PROPVARIANT verify{};
    PropVariantInit(&verify);
    hr = store->GetValue(profileKey, &verify);
    const bool verified = SUCCEEDED(hr) && verify.vt == VT_BLOB &&
        verify.blob.cbSize == sizeof(profile) && verify.blob.pBlobData &&
        std::memcmp(verify.blob.pBlobData, &profile, sizeof(profile)) == 0;
    PropVariantClear(&verify);
    SetWindowTextW(outputBox, verified
        ? L"Wrote and verified a disabled flat profile. Audio processing remains bypassed."
        : L"Read-back verification failed after writing the disabled profile.");
}

LRESULT CALLBACK windowProc(HWND window, UINT message, WPARAM wParam, LPARAM lParam) {
    switch (message) {
    case WM_CREATE: {
        CreateWindowW(L"STATIC", L"Playback endpoint", WS_CHILD | WS_VISIBLE, 16, 16, 130, 24,
                      window, nullptr, nullptr, nullptr);
        endpointCombo = CreateWindowW(L"COMBOBOX", nullptr,
            WS_CHILD | WS_VISIBLE | WS_VSCROLL | CBS_DROPDOWNLIST | CBS_HASSTRINGS,
            150, 12, 690, 240, window, reinterpret_cast<HMENU>(static_cast<INT_PTR>(idEndpoint)), nullptr, nullptr);
        CreateWindowW(L"BUTTON", L"Refresh", WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON,
                      850, 12, 95, 30, window, reinterpret_cast<HMENU>(static_cast<INT_PTR>(idRefresh)), nullptr, nullptr);
        CreateWindowW(L"BUTTON", L"Read store", WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON,
                      16, 52, 130, 32, window, reinterpret_cast<HMENU>(static_cast<INT_PTR>(idRead)), nullptr, nullptr);
        CreateWindowW(L"BUTTON", L"Write disabled profile", WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON,
                      156, 52, 180, 32, window, reinterpret_cast<HMENU>(static_cast<INT_PTR>(idWrite)), nullptr, nullptr);
        outputBox = CreateWindowW(L"EDIT", nullptr,
            WS_CHILD | WS_VISIBLE | WS_BORDER | ES_MULTILINE | ES_READONLY | ES_AUTOVSCROLL | WS_VSCROLL,
            16, 100, 929, 300, window, reinterpret_cast<HMENU>(static_cast<INT_PTR>(idOutput)), nullptr, nullptr);
        SetWindowTextW(outputBox, L"Packaged-capability prototype. It does not install an APO or alter endpoint routing.");
        return 0;
    }
    case WM_SIZE:
        if (endpointCombo) MoveWindow(endpointCombo, 150, 12, std::max(120, LOWORD(lParam) - 260), 240, TRUE);
        if (outputBox) MoveWindow(outputBox, 16, 100, std::max(200, LOWORD(lParam) - 32),
                                  std::max(100, HIWORD(lParam) - 116), TRUE);
        return 0;
    case WM_COMMAND:
        switch (LOWORD(wParam)) {
        case idRefresh: enumerateEndpoints(); return 0;
        case idRead: readProfile(); return 0;
        case idWrite: writeDisabledProfile(); return 0;
        default: break;
        }
        break;
    case WM_DESTROY:
        PostQuitMessage(0);
        return 0;
    default:
        break;
    }
    return DefWindowProcW(window, message, wParam, lParam);
}
}

int WINAPI wWinMain(HINSTANCE instance, HINSTANCE, PWSTR, int show) {
    const HRESULT init = CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);
    if (FAILED(init)) return 1;
    WNDCLASSW klass{};
    klass.lpfnWndProc = windowProc;
    klass.hInstance = instance;
    klass.lpszClassName = L"SoundCurrentApoSettingsPrototype";
    klass.hCursor = LoadCursorW(nullptr, IDC_ARROW);
    klass.hbrBackground = reinterpret_cast<HBRUSH>(COLOR_WINDOW + 1);
    if (!RegisterClassW(&klass)) { CoUninitialize(); return 1; }
    windowHandle = CreateWindowExW(0, klass.lpszClassName,
        L"SoundCurrent APO Settings Prototype", WS_OVERLAPPEDWINDOW,
        CW_USEDEFAULT, CW_USEDEFAULT, 980, 480, nullptr, nullptr, instance, nullptr);
    if (!windowHandle) { CoUninitialize(); return 1; }
    ShowWindow(windowHandle, show);
    UpdateWindow(windowHandle);
    enumerateEndpoints();
    MSG message{};
    while (GetMessageW(&message, nullptr, 0, 0) > 0) {
        TranslateMessage(&message);
        DispatchMessageW(&message);
    }
    CoUninitialize();
    return static_cast<int>(message.wParam);
}
