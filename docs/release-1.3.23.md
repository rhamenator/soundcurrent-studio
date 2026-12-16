# SoundCurrent Studio 1.3.23

## Windows

- **An installed audio driver is used when you have not chosen one.** Before, the app said to install a driver even though one was there. It now uses it, says which in the status line, and you can change it under **Playback source**. The install message appears only when there is no usable driver. Speakers and other real outputs are never picked this way. If you have more than one virtual audio device, check that the one named is the one you want.
- **A problem with the audio route no longer switches Studio to Offline.** Studio now does that only when the setup itself cannot play, such as more channels than the output device has.

## Upgrade

On Windows, once this release is signed, **Settings** offers **Install update**. You can also use **Quit**, then install 1.3.23 over the existing application. Settings, setups and custom profiles are retained.
