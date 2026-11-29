# SPDX-License-Identifier: GPL-3.0-only
[CmdletBinding()]
param(
    [string]$BuildDirectory = (Join-Path $PSScriptRoot 'build'),
    [string]$OutputDirectory = (Join-Path $PSScriptRoot 'out')
)
$ErrorActionPreference = 'Stop'

$makeAppxPath = (Get-Command MakeAppx.exe -ErrorAction SilentlyContinue).Source
if (!$makeAppxPath) {
    $sdkRoot = Join-Path ${env:ProgramFiles(x86)} 'Windows Kits\10\bin'
    $sdkVersions = Get-ChildItem $sdkRoot -Directory -ErrorAction SilentlyContinue |
        Sort-Object { try { [version]$_.Name } catch { [version]'0.0' } } -Descending
    foreach ($sdkVersion in $sdkVersions) {
        $candidate = Join-Path $sdkVersion.FullName 'x64\MakeAppx.exe'
        if (Test-Path -LiteralPath $candidate) {
            $makeAppxPath = $candidate
            break
        }
    }
}
if (!$makeAppxPath) { throw 'MakeAppx.exe was not found. Install the Windows 10/11 SDK.' }
$exe = Join-Path $BuildDirectory 'Release\SoundCurrentApoSettings.exe'
if (!(Test-Path -LiteralPath $exe)) { throw "Build the Release app first: $exe" }

$stage = Join-Path $OutputDirectory 'package'
$package = Join-Path $OutputDirectory 'SoundCurrent-ApoSettingsPrototype.msix'
if (Test-Path $stage) { Remove-Item -LiteralPath $stage -Recurse -Force }
New-Item -ItemType Directory -Force $stage | Out-Null
Copy-Item -LiteralPath $exe -Destination $stage
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'Package.appxmanifest') `
    -Destination (Join-Path $stage 'AppxManifest.xml')
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'Assets') -Destination $stage -Recurse
New-Item -ItemType Directory -Force $OutputDirectory | Out-Null
& $makeAppxPath pack /d $stage /p $package /o
if ($LASTEXITCODE -ne 0) { throw "MakeAppx failed with exit code $LASTEXITCODE." }
Write-Output "Created unsigned package: $package"
Write-Output 'This script does not sign or install the package.'
