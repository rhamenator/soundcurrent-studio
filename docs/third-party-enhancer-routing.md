# Third-party enhancer Windows routing comparison

Checked 2026-10-06 against a third-party audio enhancer's published repositories
and routing guide.

That enhancer publishes a Windows virtual audio driver based on Microsoft's virtual
sample. It routes system playback through its own endpoint and sends processed
audio to the app-selected physical endpoint using that endpoint's hardware driver.
Its guide says Windows output selection can revert to its endpoint while
processing is active. It is therefore not evidence of cable-free processing directly
attached to a native endpoint. A SoundCurrent virtual driver could integrate setup,
device selection and removal more neatly than a separate VB-CABLE installation,
but would retain the extra endpoint and still require a signing/deployment route.

Decision: retain the native APO direction requested by the owner. Incorporate the
useful integrated-management behavior: chosen-device status, direct sound settings,
explicit enable/disable and removal/rollback. Do not change default endpoints or
silently enroll every device. A third-party virtual backend is a possible separately
chosen future route, not a replacement for the native-driver requirement.

That project's driver identifies AGPL-3.0 and a Microsoft sample license, and its
application identifies AGPL-3.0. No source was imported. Reuse would require a
separate license review; open publication is not unrestricted permission to copy
or relicense code into these GPL-3.0-only projects.
