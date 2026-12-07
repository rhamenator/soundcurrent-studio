# SPDX-License-Identifier: GPL-3.0-only
# Installs only the packaged CAPX settings UI and its dedicated preview trust.
# This script does not install drivers, change audio endpoints, or set TESTSIGNING.
#Requires -RunAsAdministrator
$ErrorActionPreference = 'Stop'

$packagePath = Join-Path $PSScriptRoot 'SoundCurrent-ApoSettingsPrototype-0.1.0.0-x64.msix'
$certificatePath = Join-Path $PSScriptRoot 'SoundCurrent-APO-Preview-Test-Certificate.cer'
$expectedThumbprint = '35C8DE63F493C55692E8C282023DE7F7A73A666D'
$expectedSubject = 'CN=SoundCurrent Development'
$packageName = 'Rhamenator.SoundCurrentApoSettingsPrototype'
$stateDirectory = Join-Path $env:ProgramData 'SoundCurrent\APOPreview'
$statePath = Join-Path $stateDirectory 'install-state.json'

if (!(Test-Path -LiteralPath $packagePath)) { throw "Package not found: $packagePath" }
if (!(Test-Path -LiteralPath $certificatePath)) { throw "Test certificate not found: $certificatePath" }
$certificate = [System.Security.Cryptography.X509Certificates.X509Certificate2]::new($certificatePath)
if ($certificate.Subject -ne $expectedSubject -or $certificate.Thumbprint -ne $expectedThumbprint) {
    throw 'The package certificate does not match the expected SoundCurrent preview signer.'
}
if ($certificate.NotAfter -lt (Get-Date)) { throw 'The preview certificate has expired.' }

$currentSid = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value
$trustedPath = "Cert:\LocalMachine\TrustedPeople\$expectedThumbprint"
$certificateWasTrusted = Test-Path -LiteralPath $trustedPath
$packageWasInstalled = [bool](Get-AppxPackage -Name $packageName -ErrorAction SilentlyContinue)
$firstInstalledUtc = [DateTime]::UtcNow.ToString('o')
if (Test-Path -LiteralPath $statePath) {
    $previous = Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json
    if ($previous.schema -ne 1 -or $previous.packageName -ne $packageName -or
        $previous.certificateThumbprint -ne $expectedThumbprint -or $previous.userSid -ne $currentSid) {
        throw "Existing install journal does not match this user/package. Inspect before retrying: $statePath"
    }
    $certificateWasTrusted = [bool]$previous.certificateWasTrustedBeforeInstall
    $packageWasInstalled = [bool]$previous.packageWasInstalledBeforeInstall
    if ($previous.firstInstalledUtc) { $firstInstalledUtc = $previous.firstInstalledUtc }
}

New-Item -ItemType Directory -Path $stateDirectory -Force | Out-Null
$state = [ordered]@{
    schema = 1
    packageName = $packageName
    packageFullName = $null
    userSid = $currentSid
    certificateThumbprint = $expectedThumbprint
    certificateWasTrustedBeforeInstall = $certificateWasTrusted
    packageWasInstalledBeforeInstall = $packageWasInstalled
    firstInstalledUtc = $firstInstalledUtc
    lastInstallAttemptUtc = [DateTime]::UtcNow.ToString('o')
    status = 'installing'
}
$state | ConvertTo-Json | Set-Content -LiteralPath $statePath -Encoding UTF8
$importedTrustThisRun = $false
$installedThisRun = $false
try {
    if (!(Test-Path -LiteralPath $trustedPath)) {
        Import-Certificate -FilePath $certificatePath -CertStoreLocation Cert:\LocalMachine\TrustedPeople | Out-Null
        $importedTrustThisRun = $true
    }

    Add-AppxPackage -Path $packagePath -ErrorAction Stop
    $installed = Get-AppxPackage -Name $packageName -ErrorAction SilentlyContinue
    if (!$installed) { throw 'Windows reported success, but the preview package is not registered for this user.' }
    $installedThisRun = !$packageWasInstalled
    $state.packageFullName = $installed.PackageFullName
    $state.status = 'installed'
    $state.installedUtc = [DateTime]::UtcNow.ToString('o')
    $state | ConvertTo-Json | Set-Content -LiteralPath $statePath -Encoding UTF8
} catch {
    $failure = $_
    try {
        if ($installedThisRun) {
            Get-AppxPackage -Name $packageName -ErrorAction SilentlyContinue |
                Remove-AppxPackage -ErrorAction Stop
        }
        if ($importedTrustThisRun -and (Test-Path -LiteralPath $trustedPath)) {
            Remove-Item -LiteralPath $trustedPath -Force -ErrorAction Stop
        }
        Remove-Item -LiteralPath $statePath -Force -ErrorAction SilentlyContinue
    } catch {
        $state.status = 'install-failed-cleanup-required'
        $state.failure = $failure.Exception.Message
        $state.cleanupFailure = $_.Exception.Message
        $state | ConvertTo-Json | Set-Content -LiteralPath $statePath -Encoding UTF8
        throw "Install failed and rollback was incomplete. Preserve $statePath. Original: $($failure.Exception.Message); rollback: $($_.Exception.Message)"
    }
    throw $failure
}

Write-Host 'SoundCurrent APO Settings Prototype was installed for this user.' -ForegroundColor Green
Write-Host "Install journal: $statePath"
Write-Host 'This preview installs only the MSIX and its Trusted People certificate. It does not install an APO driver, modify endpoints, or change TESTSIGNING.'
