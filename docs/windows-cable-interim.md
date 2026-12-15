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

## Providing your own endpoint

You are responsible for installing the virtual audio endpoint you use. In passing:
the audio driver that comes with FxSound works as an endpoint once FxSound is
installed. This is how it has been used with SoundCurrent so far:

1. Install FxSound and restart Windows.
2. Start FxSound, select your preferred hardware output in it, then quit the
   FxSound equalizer from the menu on its tray icon.
3. In SoundCurrent, choose the FxSound endpoint as the **Playback source**.

FxSound does not need to be running to keep using the same endpoint; that is how
it is meant to work. To change the hardware output, start FxSound again, select
the new output, and quit it from its tray menu. FxSound starts with Windows once
installed, and it has no setting of its own to stop that. If SoundCurrent starts
with Windows, turn FxSound off in Windows settings (Settings > Apps > Startup)
so the two do not compete.

This manual step goes away once SoundCurrent has its own signed driver, which can
do the work automatically; that depends on the project being able to pay for
driver signing.

## Without any virtual driver

With **Allow a real output as the playback source** turned on, a spare output
(active in Windows, nothing connected, 48 kHz) can serve as the playback source.
At least one other output is needed for the processed sound. The source takes
the previous default output's level in decibels, and returns it on quit.

## Building

Run `scripts/build-windows.ps1 -QtPrefix C:\Qt\6.12.0\msvc2022_64`. No
third-party driver package is downloaded.

Native builds require explicit `-AudioRoute Native -SignedDriverPackage ... -SignedDriverManager ...`; the signing requirements are unchanged.
