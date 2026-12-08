# SoundCurrent Studio 1.3.11

## Windows

- A new **Playback source** setting lets SoundCurrent process audio from another app's virtual audio device, so VB-CABLE is no longer the only option. The device must use 48 kHz. It is hidden from the output list while selected, and its system volume is followed.
- Latency no longer builds up over a session on VB-CABLE and other third-party routes. Routes using the SoundCurrent audio driver are unchanged.
- **Automatic** output now prefers real hardware. It no longer sends sound to another app's virtual audio device, even when that device is the Windows default; to use one, choose it under **Output device**.
- Audio setup controls that cannot be used on this computer are hidden.
- Settings can download, verify and install a published update. **Install update** appears only for a release signed with the SoundCurrent release key.

## Linux

- A downloaded update is now detected on Fedora 44 or later (`.fc44` RPM) and Enterprise Linux 10 or later (`.el10` RPM), not only on Debian and Ubuntu. Packages are for x64.

## Windows and Linux

- Settings, `--version` and `--help` show the source commit beside the version.

## Upgrade

Use **Quit**, then install 1.3.11 over the existing application. Settings, setups, and custom profiles are retained. Install this release by hand: in-app installation on Windows starts with updates published after it.
