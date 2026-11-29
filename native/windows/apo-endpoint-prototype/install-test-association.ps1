# SPDX-License-Identifier: GPL-3.0-only
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$ApoComponentInf,
    [Parameter(Mandatory = $true)][string]$EndpointExtensionInf,
    [Parameter(Mandatory = $true)][string]$StatePath,
    [switch]$ConfirmDisposableVm
)
$ErrorActionPreference = 'Stop'

function Assert-Admin {
    $identity = [Security.Principal.WindowsIdentity]::GetCurrent()
    $principal = [Security.Principal.WindowsPrincipal]::new($identity)
    if (!$principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
        throw 'Run this test-only installer from an elevated PowerShell prompt.'
    }
}

function Get-SoundCurrentTestEndpoint {
    @(Get-CimInstance Win32_PnPEntity | Where-Object {
        @($_.HardwareID) -contains 'Root\SOUNDCURRENTVAD' -and
        $_.PNPDeviceID -like 'ROOT\MEDIA\*'
    })
}

function Install-TestPackage([string]$InfPath, [switch]$Install) {
    $arguments = @('/add-driver', $InfPath)
    if ($Install) { $arguments += '/install' }
    $output = @(& pnputil.exe @arguments 2>&1 | ForEach-Object { [string]$_ })
    $exitCode = $LASTEXITCODE
    $text = $output -join "`n"
    $match = [regex]::Match($text, '(?im)^\s*Published Name:\s*(oem\d+\.inf)\s*$')
    if ($exitCode -ne 0) { throw "pnputil failed for $InfPath ($exitCode): $text" }
    if (!$match.Success -or $text -notmatch '(?i)Driver package added successfully') {
        throw "pnputil did not report a newly added package for $InfPath; refusing to guess an OEM INF. Output: $text"
    }
    [pscustomobject]@{ PublishedInf = $match.Groups[1].Value; Output = $text }
}

if (!$ConfirmDisposableVm) { throw 'Refusing to alter audio drivers without -ConfirmDisposableVm.' }
Assert-Admin
$os = Get-CimInstance Win32_OperatingSystem
if ([int]$os.BuildNumber -lt 22000) { throw 'The CAPX test package requires Windows 11 build 22000 or newer.' }
$machine = Get-CimInstance Win32_ComputerSystem
if (($machine.Manufacturer + ' ' + $machine.Model) -notmatch 'QEMU|KVM') {
    throw 'This test package is restricted to the disposable QEMU/KVM VM; no device changes were made.'
}
if (Test-Path -LiteralPath $StatePath) { throw "State file already exists; inspect the prior install before retrying: $StatePath" }
$ApoComponentInf = (Resolve-Path -LiteralPath $ApoComponentInf).Path
$EndpointExtensionInf = (Resolve-Path -LiteralPath $EndpointExtensionInf).Path
foreach ($inf in @($ApoComponentInf, $EndpointExtensionInf)) {
    $cat = [IO.Path]::ChangeExtension($inf, '.cat')
    if (!(Test-Path -LiteralPath $cat)) { throw "Driver catalog is missing next to $inf" }
}
$endpoint = @(Get-SoundCurrentTestEndpoint)
if ($endpoint.Count -ne 1 -or $endpoint[0].ConfigManagerErrorCode -ne 0) {
    throw 'Expected exactly one healthy Root\SOUNDCURRENTVAD virtual endpoint. Install SoundCurrent Studio’s native test driver first.'
}

$componentOem = @()
$extensionOem = @()
$addedComponent = $false
$addedExtension = $false
try {
    $componentResult = Install-TestPackage $ApoComponentInf -Install
    $componentOem = @($componentResult.PublishedInf)
    $addedComponent = $true

    $extensionResult = Install-TestPackage $EndpointExtensionInf -Install
    $extensionOem = @($extensionResult.PublishedInf)
    $addedExtension = $true

    $state = [ordered]@{
        schema = 1
        testOnly = $true
        endpointInstanceId = $endpoint[0].PNPDeviceID
        componentOemInf = $componentOem[0]
        extensionOemInf = $extensionOem[0]
        installedUtc = [DateTime]::UtcNow.ToString('o')
    }
    $parent = Split-Path -Parent $StatePath
    if ($parent) { New-Item -ItemType Directory -Force -Path $parent | Out-Null }
    $state | ConvertTo-Json | Set-Content -LiteralPath $StatePath -Encoding UTF8
    Write-Output "Installed the SoundCurrent APO association on $($endpoint[0].PNPDeviceID)."
    Write-Output "Rollback state: $StatePath"
    Write-Output 'Now install/launch the signed SoundCurrent APO settings MSIX, select SoundCurrent Audio, and use Read store / Write disabled profile / Read store.'
} catch {
    # Do not delete a package if we cannot prove which OEM INF this run added.
    if ($addedExtension) { & pnputil.exe /delete-driver $extensionOem[0] /uninstall }
    if ($addedComponent) { & pnputil.exe /delete-driver $componentOem[0] /uninstall }
    throw
}
