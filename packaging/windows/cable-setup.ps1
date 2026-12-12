# SPDX-License-Identifier: GPL-3.0-only
param([switch]$Check, [switch]$Install, [switch]$Remove, [switch]$SilentRemoval, [switch]$Settings,
      [switch]$Quiet, [switch]$Silent, [switch]$ConfigureVolume, [int]$RequestingProcessId = 0,
      [ValidateSet('eq','studio')][string]$App = 'studio', [string]$Language = '')
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
# Match the app's UTF-8 QProcess output decoder, including Windows PowerShell 5.1.
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
$OutputEncoding = [Console]::OutputEncoding
$localization = Join-Path $PSScriptRoot 'setup-localization.ps1'
if (Test-Path -LiteralPath $localization) { . $localization }
else {
    function Get-SCSetupText([string]$Source, [string]$Language = '', [string]$Application = '') { return $Source }
    function Format-SCSetupText([string]$Source, [string[]]$Values, [string]$Language = '', [string]$Application = '') {
        # Older/missing payload fallback: format owned English templates once.
        $replacement = {param($match) return [string]$Values[[int]$match.Value.Substring(1) - 1]}.GetNewClosure()
        return [regex]::Replace($Source,'%[1-9][0-9]*',[Text.RegularExpressions.MatchEvaluator]$replacement)
    }
}
function Notice([string]$Text) {
    Write-Output $Text
    if (!$Quiet -and !$Silent) {
        Add-Type -AssemblyName System.Windows.Forms
        [void][System.Windows.Forms.MessageBox]::Show($Text,(Get-SCSetupText 'Audio driver setup' -Language $Language -Application ('soundcurrent-' + $App)))
    }
}
function Present {
    # Match the primary VB-CABLE hardware ID, never other VB-Audio products.
    return @(Get-CimInstance Win32_PnPEntity | Where-Object {
        $_.HardwareID -contains 'VBAudioVACWDM' -or $_.HardwareID -contains 'ROOT\VBAudioVACWDM'
    }).Count -gt 0
}
function Ready {
    $probe = Join-Path $PSScriptRoot 'soundcurrent-cable-setup-guard.exe'
    if (!(Test-Path -LiteralPath $probe)) { throw (Get-SCSetupText 'The audio readiness helper is missing. Repair the SoundCurrent installation.' -Language $Language -Application ('soundcurrent-' + $App)) }
    & $probe --check-ready
    return $LASTEXITCODE -eq 0
}
# Fixed-purpose native helper owns the 64-bit machine write and elevation.
# A silent operation never requests UAC or starts the vendor installer.
function Configure-CableVolume {
    $guard = Join-Path $PSScriptRoot 'soundcurrent-cable-setup-guard.exe'
    if (!(Test-Path -LiteralPath $guard)) { throw (Get-SCSetupText 'The audio readiness helper is missing. Repair the SoundCurrent installation.' -Language $Language -Application ('soundcurrent-' + $App)) }
    & $guard $(if ($Silent) { '--configure-volume-unattended' } else { '--configure-volume' })
    $code = $LASTEXITCODE
    if ($code -eq 0) { return 0 }
    if ($code -eq 3010) {
        Notice (Get-SCSetupText 'Audio driver setup completed. Restart Windows before using SoundCurrent.' -Language $Language -Application ('soundcurrent-' + $App)) | Out-Host
        return 3010
    }
    Notice (Format-SCSetupText 'VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.' -Values @([string]$code) -Language $Language -Application ('soundcurrent-' + $App)) | Out-Host
    return $code
}
# A shared per-user boot marker prevents either app from treating newly
# installed cable endpoints as ready before the required Windows restart.
$rebootKey = 'HKCU:\Software\SoundCurrent\VBCable'
function BootStamp { return (Get-CimInstance Win32_OperatingSystem).LastBootUpTime.ToUniversalTime().Ticks.ToString() }
function NeedsReboot {
    $guard = Join-Path $PSScriptRoot 'soundcurrent-cable-setup-guard.exe'
    if (Test-Path -LiteralPath $guard) {
        & $guard --check-volume
        if ($LASTEXITCODE -eq 3010) { return $true }
    }
    $stamp = (Get-ItemProperty -LiteralPath $rebootKey -Name InstalledDuringBoot -ErrorAction SilentlyContinue).InstalledDuringBoot
    if (!$stamp) { return $false }
    if ($stamp -eq (BootStamp)) { return $true }
    Remove-ItemProperty -LiteralPath $rebootKey -Name InstalledDuringBoot -ErrorAction SilentlyContinue
    return $false
}
function MarkReboot {
    New-Item -Path $rebootKey -Force | Out-Null
    Set-ItemProperty -LiteralPath $rebootKey -Name InstalledDuringBoot -Value (BootStamp)
}
function RunningClients {
    @(Get-Process -Name 'soundcurrent-eq','soundcurrent-studio','soundcurrent-route-guardian' -ErrorAction SilentlyContinue |
        Where-Object { $_.Id -ne $RequestingProcessId })
}
function QuitMessage($Clients) {
    $names = @($Clients | ForEach-Object {
        if ($_.Name -eq 'soundcurrent-eq') { 'SoundCurrent EQ' }
        elseif ($_.Name -eq 'soundcurrent-studio') { 'SoundCurrent Studio' }
        else { Get-SCSetupText 'Audio recovery helper' -Language $Language -Application ('soundcurrent-' + $App) }
    } | Select-Object -Unique)
    $joiner = Get-SCSetupText ' and ' -Language $Language -Application ('soundcurrent-' + $App)
    return (Format-SCSetupText 'Quit the following before changing VB-CABLE: %1.' -Values @(($names -join $joiner)) -Language $Language -Application ('soundcurrent-' + $App))
}
try {
    if (@($Check,$Install,$Remove,$Settings,$ConfigureVolume).Where({$_}).Count -ne 1) { throw (Get-SCSetupText 'Choose one audio setup action.' -Language $Language -Application ('soundcurrent-' + $App)) }
    # SoundCurrent never installs or repairs a third-party audio driver. An existing, working cable can still be configured.
    if ($Install -and !((Present) -and (Ready))) {
        Notice (Get-SCSetupText 'SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.' -Language $Language -Application ('soundcurrent-' + $App)) | Out-Host
        exit 40
    }
    if ($ConfigureVolume) {
        if (!(Present)) { exit 0 } # App-only install with no cable: no machine changes.
        exit (Configure-CableVolume)
    }
    if ($Check) { if (NeedsReboot) { exit 3010 }; if (Present) { if (Ready) { exit 0 }; exit 11 }; exit 10 }
    if ($Install -and (Present)) {
        $volumeResult = Configure-CableVolume
        if ($volumeResult -ne 0) { exit $volumeResult }
    }
    if (!$Remove -and (NeedsReboot)) { Notice (Get-SCSetupText 'Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.' -Language $Language -Application ('soundcurrent-' + $App)); exit 3010 }
    if ($Silent -and ($Install -or $Remove)) { exit 0 } # No unattended third-party changes.
    if ($Remove) {
        if (!(Present)) { exit 0 }
        $other = if ($App -eq 'eq') { 'SoundCurrentStudio' } else { 'SoundCurrentEQ' }
        if (Test-Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\$other") {
            Notice (Get-SCSetupText 'VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.' -Language $Language -Application ('soundcurrent-' + $App))
            exit 0
        }
        # The installer's explicit checkbox is the consent; the other-app rule above still applies.
        if (!$SilentRemoval) {
        Add-Type -AssemblyName System.Windows.Forms
        $answer = [System.Windows.Forms.MessageBox]::Show(
            (Get-SCSetupText 'Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.' -Language $Language -Application ('soundcurrent-' + $App)),
            (Get-SCSetupText 'Remove VB-CABLE?' -Language $Language -Application ('soundcurrent-' + $App)), 'YesNo', 'Question')
        if ($answer -ne 'Yes') { exit 0 }
        }
    }
    if ($RequestingProcessId) {
        $requester = Get-Process -Id $RequestingProcessId -ErrorAction Stop
        $expected = if ($App -eq 'eq') { 'soundcurrent-eq' } else { 'soundcurrent-studio' }
        if ($requester.Name -ne $expected -or $requester.SessionId -ne (Get-Process -Id $PID).SessionId) {
            throw (Get-SCSetupText 'Invalid audio setup requester.' -Language $Language -Application ('soundcurrent-' + $App))
        }
    }
    if (!$Settings) {
        $until = [DateTime]::UtcNow.AddSeconds(15)
        while ($clients = RunningClients) {
            if ([DateTime]::UtcNow -ge $until) { throw (QuitMessage $clients) }
            Start-Sleep -Milliseconds 200
        }
        if ($Install -and (Present) -and (Ready)) { Notice (Get-SCSetupText 'VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.' -Language $Language -Application ('soundcurrent-' + $App)); exit 0 }
    }
    $archive = Join-Path $PSScriptRoot 'VBCABLE_Driver_Pack45.zip'
    if (!(Test-Path -LiteralPath $archive)) { throw (Get-SCSetupText 'The VB-CABLE package is missing. Repair the SoundCurrent installation.' -Language $Language -Application ('soundcurrent-' + $App)) }
    if ((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash.ToLowerInvariant() -ne 'b950e39f01af1d04ea623c8f6d8eb9b6ea5c477c637295fabf20631c85116bfb') {
        throw (Get-SCSetupText 'VB-CABLE package checksum mismatch. Repair the installation.' -Language $Language -Application ('soundcurrent-' + $App))
    }
    # Use a fresh private extraction each time; do not trust cached executables.
    $temp = Join-Path ([IO.Path]::GetTempPath()) ('SoundCurrent-VBCABLE-' + [guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory $temp | Out-Null
    try {
        Expand-Archive -LiteralPath $archive -DestinationPath $temp
        $exe = Join-Path $temp $(if ($Settings) { 'VBCABLE_ControlPanel.exe' } else { 'VBCABLE_Setup_x64.exe' })
        if ((Get-AuthenticodeSignature -LiteralPath $exe).Status -ne 'Valid') { throw (Get-SCSetupText 'Windows could not verify the VB-Audio executable signature.' -Language $Language -Application ('soundcurrent-' + $App)) }
        if ($Settings) {
            if (!(Present)) { throw (Format-SCSetupText 'VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.' -Values @((Get-SCSetupText 'Audio driver setup' -Language $Language -Application ('soundcurrent-' + $App))) -Language $Language -Application ('soundcurrent-' + $App)) }
            if (!(Ready)) { throw (Format-SCSetupText 'Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.' -Values @((Get-SCSetupText 'Audio driver setup' -Language $Language -Application ('soundcurrent-' + $App))) -Language $Language -Application ('soundcurrent-' + $App)) }
            $process = Start-Process -FilePath $exe -WorkingDirectory $temp -PassThru
            $process.WaitForExit()
            if ($process.ExitCode -ne 0) { throw (Get-SCSetupText 'VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.' -Language $Language -Application ('soundcurrent-' + $App)) }
        } else {
            $guard = Join-Path $PSScriptRoot 'soundcurrent-cable-setup-guard.exe'
            if (!(Test-Path -LiteralPath $guard)) { throw (Get-SCSetupText 'The route-preserving setup helper is missing.' -Language $Language -Application ('soundcurrent-' + $App)) }
            $repair = $Install -and (Present) -and !(Ready)
            if ($repair) {
                Add-Type -AssemblyName System.Windows.Forms
                [void][System.Windows.Forms.MessageBox]::Show(
                    (Format-SCSetupText 'Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.' -Values @((Get-SCSetupText 'Audio driver setup' -Language $Language -Application ('soundcurrent-' + $App))) -Language $Language -Application ('soundcurrent-' + $App)),
                    (Get-SCSetupText 'Repair incomplete VB-CABLE installation' -Language $Language -Application ('soundcurrent-' + $App)))
            }
            if ($Install) { MarkReboot } # Persist before mutation, even if the UI closes.
            & $guard $(if ($Install) { '--install' } elseif ($SilentRemoval) { '--remove-silent' } else { '--remove' }) $exe
            if ($LASTEXITCODE -ne 0) { throw (Format-SCSetupText 'VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.' -Values @([string]$LASTEXITCODE) -Language $Language -Application ('soundcurrent-' + $App)) }
            if ($Remove -and (Present)) { throw (Get-SCSetupText 'VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.' -Language $Language -Application ('soundcurrent-' + $App)) }
            if ($repair -and !(Present)) {
                MarkReboot
                Notice (Format-SCSetupText 'The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.' -Values @((Get-SCSetupText 'Audio driver setup' -Language $Language -Application ('soundcurrent-' + $App))) -Language $Language -Application ('soundcurrent-' + $App))
                exit 3010
            }
            if ($Install -and !(Present)) { throw (Get-SCSetupText 'VB-CABLE is not present. Restart Windows if requested, then retry audio setup.' -Language $Language -Application ('soundcurrent-' + $App)) }
            if ($repair -and !(Ready)) { throw (Format-SCSetupText 'VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.' -Values @((Get-SCSetupText 'Audio driver setup' -Language $Language -Application ('soundcurrent-' + $App))) -Language $Language -Application ('soundcurrent-' + $App)) }
            if ($Install -and (Present)) {
                $volumeResult = Configure-CableVolume
                if ($volumeResult -ne 0 -and $volumeResult -ne 3010) { exit $volumeResult }
            }
            MarkReboot
            Notice (Get-SCSetupText 'VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.' -Language $Language -Application ('soundcurrent-' + $App))
            exit 3010
        }
    } finally { if ($temp) { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue } }
    exit 0
} catch {
    $message = $_.Exception.Message
    try { if ($Install -and !(Present)) { Remove-ItemProperty -LiteralPath $rebootKey -Name InstalledDuringBoot -ErrorAction SilentlyContinue } } catch {}
    if ($Check) { Write-Output $message; exit 20 }
    Notice $message
    exit 30
}
