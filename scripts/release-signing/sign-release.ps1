#Requires -Version 7.3
# SPDX-License-Identifier: GPL-3.0-only
<#
.SYNOPSIS
Signs a published release's SHA256SUMS with the offline release key and uploads SHA256SUMS.sig.

.DESCRIPTION
Run on your own PC after the release workflow has published a release. The script:
  1. downloads the release's SHA256SUMS and checks every listed asset against the
     SHA-256 digest GitHub recorded when the asset was uploaded;
  2. shows the tag's commit and the checksums, and asks before signing;
  3. signs SHA256SUMS with your encrypted key (you type the passphrase), checks the
     signature against the public key pinned in src/release_signing_key.h, and
  4. uploads SHA256SUMS.sig to the release (unless -NoUpload).
The apps only offer an in-app install for releases that carry a valid SHA256SUMS.sig.

.EXAMPLE
pwsh scripts/release-signing/sign-release.ps1 -Tag v1.3.11
pwsh scripts/release-signing/sign-release.ps1 -Tag v1.3.9 -Repository rhamenator/soundcurrent-eq
#>
param(
    [Parameter(Mandatory)][string]$Tag,
    # owner/name on GitHub; defaults to this checkout's repository.
    [string]$Repository,
    [string]$KeyPath = (Join-Path $HOME 'SoundCurrent-Release-Key' 'release-signing-key.pem'),
    # Write SHA256SUMS.sig to the current folder instead of uploading it.
    [switch]$NoUpload
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
$root = (Resolve-Path (Join-Path $PSScriptRoot '..' '..')).Path

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) { throw 'The GitHub CLI (gh) is required.' }
if (-not (Test-Path -LiteralPath $KeyPath)) { throw "No release key at $KeyPath. Create one with new-release-key.ps1, or pass -KeyPath." }
if (-not $Repository) {
    Push-Location $root
    try { $Repository = gh repo view --json nameWithOwner -q .nameWithOwner } finally { Pop-Location }
    if ($LASTEXITCODE -ne 0 -or -not $Repository) { throw 'Could not tell which GitHub repository this is. Pass -Repository owner/name.' }
}

$header = Get-Content -LiteralPath (Join-Path $root 'src' 'release_signing_key.h') -Raw
if ($header -notmatch 'releaseSigningKey\[\] = "([^"]+)";') { throw 'src/release_signing_key.h pins no key yet. Run new-release-key.ps1 first.' }
$pinned = $Matches[1]

# The REST API reports each asset's digest even where an older gh's "release view" does not.
$release = gh api "repos/$Repository/releases/tags/$Tag" | ConvertFrom-Json
if ($LASTEXITCODE -ne 0) { throw "Release $Tag was not found in $Repository (drafts must be published first)." }
if ($release.draft) { throw "Release $Tag is still a draft. Publish it first." }
$commit = gh api "repos/$Repository/commits/$Tag" -q .sha
if ($LASTEXITCODE -ne 0) { throw "Could not read the commit for $Tag." }

$work = Join-Path ([System.IO.Path]::GetTempPath()) ("sc-sign-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $work | Out-Null
try {
    gh release download $Tag --repo $Repository --pattern SHA256SUMS --dir $work
    if ($LASTEXITCODE -ne 0) { throw "Release $Tag has no SHA256SUMS asset." }
    $sumsPath = Join-Path $work 'SHA256SUMS'
    $sums = [System.IO.File]::ReadAllBytes($sumsPath)

    # Every listed file must exist in the release with the same digest GitHub recorded.
    $digests = @{}
    foreach ($asset in $release.assets) {
        if ($asset.PSObject.Properties['digest'] -and "$($asset.digest)" -like 'sha256:*') { $digests[$asset.name] = "$($asset.digest)".Substring(7) }
    }
    $listed = @{}
    foreach ($line in (Get-Content -LiteralPath $sumsPath)) {
        if (-not $line.Trim()) { continue }
        if ($line -notmatch '^([0-9a-f]{64}) [ *](.+)$') { throw "Unexpected SHA256SUMS line: $line" }
        $hash, $name = $Matches[1], $Matches[2]
        if ($listed.ContainsKey($name) -and $listed[$name] -ne $hash) { throw "SHA256SUMS lists two different checksums for $name." }
        $listed[$name] = $hash
        if (-not $digests.ContainsKey($name)) { throw "$name is listed in SHA256SUMS but GitHub has no digest for it in this release." }
        if ($digests[$name] -ne $hash) { throw "$name does not match GitHub's digest. Do not sign this release." }
    }
    $installers = @($release.assets | Where-Object { $_.name -like '*-setup.exe' })
    foreach ($installer in $installers) {
        if (-not $listed.ContainsKey($installer.name)) { throw "$($installer.name) is not listed in SHA256SUMS." }
    }

    Write-Host "Repository: $Repository"
    Write-Host "Release:    $Tag (commit $commit)"
    Write-Host ''
    # Matching digests only show the files weren't changed after upload. Whether the
    # build itself is trustworthy depends on the run that made it: show who started what.
    Write-Host 'Workflow runs for this commit:'
    $runs = @(gh api "repos/$Repository/actions/runs?head_sha=$commit&per_page=30" -q '.workflow_runs[] | "  \(.created_at)  \(.name)  [\(.event) by \(.triggering_actor.login // .actor.login)]  \(.conclusion // .status)"')
    if ($LASTEXITCODE -ne 0) { throw 'Could not list the workflow runs for this commit.' }
    if ($runs.Count) { $runs | Write-Host } else { Write-Host '  (none found)' }
    Write-Host ''
    Get-Content -LiteralPath $sumsPath | Write-Host
    Write-Host ''
    Write-Host "All $($listed.Count) listed files match the digests GitHub recorded at upload."
    Write-Host 'Sign only if you started this release and the runs above look right.'
    if ((Read-Host 'Sign this SHA256SUMS with the release key? (y/N)') -notmatch '^(y|yes)$') { Write-Host 'Not signed.'; return }

    $passphrase = ConvertFrom-SecureString (Read-Host 'Release key passphrase' -AsSecureString) -AsPlainText
    $key = [System.Security.Cryptography.ECDsa]::Create()
    try {
        $key.ImportFromEncryptedPem((Get-Content -LiteralPath $KeyPath -Raw), $passphrase)
        $point = $key.ExportParameters($false).Q
        if ([Convert]::ToBase64String([byte[]]($point.X + $point.Y)) -ne $pinned) {
            throw 'This key does not match the public key pinned in src/release_signing_key.h.'
        }
        $signature = $key.SignData($sums, [System.Security.Cryptography.HashAlgorithmName]::SHA256)
        if ($signature.Length -ne 64 -or -not $key.VerifyData($sums, $signature, [System.Security.Cryptography.HashAlgorithmName]::SHA256)) {
            throw 'The new signature did not verify.'
        }
    } finally {
        $key.Dispose()
    }

    $out = if ($NoUpload) { Join-Path (Get-Location) 'SHA256SUMS.sig' } else { Join-Path $work 'SHA256SUMS.sig' }
    [System.IO.File]::WriteAllText($out, [Convert]::ToBase64String($signature) + "`n")
    if ($NoUpload) { Write-Host "Wrote $out"; return }
    gh release upload $Tag $out --repo $Repository --clobber
    if ($LASTEXITCODE -ne 0) { throw 'Uploading SHA256SUMS.sig failed.' }
    Write-Host "Signed $Tag in $Repository and uploaded SHA256SUMS.sig."
} finally {
    Remove-Item -LiteralPath $work -Recurse -Force -ErrorAction SilentlyContinue
}
