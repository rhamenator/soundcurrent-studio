<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="ko" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (현재 선택됨)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (초기 모델; SS-CS5M2 아님)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (복원된 선택)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [사용자 지정]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> 및 </translation>
    </message>
    <message>
      <source> dB</source>
      <translation> dB</translation>
    </message>
    <message>
      <source> dBFS</source>
      <translation> dBFS</translation>
    </message>
    <message>
      <source> · mono</source>
      <translation> · 모노</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · USB 마이크가 감지되지 않음</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · 스테레오</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

기술 세부 정보:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
디렉터리를 찾을 수 없습니다.
경로와 파일 이름을 확인하십시오.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
파일을 찾을 수 없습니다.
경로와 파일 이름을 확인하십시오.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
앱은 열린 상태로 유지되며 설정은 보존되었습니다.</translation>
    </message>
    <message>
      <source>%1 %2%3 dB</source>
      <translation>%1 %2%3 dB</translation>
    </message>
    <message>
      <source>%1 / %2
%3
Import into your library?</source>
      <translation>%1 / %2
%3
라이브러리로 가져오시겠습니까?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: 측정값 %2%3 dB, 권장값 %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: 신호 %2, 배경 %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: 소리가 너무 작아 측정할 수 없음</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1이(가) 이미 존재합니다.
바꾸시겠습니까?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 연결이 해제되었습니다. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>작업 실패: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1이(가) 이미 실행 중이거나 인스턴스 잠금을 사용할 수 없습니다</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1이(가) 실행 중입니다. SoundCurrent를 사용하기 전에 종료하세요.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>%1 설치가 완료되지 않았습니다. %2 앱 자체는 설치되어 있습니다. 시작 메뉴의 %3을 사용하여 다시 시도하세요. 이유는 설치 세부 정보를 확인하세요.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>%1 설치가 완료되지 않았습니다. 시작 메뉴의 바로 가기로 다시 시도하세요.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1'이(가) 쓰기 금지되어 있습니다.
그래도 삭제하시겠습니까?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10초 (기본값: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (기본값: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (기본값: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (기본값: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256개 출력 채널 (기본값: 입력 채널 수)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16채널</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>구성 요소를 두 번 빼거나 자기 자신에서 뺄 수 없습니다.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>전체 경로의 실측 응답이 필요합니다. 보정 필터는 뺄 수 없습니다.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>구성 요소의 실측 응답이 필요합니다. 보정 필터는 뺄 수 없습니다.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>사용자 전용 런타임 디렉터리가 필요합니다</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>중단</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>강조 색</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>어쿠스틱</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>액티브 / 패시브 / 알 수 없음</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>JSON 프로필을 저장된 라이브러리에 추가합니다.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>필터 추가</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>지점 추가</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>EQ 적용 후 출력을 -60~+12 dB 범위에서 조절합니다. 게인을 높이면 클리핑이 발생할 수 있습니다.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>자연스러운 음성 프로파일을 기준으로 이 음역을 조절합니다</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>PipeWire용 조절 가능한 시스템 전체 이퀄라이저</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>고급</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>고급 음질 개선 컨트롤</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>공기감</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>모든 브랜드</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>모든 장비</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>모든 제품군</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>모든 파일 (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>모든 제조사</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>모든 스피커 유형</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>모든 하위 유형</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>실제 출력을 재생 소스로 허용</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>VB-CABLE도 제거(공식 제거 도구를 사용합니다. 다시 시작 필요)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>호박색</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>앰프 세부 정보</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>앰프</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>앰프 / 리시버</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>앰프 모델 프로파일</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>앰프 프로파일 세부 정보</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>앰프 프로파일에는 스피커 부하, 입력 및 톤 설정이 명확한 전기적 측정이 필요합니다. 측정된 보정 파일을 가져오세요. 홍보용 사양에서 앰프의 주파수 응답 곡선을 추정하지 않습니다.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>진폭</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>앱 업데이트가 설치되었습니다. 적용하려면 종료한 후 다시 여세요. 이 창만 닫으면 이전 버전이 계속 실행됩니다.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>분석 &amp;&amp; 보정</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>분석 샘플 레이트</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>다른 SoundCurrent Studio 싱크가 이미 실행 중입니다</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>다른 SoundCurrent 앱 또는 오디오 드라이버 설정이 실행 중입니다. 해당 프로그램을 종료한 후 이 앱을 여세요.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>다른 SoundCurrent 이퀄라이저가 실행 중입니다. EQ 또는 Studio를 종료한 후 다른 앱을 여세요.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>다른 SoundCurrent 마이크 필터가 실행 중입니다</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>다른 이퀄라이저 경로가 있습니다: %1. SoundCurrent를 사용하기 전에 종료하세요.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>모양</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>애플리케이션 믹서</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>애플리케이션 스트림을 사용할 수 없습니다. PipeWire의 PulseAudio 호환 서비스와 pactl이 필요합니다.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>현재 출력 장치의 애플리케이션 스트림입니다. 이 컨트롤은 운영 체제의 애플리케이션별 볼륨을 변경합니다.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>앱 업데이트</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>앱 업데이트</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>적용됨</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>적용</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>앰프 보정을 적용할까요?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>변경 사항 적용</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>이 조건이 사용 중인 시스템과 일치하는 경우에만 적용하세요.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>프로파일 적용</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>설정 적용</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>권장 EQ 적용</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>'%1'을(를) 삭제하시겠습니까?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>화살표 키로 선택한 지점을 조정하고 Delete로 제거합니다.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>오디오 브리지를 시작하지 못했습니다</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>오디오 버퍼링</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>오디오 드라이버 설정</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>오디오 드라이버 설정이 완료되었습니다. SoundCurrent를 사용하기 전에 Windows를 다시 시작하세요.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>오디오 드라이버 설정이 완료되지 않았습니다: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>오디오 오류: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>오디오 복구 도우미</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>오디오 경로 복구 도우미를 시작할 수 없습니다. SoundCurrent를 복구하거나 다시 설치하세요.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>오디오 설정</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>오디오 설정을 완료하지 못했습니다</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>오디오 설정에 실패했습니다. VB-CABLE을 방금 설치했다면 Windows를 다시 시작한 후 다시 시도하세요.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>오디오 설정을 찾을 수 없습니다. SoundCurrent를 복구하거나 다시 설치하세요.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>오디오 설정이 실행 중입니다. 처리는 일시 중지되었으며 앱은 열린 상태로 유지됩니다.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>자동 헤드룸 %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>자동</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>자동 (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>자동 (연결된 장치에 따라 선택)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>자동 (연결된 마이크에 따라 선택)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>자동 EQ 헤드룸</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>자동 오디오 라우팅을 사용할 수 없음</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>자동 범위</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>연결된 마이크의 음질을 자동 보정합니다. 클릭하면 마이크 EQ를 바이패스합니다</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>평균</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>평균 스펙트럼</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>뒤로</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>배경색</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>밸런스</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>밸런스 위치</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>균형 잡힌 음색</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>밴드 %1 게인</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>밴드</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>슬라이더 옆 막대는 EQ 적용 후의 추정 레벨을 표시합니다. 빨간색 피크 표시는 클리핑 가능성을 경고합니다.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>저음 강화</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>저음 감쇠</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>저음 강화</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>저음 강화는 저역에 무게감을 더하고, 프레즌스는 고역에 디테일을 더하며, 스테레오 폭은 스테레오 이미지를 넓히고, 룸 리버브는 실내 반사음을 더하며, 컴프레션은 피크 상한 아래에서 레벨을 고르게 하고 작은 부분을 끌어올립니다. 이 효과들은 출력 레벨을 높일 수 있습니다.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>저음 주파수</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>베이스 기타</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>검정</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>파랑</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>북쉘프 스피커</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>박스 울림</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>브랜드</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>브랜드, 제품군 및 모델은 필수입니다 (각각 최대 120자).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>밝은 음색</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>갈색</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>브라운 노이즈</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>모든 장비 프로파일 탐색 / 편집</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>버건디</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Studio 처리 바이패스</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>케이블 패킷이 캡처 버퍼 용량을 초과합니다</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>가상 케이블 녹음 엔드포인트는 공유 모드에서 48 kHz 스테레오 부동 소수점 오디오를 지원하지 않습니다</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>캘리브레이션 테스트 신호</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>캘리브레이션 톤 레벨</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>보정은 그래프 보기에서 작동합니다. 튜너가 아닌 보기를 선택하세요.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>취소</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>렌더링 취소</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>SoundCurrent 공용 세션 가드를 확보할 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>PipeWire 스트림을 연결할 수 없습니다</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>PipeWire 루프를 만들 수 없습니다</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>PipeWire 스트림을 만들 수 없습니다</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>앰프 프로파일 폴더를 만들 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>출력 WAVE 파일을 만들 수 없습니다</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>출력 임시 저장 디렉터리를 만들 수 없습니다</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>프로파일 폴더를 만들 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>SoundCurrent 공용 세션 가드를 만들 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>사용자 설정 디렉터리를 만들 수 없습니다</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>실행 중인 이퀄라이저 확인을 완료할 수 없습니다. SoundCurrent는 처리를 활성화하지 않습니다.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>앰프 프로파일 저장을 완료할 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>프로파일 라이브러리 저장을 완료할 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>설정 저장을 완료할 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>실행 중인 이퀄라이저를 확인할 수 없습니다. SoundCurrent는 처리를 활성화하지 않습니다.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>입력 WAVE 파일을 열 수 없습니다</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>임시 출력 디렉터리를 보호할 수 없습니다</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>출력을 게시할 수 없습니다: %1. 하드 링크를 지원하는 파일 시스템에서 새 이름을 선택하세요</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>프로파일 라이브러리를 읽을 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>프로파일을 읽을 수 없거나 파일이 1 MiB를 초과합니다.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>주파수 응답을 읽을 수 없거나 파일이 1 MiB를 초과합니다.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>앰프 프로파일을 저장할 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>프로파일 라이브러리를 저장할 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>프로파일을 저장할 수 없습니다.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>설정을 저장할 수 없습니다</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>WAVE 오디오 데이터 위치로 이동할 수 없습니다</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>측정을 시작할 수 없습니다: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>캡처 바이트: %1, 잡음 바이트: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>기준 캡처</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>첼로</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>중앙</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>센터</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>센터 스피커</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>기본 오디오 엔드포인트 변경</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>자세히 보기 모드로 전환</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>목록 보기 모드로 전환</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>변경 사항이 즉시 적용됩니다</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>변경 사항은 바로 적용됩니다. 어둡게는 SoundCurrent의 원래 모습입니다. 시스템 설정 따르기는 시스템 설정에 맞춰 어둡게와 밝게를 전환하고, 고대비가 켜져 있으면 고대비를 사용합니다. 어떤 강조 색도 어떤 테마와 함께 쓸 수 있으며, 글자가 잘 읽히도록 필요하면 조정됩니다.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>채널</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>채널 %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>채널 구성 수가 엔진과 일치하지 않습니다</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>채널 게인 (0.5 dB 단위)</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>채널 인덱스는 1부터 시작하며 존재하는 채널을 가리켜야 합니다</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>채널 인덱스는 1부터 시작합니다. 기존 출력 파일은 절대 덮어쓰지 않습니다.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>채널 미터</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>채널 믹서</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>채널 수</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>채널 및 라우팅</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>업데이트 확인</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>%1 Hz 확인 중</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>공개된 업데이트 확인 중…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>공개 릴리스와 다운로드한 설치 프로그램을 확인합니다. 업데이트는 자동으로 설치되지 않습니다.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>선택(C)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>기본 제공 프리셋과 다른 이름을 선택하세요.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>재생 소스를 선택하세요</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>오디오 설정 작업을 하나만 선택하세요.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>업데이트 폴더 선택…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>크로매틱</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>데이터 청크가 RIFF 범위를 벗어납니다</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>영화관용 스피커</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>명료도</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>클래식</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>선명한 음성</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>가져온 장비 보정 지우기</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>클릭하여 이퀄라이저를 켜거나 끕니다</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>클리핑 가능성 · 추정 피크 %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>닫기</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>적용된 보정을 유지하고 대화 상자를 닫습니다.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>컬럼 스피커</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>스피커/앰프/마이크/방의 종합 응답이며, 개별 장비를 따로 측정한 결과가 아닙니다. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>컴프레션</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>컴프레서 어택</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>컴프레서 비율</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>컴프레서 릴리스</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>컴프레서 임계값</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>측정 조건</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>측정하기 전에 출력 장치와 마이크를 연결하세요.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>오디오 연결</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>일정한 빔 폭의 스피커</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>복사</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>보정 EQ</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>보정 필터:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>보정 프로파일 (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>효과 상태 메모리를 할당할 수 없습니다</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>출력 WAVE 파일을 닫을 수 없습니다</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>비공개 테스트 폴더를 만들지 못했습니다</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>마이크 설정 폴더를 만들지 못했습니다</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>프리셋 폴더를 만들지 못했습니다.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>낮은 음량의 주파수 스윕을 만들지 못했습니다</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>테스트 톤을 만들지 못했습니다</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>%1의 로컬 활성화 소켓을 만들 수 없습니다: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>디렉터리를 삭제할 수 없습니다.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>프리셋 저장을 완료하지 못했습니다.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>WAVE 출력 버퍼를 비울 수 없습니다</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Windows 오디오 COM을 초기화하지 못했습니다</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>테스트 파형을 열지 못했습니다</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>낮은 음량의 테스트 오디오를 재생하지 못했습니다</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>선택한 출력으로 테스트 오디오를 재생하지 못했습니다</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>출력 음량을 읽지 못했습니다</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>%1 실행에 실패했습니다</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>프리셋을 저장하지 못했습니다.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>오디오 설정을 시작하지 못했습니다: %1. 앱은 열린 상태로 유지됩니다.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>마이크 녹음을 시작하지 못했습니다</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>마이크 필터를 시작하지 못했습니다</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>출력 음량 안전 가드를 시작하지 못했습니다</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>재생 모니터링을 시작할 수 없습니다</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>측정을 시작하지 못했습니다.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>자동 시작 설정을 업데이트하지 못했습니다.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>WAVE 오디오 데이터를 쓸 수 없습니다</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>WAVE 헤더를 쓸 수 없습니다</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>주파수 스윕을 기록하지 못했습니다</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>마이크 설정을 기록하지 못했습니다</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>테스트 톤을 기록하지 못했습니다</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>오디오 엔드포인트 개수 확인</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>새 폴더 만들기</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>새 보정 프로필을 만듭니다.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>마이크 프로필 만들기</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>새 폴더 만들기</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>프로파일 만들기</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>현재 EQ가 유지되었습니다.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>사용자 지정</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>사용자 지정 강조 색(#RRGGBB 형식)</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>사용자 지정 배경</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>사용자 지정 배경색(#RRGGBB 형식)</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>사용자 지정 색</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>%1의 사용자 정의 사본</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>잘라내기</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>댐핑</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>댄스</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>어둡게</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>수정한 날짜</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>감쇠 시간</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>깊은 저음</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>딜레이 / 에코</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>딜레이 설정이 지원 범위를 벗어났습니다</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>딜레이 시간</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>딜레이 웨트 믹스</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>딜레이 웨트 믹스 비율</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>딜레이 웨트 믹스 · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>삭제</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>이 저장된 사용자 지정 프로필을 삭제합니다.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>데님</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>도출 메타데이터가 32 KiB를 초과합니다.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>도출 메타데이터에는 추정 프로필이 필요합니다.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>자세히 보기</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>디렉터리</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>디렉터리:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>마이크 접근 비활성화</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>변경 내용 버리기</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>표시 상한</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>표시 감도</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>후원하기</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>그래프의 빈 곳을 두 번 클릭하면 그 위치에 밴드를 추가합니다.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>업데이트 %1 다운로드 중…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>업데이트 %1 다운로드 중… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>이 앱의 GitHub 릴리스에서 설치 프로그램을 다운로드하고, 릴리스 서명과 SHA-256 체크섬을 확인한 다음 설치 전에 묻습니다.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>곡선의 점을 드래그하거나 아래에서 선택한 밴드를 조절하세요.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>지점을 끌어 보정 곡선을 조정하세요. 두 번 클릭하면 지점이 추가됩니다.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>테스트 재생 완료 대기</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>직접 그린 보정은 청취 조정이며 장비 측정값이 아닙니다.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>드라이브</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>드라이버 설정에 실패했습니다(코드 %1). Windows 보안 설정은 변경되지 않았습니다.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>드라이</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Studio 오디오 연결이 중복되었습니다</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>황혼</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>에코 및 공간감</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>편집 / 사본 저장</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>원본을 변경하지 않고 복사본을 편집합니다.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>이펙트 프리셋</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>이펙트 잔향</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>이펙트</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>효과가 미리 듣기의 상태 메모리 한도인 128 MiB를 초과합니다</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>일렉트로닉</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>음향 개선이 지원 범위를 벗어났습니다</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>오디오 장치 열거</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>엔드포인트 열거</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>이퀄라이저</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>이퀄라이저 및 설정 페이지</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>이퀄라이저 간 충돌</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>이퀄라이저 곡선입니다. 점을 선택하거나 드래그하여 주파수와 게인을 조절하세요.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>이퀄라이저가 꺼져 있습니다. Windows에서 물리 출력을 직접 선택했습니다.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>이퀄라이저가 꺼져 있습니다. 오디오는 일반 출력을 사용합니다.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>이퀄라이저는 계속 실행 중입니다. 트레이 아이콘으로 다시 열거나 종료하세요.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>이퀄라이저 꺼짐</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>이퀄라이저 켜짐</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>이퀄라이저 켜기 또는 끄기</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>장비 브랜드</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>장비 제품군</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>장비 종류는 스피커, 마이크 또는 앰프여야 합니다.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>장비 프로파일 (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>장비 프로파일 편집기</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>장비 프로파일 (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>브랜드, 제품군 및 모델별 장비 프로파일</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>장비 프로파일 — 브랜드 / 제품군 / 모델</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>장비 리소스가 없습니다.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>장비 하위 유형</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>장비 유형</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>에스프레소</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>프로필 추정</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>밴드 %1 부근의 추정 출력 레벨</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>%1 부근의 추정 출력: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>추정 출력 피크 및 클리핑 가능성</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>추정 전체 출력 레벨</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>추정 전체 출력 피크: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>추정 피크 %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>추정 피크: EQ 꺼짐</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>추정 피크: 오디오 대기 중</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>이 주파수 부근의 EQ 적용 후 추정 레벨</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>포스트 게인과 밸런스를 포함한 EQ 적용 후 추정 출력 피크</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>추정 프로필</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>스키마 4에는 추정 프로필 상태가 필요합니다.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>추정 프로필에는 도출 메타데이터가 필요합니다.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>추정 프로필에는 방법과 한계가 필요합니다.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>추정 응답이 지원 범위를 초과합니다.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>RIFF 청크가 너무 많습니다</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>SoundCurrent Studio를 종료하고 일반 오디오 출력으로 복원</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>문자열 확장 테스트 언어</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>익스팬션 / 컴프레션</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>JSON 장비 프로파일이 필요합니다. 주파수 응답 텍스트는 응답 가져오기 버튼으로 가져오세요.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>각 데이터 줄에는 주파수 (Hz)와 상대 측정 응답 (dB)이 필요합니다.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>내보내기</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>JSON 내보내기</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>프로파일 내보내기</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>선택한 프로필을 JSON 파일로 내보냅니다.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>FFT 크기</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>FPS 발소리</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>제품군</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>피드백</translation>
    </message>
    <message>
      <source>File</source>
      <translation>파일</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>파일 이름(N):</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>파일</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>파일 형식:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>필터 Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>필터 유형</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>필터 값은 숫자여야 합니다.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>필터가 주파수, 게인 또는 Q 제한을 초과합니다.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>디렉터리 찾기</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>플랫</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>플로어스탠딩 스피커</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>폴더</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>시스템 설정 따르기</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>숲</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>앞으로</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>프레임: %1 · FFT: %2 ms · 해상도: %3 · 창 길이: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>화면 고정</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>주파수</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>주파수 (Hz)</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>주파수 눈금</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>전면 L/R 음질 개선 (모노 지원). 다른 채널은 각자의 Studio 이펙트를 유지합니다. 각 개선량을 0으로 설정하면 해당 기능을 바이패스합니다.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>전방 왼쪽</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>전방 오른쪽</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>게인</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>게인 / 극성</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>게인 (dB)</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>게임</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>뒤로 이동</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>앞으로 이동</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>부모 디렉터리로 이동</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>금색</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>그래파이트</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>회색</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>초록</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>격자</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>기타</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>헤드폰</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>헤더</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>도움말</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>고급 컨트롤 숨기기</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>고대비</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>하이패스</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>하이 셸프</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>하이 셸프 필터</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>힙합</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>기록 길이</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>그래프가 상단 아래로 몇 데시벨을 표시할지 정합니다. 노이즈 플로어를 보려면 값을 높이세요. 그래프에서 Ctrl+휠로도 바꿀 수 있습니다.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>실내, 마이크, 의복 및 배치의 알 수 없는 영향이 이 추정에 남는다는 점을 이해합니다.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>얼음색</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>무시</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>가져오기</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>JSON 가져오기</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>장비 프로파일 가져오기, 만들기 및 편집</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>장비 프로파일 가져오기</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>측정된 앰프 보정 가져오기</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>측정된 프로파일 가져오기</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>프로파일을 가져오시겠습니까?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>상대 측정 응답 가져오기</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>주파수 응답 텍스트 가져오기</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>%1 가져옴; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>벽 매립형 스피커</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>프리뷰 릴리스 포함</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>WAVE 출력이 불완전합니다</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>오디오 캡처 초기화</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>마이크 녹음 초기화</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>스피커 출력 초기화</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>테스트 재생 초기화</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>입력 WAVE 파일</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>입력 채널</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>입력 게인</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>입력 채널 수가 Studio 레이아웃보다 많습니다. 같거나 더 많은 채널의 레이아웃을 선택하세요</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>입력 파일이 RIFF/WAVE 형식에 비해 너무 짧습니다</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>입력: PCM16/24/32 또는 float32 RIFF/WAVE. 출력: float32 확장 WAVE 형식.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>오디오 드라이버 설정을 통해 SoundCurrent Audio를 설치한 다음 앱을 다시 열어 마이크 오디오 경로를 활성화하세요.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>VB-CABLE이 없으면 설치(관리자 승인 필요)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>이 버전에 새 패키지를 덮어 설치하세요. 제거할 필요가 없으며 프리셋과 프로파일은 유지됩니다. 작업을 저장하고 종료한 다음 (창만 닫으면 계속 실행됩니다), 업데이트를 설치한 후 다시 여세요.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>%1을 설치하거나 업데이트합니다. 이전 버전을 제거할 필요는 없습니다. 설정, 프리셋 및 장비 프로필은 유지됩니다.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>공유 SoundCurrent Audio 드라이버 설치 또는 업데이트</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>업데이트 설치</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>설치된 버전: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>악기</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>인터페이스 언어</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>잘못된 EQ 밴드</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>RIFF 크기가 유효하지 않습니다</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Studio 채널 수가 잘못되었습니다</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Studio 채널 이름 또는 필터 목록이 잘못되었습니다</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Studio 프로필의 채널 수가 잘못되었습니다</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Studio 오디오 연결이 잘못되었습니다</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>잘못된 Studio 라우팅 행렬</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>잘못된 Studio 설정</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>WAVE 프레임 정렬 또는 바이트 전송률이 유효하지 않습니다</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>WAVE 읽기 버퍼가 유효하지 않습니다</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>분석 설정이 잘못되었습니다. FFT 창은 250 ms 이하여야 하며 주파수는 캡처한 오디오 대역 안에 있어야 합니다.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>잘못된 오디오 경로: 루프백 캡처에는 별도의 재생 소스가 필요합니다</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>오디오 설정을 요청한 프로세스가 유효하지 않습니다.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>잘못된 보정 오디오</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>채널 게인이 잘못되었거나 EQ 밴드가 너무 많습니다</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>음향 개선 매개변수 수가 잘못되었습니다</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>음향 개선 매개변수의 데이터 유형이 잘못되었습니다</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>잘못된 음질 향상 설정</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>잘못된 이퀄라이저 설정</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>장비 하위 유형 또는 구동 방식이 잘못되었습니다</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>추정 장비 종류가 잘못되었습니다.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>추정 프로필 상태가 잘못되었습니다.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>필터 유형이 잘못되었습니다</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>잘못된 필터입니다.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>유한 숫자 인수가 유효하지 않습니다</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>부동 소수점 WAVE 형식이 유효하지 않습니다</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>잘못된 입력 게인</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>측정된 앰프 프로파일이 잘못되었습니다. 모델, HTTPS 측정 출처, 측정 조건 및 제한 범위 내의 PK/LS/HS 필터 1~16개가 필요합니다. README의 프로파일 형식을 참조하세요.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>잘못된 마이크 조정 설정</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>측정 응답이 잘못되었거나 순서가 올바르지 않습니다.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>응답 데이터가 잘못되었거나 순서가 올바르지 않습니다.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>출력 WAVE 형식이 유효하지 않습니다</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>출력 스피커 채널 마스크가 유효하지 않습니다</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>잘못된 처리 버퍼</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>잘못된 프로파일 라이브러리입니다.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>pactl의 응답이 잘못되었습니다</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>잘못된 응답 지점입니다.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>채널 인덱스 또는 믹스 계수가 잘못되었습니다</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>오디오 연결의 숫자 값이 잘못되었습니다</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>잘못된 라우팅 버퍼</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>잘못된 라우팅 행렬</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>스피커 보정 필터 수가 잘못되었습니다</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>스피커 필터 유형이 잘못되었습니다</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>스피커 식별 정보가 잘못되었습니다</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>잘못된 스피커 믹스 형식</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>유효 비트 수가 올바르지 않습니다</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>재즈</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>현재 EQ 유지</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>이전 재생 소스를 유지했습니다.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>알려진 구성 요소 응답</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>언어 및 지역 설정</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>대형 홀</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>라벤더</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>레이아웃</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>왼쪽</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>좌우 밸런스</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>레벨 표시 갱신 간격</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>레벨 갱신</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>라이브러리가 16 MiB를 초과합니다.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>밝게</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>리미터</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>선형</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>경로 선형 게인 (음수 = 극성 반전)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>오디오 엔드포인트 목록 가져오기</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>장소와 책갈피 목록</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>목록으로 보기</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>감상 프리셋</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>라이브</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>활성 레이아웃이 적용 대기 중인 레이아웃과 다릅니다</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>로파이</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>프리셋 불러오기</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>EQ 잠금</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>이퀄라이저 설정 잠금</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>로그</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>다음에서 찾기:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>라우드니스 보정</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>로우패스</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>로우 셸프</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>로우 셸프 필터</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>메이크업 게인</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>프로필 관리</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>만돌린</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>제조사</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>최고 주파수</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>앰프 프로파일 최대 개수인 32개에 도달했습니다.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>최대 스테레오 폭</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>측정</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>마이크로 스피커와 공간이 소리를 어떻게 바꾸는지 측정하고, 제안된 재생 EQ 보정을 미리 봅니다.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>스피커, 실내 및 마이크 응답 측정</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>측정된 전체 경로</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>측정한 청취 위치</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>측정된 모델 보정은 감상 EQ에 추가됩니다. 이후에도 저음을 더하거나 각 밴드를 조절할 수 있습니다. 보수적인 게인 제한이 적용되며, 실내 및 앰프의 영향은 시스템 측정이 필요합니다.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>측정된 응답</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>측정된 응답(제공된 경우). 세로 눈금은 상대 dB입니다.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>실측 응답은 최소 두 옥타브 겹쳐야 합니다.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>측정 조건은 필수입니다.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>측정 조건: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>측정 데이터가 불완전했습니다.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>측정에 실패했습니다. 테스트 레벨을 높이거나 마이크를 더 가까이 옮겨 보세요.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>측정 실패: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>측정이 중지되었습니다.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>측정: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>메탈</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>미터가 현재 재생을 표시합니다</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>마이크 게인</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>마이크</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>마이크 %1 조절</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>마이크 EQ가 꺼져 있습니다.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>마이크 접근이 비활성화되어 있습니다.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>마이크 오디오 브리지를 시작하지 못했습니다</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>재생 중 마이크 녹음이 중지되었습니다</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>테스트 중 마이크 녹음이 중지되었습니다</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>마이크 오류: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>마이크 필터가 나타나지 않았습니다</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>마이크 필터가 사라졌습니다</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>마이크 게인 조절</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>마이크 입력 장치</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>마이크 녹음 처리가 멈췄습니다</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>마이크 녹음에 클리핑이 발생합니다. 마이크 게인이나 부스트를 낮춘 후 다시 측정하세요.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>마이크 응답</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>마이크 경로</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>마이크 시작 시간 초과</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>자정</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>최저 주파수</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>민트</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>RIFF 패딩 바이트가 없습니다</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>옵션 값이 없습니다</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>WAVE 오디오 데이터가 없거나 불완전합니다</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>WAVE 형식 메타데이터가 없거나 중복되었거나 너무 큽니다</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>믹스</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>믹서</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>모델</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>모노</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>이끼</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>오른쪽으로 이동하면 조정 범위가 넓어집니다.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>L 또는 R 쪽으로 이동하면 반대쪽 채널의 레벨이 줄어듭니다. 중앙에서는 두 채널 모두 원래 레벨을 유지합니다</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>영화</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>여러 WAVE 데이터 청크는 지원되지 않습니다</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>음악 모드</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>음소거</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>내 장비</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>이름</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>자연스러운 마이크 EQ</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>자연스러운 마이크 EQ 켜짐 · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>자연스러운 마이크 이퀄라이저 켜기 또는 끄기</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>네이비</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>새 폴더</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>새 프로필</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>새 렌더링 WAVE 파일</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>야간 감상</translation>
    </message>
    <message>
      <source>No</source>
      <translation>아니요</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>활성 애플리케이션 오디오 스트림이 없습니다.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>오디오 경로를 찾을 수 없음</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>가져온 장비 보정이 선택되지 않았습니다.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>측정된 앰프 보정이 선택되지 않았습니다. 홍보용 주파수 범위 사양만으로는 보정 곡선을 구할 수 없습니다.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>연결된 마이크가 없습니다.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>모델 보정이 선택되지 않았습니다. 감상 EQ는 정상적으로 작동합니다.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>더 새로운 공개 릴리스가 없습니다. 다운로드한 설치 프로그램도 확인합니다.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>사용 가능한 출력 장치가 없습니다.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>연결된 출력 장치가 없습니다.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>선택한 재생 소스가 없어 %1을(를) 사용합니다. 재생 소스에서 변경할 수 있습니다.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>모두 아니요</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>없음 — 내 EQ 사용</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>광대역 기준 데이터가 부족합니다.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>음표 격자</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>재생 중: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>숫자 및 날짜 형식</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>이퀄라이저 밴드 수</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>확인</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>바다</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>옥타브</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>오프라인</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>오프라인 WAVE 렌더링</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>오프라인 편집 — 현재 재생 유지</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>오프라인 편집. 현재 재생은 마지막 실시간 Studio 구성을 유지합니다.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>오프라인 렌더링과 무음 미터 테스트는 모든 채널을 지원합니다.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>무지향성 스피커</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>켜짐 · %1에서 재생 중</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>PCM16/24/32 또는 float32 WAVE만 지원됩니다</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>리틀 엔디언 바이트 순서의 RIFF/WAVE만 지원됩니다</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>로그인할 때 시작되는 SoundCurrent 앱은 하나뿐입니다. 이 옵션을 켜면 다른 앱의 자동 시작 설정을 대체합니다. 트레이 아이콘을 사용할 수 있으면 백그라운드에서 시작합니다.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>열기</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Studio 설정 열기</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>VB-Audio 제어판을 열어 케이블 지연 시간과 내부 샘플 레이트를 설정합니다. 오디오 재생 중에 변경하면 재생이 중단될 수 있습니다.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>VB-CABLE 제어판 열기</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Studio와 EQ용으로 저장된 전체 설정(.scall) 열기</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>모두 열기</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>오디오 스트림 열기</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>가상 케이블 캡처 스트림 열기</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>가상 케이블 녹음 엔드포인트 열기</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>엔드포인트 열기</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>엔드포인트 볼륨 인터페이스 열기</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>마이크 읽기 인터페이스 열기</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>릴리스 다운로드 페이지 열기</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>스피커 엔드포인트 열기</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>스피커 재생 스트림 열기</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>테스트 재생 쓰기 인터페이스 열기</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>추정 응답과 보정을 편집기에서 엽니다. 아직 저장하거나 적용하지 않습니다.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>업데이트 폴더 열기</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>%1 설치 프로그램을 여는 중...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>주황</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>실외용 스피커</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>출력 파일이 이미 있습니다. 새 파일 이름을 선택하세요</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>출력 장치</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>출력 장치를 더 이상 사용할 수 없습니다</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>출력이 RIFF/WAVE의 4 GiB 제한을 초과합니다</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>출력 게인</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>출력에 음량 채널이 없습니다</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>출력, 버퍼링, 모양, 언어, 시작 및 업데이트</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>전체 출력</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>연한 파랑</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>연한 초록</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>팔레트</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>패널 스피커</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>종이</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>부모 디렉터리</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>붙여넣기</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>피크</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>클리핑 전 피크: %1; 클리핑된 샘플 수: %2; 잘못된 샘플 수: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>피크 상한</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>피크 홀드</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>피크 마커</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>피킹</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>벨 필터</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>형광</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>피아노</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>분홍</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>핑크 노이즈</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>PipeWire 실시간 스트림은 최대 64개 채널을 지원합니다. 더 큰 채널 배치에는 오프라인 렌더링을 사용하세요</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>PipeWire 스트림 실패</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>낮은 음량의 테스트 오디오를 재생하고 권장 재생 EQ 변경을 미리 확인</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>재생</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>재생 모니터</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>재생 소스</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>재생 소스 장치</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>20 Hz에서 25 kHz까지 로그 스윕 재생 중</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>브라운 노이즈를 약 %1초 동안 재생 중</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>핑크 노이즈를 약 %1초 동안 재생 중</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>낮은 음량의 테스트 오디오를 재생 중입니다. 불편하면 중지하세요.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>화이트 노이즈를 약 %1초 동안 재생 중</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>마이크 프로파일을 선택하려면 마이크를 연결하세요</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>자두색</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>팟캐스트</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>팝</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>휴대용 PA 스피커</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>포스트 게인</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>이퀄라이저 적용 후 포스트 게인</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>출력 게인은 유한한 값이어야 하며 -84에서 +24 dB 사이여야 합니다</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>포스트 게인 값 (데시벨)</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>프레즌스</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>프레즌스 주파수</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>프리셋 이름:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>프리셋, EQ 밴드, 포스트 게인 및 밸런스 변경 방지</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>미리 듣기</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>미리 듣기는 임시입니다. 편집기를 닫으면 이전 보정으로 돌아갑니다.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>프로파일</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>프로파일 세부 정보</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>프로파일이 1 MiB 제한을 초과합니다.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>프로파일 라이브러리가 16 MiB를 초과합니다.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>프로파일 메타데이터가 너무 깁니다.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>프로파일은 읽을 수 있어야 하며 64 KiB보다 작아야 합니다.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>프로필을 선택하면 즉시 적용됩니다.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>프로파일에는 보정 필터 1~32개가 필요합니다.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>공개 측정 출처: &lt;a href="https://www.spinorama.org/"&gt;스피커 측정 / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton 일련번호별 교정&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP 일련번호별 교정&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann 마이크 특성 그래프&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 응답 그래프&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;앰프 측정&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>공개 프로파일에는 HTTPS 측정 출처가 필요합니다.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>공개 릴리스를 확인하지 못했습니다. 릴리스 다운로드 페이지 열기를 사용하세요. 다운로드한 설치 프로그램은 계속 로컬에서 감지됩니다.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>공개된 주파수 응답 및 편집 가능한 보정 곡선</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>공개 업데이트 %1을 사용할 수 있습니다. 릴리스 다운로드 페이지를 열고 이 버전에 덮어 설치한 후 다시 여세요.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>게시된 업데이트 %1을(를) 사용할 수 있습니다. 업데이트 설치를 사용해 다운로드, 확인 및 설치하세요.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>타격감 있는 저음</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>보라</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>낮은 음량의 로그 스윕</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>종료</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>제거하기 전에 %1을 종료하세요.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>업데이트하기 전에 %1을 종료하세요. 창을 닫아도 앱은 계속 실행됩니다. 제거할 필요는 없습니다.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>SoundCurrent Studio 종료</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>공유 드라이버를 변경하기 전에 실행 중인 모든 SoundCurrent 앱을 종료하세요. 한 앱을 제거해도 다른 앱이 드라이버를 계속 사용하면 드라이버는 유지됩니다.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>드라이버 설치 전에 실행 중인 모든 이퀄라이저를 종료하세요. 마지막 SoundCurrent 앱을 제거할 때 해당 제거 프로그램에서 VB-CABLE 제거를 선택할 수 있습니다. 다른 소프트웨어에도 이 케이블이 필요할 수 있습니다. 추가 A/B 케이블은 포함되어 있지 않습니다.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>앱 종료</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>공유 오디오 드라이버를 변경하기 전에 실행 중인 SoundCurrent 앱을 종료하고 오디오 복구가 완료될 때까지 기다리세요.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>VB-CABLE을 변경하기 전에 다음을 종료하세요: %1.</translation>
    </message>
    <message>
      <source>R</source>
      <translation>R</translation>
    </message>
    <message>
      <source>R&amp;B</source>
      <translation>R&amp;B</translation>
    </message>
    <message>
      <source>Read audio endpoint</source>
      <translation>오디오 엔드포인트 읽기</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>오디오 엔드포인트 ID 읽기</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>오디오 엔드포인트 이름 읽기</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>오디오 엔드포인트 속성 읽기</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>가상 케이블 오디오 읽기</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>가상 케이블 캡처 인터페이스 가져오기</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>가상 케이블 채널 배치 읽기</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>가상 케이블 패킷 크기 읽기</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>가상 케이블 스피커 마스크 읽기</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>기본 출력 ID 읽기</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>기본 출력 엔드포인트 읽기</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>마이크 믹스 형식 읽기</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>마이크 패킷 크기 읽기</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>마이크 샘플 값 읽기</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>가상 케이블의 다음 패킷 크기 읽기</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>다음 마이크 패킷 읽기</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>출력 버퍼 사용량 읽기</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>출력 레벨 읽기</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>출력 음소거 상태 읽기</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>스피커 레벨 읽기</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>스피커 믹스 형식 읽기</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>스피커 음소거 상태 읽기</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>스피커 재생 인터페이스 가져오기</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>스피커 볼륨 읽기</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>테스트 재생 버퍼의 오디오 프레임 수 읽기</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>가상 출력 믹스 형식 읽기</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>후방 왼쪽</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>후방 오른쪽</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>최근 장소</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>빨강</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>다시 실행</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>마지막으로 실행 취소한 이퀄라이저 변경 다시 실행</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>선택한 페이지에서 마지막으로 실행 취소한 변경 다시 실행 (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>기준 비교에는 음원, 방, 기준 마이크의 영향이 포함됩니다. 마이크만 따로 측정한 결과나 인증된 측정이 아닙니다.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>애플리케이션 새로 고침</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>장치 새로 고침</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>상대 측정에는 스피커, 실내 및 마이크 응답이 포함됩니다. 권장 변경은 각 측정 주파수에서 3 dB 이내로 제한됩니다.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>가상 케이블 오디오 패킷 해제</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>마이크 패킷 해제</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>스피커 버퍼 해제</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>테스트 재생 버퍼 해제</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>업데이트를 사용할 수 있거나 다시 시작이 필요할 때 알림</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>VB-CABLE을 제거할까요?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>지점 제거</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>선택 항목 제거</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>선택한 경로 제거</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>공유 VB-CABLE 드라이버도 제거할까요? 다른 사용자, 녹음 앱 또는 음성 도구에서 필요할 수 있습니다. 승인하면 공식 제거 프로그램이 열립니다. 그런 다음 Remove Driver를 클릭하세요. 거부하면 케이블을 유지하고 SoundCurrent만 제거합니다.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>이름 바꾸기(R)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>오디오 파일 렌더링…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>렌더링이 취소되었습니다. 출력 파일은 생성되지 않았습니다</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>렌더링: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>렌더링 완료: 채널 %1 -&gt; %2, 프레임 수 %3, 샘플레이트 %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>렌더링한 채널 수: %1. 클리핑된 샘플 수: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>렌더링 중…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>불완전한 VB-CABLE 설치 복구</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>초기화</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>강조 색 재설정</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>모두 초기화</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>모든 애플리케이션 설정을 초기화하고 종료하시겠습니까? 사용자 지정 장비 프로필과 저장된 파일은 유지됩니다. 이 작업은 실행 취소할 수 없습니다.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>모든 라우팅 초기화</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>음질 개선 초기화</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>마이크 음색 초기화</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>플랫으로 초기화</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>응답 데이터 (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>응답이 4096개 지점을 초과합니다.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>응답 주파수는 오름차순이어야 하며 값은 유한하고 제한 범위 안에 있어야 합니다.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>응답에 사용 가능한 오디오 대역이 없습니다.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>응답 가져오기</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>응답에는 측정 지점 2~4096개가 필요합니다.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>VB-CABLE을 사용하기 전에 Windows를 다시 시작하세요. 오디오 설정은 완료되었지만 드라이버와 해당 설정에는 시스템 다시 시작이 필요합니다.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>이퀄라이저 또는 VB-CABLE 설정을 사용하기 전에 Windows를 다시 시작하세요. 오디오 드라이버 변경에는 시스템 다시 시작이 필요합니다.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>선택한 언어와 형식으로 지금 다시 시작합니다. 앱이 다시 시작되는 동안 오디오가 잠시 끊깁니다.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>기본값 복원</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>실행 취소한 EQ 설정 복원 (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>이전 EQ 설정 복원 (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>다시 시도</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>리버브</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>리버브 댐핑</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>리버브 감쇠 시간</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>리버브 설정이 지원 범위를 벗어났습니다</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>리버브 웨트 믹스</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>리버브 웨트 믹스 비율</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>리버브 웨트 믹스 · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>추정 프로필 검토</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>리듬 에코</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>오른쪽</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>오른쪽에서 왼쪽으로 표시하는 테스트 언어</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>록</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>룸 리버브</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>장미</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>라우팅 게인은 -120에서 +12 dB 사이여야 합니다</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>선택한 출력 채널로 연결되는 경로</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>세이지</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>모래색</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>저장</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>모두 저장</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>EQ 프리셋 저장</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Studio 설정 저장</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>모두 다른 이름으로 저장…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>다른 이름으로 저장</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>복사본 저장</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>이미지 저장</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>수정한 프로파일을 저장하시겠습니까?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>프리셋 저장</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>프로파일 저장</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>시스템 응답 프로파일 저장</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>계속하기 전에 작업을 저장하고 실행 중인 앱을 종료하세요. 창을 닫아도 앱은 백그라운드에서 계속 실행됩니다.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>프리셋 “%1”을 저장했습니다.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>스크롤 속도</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>브랜드, 제품군, 모델 또는 측정 조건 검색</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>마이크 EQ용 두 번째 가상 케이블</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>업데이트할 필터를 선택하거나 추가하기 전에 필터를 제거하세요</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>모두 선택</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>밴드 %1 선택</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>알려진 구성 요소 응답을 1~8개 선택하십시오.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>이 밴드를 선택하여 주파수, 게인 및 Q를 편집하세요</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>선택한 오디오 장치를 사용할 수 없습니다</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>선택한 밴드</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>선택한 밴드 필터 Q</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>선택한 밴드 주파수</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>선택한 밴드 게인</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>선택한 채널</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>선택한 채널 EQ 필터</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>선택한 출력 장치를 더 이상 사용할 수 없습니다</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>선택한 출력 장치가 분리되었습니다. 자동 출력으로 전환했습니다.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>선택한 스피커의 연결이 끊어졌습니다</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>개별 저음량 톤</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>이퀄라이저용 스피커 레벨을 최대로 설정</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>출력 레벨 설정</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>출력 음소거 상태 설정</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>경로 설정</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>%2용 %1을 설정합니다.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>공유 %1 드라이버를 설정하는 중...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>설정</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>설정 &amp;&amp; 캘리브레이션</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>설정이 초기화되었습니다.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>설정을 읽을 수 없거나 8 MiB를 초과합니다</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>설치 프로그램이 드라이버를 확인하지 못했습니다. 앱 또는 시작 메뉴의 %1에서 다시 시도할 수 있습니다.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>설치 프로그램이 VB-Audio의 서명된 설치 프로그램을 엽니다. Install Driver를 클릭한 후 Windows를 다시 시작하고 이퀄라이저나 VB-CABLE 설정을 사용하세요.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>공통 EQ와 채널 EQ의 필터 합계가 96개를 초과합니다. 일부 채널 필터를 제거하세요</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>공유 오디오 드라이버 제거가 완료되지 않았습니다. 다시 시도할 수 있도록 이 앱을 유지했습니다. 실행 중인 모든 SoundCurrent 앱을 종료한 후 제거를 다시 시도하세요.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>바로 가기</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>간격을 줄이면 레벨 표시가 더 자주 갱신되고 CPU 사용량이 증가합니다. 오디오 데이터 공급에 따라 실제 갱신 속도가 제한될 수 있습니다</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>EQ 응답 곡선 표시</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>각 주파수 레벨에 점차 내려가는 피크 홀드 선 표시</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>고급 컨트롤 표시</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>코드 표시</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>수정 날짜 표시</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>이전 명령 표시</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>숨김 파일 표시(H)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>명령 더 보기</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>재생 중인 항목 표시</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>주파수 레벨에 피크 마커 표시</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>작은 음 표시</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>저장된 사용자 지정 프로필만 표시합니다.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>크기 표시</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>유형 표시</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>측면 왼쪽</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>측면 오른쪽</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>사이드바</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>크기</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>캡처 버퍼 크기 확인</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>출력 버퍼 크기 확인</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>테스트 재생 버퍼 크기 확인</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>하늘</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>슬랩백 에코</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>슬레이트</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>소형 스피커</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>작은 방</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>버퍼가 작으면 지연이 줄지만 잡음이 생길 수 있습니다. 자동은 Linux 기본값을 유지하고 Windows에서 40ms를 요청합니다. 장치가 요청을 조정할 수 있습니다. 적용하면 실행 중인 오디오가 잠시 다시 시작됩니다.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>부드러운 고음</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>솔로</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>음질 개선</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio가 이미 있습니다. 드라이버 설정을 활성화한 상태로 두면 설치 프로그램이 이 앱을 등록하고 다른 SoundCurrent 앱에서도 공유 드라이버를 사용할 수 있도록 유지합니다.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio가 준비되었습니다. 앱을 열고 스피커나 헤드폰을 선택하세요.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio가 설치되어 있으면 자체 마이크 경로를 제공합니다. VB-CABLE에서 마이크와 스피커 EQ를 동시에 사용하려면 별도로 설치한 두 번째 케이블 (A 또는 B)이 필요합니다. 녹음 앱에서 해당 케이블을 선택하세요. 자동 설정은 사용할 수 있는 경우 SoundCurrent 경로를 우선합니다.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio는 재생 오디오를 앱을 통해 전달합니다. 앱 안에서 실제 스피커나 헤드폰을 선택하세요. 해당 하드웨어 드라이버는 유지됩니다.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ가 이미 재생 오디오를 처리 중입니다. 종료한 후 SoundCurrent Studio를 활성화하세요.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>SoundCurrent Studio 오프라인 렌더러 (오디오 장치 불필요)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>전체 SoundCurrent 설정 (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent는 재생을 라우팅하려면 가상 오디오 엔드포인트가 필요하며, 이를 직접 설치하지 않습니다. 제조사 웹사이트에서 가상 오디오 드라이버를 설치한 다음 Windows를 다시 시작하세요.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>SoundCurrent 스윕 또는 톤 측정; 중앙값 기준; 마이크 EQ 우회됨. 재생 EQ의 영향이 포함될 수 있습니다.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>사운드바</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>출처</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>출처: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>스피커</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>스피커 &amp;&amp; 실내 캘리브레이션</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>스피커 + 실내 점검</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>스피커 및 실내 측정</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>스피커 필터가 보수적인 제한 범위를 벗어납니다</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>스피커 제조사</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>스피커 채널 마스크가 채널 수와 일치하지 않습니다</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>스피커 모델 프로파일</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>스피커 프로파일 세부 정보</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>스피커 프로파일 리소스가 없습니다</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>스피커 유형</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>스피커/앰프 모델 보정</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>스펙트로그램</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>스펙트럼</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: 보정 게인은 %1, Q는 %2로 제한됩니다. %3 미만의 부스트는 제외됩니다. 청취 프리셋은 별도로 더해집니다.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>가상 케이블 오디오 캡처 시작</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>마이크 녹음 시작</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>낮은 음량으로 시작하세요. 마이크가 톤을 감지하지 못할 때만 높이세요.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>스피커 출력 시작</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>테스트 재생 시작</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>로그인할 때 시작</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>자동 시작</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>강철</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>값 감소</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>값 증가</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>스테레오</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>스테레오 폭</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>돌</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>오디오 드라이버를 변경하기 전에 마이크 캘리브레이션을 중지하세요.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>톤 중지</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Studio 채널 수</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Studio 채널 출력 레벨</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Studio 채널 &amp;&amp; 이펙트</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Studio 이펙트 프리셋</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Studio 프로필에 잘못된 불리언 필드가 있습니다</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Studio 프로필에 잘못된 숫자 필드가 있습니다</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Studio 선택 채널</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Studio 설정이 준비되었습니다. 이퀄라이저 탭에서 재생을 켜세요.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Studio 설정 (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>오프라인 검토용으로 Studio 설정을 불러왔습니다. 라이브로 사용하려면 오프라인 편집 옵션을 끄세요.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Studio 설정을 저장했습니다.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>전체 경로 응답에서 알려진 실측 응답을 빼고 추정 보정을 검토합니다.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>권장 EQ를 적용했습니다. 유지하려면 프리셋 저장을 사용하세요.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>재생 EQ의 권장 변경</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>서라운드 스피커</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>시스템 강조 색</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>시스템 응답 프로파일 편집기를 열었습니다. 저장한 프로파일은 장비 라이브러리에서 사용할 수 있습니다.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>시스템 음량</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>TV 대사</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>효과의 잔향 길이는 0초에서 30초 사이여야 합니다</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>청록</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>생성된 무음 신호로 채널 미터 테스트</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>테스트 레벨</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>테스트 레벨이 허용 범위를 벗어납니다</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>테스트 모드</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>기존 밴드와 너무 가깝습니다. 대신 그 밴드를 끌어 옮기세요.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>VB-CABLE 패키지가 없습니다. SoundCurrent 설치를 복구하세요.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>오디오 프로세서가 예기치 않게 중지되었습니다.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>오디오 준비 상태 확인 도우미가 없습니다. SoundCurrent 설치를 복구하세요.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>사용자 지정 라이브러리에는 최대 256개 프로파일을 저장할 수 있습니다.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>다운로드한 설치 프로그램이 확인 후 변경되었습니다. 아무것도 설치되지 않았습니다.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>다운로드한 설치 프로그램이 릴리스에 게시된 체크섬과 일치하지 않아 삭제했습니다. 아무것도 설치되지 않았습니다.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>다운로드한 설치 프로그램의 디지털 서명이 유효하지 않아 삭제했습니다. 아무것도 설치되지 않았습니다.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>드라이버 관리자가 서명되지 않았습니다. 서명된 SoundCurrent 릴리스를 설치하세요.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>드라이버 패키지가 불완전하거나 Windows에서 서명을 확인할 수 없습니다.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>이퀄라이저의 밴드 수가 이미 최대입니다(%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>불완전한 VB-CABLE 설치가 제거되었습니다. Windows를 다시 시작하고 %1을 다시 열어 Install Driver를 클릭한 후 한 번 더 다시 시작하세요.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>설치 프로그램을 시작할 수 없습니다. 업데이트 폴더를 열고 앱을 종료한 후 실행하세요.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>오디오 라우팅을 유지하는 설정 도우미가 없습니다.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>공유 드라이버 관리자가 없습니다. 앱 설치를 복구하세요.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>업데이트를 업데이트 폴더에 저장할 수 없습니다. 아무것도 설치되지 않았습니다.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>게시된 체크섬이 없어 업데이트를 확인할 수 없습니다. 아무것도 설치되지 않았습니다.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>업데이트 다운로드가 완료되지 않았습니다. 아무것도 설치되지 않았습니다.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>업데이트 응답이 잘못되었습니다. 설치 프로그램은 열리지 않았습니다.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>업데이트의 릴리스 서명이 없거나 유효하지 않습니다. 아무것도 설치되지 않았습니다.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>테마</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>테마 기본값</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>이 Studio 레이아웃은 출력 장치보다 채널 수가 많습니다. 오프라인 편집을 사용하거나 호환되는 장치를 선택하세요.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>이 기능은 이미 반전된 EQ 게인이 아닌 측정 응답을 가져옵니다. 장비 유형을 확인하세요. 절대 SPL은 가져오기 전에 정규화해야 합니다.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>이는 추정된 잔여 응답이며 인증된 장비 측정이 아닙니다. 실내, 마이크, 의복, 배치 또는 인터페이스의 알 수 없는 영향이 남습니다. 공개된 곡선이 실제 구성과 다를 수 있습니다. 깊은 상쇄나 측정하지 않은 주파수를 보정하지 마십시오.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>이 프로파일이 변경되었습니다. 나가기 전에 사용자 지정 사본을 저장하시겠습니까?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>이퀄라이저 싱크 대기 시간이 초과되었습니다: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>마이크에 도달한 테스트 오디오가 너무 작습니다. 마이크를 더 가까이 옮기거나 테스트 레벨을 조금 높이세요.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Studio 채널에 필터가 너무 많습니다</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Studio 오디오 연결이 너무 많습니다</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>투어용 PA 스피커</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>트랜지언트 표시</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>번역 범위: 전체 %2개 메시지 중 %1개. 누락된 번역은 영어로 표시됩니다. 언어 팩은 미검증 상태이며 원어민 검토를 기다리고 있습니다.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>고음 디테일</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>트림</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>트림 · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>WAVE 파일이 불완전합니다</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>데이터 청크 헤더가 불완전합니다</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>확장 가능한 WAVE 형식 구조가 불완전합니다</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>튜너</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>이퀄라이저 끄기</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>이퀄라이저 켜기</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>측정한 응답 데이터를 보정 곡선으로 변환합니다.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>미리 듣기 전에 이퀄라이저 또는 마이크 EQ를 켜세요.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>실시간 처리에 새 채널 배치를 적용하기 전에 재생을 끄세요</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>유형</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>우쿨렐레</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>미분류 장비</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>실행 취소</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>마지막 이퀄라이저 변경 실행 취소</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>선택한 페이지의 마지막 변경 실행 취소 (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>제거</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>알 수 없음</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>알 수 없는 애플리케이션</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>알 수 없는 옵션: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>EQ 잠금 해제</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>프로파일을 편집하기 전에 컨트롤 잠금을 해제하고 측정을 종료하세요.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>이퀄라이저용 스피커 음소거 해제</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>지원하지 않는 Studio 프로필 형식</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>WAVE 샘플 레이트 또는 채널 수가 지원되지 않습니다</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>지원하지 않는 케이블 채널 수</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>지원하지 않는 장비 프로파일 스키마입니다 (필요한 버전: 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>지원하지 않는 장비 프로필 스키마입니다(2/3/4 필요).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>확장 가능한 WAVE 하위 형식이 지원되지 않습니다</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>지원하지 않는 필터 유형입니다.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>지원하지 않는 마이크 채널 레이아웃입니다</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>지원하지 않는 녹음 형식</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>지원하지 않는 스피커 채널 구성 또는 샘플링 주파수</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>지원하지 않는 스피커 믹스 샘플 형식</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>지원하지 않는 스피커 프로파일 스키마입니다</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>업데이트</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>업데이트 %1을(를) 다운로드하고 확인했습니다: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>업데이트 %1이 다운로드되었습니다: %2. 종료하고 기존 앱에 덮어 설치한 후 다시 여세요.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>업데이트 %1은(는) SoundCurrent 릴리스 키로 서명되었으며 게시된 체크섬과 일치합니다.

%2이(가) 종료되고 설치 프로그램이 열립니다. 지금 설치할까요?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>업데이트 다운로드 폴더</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>선택 항목 업데이트</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>사용법: %1 [옵션]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>조용한 방에서 사용하세요. 스피커, 실내 및 마이크를 함께 측정하므로 결과에 마이크 응답이 포함됩니다.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>전체 경로의 측정값을 가져와 사용하십시오. 해당 경로에 포함된 구성 요소의 실측 응답만 선택하십시오. 보정 필터는 절대 빼지 않습니다.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>시스템 언어 사용</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>시스템 지역 설정 사용</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>이 장비에 선택한 프로필을 사용합니다.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>가상 오디오 드라이버 없이 사용: 아무것도 연결되지 않고 48 kHz로 설정된 여분의 출력을 선택하세요. 그 출력에 연결한 장치에서는 처리되지 않은 소리도 재생됩니다.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>사용자가 가져온 상대 주파수 응답입니다. 사용하기 전에 마이크 방향 / 일련번호 또는 스피커 측정 조건을 지정하세요.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>사용자가 만든 프로필</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE 드라이버가 등록되어 있지만 사용 가능한 오디오 엔드포인트가 없습니다. 설치 프로그램에서 복구할 수 있습니다. 드라이버를 제거하고 컴퓨터를 다시 시작한 후 재설치하고 컴퓨터를 한 번 더 다시 시작하세요.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE이 이미 설치되어 있습니다. 방금 설치하거나 업데이트했다면 이퀄라이저 또는 VB-CABLE 설정을 사용하기 전에 Windows를 다시 시작하세요. 그렇지 않다면 SoundCurrent에서 스피커를 선택하세요.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE이 이미 있으며 재사용됩니다. SoundCurrent의 이퀄라이저를 끄거나 %1을 사용하면 원래 출력을 복원합니다.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE이 설치되지 않았습니다. "%1"을 열고 Windows를 다시 시작한 후 케이블 설정을 여세요.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE이 없습니다. 다시 시작하라는 안내가 있었다면 Windows를 다시 시작한 후 오디오 설정을 다시 시도하세요.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE이 아직 남아 있습니다. 제거 시 다시 시작을 요청했다면 Windows를 다시 시작하고 SoundCurrent 제거를 다시 시도하세요. 그렇지 않다면 공식 설치 프로그램에서 Remove Driver를 완료하세요.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>VB-CABLE 패키지의 체크섬이 일치하지 않습니다. 설치를 복구하세요.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>VB-CABLE 제거가 완료되지 않았습니다. 다시 시도할 수 있도록 이 앱을 유지했습니다.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE은 재생 오디오를 앱을 통해 전달합니다. SoundCurrent에서 스피커를 선택하세요. VB-CABLE은 기부로 지원되는 VB-Audio 소프트웨어입니다: https://vb-cable.com — 기부를 환영합니다.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>VB-CABLE 설정</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>VB-CABLE 설정을 열 수 없습니다. 드라이버를 방금 설치하거나 업데이트했다면 Windows를 다시 시작한 후 다시 시도하세요.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>VB-CABLE 설정이 완료되었습니다. 이퀄라이저 또는 VB-CABLE 설정을 사용하기 전에 지금 Windows를 다시 시작하세요. 이전 기본 오디오 장치는 여전히 사용 가능한 경우 유지되었습니다.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>VB-CABLE 설정에는 Windows 재시작이 필요합니다. 이퀄라이저를 사용하거나 VB-CABLE 설정을 열기 전에 다시 시작하세요.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>VB-CABLE 설정이 취소되었거나 완료되지 않았습니다(코드 %1). 다시 시도할 수 있도록 SoundCurrent는 설치된 상태로 유지됩니다.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE에 아직 사용 가능한 재생 또는 녹음 장치가 없습니다. 공식 설치 프로그램에서 Remove Driver를 완료하고 Windows를 다시 시작한 뒤 %1을 다시 열어 드라이버를 재설치하세요. Windows 소리 설정에서 CABLE Input과 CABLE Output을 활성화해야 합니다.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>VB-CABLE 볼륨 구성이 완료되지 않았습니다(코드 %1). SoundCurrent는 설치된 상태로 유지됩니다. 관리자 승인을 받아 오디오 드라이버 설정을 연 다음 Windows를 다시 시작하세요.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>다른 SoundCurrent 앱이 설치되어 있어 VB-CABLE이 유지되었습니다. 다른 소프트웨어에서 필요하지 않다면 마지막 앱과 함께 제거하세요.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>벡터스코프</translation>
    </message>
    <message>
      <source>View</source>
      <translation>보기</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>비올라</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>바이올린</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>가상 출력에는 지원되는 48 kHz 부동 소수점 채널 구성이 필요합니다</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>보컬 강조</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>보컬</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>WAVE 오디오 (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>WAVE 출력이 선언된 길이를 초과합니다</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>마이크 대기 중입니다.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>따뜻한 음색</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>따뜻한 홀</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>따뜻함</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>파형</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Windows가 처리할 소리를 보내는 곳: SoundCurrent Audio 또는 다른 가상 오디오 드라이버입니다. 48 kHz를 사용해야 하며 선택되어 있는 동안 출력 목록에서 숨겨집니다.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>화이트 노이즈</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>전체 청취 시스템</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>폭</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>Windows 오디오 COM을 사용할 수 없습니다</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows에서 VB-Audio 실행 파일의 서명을 확인하지 못했습니다.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows에 VB-CABLE 드라이버 기록이 있지만 사용 가능한 케이블 엔드포인트가 없습니다. 먼저 Windows 소리 설정에서 CABLE Input과 CABLE Output이 활성화되어 있는지 확인하세요. 재설치하려면 다음에 열리는 공식 설치 프로그램에서 Remove Driver를 클릭하고 Windows를 다시 시작한 후 앱에서 %1을 다시 열어 Install Driver를 클릭하세요. SoundCurrent를 통해 오디오를 재생하기 전에 한 번 더 다시 시작하세요. 이 공유 케이블을 제거하면 이를 사용하는 다른 앱에도 영향을 줍니다.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows에 VB-CABLE 드라이버 기록이 있지만 재생 또는 녹음 엔드포인트를 사용할 수 없습니다. 이미 다시 시작했다면 복구를 위해 %1을 여세요. CABLE Input과 CABLE Output이 비활성화되어 있다면 Windows 소리 설정에서 활성화하세요.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows가 서명된 드라이버 관리 프로그램의 실행을 위한 관리자 승인을 요청합니다. 설치 프로그램이 재시작이 필요한지 알려줍니다.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>와인</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>스피커 버퍼에 쓰기</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>재생할 테스트 오디오 쓰기</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>콜론으로 구분된 필드 수가 잘못되었습니다</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>예</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>모두 예</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>0으로 설정하면 각 이펙트가 꺼집니다. 이 감상용 이펙트는 스피커 재생에 적용되며 마이크 보정에는 적용되지 않습니다.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>효과의 잔향을 렌더링하기 위해 0-30초 추가</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>EQ, 효과, 게인 및 음소거 우회</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>자동 EQ 헤드룸 비활성화</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>명시적 행렬 게인; 경로를 하나라도 지정하면 기본 경로 제거</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>인터페이스 언어; 지원하지 않는 언어 태그는 영어 사용</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>선택적 채널 하이패스 필터</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>선택적 채널 로우패스 필터 (예: LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>출력 채널 레벨 조정, -60에서 +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>전체 포스트 게인, -84에서 +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>출력 채널 하나에 피킹 EQ 적용; 필요에 따라 반복 지정</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>처리된 신호 비율 0-1 (딜레이 활성화)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>처리된 신호 비율 0-1 (리버브 활성화)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>