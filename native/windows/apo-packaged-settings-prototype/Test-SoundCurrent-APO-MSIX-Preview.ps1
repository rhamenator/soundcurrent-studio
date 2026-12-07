# SPDX-License-Identifier: GPL-3.0-only
# Read-only inventory for the SoundCurrent packaged APO settings preview.
#Requires -RunAsAdministrator
$ErrorActionPreference = 'Stop'
$packageName = 'Rhamenator.SoundCurrentApoSettingsPrototype'
$thumbprint = '35C8DE63F493C55692E8C282023DE7F7A73A666D'
$subject = 'CN=SoundCurrent Development'
$statePath = Join-Path $env:ProgramData 'SoundCurrent\APOPreview\install-state.json'
$dataRoot = Join-Path $env:LOCALAPPDATA 'Packages'

Write-Host '=== SoundCurrent APO Settings Prototype audit (read-only) ==='
Write-Host "Package: $packageName"
$packages = @(Get-AppxPackage -AllUsers -Name $packageName -ErrorAction SilentlyContinue)
if ($packages.Count) { $packages | Select-Object Name, PackageFullName, PackageUserInformation | Format-List }
else { Write-Host 'Package: not registered for any user' }

$certPath = "Cert:\LocalMachine\TrustedPeople\$thumbprint"
$cert = Get-Item -LiteralPath $certPath -ErrorAction SilentlyContinue
if ($cert) { Write-Host "Preview TrustedPeople cert: present; subject=$($cert.Subject); subjectMatches=$($cert.Subject -eq $subject)" }
else { Write-Host 'Preview TrustedPeople cert: absent' }

if (Test-Path -LiteralPath $statePath) { Write-Host "Install journal: present ($statePath)" }
else { Write-Host 'Install journal: absent (expected for the original preview installer)' }
if (Test-Path -LiteralPath $dataRoot) {
    $dataDirs = @(Get-ChildItem -LiteralPath $dataRoot -Directory -Filter "$packageName*" -ErrorAction SilentlyContinue)
    if ($dataDirs.Count) { Write-Host 'Current-user app data directories:'; $dataDirs | Select-Object -ExpandProperty FullName }
    else { Write-Host 'Current-user app data: absent' }
}

Write-Host 'Matching SoundCurrent driver packages (inventory only; not proof the preview installed them):'
$drivers = @(Get-WindowsDriver -Online -All -ErrorAction SilentlyContinue | Where-Object {
    $_.ProviderName -match 'SoundCurrent|Rhamenator' -or $_.OriginalFileName -match 'SoundCurrent|Rhamenator'
})
if ($drivers.Count) { $drivers | Select-Object Driver, OriginalFileName, ProviderName, ClassName, Date, Version | Format-Table -AutoSize }
else { Write-Host 'No driver package with a matching provider/source name found.' }

Write-Host 'TESTSIGNING boot option (read-only):'
$bcd = & bcdedit.exe /enum '{current}' 2>&1
$bcd | Select-String -Pattern 'testsigning|nointegritychecks' | ForEach-Object { $_.Line }
if (!($bcd | Select-String -Pattern 'testsigning|nointegritychecks')) { Write-Host 'No matching boot option shown for the current loader.' }

Write-Host 'This audit does not inspect or alter other certificates, devices, or driver packages.'
