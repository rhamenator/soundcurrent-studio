# SPDX-License-Identifier: GPL-3.0-only
# Removes only the packaged settings prototype and its dedicated preview trust.
# It does not remove drivers, change audio endpoints, or change TESTSIGNING.
#Requires -RunAsAdministrator
[CmdletBinding(SupportsShouldProcess = $true, ConfirmImpact = 'High')]
param()

$ErrorActionPreference = 'Stop'
$packageName = 'Rhamenator.SoundCurrentApoSettingsPrototype'
$thumbprint = '35C8DE63F493C55692E8C282023DE7F7A73A666D'
$subject = 'CN=SoundCurrent Development'
$stateDirectory = Join-Path $env:ProgramData 'SoundCurrent\APOPreview'
$statePath = Join-Path $stateDirectory 'install-state.json'
$dataRoot = Join-Path $env:LOCALAPPDATA 'Packages'

$running = Get-Process -Name 'SoundCurrentApoSettingsPrototype' -ErrorAction SilentlyContinue
if ($running) {
    throw 'Close SoundCurrent APO Settings Prototype, then run this uninstaller again. No changes were made.'
}

$packages = @(Get-AppxPackage -AllUsers -Name $packageName -ErrorAction SilentlyContinue)
$certPath = "Cert:\LocalMachine\TrustedPeople\$thumbprint"
$cert = Get-Item -LiteralPath $certPath -ErrorAction SilentlyContinue
if ($cert -and $cert.Subject -ne $subject) {
    throw "A certificate with the expected thumbprint has an unexpected subject. No changes were made."
}

if ($packages.Count -eq 0 -and !$cert -and !(Test-Path -LiteralPath $statePath)) {
    Write-Host 'No SoundCurrent preview package, preview trust, or install journal was found.'
    exit 0
}

foreach ($package in $packages) {
    $target = "AppX package $($package.PackageFullName) (all registered users)"
    if ($PSCmdlet.ShouldProcess($target, 'Remove')) {
        Remove-AppxPackage -Package $package.PackageFullName -AllUsers -ErrorAction Stop
    }
}

if (!$WhatIfPreference) {
    $remainingPackages = @(Get-AppxPackage -AllUsers -Name $packageName -ErrorAction SilentlyContinue)
    if ($remainingPackages.Count -gt 0) {
        throw 'The package is still registered for at least one user. Certificate and app-data cleanup were skipped.'
    }
}

if ($cert) {
    $target = "LocalMachine\TrustedPeople certificate $thumbprint ($subject)"
    if ($PSCmdlet.ShouldProcess($target, 'Remove exact preview certificate')) {
        Remove-Item -LiteralPath $certPath -Force -ErrorAction Stop
    }
}

if (Test-Path -LiteralPath $dataRoot) {
    $dataDirs = @(Get-ChildItem -LiteralPath $dataRoot -Directory -Filter "$packageName*" -ErrorAction SilentlyContinue)
    foreach ($dir in $dataDirs) {
        $target = "Current-user package data $($dir.FullName)"
        if ($PSCmdlet.ShouldProcess($target, 'Remove')) {
            Remove-Item -LiteralPath $dir.FullName -Recurse -Force -ErrorAction Stop
        }
    }
}

# The new installer writes this journal; its absence is normal for the earlier preview.
if (Test-Path -LiteralPath $statePath) {
    if ($PSCmdlet.ShouldProcess($statePath, 'Remove install journal')) {
        Remove-Item -LiteralPath $statePath -Force -ErrorAction Stop
    }
    if ((Test-Path -LiteralPath $statePath) -and !$WhatIfPreference) {
        throw "Install journal remains: $statePath"
    }
}

# `-WhatIf` lists planned actions and makes no changes.
if ($WhatIfPreference) {
    Write-Host 'WhatIf complete: no changes were made.'
    exit 0
}

# Verify all cleanup targets after the actions above. WhatIf deliberately skips this claim.
$remainingPackages = @(Get-AppxPackage -AllUsers -Name $packageName -ErrorAction SilentlyContinue)
$remainingCert = Test-Path -LiteralPath $certPath
$remainingData = if (Test-Path -LiteralPath $dataRoot) {
    @(Get-ChildItem -LiteralPath $dataRoot -Directory -Filter "$packageName*" -ErrorAction SilentlyContinue).Count -gt 0
} else { $false }
if ($remainingPackages.Count -or $remainingCert -or $remainingData -or (Test-Path -LiteralPath $statePath)) {
    throw 'Cleanup is incomplete. Run Test-SoundCurrent-APO-MSIX-Preview.ps1 and inspect its report.'
}
Write-Host 'Verified: the SoundCurrent preview package, its exact Trusted People certificate, current-user package data, and install journal are absent.' -ForegroundColor Green

Write-Host 'No driver package, audio endpoint, certificate in another store, or TESTSIGNING boot setting was changed.'
