; SPDX-License-Identifier: GPL-3.0-only
Unicode true
!include "MUI2.nsh"
!include "nsDialogs.nsh"
!include "LogicLib.nsh"
!include "FileFunc.nsh"

!ifndef APP_EXE
  !error "Pass /DAPP_EXE=path-to-soundcurrent-studio.exe"
!endif
!ifndef OUTPUT
  !error "Pass /DOUTPUT=path-to-installer.exe"
!endif
!ifndef SOURCE_ROOT
  !error "Pass /DSOURCE_ROOT=path-to-repository"
!endif
!ifndef DLL_DIR
  !error "Pass /DDLL_DIR=complete-app-and-helper-payload"
!endif
!ifndef UNINSTALL_PAYLOAD
  !error "Pass /DUNINSTALL_PAYLOAD=exact-payload-deletion-manifest"
!endif
!ifndef CABLE_ZIP
  !error "Pass /DCABLE_ZIP=path-to-original-VBCABLE_Driver_Pack45.zip"
!endif

!ifndef APP_VERSION
  !define APP_VERSION "1.3.18"
!endif

Var DriverCheck
Var DriverChoice
Var InstallDriver
Var StageRoot
Var MoveFailed

Name "SoundCurrent Studio"
OutFile "${OUTPUT}"
InstallDir "$LOCALAPPDATA\Programs\SoundCurrent Studio"
InstallDirRegKey HKCU "Software\SoundCurrent\SoundCurrent Studio" "InstallDir"
RequestExecutionLevel user
SetCompressor /SOLID lzma
BrandingText "SoundCurrent Studio • GPL-3.0-only"
Icon "${SOURCE_ROOT}\data\soundcurrent-studio.ico"
UninstallIcon "${SOURCE_ROOT}\data\soundcurrent-studio.ico"

!define MUI_WELCOMEPAGE_TEXT "$(SCWelcome)"
!define MUI_PAGE_CUSTOMFUNCTION_SHOW SCShowSetupWindow
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_LICENSE "${SOURCE_ROOT}\LICENSE"
!insertmacro MUI_PAGE_DIRECTORY
Page custom AudioPage AudioPageLeave
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_REBOOTLATER_DEFAULT
!define MUI_FINISHPAGE_RUN "$INSTDIR\soundcurrent-studio.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
LangString SCQuitBeforeUpdate ${LANG_ENGLISH} "Quit SoundCurrent Studio before updating. Closing the window keeps it running. No uninstall is needed."
LangString SCQuitBeforeUninstall ${LANG_ENGLISH} "Quit SoundCurrent Studio before uninstalling it."
LangString SCCableSetupProgress ${LANG_ENGLISH} "Opening VB-CABLE setup..."
LangString SCSetupRetryProgress ${LANG_ENGLISH} "VB-CABLE setup did not finish. Retry using the Start menu shortcut."
LangString SCCableRemovalFailed ${LANG_ENGLISH} "VB-CABLE removal did not finish. This app was kept so you can retry."
LangString SCSetupFailedAppInstalled ${LANG_ENGLISH} "VB-CABLE setup did not finish. SoundCurrent Studio itself is installed. Use Audio driver setup in the Start menu to retry; see setup details for the reason."
LangString SCWelcome ${LANG_ENGLISH} "Install or update SoundCurrent Studio. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.$\r$\n$\r$\nSave your work and quit the running app before continuing. Closing its window keeps it running in the background."
LangString SCConnectAudio ${LANG_ENGLISH} "Connect your audio"
LangString SCCableRouting ${LANG_ENGLISH} "VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome."
LangString SCCableSharedNotice ${LANG_ENGLISH} "Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled."
LangString SCCableSignedInstaller ${LANG_ENGLISH} "Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings."
LangString SCCableRepair ${LANG_ENGLISH} "VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again."
LangString SCCablePresent ${LANG_ENGLISH} "VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use Quit app."
LangString SCCableRestart ${LANG_ENGLISH} "VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings."
LangString SCDriverCheckFailed ${LANG_ENGLISH} "Setup could not check the driver. You can retry with Audio driver setup in the app or Start menu."
LangString SCInstallDriver ${LANG_ENGLISH} "Install VB-CABLE if missing (administrator approval)"
LangString SCSetupAudio ${LANG_ENGLISH} "Set up VB-CABLE for SoundCurrent Studio."

Function .onInit
  ; Migrate the old install location, including custom folders.
  ReadRegStr $1 HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "DisplayIcon"
  ${If} $1 != ""
    ${GetParent} $1 $2
    IfFileExists "$2\soundcurrent-studio.exe" 0 +2
      StrCpy $INSTDIR $2
  ${EndIf}
  StrCpy $InstallDriver 0 ; Silent app updates never install/elevate a driver.
  InitPluginsDir
  SetOutPath "$PLUGINSDIR"
  ; Readiness detection needs the helper and its runtime before installation.
  File "${DLL_DIR}\setup-localization.ps1"
  File "${DLL_DIR}\setup-translations.json"
  File "${DLL_DIR}\soundcurrent-cable-setup-guard.exe"
  File "${DLL_DIR}\Qt6Core.dll"
  File "${DLL_DIR}\msvcp140*.dll"
  File "${DLL_DIR}\vcruntime140*.dll"
  File "${DLL_DIR}\concrt140.dll"
  File "/oname=audio-setup.ps1" "${SOURCE_ROOT}\packaging\windows\cable-setup.ps1"
  nsExec::ExecToStack /TIMEOUT=20000 '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -NonInteractive -ExecutionPolicy RemoteSigned -File "$PLUGINSDIR\audio-setup.ps1" -Check'
  Pop $DriverCheck
  Pop $0
  ${If} $DriverCheck == 3010
    SetRebootFlag true
  ${EndIf}
FunctionEnd

Function AudioPage
  !insertmacro MUI_HEADER_TEXT "$(SCConnectAudio)" "$(SCSetupAudio)"
  nsDialogs::Create 1018
  Pop $0
  ${If} $0 == error
    Abort
  ${EndIf}
  ${NSD_CreateLabel} 0 0 100% 32u "$(SCCableRouting)"
  Pop $0
  ${NSD_CreateCheckbox} 0 38u 100% 18u "$(SCInstallDriver)"
  Pop $DriverChoice
  ${If} $DriverCheck == 0
    ${NSD_Check} $DriverChoice
    ${NSD_CreateLabel} 0 65u 100% 35u "$(SCCablePresent)"
  ${ElseIf} $DriverCheck == 3010
    ${NSD_CreateLabel} 0 65u 100% 35u "$(SCCableRestart)"
  ${ElseIf} $DriverCheck == 11
    ${NSD_Check} $DriverChoice
    ${NSD_CreateLabel} 0 65u 100% 35u "$(SCCableRepair)"
  ${ElseIf} $DriverCheck == 10
    ${NSD_Check} $DriverChoice
    ${NSD_CreateLabel} 0 65u 100% 35u "$(SCCableSignedInstaller)"
  ${Else}
    ${NSD_CreateLabel} 0 65u 100% 35u "$(SCDriverCheckFailed)"
  ${EndIf}
  Pop $0
  ${NSD_CreateLabel} 0 108u 100% 40u "$(SCCableSharedNotice)"
  Pop $0
  nsDialogs::Show
FunctionEnd
Function AudioPageLeave
  ${NSD_GetState} $DriverChoice $InstallDriver
FunctionEnd

Section "SoundCurrent Studio" main
  FindWindow $0 "" "SoundCurrent Studio"
  StrCmp $0 0 +3
    MessageBox MB_ICONEXCLAMATION "$(SCQuitBeforeUpdate)"
    Abort
  ; Unpack into a staging folder first, then move each file into place with an
  ; atomic replace. A setup that is killed or crashes then leaves every
  ; installed file as it was or complete, never empty or partly written.
  StrCpy $StageRoot "$INSTDIR\.setup-staging"
  RMDir /r "$StageRoot"
  SetOutPath "$StageRoot"
!ifdef DLL_DIR
  File /r "${DLL_DIR}\*"
!else
  File "/oname=soundcurrent-studio.exe" "${APP_EXE}"
!endif
  File "/oname=soundcurrent-route-guardian.exe" "${DLL_DIR}\soundcurrent-route-guardian.exe"
  File "${SOURCE_ROOT}\LICENSE"
  File "${SOURCE_ROOT}\COPYRIGHT"
  File "${SOURCE_ROOT}\README.md"
  File "/oname=audio-setup.ps1" "${SOURCE_ROOT}\packaging\windows\cable-setup.ps1"
  File "${SOURCE_ROOT}\THIRD-PARTY-NOTICES.md"
  File "/oname=cable-setup.ps1" "${SOURCE_ROOT}\packaging\windows\cable-setup.ps1"
  File "/oname=VBCABLE_Driver_Pack45.zip" "${CABLE_ZIP}"
  File "${SOURCE_ROOT}\packaging\windows\VB-CABLE-NOTICE.txt"
  WriteUninstaller "$StageRoot\uninstall.exe"
  StrCpy $MoveFailed ""
  ; A running app keeps its program file open. Find that out before anything is
  ; replaced, so a failure does not leave a mix of old and new files.
  IfFileExists "$INSTDIR\soundcurrent-studio.exe" 0 preflight_done
  ClearErrors
  FileOpen $0 "$INSTDIR\soundcurrent-studio.exe" a
  IfErrors preflight_locked
  FileClose $0
  Goto preflight_done
  preflight_locked:
  StrCpy $MoveFailed "soundcurrent-studio.exe"
  Goto stage_check
  preflight_done:
  ${Locate} "$StageRoot" "/L=D" "SCStageDir"
  ${Locate} "$StageRoot" "/L=F" "SCStageFile"
  ; The program file and the uninstaller go last: uninstall.exe in place means
  ; the whole install is.
  StrCmp $MoveFailed "" 0 stage_check
  StrCpy $1 "soundcurrent-studio.exe"
  Call SCMoveRel
  StrCmp $MoveFailed "" 0 stage_check
  StrCpy $1 "uninstall.exe"
  Call SCMoveRel
  stage_check:
  SetOutPath "$INSTDIR"
  RMDir /r "$StageRoot"
  StrCmp $MoveFailed "" stage_moved
    ; Usually a file in use. Each file is whole, so running setup again is safe.
    StrCpy $1 "$MoveFailed"
    DetailPrint $1
    MessageBox MB_ICONEXCLAMATION "$(SCQuitBeforeUpdate)$\r$\n$1" /SD IDOK
    Abort
  stage_moved:
  ; Do not remove a native driver or its ownership while changing app variants.
  WriteRegStr HKCU "Software\SoundCurrent\SoundCurrent Studio" "InstallDir" "$INSTDIR"
  CreateDirectory "$SMPROGRAMS\SoundCurrent Studio"
  CreateShortcut "$SMPROGRAMS\SoundCurrent Studio\SoundCurrent Studio.lnk" "$INSTDIR\soundcurrent-studio.exe"
  CreateShortcut "$SMPROGRAMS\SoundCurrent Studio\Uninstall.lnk" "$INSTDIR\uninstall.exe"
  CreateShortcut "$SMPROGRAMS\SoundCurrent Studio\Audio driver setup.lnk" "$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" '-NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\audio-setup.ps1" -Install' "$INSTDIR\soundcurrent-studio.exe"
  CreateShortcut "$SMPROGRAMS\SoundCurrent Studio\VB-CABLE settings.lnk" "$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" '-NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\cable-setup.ps1" -Settings'
  CreateShortcut "$DESKTOP\SoundCurrent Studio.lnk" "$INSTDIR\soundcurrent-studio.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "DisplayName" "SoundCurrent Studio"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "UninstallString" '"$INSTDIR\uninstall.exe"'
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "DisplayIcon" "$INSTDIR\soundcurrent-studio.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "Publisher" "SoundCurrent Studio contributors"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "DisplayVersion" "${APP_VERSION}"
  ; Keep a copy of this setup outside the install folder and register it as
  ; the Modify action in Windows' installed apps. Running it again repairs the
  ; installation even when the app's own files, including uninstall.exe, are
  ; damaged. A setup started from the repair folder has nothing to copy, however
  ; its path is spelled: it must never delete or replace itself.
  StrCpy $R8 "$LOCALAPPDATA\SoundCurrent\repair"
  StrCpy $R9 "$R8\SoundCurrent-Studio-setup.exe"
  StrCmp $EXEPATH $R9 repair_copy_ready
  StrLen $R7 "$R8\"
  StrCpy $R6 $EXEPATH $R7
  StrCmp $R6 "$R8\" repair_copy_ready
  ReadRegStr $R7 HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "ModifyPath"
  StrCmp '"$EXEPATH"' $R7 repair_copy_ready
  CreateDirectory "$R8"
  ClearErrors
  CopyFiles /SILENT "$EXEPATH" "$R9.new"
  IfErrors repair_copy_failed
  System::Call 'kernel32::MoveFileExW(w "$R9.new", w "$R9", i 1) i .r0'
  IntCmp $0 0 repair_copy_failed
  repair_copy_ready:
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "ModifyPath" '"$R9"'
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "NoModify" 0
  Goto repair_copy_done
  repair_copy_failed:
  Delete "$R9.new"
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "ModifyPath"
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "NoModify" 1
  repair_copy_done:
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "NoRepair" 1
  ${If} $InstallDriver == ${BST_CHECKED}
    DetailPrint "$(SCCableSetupProgress)"
    BringToFront
    nsExec::ExecToStack '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\audio-setup.ps1" -Install -Quiet'
    Pop $0
    Pop $1
    SetDetailsPrint listonly
    DetailPrint $1
    SetDetailsPrint both
    Goto volume_status
  ${EndIf}
  ; Reconcile shared volume configuration on EVERY app install/update, even
  ; when the driver checkbox is unchecked or the installer runs silently.
  IfSilent volume_silent volume_interactive
  volume_silent:
    nsExec::ExecToStack '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\audio-setup.ps1" -ConfigureVolume -Quiet -Silent'
    Goto volume_result
  volume_interactive:
    nsExec::ExecToStack '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\audio-setup.ps1" -ConfigureVolume -Quiet'
  volume_result:
  Pop $0
  Pop $1
  SetDetailsPrint listonly
  DetailPrint $1
  SetDetailsPrint both
  volume_status:
  ${If} $0 == "error"
  ${OrIf} $0 == "timeout"
    StrCpy $0 31
  ${EndIf}
  ; Persistent result is available even for unattended app-only updates.
  WriteRegDWORD HKCU "Software\SoundCurrent\VBCable" "VolumeConfigurationResult" $0
  ${If} $0 == 3010
    SetRebootFlag true
    MessageBox MB_OK|MB_ICONINFORMATION "$(SCCableRestart)" /SD IDOK
  ${ElseIf} $0 != 0
    ; Stay on this page: the message points at the setup details.
    SetAutoClose false
    DetailPrint "$(SCSetupRetryProgress)"
    MessageBox MB_OK|MB_ICONINFORMATION "$(SCSetupFailedAppInstalled)" /SD IDOK
  ${EndIf}
SectionEnd

Section "Uninstall"
  FindWindow $0 "" "SoundCurrent Studio"
  StrCmp $0 0 +3
    MessageBox MB_ICONEXCLAMATION "$(SCQuitBeforeUninstall)"
    Abort
  ; Remove only this application's shared per-user login entry.
  ReadRegStr $1 HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "SoundCurrent"
  StrCmp $1 '"$INSTDIR\soundcurrent-studio.exe" --background' 0 +2
    DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "SoundCurrent"
  ; Interactive removal offers the official shared cable remover. Silent app
  ; updates/uninstalls keep the cable; they never display UAC or vendor dialogs.
  IfSilent cable_keep cable_remove
  cable_remove:
  nsExec::ExecToStack '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\audio-setup.ps1" -Remove -Quiet'
  Pop $0
  Pop $1
  SetDetailsPrint listonly
  DetailPrint $1
  SetDetailsPrint both
  ${If} $0 == 3010
    SetRebootFlag true
  ${ElseIf} $0 != 0
    MessageBox MB_ICONEXCLAMATION "$(SCCableRemovalFailed)$\r$\n$1"
    Abort
  ${EndIf}
  cable_keep:
  Delete "$DESKTOP\SoundCurrent Studio.lnk"
  Delete "$SMPROGRAMS\SoundCurrent Studio\SoundCurrent Studio.lnk"
  Delete "$SMPROGRAMS\SoundCurrent Studio\Uninstall.lnk"
  Delete "$SMPROGRAMS\SoundCurrent Studio\Audio driver setup.lnk"
  Delete "$SMPROGRAMS\SoundCurrent Studio\Install VB-CABLE.lnk"
  Delete "$SMPROGRAMS\SoundCurrent Studio\VB-CABLE settings.lnk"
  RMDir "$SMPROGRAMS\SoundCurrent Studio"
!ifdef UNINSTALL_PAYLOAD
  !include "${UNINSTALL_PAYLOAD}"
!else
  Delete "$INSTDIR\soundcurrent-studio.exe"
!endif
  Delete "$INSTDIR\LICENSE"
  Delete "$INSTDIR\COPYRIGHT"
  Delete "$INSTDIR\README.md"
  Delete "$INSTDIR\audio-setup.ps1"
  Delete "$INSTDIR\cable-setup.ps1"
  Delete "$INSTDIR\audio-driver\soundcurrentvad.inf"
  Delete "$INSTDIR\audio-driver\soundcurrentvad.sys"
  Delete "$INSTDIR\audio-driver\soundcurrentvad.cat"
  RMDir "$INSTDIR\audio-driver"
  Delete "$INSTDIR\licenses\SoundCurrent-driver-MS-PL.txt"
  RMDir "$INSTDIR\licenses"
  Delete "$INSTDIR\THIRD-PARTY-NOTICES.md"
  Delete "$INSTDIR\VBCABLE_Driver_Pack45.zip"
  Delete "$INSTDIR\VB-CABLE-NOTICE.txt"
  Delete "$INSTDIR\uninstall.exe"
  ; Left behind only by a setup that was interrupted.
  RMDir /r "$INSTDIR\.setup-staging"
  RMDir "$INSTDIR"
  ; The repair copy of setup. RMDir removes the folders only when empty, so the
  ; other SoundCurrent app's copy is left alone.
  Delete "$LOCALAPPDATA\SoundCurrent\repair\SoundCurrent-Studio-setup.exe"
  Delete "$LOCALAPPDATA\SoundCurrent\repair\SoundCurrent-Studio-setup.exe.new"
  RMDir "$LOCALAPPDATA\SoundCurrent\repair"
  RMDir "$LOCALAPPDATA\SoundCurrent"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio"
SectionEnd

; Callbacks for the staged move. Locate passes the item's full path in $R9.
Function SCStageDir
  StrLen $0 "$StageRoot\"
  StrCpy $1 $R9 "" $0
  CreateDirectory "$INSTDIR\$1"
  Push ""
FunctionEnd

; The program file and uninstall.exe are moved last, by the install section.
Function SCStageFile
  StrLen $0 "$StageRoot\"
  StrCpy $1 $R9 "" $0
  StrCmp $1 "soundcurrent-studio.exe" stage_file_continue
  StrCmp $1 "uninstall.exe" stage_file_continue
  Call SCMoveRel
  StrCmp $MoveFailed "" stage_file_continue
  Push StopLocate
  Return
  stage_file_continue:
  Push ""
FunctionEnd

; Move the staged file named in $1 (a path below the staging folder) into
; place. MoveFileEx with MOVEFILE_REPLACE_EXISTING replaces the destination in
; one step on the same volume. A virus scanner can hold a file for a moment, so
; retry briefly before giving up and record the file in $MoveFailed.
Function SCMoveRel
  StrCpy $2 0
  move_retry:
  System::Call 'kernel32::MoveFileExW(w "$StageRoot\$1", w "$INSTDIR\$1", i 1) i .r3'
  IntCmp $3 0 0 move_done move_done
  IntOp $2 $2 + 1
  IntCmp $2 8 move_failed 0 move_failed
  Sleep 250
  Goto move_retry
  move_failed:
  StrCpy $MoveFailed "$1"
  move_done:
FunctionEnd

; A setup that stops partway must not leave its staging folder behind.
Function .onInstFailed
  RMDir /r "$INSTDIR\.setup-staging"
FunctionEnd

; The language prompt can leave the setup window minimized or behind other
; windows, which also sends the VB-CABLE administrator prompt to the taskbar.
Function SCShowSetupWindow
  ShowWindow $HWNDPARENT ${SW_RESTORE}
  BringToFront
FunctionEnd
