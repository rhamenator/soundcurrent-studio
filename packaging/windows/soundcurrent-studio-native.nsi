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
!ifndef DRIVER_DIR
  !error "Pass /DDRIVER_DIR=path-to-SoundCurrent-INF-SYS-CAT-package"
!endif

!ifdef AUDIO_SETUP_SCRIPT
  !define AUDIO_SETUP_SOURCE "${AUDIO_SETUP_SCRIPT}"
!else
  !define AUDIO_SETUP_SOURCE "${SOURCE_ROOT}\packaging\windows\native-audio-setup.ps1"
!endif

!ifndef APP_VERSION
  !define APP_VERSION "1.3.20"
!endif

Var DriverCheck
Var DriverChoice
Var InstallDriver
Var CablePresent
Var RemoveCableChoice
Var RemoveCable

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
!ifdef LICENSE_PAGE_FILE
!insertmacro MUI_PAGE_LICENSE "${LICENSE_PAGE_FILE}"
!else
!insertmacro MUI_PAGE_LICENSE "${SOURCE_ROOT}\LICENSE"
!endif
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
LangString SCNativeSetupProgress ${LANG_ENGLISH} "Setting up the shared SoundCurrent Audio driver..."
LangString SCSetupRetryProgress ${LANG_ENGLISH} "SoundCurrent Audio setup did not finish. Retry using the Start menu shortcut."
LangString SCNativeRemovalFailed ${LANG_ENGLISH} "Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling."
LangString SCSetupFailedAppInstalled ${LANG_ENGLISH} "SoundCurrent Audio setup did not finish. SoundCurrent Studio itself is installed. Use Audio driver setup in the Start menu to retry; see setup details for the reason."
LangString SCWelcome ${LANG_ENGLISH} "Install or update SoundCurrent Studio. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.$\r$\n$\r$\nSave your work and quit the running app before continuing. Closing its window keeps it running in the background."
LangString SCConnectAudio ${LANG_ENGLISH} "Connect your audio"
LangString SCNativeRouting ${LANG_ENGLISH} "SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved."
LangString SCNativePresent ${LANG_ENGLISH} "SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app."
LangString SCNativeApproval ${LANG_ENGLISH} "Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required."
LangString SCSharedDriverNotice ${LANG_ENGLISH} "Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it."
LangString SCDriverCheckFailed ${LANG_ENGLISH} "Setup could not check the driver. You can retry with Audio driver setup in the app or Start menu."
LangString SCInstallDriver ${LANG_ENGLISH} "Install or update the shared SoundCurrent Audio driver"
LangString SCRemoveCable ${LANG_ENGLISH} "Also remove VB-CABLE (uses its official remover; restart needed)"
LangString SCSetupAudio ${LANG_ENGLISH} "Set up SoundCurrent Audio for SoundCurrent Studio."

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
  File "/oname=audio-setup.ps1" "${AUDIO_SETUP_SOURCE}"
  nsExec::ExecToStack /TIMEOUT=20000 '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -NonInteractive -ExecutionPolicy RemoteSigned -File "$PLUGINSDIR\audio-setup.ps1" -Check'
  Pop $DriverCheck
  Pop $0
  ; Optional VB-CABLE removal is offered only when the driver is actually present.
  StrCpy $RemoveCable 0
  File "/oname=detect-vbcable.ps1" "${SOURCE_ROOT}\packaging\windows\native-detect-vbcable.ps1"
  nsExec::ExecToStack /TIMEOUT=20000 '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -NonInteractive -ExecutionPolicy RemoteSigned -File "$PLUGINSDIR\detect-vbcable.ps1"'
  Pop $CablePresent
  Pop $0
FunctionEnd

Function AudioPage
  !insertmacro MUI_HEADER_TEXT "$(SCConnectAudio)" "$(SCSetupAudio)"
  nsDialogs::Create 1018
  Pop $0
  ${If} $0 == error
    Abort
  ${EndIf}
  ${NSD_CreateLabel} 0 0 100% 32u "$(SCNativeRouting)"
  Pop $0
  ${NSD_CreateCheckbox} 0 38u 100% 18u "$(SCInstallDriver)"
  Pop $DriverChoice
  ; Keep the original layout unless the optional VB-CABLE removal row is needed.
  StrCpy $R1 65u
  StrCpy $R2 35u
  StrCpy $R3 108u
  ${If} $CablePresent == 0
    StrCpy $R1 56u
    StrCpy $R2 28u
    StrCpy $R3 98u
  ${EndIf}
  ${If} $DriverCheck == 0
    ${NSD_Check} $DriverChoice
    ${NSD_CreateLabel} 0 $R1 100% $R2 "$(SCNativePresent)"
  ${ElseIf} $DriverCheck == 10
    ${NSD_Check} $DriverChoice
    ${NSD_CreateLabel} 0 $R1 100% $R2 "$(SCNativeApproval)"
  ${Else}
    ${NSD_CreateLabel} 0 $R1 100% $R2 "$(SCDriverCheckFailed)"
  ${EndIf}
  Pop $0
  ${If} $CablePresent == 0
    ${NSD_CreateCheckbox} 0 85u 100% 12u "$(SCRemoveCable)"
    Pop $RemoveCableChoice
  ${EndIf}
  ${NSD_CreateLabel} 0 $R3 100% 36u "$(SCSharedDriverNotice)"
  Pop $0
  nsDialogs::Show
FunctionEnd
Function AudioPageLeave
  ${NSD_GetState} $DriverChoice $InstallDriver
  ${If} $CablePresent == 0
    ${NSD_GetState} $RemoveCableChoice $RemoveCable
  ${EndIf}
FunctionEnd

Section "SoundCurrent Studio" main
  FindWindow $0 "" "SoundCurrent Studio"
  StrCmp $0 0 +3
    MessageBox MB_ICONEXCLAMATION "$(SCQuitBeforeUpdate)"
    Abort
  SetOutPath "$INSTDIR"
!ifdef DLL_DIR
  File /r "${DLL_DIR}\*"
!else
  File "/oname=soundcurrent-studio.exe" "${APP_EXE}"
!endif
  File "/oname=soundcurrent-driver-manager.exe" "${DLL_DIR}\soundcurrent-driver-manager.exe"
  File "/oname=soundcurrent-route-guardian.exe" "${DLL_DIR}\soundcurrent-route-guardian.exe"
  File "${SOURCE_ROOT}\LICENSE"
  File "${SOURCE_ROOT}\COPYRIGHT"
  File "${SOURCE_ROOT}\README.md"
  File "/oname=audio-setup.ps1" "${AUDIO_SETUP_SOURCE}"
  File "${SOURCE_ROOT}\THIRD-PARTY-NOTICES.md"
  SetOutPath "$INSTDIR\licenses"
  File "/oname=SoundCurrent-driver-MS-PL.txt" "${SOURCE_ROOT}\native\windows\virtual-driver\vendor\LICENSE-MS-PL.txt"
  SetOutPath "$INSTDIR\audio-driver"
  File "${DRIVER_DIR}\soundcurrentvad.inf"
  File "${DRIVER_DIR}\soundcurrentvad.sys"
  File "${DRIVER_DIR}\soundcurrentvad.cat"
!ifdef UNOFFICIAL_TESTMODE
  SetOutPath "$INSTDIR\unofficial-test-mode"
  File "${UNOFFICIAL_TESTMODE}\SoundCurrent-Local-Test.cer"
  File "${UNOFFICIAL_TESTMODE}\README-TEST-MODE.txt"
!endif
  SetOutPath "$INSTDIR"
  ; Remove old bundled files/shortcut, preserving any existing VB-Audio driver.
  Delete "$SMPROGRAMS\SoundCurrent Studio\Install VB-CABLE.lnk"
  Delete "$INSTDIR\VBCABLE_Driver_Pack45.zip"
  Delete "$INSTDIR\VB-CABLE-NOTICE.txt"
  WriteRegStr HKCU "Software\SoundCurrent\SoundCurrent Studio" "InstallDir" "$INSTDIR"
  WriteUninstaller "$INSTDIR\uninstall.exe"
  CreateDirectory "$SMPROGRAMS\SoundCurrent Studio"
  CreateShortcut "$SMPROGRAMS\SoundCurrent Studio\SoundCurrent Studio.lnk" "$INSTDIR\soundcurrent-studio.exe"
  CreateShortcut "$SMPROGRAMS\SoundCurrent Studio\Uninstall.lnk" "$INSTDIR\uninstall.exe"
  CreateShortcut "$SMPROGRAMS\SoundCurrent Studio\Audio driver setup.lnk" "$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" '-NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\audio-setup.ps1" -Install' "$INSTDIR\soundcurrent-studio.exe"
  CreateShortcut "$DESKTOP\SoundCurrent Studio.lnk" "$INSTDIR\soundcurrent-studio.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "DisplayName" "SoundCurrent Studio"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "UninstallString" '"$INSTDIR\uninstall.exe"'
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "DisplayIcon" "$INSTDIR\soundcurrent-studio.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "Publisher" "SoundCurrent Studio contributors"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "DisplayVersion" "${APP_VERSION}"
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "NoModify" 1
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio" "NoRepair" 1
  ${If} $InstallDriver == ${BST_CHECKED}
    DetailPrint "$(SCNativeSetupProgress)"
    BringToFront
    nsExec::ExecToStack '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\audio-setup.ps1" -Install -Quiet'
    Pop $0
    Pop $1
    SetDetailsPrint listonly
    DetailPrint $1
    SetDetailsPrint both
    ${If} $0 == 3010
      SetRebootFlag true
    ${ElseIf} $0 != 0
      ; Stay on this page: the message points at the setup details.
      SetAutoClose false
      DetailPrint "$(SCSetupRetryProgress)"
      MessageBox MB_OK|MB_ICONINFORMATION "$(SCSetupFailedAppInstalled)"
    ${EndIf}
  ${EndIf}
  ; Optional: hand VB-CABLE removal to VB-Audio's own signed remover (same flow as
  ; the VB-CABLE installer's uninstall). Skipped for silent installs. Not -Quiet: the user ticked
  ; the box, so its notices (kept because the other app is installed, restart needed) must show.
  ${If} $RemoveCable == ${BST_CHECKED}
    SetOutPath "$INSTDIR\vb-cable-removal"
    File "/oname=cable-setup.ps1" "${SOURCE_ROOT}\packaging\windows\cable-setup.ps1"
    File "/oname=setup-localization.ps1" "${DLL_DIR}\setup-localization.ps1"
    File "/oname=soundcurrent-cable-setup-guard.exe" "${DLL_DIR}\soundcurrent-cable-setup-guard.exe"
    ; The VB-CABLE package is not carried inside this installer: it is fetched from VB-Audio only now, and kept
    ; only if its SHA-256 matches the pinned release. If it is not available, cable-setup.ps1 reports the missing
    ; package (existing localized message) and nothing is removed.
    File "/oname=native-fetch-vbcable.ps1" "${SOURCE_ROOT}\packaging\windows\native-fetch-vbcable.ps1"
    nsExec::ExecToStack /TIMEOUT=120000 '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -NonInteractive -ExecutionPolicy RemoteSigned -File "$INSTDIR\vb-cable-removal\native-fetch-vbcable.ps1" -Destination "$INSTDIR\vb-cable-removal\VBCABLE_Driver_Pack45.zip"'
    Pop $0
    Pop $1
    File "/oname=VB-CABLE-NOTICE.txt" "${SOURCE_ROOT}\packaging\windows\VB-CABLE-NOTICE.txt"
    nsExec::ExecToStack '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\vb-cable-removal\cable-setup.ps1" -Remove -SilentRemoval'
    Pop $0
    Pop $1
    SetDetailsPrint listonly
    DetailPrint $1
    SetDetailsPrint both
    ${If} $0 == 3010
      SetRebootFlag true
    ${EndIf}
    SetOutPath "$INSTDIR"
    Delete "$INSTDIR\vb-cable-removal\cable-setup.ps1"
    Delete "$INSTDIR\vb-cable-removal\setup-localization.ps1"
    Delete "$INSTDIR\vb-cable-removal\soundcurrent-cable-setup-guard.exe"
    Delete "$INSTDIR\vb-cable-removal\VBCABLE_Driver_Pack45.zip"
    Delete "$INSTDIR\vb-cable-removal\VBCABLE_Driver_Pack45.zip.download"
    Delete "$INSTDIR\vb-cable-removal\native-fetch-vbcable.ps1"
    Delete "$INSTDIR\vb-cable-removal\VB-CABLE-NOTICE.txt"
    RMDir "$INSTDIR\vb-cable-removal"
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
  ; Release shared ownership before deleting the manager or setup script.
  nsExec::ExecToStack '"$SYSDIR\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy RemoteSigned -File "$INSTDIR\audio-setup.ps1" -Remove -Quiet'
  Pop $0
  Pop $1
  SetDetailsPrint listonly
  DetailPrint $1
  SetDetailsPrint both
  ${If} $0 == 3010
    SetRebootFlag true
  ${ElseIf} $0 != 0
    MessageBox MB_ICONEXCLAMATION "$(SCNativeRemovalFailed)"
    Abort
  ${EndIf}
  Delete "$DESKTOP\SoundCurrent Studio.lnk"
  Delete "$SMPROGRAMS\SoundCurrent Studio\SoundCurrent Studio.lnk"
  Delete "$SMPROGRAMS\SoundCurrent Studio\Uninstall.lnk"
  Delete "$SMPROGRAMS\SoundCurrent Studio\Audio driver setup.lnk"
  Delete "$SMPROGRAMS\SoundCurrent Studio\Install VB-CABLE.lnk"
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
  Delete "$INSTDIR\audio-driver\soundcurrentvad.inf"
  Delete "$INSTDIR\audio-driver\soundcurrentvad.sys"
  Delete "$INSTDIR\audio-driver\soundcurrentvad.cat"
  RMDir "$INSTDIR\audio-driver"
!ifdef UNOFFICIAL_TESTMODE
  Delete "$INSTDIR\unofficial-test-mode\SoundCurrent-Local-Test.cer"
  Delete "$INSTDIR\unofficial-test-mode\README-TEST-MODE.txt"
  RMDir "$INSTDIR\unofficial-test-mode"
!endif
  Delete "$INSTDIR\licenses\SoundCurrent-driver-MS-PL.txt"
  RMDir "$INSTDIR\licenses"
  Delete "$INSTDIR\THIRD-PARTY-NOTICES.md"
  Delete "$INSTDIR\VBCABLE_Driver_Pack45.zip"
  Delete "$INSTDIR\VB-CABLE-NOTICE.txt"
  Delete "$INSTDIR\uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SoundCurrentStudio"
SectionEnd

; The language prompt can leave the setup window minimized or behind other
; windows, which also sends the VB-CABLE administrator prompt to the taskbar.
Function SCShowSetupWindow
  ShowWindow $HWNDPARENT ${SW_RESTORE}
  BringToFront
FunctionEnd
