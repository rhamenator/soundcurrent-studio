# SPDX-License-Identifier: GPL-3.0-only
[CmdletBinding()]
param(
    [switch]$CreateCertificate,
    [switch]$TrustCurrentUser,
    [switch]$RemoveTrust,
    [switch]$RemoveCertificate,
    [switch]$Help,
    [switch]$Pause,
    [string]$SignPath,
    [string]$VerifyPath,
    [string]$Thumbprint
)

$ErrorActionPreference = 'Stop'
$script:StorePath = Join-Path $env:APPDATA 'SoundCurrent\local-apo-signing.json'
$script:Subject = 'CN=SoundCurrent Local APO Development'

function Show-Help {
    @'
SoundCurrent local APO signing helper (development only)

  -CreateCertificate  Create a non-exportable code-signing certificate in the
                      current user's certificate store.
  -SignPath <path>    Sign only soundcurrent-native-apo.dll with that certificate.
  -VerifyPath <path>  Report the Authenticode signature status for that DLL.
  -TrustCurrentUser   After an explicit TRUST confirmation, trust its public
                      certificate for this Windows user only.
  -RemoveTrust        Remove this certificate from this user's Root and
                      TrustedPublisher stores after a REMOVE confirmation.
  -RemoveCertificate  Remove its trust and private-key certificate after a
                      DELETE confirmation.

This helper does not sign or install the SYSVAD kernel driver, create or sign an
INF/CAT package, enroll an endpoint, change BCD/test-signing or Secure Boot, or
make a production-trusted signature. A locally trusted certificate is for
isolated development and does not replace Microsoft/WHQL signing or prove that
Windows Audio will load the APO. The existing SoundCurrent virtual audio driver
has a separate build and signing workflow and is not changed by this helper.
'@ | Write-Output
}

function Get-LocalCertificate {
    if ($Thumbprint) { $requested = ($Thumbprint -replace '\s', '').ToUpperInvariant() }
    elseif (Test-Path -LiteralPath $script:StorePath) {
        $settings = Get-Content -Raw -LiteralPath $script:StorePath | ConvertFrom-Json
        $requested = ([string]$settings.thumbprint -replace '\s', '').ToUpperInvariant()
    } else { $requested = '' }
    if (!$requested) { throw 'No local APO certificate is selected. Run with -CreateCertificate first.' }
    $cert = Get-Item -LiteralPath "Cert:\CurrentUser\My\$requested" -ErrorAction SilentlyContinue
    if (!$cert -or $cert.Subject -ne $script:Subject -or !$cert.HasPrivateKey) {
        throw 'The selected local APO certificate or its private key is missing.'
    }
    $codeSigningOid = '1.3.6.1.5.5.7.3.3'
    if (-not ($cert.EnhancedKeyUsageList | Where-Object { $_.ObjectId.Value -eq $codeSigningOid })) {
        throw 'The selected certificate is not a code-signing certificate.'
    }
    return $cert
}

function Assert-ApoDll([string]$Path) {
    if (!$Path) { throw 'Supply a DLL path.' }
    $item = Get-Item -LiteralPath $Path -ErrorAction Stop
    if ($item.PSIsContainer -or $item.Name -ine 'soundcurrent-native-apo.dll') {
        throw 'This helper operates only on a file named soundcurrent-native-apo.dll. It never signs driver packages.'
    }
    return $item.FullName
}

$operations = @($CreateCertificate.IsPresent, $TrustCurrentUser.IsPresent,
    $RemoveTrust.IsPresent, $RemoveCertificate.IsPresent,
    ($null -ne $SignPath -and $SignPath -ne ''),
    ($null -ne $VerifyPath -and $VerifyPath -ne ''), $Help.IsPresent).Where({ $_ }).Count
if ($operations -ne 1) {
    Show-Help
    if ($operations -eq 0) {
        if ($Pause) { [void](Read-Host 'Press Enter to close') }
        return
    }
    throw 'Choose exactly one operation.'
}

if ($Help) {
    Show-Help
    if ($Pause) { [void](Read-Host 'Press Enter to close') }
    return
}

if ($CreateCertificate) {
    $existing = Get-ChildItem Cert:\CurrentUser\My | Where-Object { $_.Subject -eq $script:Subject -and $_.HasPrivateKey } | Sort-Object NotAfter -Descending | Select-Object -First 1
    if (!$existing) {
        $existing = New-SelfSignedCertificate -Type CodeSigningCert -Subject $script:Subject `
            -CertStoreLocation Cert:\CurrentUser\My -KeyAlgorithm RSA -KeyLength 3072 `
            -HashAlgorithm SHA256 -KeyExportPolicy NonExportable -NotAfter (Get-Date).AddYears(3)
    }
    $parent = Split-Path -Parent $script:StorePath
    New-Item -ItemType Directory -Path $parent -Force | Out-Null
    @{ schema = 1; thumbprint = $existing.Thumbprint; createdUtc = $existing.NotBefore.ToUniversalTime().ToString('o') } |
        ConvertTo-Json | Set-Content -LiteralPath $script:StorePath -Encoding UTF8
    Write-Output "Created or selected local APO development certificate $($existing.Thumbprint). Its private key is non-exportable and stays in this Windows user profile."
    Write-Output 'The certificate is not trusted yet. Use -TrustCurrentUser only in a disposable development environment.'
    return
}

if ($SignPath) {
    $file = Assert-ApoDll $SignPath
    $cert = Get-LocalCertificate
    $result = Set-AuthenticodeSignature -FilePath $file -Certificate $cert -HashAlgorithm SHA256
    if ($result.Status -notin @('Valid', 'UnknownError')) {
        throw "Local signing failed: $($result.Status) $($result.StatusMessage)"
    }
    Write-Output "Signed $file with local development certificate $($cert.Thumbprint). Authenticode status: $($result.Status)."
    Write-Output 'If Windows does not trust this user certificate, use -TrustCurrentUser in an isolated test account and re-run -VerifyPath.'
    return
}

if ($VerifyPath) {
    $file = Assert-ApoDll $VerifyPath
    $result = Get-AuthenticodeSignature -FilePath $file
    Write-Output "File: $file"
    Write-Output "Status: $($result.Status)"
    if ($result.SignerCertificate) {
        Write-Output "Signer: $($result.SignerCertificate.Subject)"
        Write-Output "Thumbprint: $($result.SignerCertificate.Thumbprint)"
    }
    Write-Output $result.StatusMessage
    if ($result.Status -ne 'Valid') { $global:LASTEXITCODE = 2; return }
    return
}

if ($TrustCurrentUser) {
    $cert = Get-LocalCertificate
    $answer = Read-Host "Trust $($cert.Thumbprint) in this Windows user's Root and TrustedPublisher stores? Type TRUST to continue"
    if ($answer -cne 'TRUST') { throw 'Trust operation cancelled.' }
    $public = Join-Path ([IO.Path]::GetTempPath()) ("soundcurrent-local-apo-{0}.cer" -f [guid]::NewGuid())
    try {
        Export-Certificate -Cert $cert -FilePath $public -Type CERT | Out-Null
        Import-Certificate -FilePath $public -CertStoreLocation Cert:\CurrentUser\Root | Out-Null
        Import-Certificate -FilePath $public -CertStoreLocation Cert:\CurrentUser\TrustedPublisher | Out-Null
    } finally { Remove-Item -LiteralPath $public -Force -ErrorAction SilentlyContinue }
    Write-Output 'The local certificate is trusted for this Windows user only. This does not enable driver loading or bypass Windows security policy.'
    return
}

if ($RemoveTrust -or $RemoveCertificate) {
    $cert = Get-LocalCertificate
    $verb = if ($RemoveCertificate) { 'DELETE' } else { 'REMOVE' }
    $removeScope = if ($RemoveCertificate) { ' and private key' } else { '' }
    $answer = Read-Host "Remove this local certificate's trust$removeScope? Type $verb $($cert.Thumbprint) to continue"
    if ($answer -cne "$verb $($cert.Thumbprint)") { throw 'Removal cancelled.' }
    foreach ($store in @('Root', 'TrustedPublisher')) {
        Remove-Item -LiteralPath "Cert:\CurrentUser\$store\$($cert.Thumbprint)" -Force -ErrorAction SilentlyContinue
    }
    if ($RemoveCertificate) {
        Remove-Item -LiteralPath "Cert:\CurrentUser\My\$($cert.Thumbprint)" -Force
        Remove-Item -LiteralPath $script:StorePath -Force -ErrorAction SilentlyContinue
    }
    Write-Output 'Selected local APO certificate trust was removed.'
}
