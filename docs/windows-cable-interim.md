# Interim Windows audio route

SoundCurrent needs a virtual audio endpoint to route your playback. The Windows
installer does not include, download, install, configure or remove one. Native
driver source and its separate installer remain preserved; see the
[native bookmark](windows-native-driver-bookmark.md).

> [!WARNING]
> Do **not** install VB-CABLE for SoundCurrent on Windows. It has caused severe
> Windows 11 freezes that could only be fixed by reinstalling Windows. See
> "Manually remove VB-CABLE on Windows" in the README if it is already installed.

## User experience

- If no virtual audio endpoint is found, the app says so in its status line and
  once in a dialog at start-up.
- Choose physical speakers or headphones inside SoundCurrent Studio. Output selection,
  automatic switching, gain, On/Off, crash recovery and app exclusion use the
  existing WASAPI implementation.
- An existing VB-CABLE installation is still recognised and used. It is not
  modified.
- Upgrading from an older version deletes the VB-CABLE package, scripts and
  shortcuts that version placed in the application folder and Start menu. The
  driver itself, if installed, is left alone.

## Without any virtual driver

With **Allow a real output as the playback source** turned on, a spare output
(active in Windows, nothing connected, 48 kHz) can serve as the playback source.
At least one other output is needed for the processed sound. The source takes
the previous default output's level in decibels, and returns it on quit.

## Building

Run `scripts/build-windows.ps1 -QtPrefix C:\Qt\6.12.0\msvc2022_64`. No
third-party driver package is downloaded.

Native builds require explicit `-AudioRoute Native -SignedDriverPackage ... -SignedDriverManager ...`; the signing requirements are unchanged.
