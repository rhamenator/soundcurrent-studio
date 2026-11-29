# SoundCurrent virtual APO endpoint prototype

This test-only package connects the existing SoundCurrent APO to the **SoundCurrent Audio** virtual render endpoint and creates the matching Windows 11 CAPX property-store context. The standalone MSIX does not install an APO; this package supplies the endpoint-side driver registration that the earlier settings-only prototype lacked.

The package is for an independent Windows test VM only. It changes that VM by installing a virtual audio driver and APO, and may require a reboot and Windows test-signing. It must not be installed on the user's everyday Windows machine. It does not target or edit physical endpoints. It leaves the production virtual driver source and installer unchanged.

## Package contents and behavior

- `SoundCurrentApoComponent.inx` installs `soundcurrent-native-apo.dll` as an AudioProcessingObject component and registers its COM class and Audio Engine interface.
- `SoundCurrentApoEndpointExtension.inx` associates that component with the SoundCurrent virtual render endpoint. It links the APO through the render interface and creates the CAPX `User` store under the shared SoundCurrent context GUID.
- The profile value itself is not seeded by the INF. The test MSIX can write a disabled, flat profile after installation; successful read-back then proves package capability access and that the running APO has a store to consume.

The component is a stream effect, so it runs in the render stream. No microphone/capture endpoint is associated. The test driver package is based on the repository's MS-PL SYSVAD adaptation; follow its provenance and license notices when producing binaries.

## Required build and VM test

Use a full independent disposable Windows VM clone with the Windows SDK and WDK installed. Build the APO DLL and SoundCurrent virtual driver from the repository using the pinned reproduction instructions. Stage the two INX files with the built APO DLL and the virtual endpoint package, resolve the INX files to architecture-specific INF files using the WDK build tooling, then sign the complete driver packages with a temporary test certificate inside the clone. `sign-test-packages.ps1` signs the APO DLL, generates the two catalogs, signs and verifies those catalogs, and exports only the public certificate. Import only the public certificate into the clone's test trust stores and enable test-signing only in that clone. Never copy a private test key into this repository.

Install the Studio native virtual driver first so the clone has exactly one
`Root\SOUNDCURRENTVAD` endpoint. After the component and extension INFs and
their catalogs are signed and trusted in the clone, install the association from
an elevated PowerShell prompt:

```powershell
.\install-test-association.ps1 `
  -ApoComponentInf C:\artifacts\SoundCurrentApoComponent.inf `
  -EndpointExtensionInf C:\artifacts\SoundCurrentApoEndpointExtension.inf `
  -StatePath C:\ProgramData\SoundCurrent\ApoPrototype\installed-packages.json `
  -ConfirmDisposableVm
```

The script refuses Windows 10, non-QEMU/KVM machines, missing or duplicate
virtual endpoints, missing catalogs, and calls without the explicit test-VM
switch. It stages the component, applies the endpoint extension, and records
only the exact OEM INF names it installed. Remove only those packages later by
using `remove-test-association.ps1` with the same state path and switch. This
uninstaller leaves the base virtual endpoint driver installed.

To sign already WDK-resolved INF files and the APO DLL inside the VM:

```powershell
.\sign-test-packages.ps1 `
  -UnsignedPackageDirectory C:\artifacts\apo-unsigned `
  -OutputDirectory C:\artifacts\apo-signed `
  -CertificateThumbprint $cert.Thumbprint `
  -SignToolPath 'C:\Program Files (x86)\Windows Kits\10\bin\10.0.26100.0\x64\signtool.exe' `
  -Inf2CatPath 'C:\Program Files (x86)\Windows Kits\10\bin\10.0.26100.0\x86\Inf2Cat.exe'
```

The unsigned package directory must contain both generated `.inf` files and
`soundcurrent-native-apo.dll`. The signing helper does not enable test-signing,
import trust, or install anything.

Install the virtual endpoint first, then the APO component/extension, reboot if Windows requests it, install and launch the packaged settings prototype, and select **SoundCurrent Audio**. `Read store` should open the SoundCurrent context without `0x80070490`; `Write disabled profile` should commit a blob; another `Read store` should report profile v1, zero bands, and `enabled=no`. Then open a short audio stream to the virtual endpoint to make Windows instantiate the APO and verify that the stream runs. If any install or activation step fails, capture the HRESULT and SetupAPI log, then remove the exact APO extension/component from the clone before removing its virtual endpoint driver.

Do not use `devcon`/registry edits to force an APO onto an endpoint. Do not change a default playback device during this test. The cloned virtual endpoint is an isolated test target; it is not a claim that the APO can be attached to arbitrary physical devices without a vendor extension INF.

## Current verification status

On the disposable Windows 11 QEMU/KVM clone, both package INFs passed StampInf,
Inf2Cat reported no errors or warnings, and SignTool verified the APO DLL and
both catalog memberships. The extension installed on `ROOT\MEDIA\0001`
(`SoundCurrent Audio`), and Windows created the expected context key in that
endpoint's `FxProperties` registry store.

The installed MSIX was activated in the clone's interactive user session. Its
restricted-capability process opened the SoundCurrent user property store,
wrote a disabled flat profile, read it back byte-for-byte, and started/stopped a
silent WASAPI render stream. This validates that path on this disposable Windows
11 clone only; it does not prove Store approval, physical-endpoint compatibility,
or processing quality. An earlier direct launch from the build directory had no
MSIX identity and returned `0x80070490`; that was not a valid capability test.
The Linux native processor test passed separately and does not validate Windows
CAPX. A normal app-broker activation did start the settings process but did not
produce a visible window in this VM session, so the Read/Write button flow still
needs a separate UI-launch check.

## References

- [Windows 11 APIs for Audio Processing Objects: CAPX contexts and INF entries](https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/windows-11-apis-for-audio-processing-objects)
- [Implementing Audio Processing Objects: componentized APO installation](https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/implementing-audio-processing-objects)
