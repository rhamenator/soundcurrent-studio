# SPDX-License-Identifier: GPL-3.0-only
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$StatePath,
    [switch]$ConfirmDisposableVm
)
$ErrorActionPreference = 'Stop'
if (!$ConfirmDisposableVm) { throw 'Refusing to remove audio drivers without -ConfirmDisposableVm.' }
$identity = [Security.Principal.WindowsIdentity]::GetCurrent()
$principal = [Security.Principal.WindowsPrincipal]::new($identity)
if (!$principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    throw 'Run this test-only uninstaller from an elevated PowerShell prompt.'
}
$machine = Get-CimInstance Win32_ComputerSystem
if (($machine.Manufacturer + ' ' + $machine.Model) -notmatch 'QEMU|KVM') {
    throw 'This test package may only be removed from a disposable QEMU/KVM VM.'
}
$state = Get-Content -LiteralPath $StatePath -Raw | ConvertFrom-Json
if ($state.schema -ne 1 -or !$state.testOnly -or
    $state.componentOemInf -notmatch '^oem\d+\.inf$' -or
    $state.extensionOemInf -notmatch '^oem\d+\.inf$' -or
    $state.endpointInstanceId -notlike 'ROOT\MEDIA\*') {
    throw 'Rollback journal is not a valid SoundCurrent disposable-endpoint record.'
}
$deviceOutput = @(& pnputil.exe /enum-devices /instanceid $state.endpointInstanceId /drivers 2>&1 | ForEach-Object { [string]$_ })
if ($LASTEXITCODE -ne 0 -or ($deviceOutput -join "`n") -notmatch '(?i)Root\\SOUNDCURRENTVAD') {
    throw 'The recorded endpoint identity no longer matches; refusing broad Driver Store removal.'
}
$driverStore = @(& pnputil.exe /enum-drivers 2>&1 | ForEach-Object { [string]$_ }) -join "`n"
$oemPackages = @(
    $state.extensionOemInf,
    $state.updatedExtensionOemInf,
    $state.componentOemInf,
    $state.updatedComponentOemInf
) | Where-Object { $_ -match '^oem\d+\.inf$' } | Select-Object -Unique
foreach ($oemInf in $oemPackages) {
    if ($driverStore -notmatch "(?im)^Published Name:\s*$([regex]::Escape($oemInf))\s*$") { continue }
    & pnputil.exe /delete-driver $oemInf /uninstall
    if ($LASTEXITCODE -ne 0) { throw "Could not remove $oemInf (pnputil $LASTEXITCODE); preserve the journal and review Device Manager." }
}
Remove-Item -LiteralPath $StatePath
Write-Output 'Removed the SoundCurrent APO endpoint association and APO component. The base virtual endpoint remains installed.'
