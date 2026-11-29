# Packaged CAPX settings prototype

This isolated Windows desktop package prototype explores writing SoundCurrent APO
settings through the Windows 11 CAPX effects property store with the restricted
`audioDeviceConfiguration` package capability. It is a possible alternative to
launching a one-shot elevated profile writer.

The prototype has a small Win32 UI that lists active render endpoints, attempts to
read the SoundCurrent profile blob, and can write a known **disabled, flat** profile
to the SoundCurrent property key. The sample profile leaves APO processing bypassed.
The MSIX itself never installs an APO, registers a COM class, changes default
devices, or edits device/driver registry keys. For an isolated test only, see the
separate [virtual APO endpoint package](../apo-endpoint-prototype/README.md). That
package applies to the SoundCurrent virtual playback endpoint; it is not part of the
production installer and has not completed Windows VM validation yet.

## Capability and distribution constraints

- The package manifest declares
  `<rescap:Capability Name="audioDeviceConfiguration" />`. Microsoft documents
  this capability for packaged HSA and Win32 applications to access audio effects
  property stores.
- The APO Settings Framework begins with Windows 11 build 22000. This prototype
  declares Windows 11 as its minimum. It does not establish Windows 10 support.
- The manifest can declare the restricted capability, but this prototype has not
  verified whether Windows grants it to a locally signed sideloaded package or
  requires an approved publisher/Store route for the target scenario. Installing
  an MSIX also requires a package signed by a certificate trusted on the test
  machine. This prototype deliberately does not create, trust, or install a
  signing certificate.
- Store submission with `audioDeviceConfiguration` requires detailed justification
  and close review. Microsoft's current APO documentation says the app must qualify
  as a Hardware Support App (HSA); Microsoft's capability guidance says approval is
  rarely granted because the capability can affect system audio performance. A
  general SoundCurrent UI should not assume Store approval. Validate the product's
  HSA eligibility with Microsoft before choosing this route for release.
- This is a full-trust Win32 MSIX proof of concept, not a UWP app. Microsoft documents
  the settings interface for Win32 applications when the capability is declared in
  the package manifest. Package identity and the declared capability are required;
  merely compiling the EXE or launching it unpackaged does not test capability access.
- CAPX contexts and property stores are created by the endpoint's APO/driver
  installation. The manifest capability does not install or associate the APO, and
  does not create a missing property store.
- Do not ship the test app, manifest capability, or test package as a production
  feature until the API access, Windows edition/build support, Store policy, and
  signed endpoint package have all been independently verified.

## Build and make an unsigned MSIX

Run from a Visual Studio Developer PowerShell with the Windows 11 SDK installed:

```powershell
cmake -S . -B build -G 'Visual Studio 18 2026' -A x64
cmake --build build --config Release
./package-msix.ps1
```

Use `Visual Studio 17 2022` if that is the installed generator. The script stages
the EXE, manifest, and placeholder icons under `out/package`, then creates
`out/SoundCurrent-ApoSettingsPrototype.msix` with MakeAppx. The package is unsigned.
The manifest's publisher is a development placeholder; a package can only be
installed when its publisher identity matches a signing certificate trusted by the
test machine. No signing or installation command is included here.

## Safe test sequence

1. Use a full independent Windows VM clone. Do not test property writes on a user's
   main Windows system.
2. Confirm the exact Windows edition and build and that the SoundCurrent APO package
   has created this endpoint's context store.
3. Install only a separately reviewed, signed test MSIX in that clone. If the
   restricted capability is denied or the property store is absent, record the
   HRESULT and stop; do not change endpoint registry values manually.
4. Verify endpoint enumeration, store read, disabled-profile write, commit, and
   read-back. Confirm audio remains bypassed and device/default-role configuration
   is unchanged.
5. Remove the prototype package and test APO package using their documented package
   removal path, then verify the endpoint returns to its pre-test state.

The Win32 target and unsigned MSIX packaging script have been built successfully
with the Windows SDK. The package has not been signed or installed. In particular,
package activation, restricted-capability grant behavior for a locally signed
full-trust MSIX, and real CAPX property-store reads/writes remain unverified.

## Microsoft references

- [Windows 11 APIs for Audio Processing Objects: Settings Framework and restricted capability](https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/windows-11-apis-for-audio-processing-objects)
- [App capability declarations: restricted capabilities and package identity](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/app-capability-declarations)
- [IAudioSystemEffectsPropertyStore](https://learn.microsoft.com/en-us/windows/win32/api/mmdeviceapi/nn-mmdeviceapi-iaudiosystemeffectspropertystore)
- [OpenUserPropertyStore](https://learn.microsoft.com/en-us/windows/win32/api/mmdeviceapi/nf-mmdeviceapi-iaudiosystemeffectspropertystore-openuserpropertystore)
- [MSIX on Windows 10 and Windows 11](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/msix-windows10-windows11)
