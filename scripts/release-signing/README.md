# Release signing

On Windows, SoundCurrent offers **Install update** only for releases whose
`SHA256SUMS` file is signed with the maintainer's offline release key. The private
key never goes on GitHub, so someone who took over the GitHub account or the
release workflow couldn't publish an update the app would install on their own:
it still takes your signature.

Your signature is your approval, so only sign a release you started yourself. The
signing script checks that the files match what GitHub recorded at upload and
lists the workflow runs for the tag's commit. It can't tell whether the build
itself was tampered with, because the builds aren't reproducible. If a run, an
actor or a commit looks unfamiliar, don't sign.

The key is ECDSA P-256. The app checks it with Windows' built-in cryptography
(BCrypt), and the scripts here use PowerShell 7.3 or later, so no extra tools are
needed.

## One-time setup

1. Create the key and pin its public half in both apps:

   ```powershell
   pwsh scripts/release-signing/new-release-key.ps1 -Repositories E:\E-work-current\soundcurrent-studio, E:\E-work-current\soundcurrent-eq
   ```

   You type a passphrase of at least 12 characters. The encrypted private key is
   written to `SoundCurrent-Release-Key/release-signing-key.pem` in your home folder.
   It doesn't need an administrator window. The scripts also run with PowerShell on
   Linux (with `gh` signed in for signing); there the key file is readable only by you.

2. Back up that `.pem` file somewhere off this PC, such as a USB stick. Keep the
   passphrase somewhere separate, such as a password manager. If you lose either,
   apps already installed can't verify new releases, and users have to install the
   next version by hand.

3. Commit `src/release_signing_key.h` in each repository. Builds made from then on
   check for the signature.

## For every release

After the release workflow has published the release:

```powershell
pwsh scripts/release-signing/sign-release.ps1 -Tag v1.3.11
```

Run it from each repository, or pass `-Repository rhamenator/soundcurrent-eq`. The
script:

1. Checks every file in `SHA256SUMS` against the digest GitHub recorded when the file
   was uploaded.
2. Shows the tag's commit, the workflow runs for that commit (who started them and
   how), and the checksums.
3. Asks before signing.
4. Uploads `SHA256SUMS.sig`.

Until a release is signed, the apps still find it, but they point people to
**Open release downloads** instead of installing it themselves.

## What the app checks before it runs an installer

- The release belongs to `rhamenator/<app>`, and the installer has the exact
  expected file name.
- Downloads come only from that release, and redirects go only to GitHub's own
  servers, over HTTPS.
- `SHA256SUMS.sig` is a valid signature of `SHA256SUMS` by the pinned key.
- The installer's size and SHA-256 match `SHA256SUMS` and GitHub's recorded digest.
- If the installer carries an Authenticode signature, that signature is valid.
- The checksum is checked again just before the installer starts.
