# SPDX-License-Identifier: GPL-3.0-only
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$UnsignedPackageDirectory,
    [Parameter(Mandatory = $true)][string]$OutputDirectory,
    [Parameter(Mandatory = $true)][ValidatePattern('^[A-Fa-f0-9]{40}$')][string]$CertificateThumbprint,
    [ValidateSet('CurrentUser', 'LocalMachine')][string]$CertificateStore = 'CurrentUser',
    [Parameter(Mandatory = $true)][string]$SignToolPath,
    [Parameter(Mandatory = $true)][string]$Inf2CatPath
)
$ErrorActionPreference = 'Stop'
if (Test-Path -LiteralPath $OutputDirectory) { throw 'Choose a new, empty output directory.' }
$UnsignedPackageDirectory = (Resolve-Path -LiteralPath $UnsignedPackageDirectory).Path
$SignToolPath = (Resolve-Path -LiteralPath $SignToolPath).Path
$Inf2CatPath = (Resolve-Path -LiteralPath $Inf2CatPath).Path
$certificate = Get-Item -LiteralPath "Cert:\$CertificateStore\My\$CertificateThumbprint"
if (!$certificate.HasPrivateKey) { throw 'The selected local test certificate has no private key.' }
$required = @('SoundCurrentApoComponent.inf','SoundCurrentApoEndpointExtension.inf','soundcurrent-native-apo.dll')
foreach ($file in $required) {
    if (!(Test-Path -LiteralPath (Join-Path $UnsignedPackageDirectory $file) -PathType Leaf)) {
        throw "Required test package file is missing: $file"
    }
}
foreach ($catalog in @('SoundCurrentApoComponent.cat','SoundCurrentApoEndpointExtension.cat')) {
    if (Test-Path -LiteralPath (Join-Path $UnsignedPackageDirectory $catalog)) {
        throw "Remove or use a clean source package; stale catalog found: $catalog"
    }
}
New-Item -ItemType Directory -Path $OutputDirectory | Out-Null
$OutputDirectory = (Resolve-Path -LiteralPath $OutputDirectory).Path
foreach ($file in $required) { Copy-Item -LiteralPath (Join-Path $UnsignedPackageDirectory $file) -Destination $OutputDirectory }
$dll = Join-Path $OutputDirectory 'soundcurrent-native-apo.dll'
$catArguments = @('sign','/v','/fd','SHA256')
if ($CertificateStore -eq 'LocalMachine') { $catArguments += '/sm' }
$catArguments += @('/s','My','/sha1',$CertificateThumbprint,$dll)
& $SignToolPath @catArguments
if ($LASTEXITCODE -ne 0) { throw 'APO DLL signing failed.' }
& $Inf2CatPath "/driver:$OutputDirectory" '/os:10_NI_X64,10_GE_X64' '/uselocaltime'
if ($LASTEXITCODE -ne 0) { throw 'Inf2Cat rejected the component/extension package.' }
foreach ($catalog in @('SoundCurrentApoComponent.cat','SoundCurrentApoEndpointExtension.cat')) {
    $path = Join-Path $OutputDirectory $catalog
    if (!(Test-Path -LiteralPath $path)) { throw "Inf2Cat did not generate expected catalog $catalog." }
    $signArguments = @('sign','/v','/fd','SHA256')
    if ($CertificateStore -eq 'LocalMachine') { $signArguments += '/sm' }
    $signArguments += @('/s','My','/sha1',$CertificateThumbprint,$path)
    & $SignToolPath @signArguments
    if ($LASTEXITCODE -ne 0) { throw "Catalog signing failed: $catalog" }
}
foreach ($entry in @(
    @{ Cat='SoundCurrentApoComponent.cat'; File='SoundCurrentApoComponent.inf' },
    @{ Cat='SoundCurrentApoComponent.cat'; File='soundcurrent-native-apo.dll' },
    @{ Cat='SoundCurrentApoEndpointExtension.cat'; File='SoundCurrentApoEndpointExtension.inf' }
)) {
    & $SignToolPath verify /pa /v /c (Join-Path $OutputDirectory $entry.Cat) (Join-Path $OutputDirectory $entry.File)
    if ($LASTEXITCODE -ne 0) { throw "Catalog verification failed for $($entry.File)." }
}
Export-Certificate -Cert $certificate -FilePath (Join-Path $OutputDirectory 'public-test-certificate.cer') | Out-Null
Get-ChildItem -LiteralPath $OutputDirectory -File | Get-FileHash -Algorithm SHA256 |
    Select-Object @{n='File';e={Split-Path $_.Path -Leaf}},Hash |
    ConvertTo-Json | Set-Content -LiteralPath (Join-Path $OutputDirectory 'sha256.json') -Encoding UTF8
Write-Output "Signed test-only APO packages created at $OutputDirectory."
Write-Output 'This script does not import certificate trust, enable test-signing, install a driver, or modify an endpoint.'
