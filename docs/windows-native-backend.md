# Native Windows endpoint processing

Status: first implementation gate completed; native device attachment is not yet
available in EQ 0.7.5 / Studio 0.8.4. The Windows installers still use VB-CABLE.

## Implemented prototype

`native/windows` builds a Qt-free COM/APO DLL, local configuration interface,
processing harness and read-only endpoint/trust audit. Both repositories passed
MSVC x64 native tests for COM identity/unload, initialization, float32 stereo format
negotiation, capacity/connection bounds, silent input, aliased buffers, exact bypass,
immediate gain and bounded profiles. Portable tests also exercise shared-DSP parity,
effect tails, mailbox concurrency and no allocation/free in the processing call.
Existing Linux suites passed (EQ 7/7, Studio 9/9, including spinner acceleration).

Coefficient/headroom preparation now runs outside processing, with fixed snapshots
applied between blocks. Studio retains its existing LowPass filter support; this
first APO adapter deliberately accepts only front stereo float32. Studio's full
multichannel graph, microphone routing and UI cross-process control are subsequent
gates, not claimed by this prototype. The local control interface is not an IPC
mechanism. No DLL registration, endpoint association or device changes were performed.

Build: `powershell -File scripts/build-native-apo.ps1` on a VS2022/MSVC x64 machine.
On Linux, build `native/windows` directly to run the portable processor test.
The unregistered DLL has no Qt dependency and is not included in production setup.

## Product requirement

Provide processing on selected physical Windows playback and microphone endpoints
using their installed drivers. Leave Windows default endpoints and communications
roles unchanged. No virtual cable is required for this mode. Attach only to devices
the user explicitly enables; newly connected devices need an explicit enrollment
policy. Expose status, enable/disable, Windows sound settings, and component removal
in the application. Keep the existing cable backend as a separately chosen option.

## Technical route and limits

Use a user-mode system-effect Audio Processing Object (APO). Share the existing
framework-independent C++ DSP and versioned parameter model with both applications;
do not load Qt into the Windows audio-engine process. Prefer endpoint correction
placement where supported; inspect existing OEM effects before selecting placement.
For Windows 11 deployment, implement the CAPX contracts including
`IAudioSystemEffects3` settings and `IAudioProcessingObjectNotifications`; Windows
10 does not expose these APIs. SFX is per stream, MFX is per processing mode, and
EFX is endpoint-wide after the mode mixes on render. Choose and validate the slot
that provides the intended scope, rather than assuming one position fits all.
Do not overwrite manufacturer effects or claim compatibility with every driver.
Exclusive/ASIO, hardware-offloaded and other bypass paths need separate testing and
clear supported-path reporting. WASAPI loopback captures a copy of already rendered
audio: processing and rendering that copy does not replace the original output.

Installation requires an evaluated device association and signed deployment route.
Microsoft documents INF-based installation; generic association with arbitrary
third-party endpoints remains a feasibility gate, not a solved assumption. Preserve
and restore prior endpoint configuration transactionally, including failed installs,
driver upgrades, disable and uninstall. Never disable Windows signature enforcement.

Realtime processing must use bounded/preallocated buffers and validated parameter
snapshots with safe retirement; no GUI, disk access, blocking IPC, allocations or
logging in APOProcess. Control communication must authenticate/authorize the intended
user/session and endpoint, validate lengths and versions, and default to bypass on
invalid/stale state. Quit must release processing ownership and bypass the resident
component; closing the window can retain it. Coordinate EQ/Studio exclusion in this
shared backend, including background processes and multiple Windows sessions.

## Staged acceptance gates

1. Build a separate APO DLL and host harness; verify float formats/channel layouts,
   silence, in-place/out-of-place buffers, bypass, latency/tails and parity with DSP
   reference output. Start with stereo EQ; keep Studio channel layouts explicit.
2. Implement Windows 11 CAPX Settings and Notifications on the APO, with bounded,
   race-safe parameter handoff. Notifications are serialized, but the audio callback
   must remain bounded; settings changes must not perform allocation, blocking work,
   or unbounded retry in APOProcess. CAPX is Windows 11-only; Windows 10 needs a
   separately specified compatibility path.
3. Add the authenticated app-to-APO control path, ownership, metering, immediate
   controls and device-disconnect handling; exercise crash/restart and audio-service
   restart. The local COM interface in the current harness is not that control path.
4. Build and validate an APO package with an explicit SFX/MFX/EFX insertion point.
   MFX is per processing mode; EFX applies at endpoint scope across modes. Inspect
   existing OEM effects and use a reversible, device-specific test package on a full
   independent Windows VM clone. Preserve original VMs and host playback; verify
   rollback and unchanged endpoint IDs/roles. Do not ship test signing.
5. Test real native USB/onboard/Bluetooth devices, OEM effect coexistence, sample-rate
   changes, Windows volume, unsupported bypass paths and driver-update recovery.
6. Ship signed installation/removal with per-device status, diagnostics and repair.
   Cable-free mode is offered only after these gates pass.

The APO path and the existing SoundCurrent virtual audio driver are separate backends.
The latter remains supported and its SYSVAD source, manager, setup and signing workflow
must be preserved. The APO is an optional future path, not a replacement or a license
to remove the virtual driver.

Next implementation task: provide the app-to-APO profile writer and a device-specific
test package with reversible enrollment/rollback, then exercise the complete path on
a full independent VM clone. The read-only trust preflight rejects the present
unsigned DLL; Authenticode trust alone does not establish protected-audio eligibility.
See windows-signing.md.

## Sources checked 2026-10-05

- https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/audio-processing-object-architecture
- https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/implementing-audio-processing-objects
- https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/windows-11-apis-for-audio-processing-objects
- https://learn.microsoft.com/en-us/windows/win32/coreaudio/loopback-recording

The present Linux backend uses PipeWire filter-chain processing, not VB-CABLE.

## CAPX implementation status (2026-11-28)

The APO source now exposes `IAudioSystemEffects3` and
`IAudioProcessingObjectNotifications`. On Windows 11 initialization it opens the
APO-context user property store, reads a versioned `NativeProfile` blob, and queues
matching property-change updates through the existing bounded processor mailbox.
The notification and effects-state paths are serialized behind a non-RT mutex;
`APOProcess` does not take it. The APO opens its user effects property store
read-only: the audio engine consumes settings, while Windows restricts store writes
to administrator clients unless a packaged app has the restricted
`audioDeviceConfiguration` capability. Profile writes therefore need an explicit
privileged control path; the initial desktop prototype will use a one-shot UAC
helper rather than a persistent elevated service. Legacy initialization without a
CAPX endpoint keeps the current test-harness behavior.

Both repositories' APO DLLs, profile writers, and COM harnesses compiled with the
Windows 10.0.26100 SDK using Visual Studio 18 on the `soundcurrent-win11-dev` VM.
The processor and APO COM harness tests passed in both builds. The VM reports
Windows 11 Pro, build 26300. The writer's read-only endpoint enumeration succeeded;
invalid and missing profile inputs were rejected before a property-store write.
This is compile and harness evidence, not proof of CAPX activation through a real
endpoint or on a retail Windows installation. The test did not enroll an APO,
write an endpoint property store, or exercise notification delivery from the audio
service. The Linux processor tests remain a separate check.

Test-only CAPX endpoint assets now exist under
`native/windows/apo-endpoint-prototype/`: an APO component INX, a render-endpoint
extension INX that creates the context store, and scoped install/rollback scripts.
They target only the SoundCurrent virtual endpoint and deliberately do not change
the production driver package. The INFs passed WDK stamping/catalog validation,
were locally signed and installed on a full independent Windows 11 VM clone, and
created the expected endpoint context key. In an interactive packaged-MSIX test,
CAPX user-store read/write/read-back and a silent WASAPI stream passed on that
virtual endpoint. This is not yet evidence for physical endpoints, Store approval,
or measured audio quality; see the endpoint prototype's verification notes.
A one-shot profile-writer CLI prototype exists, but Studio does not invoke it and
its same-user UAC launch flow is not implemented. A separate full-trust MSIX settings prototype declares the restricted
`audioDeviceConfiguration` capability and builds an unsigned package; capability
grant, package activation, and real property-store access remain unverified. Do not
use the local DLL-signing helper to install the APO. The next gate is to connect the
desktop controls through the same-user UAC flow, then test the endpoint package and
settings routes on a full independent VM clone with verified rollback.

### Packaged settings UI endpoint-selection follow-up (2026-11-29)

The packaged UI initially selected Windows' default multimedia endpoint by
friendly name. The clone had multiple render endpoints named `Speakers
(SoundCurrent Audio)`: its default endpoint returned `0x80070490`, while a second
endpoint exposed the SoundCurrent CAPX store. The self-test had selected the latter
by enumeration order, which is why it passed while a manual UI read failed.

The UI now probes each active render endpoint read-only, labels the store status,
shows an endpoint index and full device ID in the detail area, and selects a
store-capable endpoint if the OS default has no SoundCurrent store. It also has
keyboard navigation, `F5` refresh, `Alt+R` read, and `Alt+W` write. The remote UI
Automation provider did not offer an Invoke pattern for its controls; keyboard
access provides a direct user route.

On disposable clone `soundcurrent-native-apo-test-20261128`, the updated locally
signed MSIX selected endpoint 5,
`{0.0.0.00000000}.{773df710-78eb-431b-9df9-131e245f81d7}`. `Alt+R` opened the CAPX
store and reported profile v1, zero bands, disabled, and 0.0 dB post gain. The
earlier packaged self-test wrote and verified that disabled profile. SoundCurrent
Studio 1.3.9 was installed app-only in the same clone and launched concurrently
with the settings UI. This verifies UI access and side-by-side launch in the VM;
it does not prove that Studio's current production route uses the native APO, or
that physical devices, Windows Store approval, and audible processing behave
correctly. No physical host was changed.
