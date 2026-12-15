# SoundCurrent Studio 1.3.21

## Windows

- Setup no longer contains VB-CABLE. The package, its setup scripts and helper, the "VB-CABLE settings" Start menu shortcut and the removal step in the uninstaller are gone, and nothing is downloaded from VB-Audio. VB-CABLE has caused Windows 11 freezes that required reinstalling Windows; do not install it.
- Updating removes the VB-CABLE files and shortcuts that an earlier version placed in the application folder and Start menu.
- A driver that is already installed is not changed or removed. To remove it, follow "Manually remove VB-CABLE on Windows" in the README.
- Versions before 1.3.21 include the VB-CABLE package. Use this version instead.

## Also in this version

- Slider knobs are narrower and longer, so they are no longer cut off at the sides.
- When the output in use is unplugged, Automatic returns to the most recently plugged-in or used device that is still connected, not simply the first one listed.
- Choosing a band on the response graph scrolls the band sliders to it.
- A **Donate** button at the top, at the bottom of Settings and in the tray menu opens the project's one-time support page.
- Windows: the app keeps a small routing log in `%LOCALAPPDATA%\SoundCurrent\soundcurrent-studio\routing.log` (device names and routing state, never sent anywhere). If a newly plugged USB device is not followed, that file shows what the app saw.

## Upgrade

On Windows, once this release is signed, **Settings** offers **Install update**. You can also use **Quit**, then install 1.3.21 over the existing application. Settings, setups and custom profiles are retained.
