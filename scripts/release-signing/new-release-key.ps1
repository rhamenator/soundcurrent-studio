#Requires -Version 7.3
# SPDX-License-Identifier: GPL-3.0-only
<#
.SYNOPSIS
Creates the offline release-signing key (ECDSA P-256) and pins its public half in the apps.

.DESCRIPTION
Run once, on your own PC. The private key is written to -KeyPath, encrypted with a
passphrase you type (AES-256, PBKDF2-SHA256). It is never uploaded anywhere: keep it off
GitHub and back it up (for example on a USB stick), with the passphrase stored separately.

The public key is written into src/release_signing_key.h of every repository given in
-Repositories, so builds made from those sources accept updates signed with this key.
Commit that header change in each repository.

.EXAMPLE
pwsh scripts/release-signing/new-release-key.ps1 -Repositories E:\E-work-current\soundcurrent-studio, E:\E-work-current\soundcurrent-eq
#>
param(
    [string]$KeyPath = (Join-Path $HOME 'SoundCurrent-Release-Key' 'release-signing-key.pem'),
    [string[]]$Repositories = @((Resolve-Path (Join-Path $PSScriptRoot '..' '..')).Path),
    # Replace a public key that is already pinned. Apps built with the old key will
    # then refuse updates signed with the new one until they are reinstalled by hand.
    [switch]$ReplacePinnedKey
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
# "pwsh script.ps1 -Repositories A, B" passes one string "A,B"; accept both forms.
$Repositories = @($Repositories | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })

if (Test-Path -LiteralPath $KeyPath) {
    throw "A key already exists at $KeyPath. It was not replaced. Move it away first only if you really mean to make a new key."
}
$headers = foreach ($repository in $Repositories) {
    $header = Join-Path $repository 'src' 'release_signing_key.h'
    if (-not (Test-Path -LiteralPath $header)) { throw "Not a SoundCurrent repository (no src/release_signing_key.h): $repository" }
    $text = Get-Content -LiteralPath $header -Raw
    if ($text -notmatch 'releaseSigningKey\[\] = "([^"]*)";') { throw "Unexpected format in $header" }
    if ($Matches[1] -and -not $ReplacePinnedKey) {
        throw "$header already pins a release key. Use -ReplacePinnedKey only if that key is lost."
    }
    $header
}

$first = Read-Host 'Passphrase for the new release key' -AsSecureString
$second = Read-Host 'Repeat the passphrase' -AsSecureString
$passphrase = ConvertFrom-SecureString $first -AsPlainText
if ($passphrase -cne (ConvertFrom-SecureString $second -AsPlainText)) { throw 'The passphrases differ. Nothing was created.' }
if ($passphrase.Length -lt 12) { throw 'Use a passphrase of at least 12 characters. Nothing was created.' }

$key = [System.Security.Cryptography.ECDsa]::Create([System.Security.Cryptography.ECCurve+NamedCurves]::nistP256)
try {
    $pbe = [System.Security.Cryptography.PbeParameters]::new(
        [System.Security.Cryptography.PbeEncryptionAlgorithm]::Aes256Cbc,
        [System.Security.Cryptography.HashAlgorithmName]::SHA256, 600000)
    $pem = $key.ExportEncryptedPkcs8PrivateKeyPem($passphrase, $pbe)
    $point = $key.ExportParameters($false).Q
    $public = [Convert]::ToBase64String([byte[]]($point.X + $point.Y))
} finally {
    $key.Dispose()
}

$folder = New-Item -ItemType Directory -Force -Path (Split-Path -Parent $KeyPath)
if (-not $IsWindows) {
    # Keep the (encrypted) key readable by its owner only.
    [System.IO.File]::SetUnixFileMode($folder.FullName, [System.IO.UnixFileMode]'UserRead, UserWrite, UserExecute')
    $stream = [System.IO.File]::Open($KeyPath, [System.IO.FileStreamOptions]@{
        Mode = 'CreateNew'; Access = 'Write'; UnixCreateMode = [System.IO.UnixFileMode]'UserRead, UserWrite' })
    $stream.Dispose()
}
[System.IO.File]::WriteAllText($KeyPath, $pem)
[System.IO.File]::WriteAllText([System.IO.Path]::ChangeExtension($KeyPath, '.pub.txt'), "$public`n")

foreach ($header in $headers) {
    $text = Get-Content -LiteralPath $header -Raw
    $text = [regex]::Replace($text, 'releaseSigningKey\[\] = "[^"]*";', "releaseSigningKey[] = `"$public`";")
    [System.IO.File]::WriteAllText($header, $text)
    Write-Host "Pinned the public key in $header"
}

Write-Host ''
Write-Host "Private key (encrypted): $KeyPath"
Write-Host "Public key: $public"
Write-Host ''
Write-Host 'Next:'
Write-Host '  1. Back up the private key file somewhere off this PC, and keep the passphrase separately.'
Write-Host '  2. Commit src/release_signing_key.h in each repository.'
Write-Host '  3. After each release is published, sign it with scripts/release-signing/sign-release.ps1.'
