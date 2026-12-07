# Updates and profile navigation

Install a newer package over the existing installation; no uninstall is required.
Save your work, choose **Quit** (closing the window can leave processing running),
install, then reopen. Settings and custom profiles remain in the user configuration.

Settings offers update reminders, preview-release selection, manual checking, and a
configurable download folder. Release checks use HTTPS GitHub metadata; they never
automatically download or execute an installer. Private Studio releases require
GitHub access in your browser. Local matching installers are detected independently.
On Linux the x64 package matching the distribution is detected: `.deb` on Debian
and Ubuntu, `.fc44` RPM on Fedora 44 or later, and `.el10` RPM on Enterprise Linux
10 or later.
A running app checks every 30 seconds for an installed-binary change and reminds you
to Quit and reopen.

The speaker selector filters by **Manufacturer** and **Type**. Browsing filters does
not apply correction. An active or restored selection remains visible outside the
filters. The equipment library also filters speaker/microphone/amplifier kind and
family, and exposes editable subtype and active/passive metadata. Unknown types stay
explicitly unclassified. Editing a published profile saves a custom copy.

Settings shows the installed version followed by the short source commit, as does
`--version`, so builds with the same version number can be told apart. A build made
without Git information shows the version alone.
