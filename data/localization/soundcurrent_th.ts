<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="th" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (เลือกอยู่ในขณะนี้)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (รุ่นดั้งเดิม ไม่ใช่ SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (กู้คืนการเลือกแล้ว)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [กำหนดเอง]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> และ </translation>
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
      <translation> · โมโน</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · ไม่พบไมโครโฟน USB</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · สเตอริโอ</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

รายละเอียดทางเทคนิค:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
ไม่พบโฟลเดอร์
โปรดตรวจสอบว่าชื่อโฟลเดอร์ถูกต้อง</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
ไม่พบไฟล์
โปรดตรวจสอบว่าชื่อไฟล์ถูกต้อง</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
แอปยังเปิดอยู่และเก็บการตั้งค่าของคุณไว้แล้ว</translation>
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
นำเข้าไปยังคลังของคุณหรือไม่?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: วัดได้ %2%3 dB; แนะนำ %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: สัญญาณ %2, เสียงพื้นหลัง %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: เสียงเบาเกินกว่าจะวัดได้</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 มีอยู่แล้ว
คุณต้องการแทนที่หรือไม่</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 ถูกถอดออกแล้ว </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>การดำเนินการล้มเหลว: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 กำลังทำงานอยู่แล้ว หรือไม่สามารถใช้ล็อกอินสแตนซ์ได้</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 กำลังทำงานอยู่ โปรดออกจากโปรแกรมนั้นก่อนใช้ SoundCurrent</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>การติดตั้ง %1 ยังไม่เสร็จสมบูรณ์ แต่ตัวแอป %2 ติดตั้งแล้ว ใช้ %3 ในเมนูเริ่มเพื่อลองอีกครั้ง ดูสาเหตุได้ในรายละเอียดการติดตั้ง</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>การติดตั้ง %1 ยังไม่เสร็จสมบูรณ์ ลองอีกครั้งโดยใช้ทางลัดในเมนูเริ่ม</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' ถูกป้องกันการเขียน
คุณยังต้องการลบหรือไม่</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 วินาที (ค่าเริ่มต้น: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (ค่าเริ่มต้น: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (ค่าเริ่มต้น: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (ค่าเริ่มต้น: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 ช่องสัญญาณเอาต์พุต (ค่าเริ่มต้น: จำนวนช่องสัญญาณอินพุต)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 แชนเนล</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>ไม่สามารถลบส่วนประกอบซ้ำสองครั้งหรือลบออกจากตัวเองได้</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>ต้องมีการตอบสนองที่วัดของสายสัญญาณ ไม่สามารถลบตัวกรองแก้ไขได้</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>ต้องมีการตอบสนองที่วัดของส่วนประกอบ ไม่สามารถลบตัวกรองแก้ไขได้</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>ต้องมีไดเรกทอรีรันไทม์ส่วนตัวของผู้ใช้</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>ยุติ</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>สีเน้น</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>อะคูสติก</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>แอ็กทีฟ / พาสซีฟ / ไม่ทราบ</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>เพิ่มโปรไฟล์ JSON ลงในคลังที่บันทึกไว้</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>เพิ่มฟิลเตอร์</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>เพิ่มจุด</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>ปรับระดับเอาต์พุตหลัง EQ จาก -60 ถึง +12 dB เกนที่สูงขึ้นอาจทำให้สัญญาณคลิป</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>ปรับย่านเสียงนี้โดยอ้างอิงโปรไฟล์เสียงพูดที่เป็นธรรมชาติ</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>อีควอไลเซอร์ที่ปรับได้สำหรับทั้งระบบด้วย PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>ขั้นสูง</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>ตัวควบคุมการปรับแต่งเสียงขั้นสูง</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>ความโปร่ง</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>ทุกแบรนด์</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>อุปกรณ์ทั้งหมด</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>ทุกรุ่นตระกูล</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>ไฟล์ทั้งหมด (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>ผู้ผลิตทั้งหมด</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>ลำโพงทุกประเภท</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>ทุกประเภทย่อย</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>อนุญาตให้ใช้เอาต์พุตจริงเป็นแหล่งเล่นเสียง</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>ลบ VB-CABLE ด้วย (ใช้ตัวถอนการติดตั้งอย่างเป็นทางการ; ต้องรีสตาร์ท)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>อำพัน</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>รายละเอียดแอมป์</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>เครื่องขยายเสียง</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>เครื่องขยายเสียง / รีซีฟเวอร์</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>โปรไฟล์รุ่นเครื่องขยายเสียง</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>รายละเอียดโปรไฟล์เครื่องขยายเสียง</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>โปรไฟล์เครื่องขยายเสียงต้องอาศัยการวัดทางไฟฟ้าที่ทราบโหลดลำโพง อินพุต และการตั้งค่าโทนเสียง ให้นำเข้าไฟล์ชดเชยที่ได้จากการวัด ไม่อนุมานกราฟเครื่องขยายเสียงจากสเปกทางการตลาด</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>แอมพลิจูด</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>ติดตั้งอัปเดตแอปแล้ว ใช้ ออกจากแอป แล้วเปิดใหม่เพื่อโหลดอัปเดต การปิดหน้าต่างนี้จะทำให้เวอร์ชันเก่ายังคงทำงานอยู่</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>การวิเคราะห์ &amp;&amp; การปรับเทียบ</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>อัตราสุ่มตัวอย่างการวิเคราะห์</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>เอาต์พุตเสมือน SoundCurrent Studio อีกตัวกำลังทำงานอยู่</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>แอป SoundCurrent อีกตัวหรือการตั้งค่าไดรเวอร์เสียงกำลังทำงานอยู่ ให้ออกจากโปรแกรมนั้นก่อนเปิดแอปนี้</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>อีควอไลเซอร์ SoundCurrent อีกตัวกำลังทำงานอยู่ ให้ออกจาก EQ หรือ Studio ก่อนเปิดอีกแอป</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>ฟิลเตอร์ไมโครโฟน SoundCurrent อีกตัวกำลังทำงานอยู่</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>พบเส้นทางอีควอไลเซอร์อื่น: %1 ให้ออกจากโปรแกรมนั้นก่อนใช้ SoundCurrent</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>ลักษณะที่ปรากฏ</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>ตัวปรับเสียงแอปพลิเคชัน</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>สตรีมของแอปพลิเคชันไม่พร้อมใช้งาน ต้องใช้บริการความเข้ากันได้ PulseAudio ของ PipeWire และ pactl</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>สตรีมแอปพลิเคชันบนอุปกรณ์เอาต์พุตปัจจุบัน ตัวควบคุมเหล่านี้เปลี่ยนระดับเสียงของแต่ละแอปพลิเคชันในระบบปฏิบัติการ</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>อัปเดตแอป</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>การอัปเดตแอป</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>นำไปใช้แล้ว</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>นำไปใช้</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>ใช้การแก้ไขการตอบสนองของเครื่องขยายเสียงหรือไม่?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>ใช้การเปลี่ยนแปลง</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>ใช้การแก้ไขเฉพาะเมื่อเงื่อนไขเหล่านี้ตรงกับระบบของคุณเท่านั้น</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>ใช้โปรไฟล์</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>ใช้การตั้งค่า</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>ใช้ EQ ที่แนะนำ</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>คุณแน่ใจหรือไม่ว่าต้องการลบ '%1'?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>ปุ่มลูกศรปรับจุดที่เลือก และปุ่ม Delete ลบจุดนั้น</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>ไม่สามารถเริ่มสะพานเสียงได้</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>การบัฟเฟอร์เสียง</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>ตั้งค่าไดรเวอร์เสียง</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>การตั้งค่าไดรเวอร์เสียงเสร็จสมบูรณ์แล้ว โปรดเริ่ม Windows ใหม่ก่อนใช้ SoundCurrent</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>การตั้งค่าไดรเวอร์เสียงไม่เสร็จสมบูรณ์: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>ข้อผิดพลาดเกี่ยวกับเสียง: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>ตัวช่วยกู้คืนเสียง</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>ไม่สามารถเริ่มโปรแกรมช่วยกู้คืนเส้นทางเสียงได้ โปรดซ่อมแซมหรือติดตั้ง SoundCurrent ใหม่</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>ตั้งค่าเสียง</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>ตั้งค่าเสียงไม่สำเร็จ</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>ตั้งค่าเสียงล้มเหลว หากเพิ่งติดตั้ง VB-CABLE ให้เริ่ม Windows ใหม่แล้วลองอีกครั้ง</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>ไม่พบโปรแกรมตั้งค่าเสียง ให้ซ่อมแซมหรือติดตั้ง SoundCurrent ใหม่</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>กำลังตั้งค่าเสียง การประมวลผลหยุดชั่วคราวและแอปยังเปิดอยู่</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>เฮดรูมอัตโนมัติ %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>อัตโนมัติ</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>อัตโนมัติ (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>อัตโนมัติ (ตามอุปกรณ์ที่เชื่อมต่อ)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>อัตโนมัติ (ตามไมโครโฟนที่เชื่อมต่อ)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>เฮดรูม EQ อัตโนมัติ</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>ไม่สามารถใช้การกำหนดเส้นทางเสียงอัตโนมัติได้</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>ช่วงอัตโนมัติ</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>ปรับเสียงไมโครโฟนที่เชื่อมต่อโดยอัตโนมัติ คลิกเพื่อบายพาส EQ ไมโครโฟน</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>ค่าเฉลี่ย</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>สเปกตรัมเฉลี่ย</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>ย้อนกลับ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>สีพื้นหลัง</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>สมดุลซ้าย–ขวา</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>ตำแหน่งสมดุลซ้าย–ขวา</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>สมดุล</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>เกนย่าน %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>ย่านความถี่</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>แถบข้างสไลเดอร์แสดงระดับโดยประมาณหลัง EQ ข้อความพีกสีแดงเตือนว่าอาจเกิดสัญญาณคลิป</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>เพิ่มเสียงเบส</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>ลดเสียงเบส</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>การเสริมเสียงเบส</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>การเสริมเสียงเบสเพิ่มน้ำหนักให้ความถี่ต่ำ เพรเซนซ์เพิ่มรายละเอียดให้ความถี่สูง ความกว้างสเตอริโอขยายภาพเสียงสเตอริโอ เสียงก้องห้องเพิ่มการสะท้อนของห้อง การบีบอัดปรับระดับให้สม่ำเสมอและยกช่วงที่เบากว่าขึ้นภายใต้เพดานพีค สิ่งเหล่านี้อาจเพิ่มระดับเอาต์พุต</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>ความถี่เบส</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>กีตาร์เบส</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>ดำ</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>น้ำเงิน</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>ลำโพงวางหิ้ง</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>เสียงอู้แบบกล่อง</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>แบรนด์</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>ต้องระบุแบรนด์ ตระกูลรุ่น และรุ่น (สูงสุดรายการละ 120 อักขระ)</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>เสียงสว่าง</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>น้ำตาล</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>บราวน์นอยส์</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>เรียกดูโปรไฟล์อุปกรณ์ทั้งหมด / ตัวแก้ไข</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>เบอร์กันดี</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>บายพาสการประมวลผล Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>แพ็กเก็ตของสายเกินความจุของบัฟเฟอร์รับเสียง</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>จุดปลายทางการบันทึกของสายสัญญาณเสมือนไม่รองรับเสียงสเตอริโอแบบทศนิยมลอยตัวที่ 48 kHz ในโหมดใช้ร่วมกัน</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>สัญญาณทดสอบสำหรับปรับเทียบ</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>ระดับเสียงทดสอบสำหรับปรับเทียบ</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>การปรับเทียบใช้ได้กับมุมมองกราฟ เลือกมุมมองอื่นที่ไม่ใช่ตัวตั้งเสียง</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>ยกเลิก</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>ยกเลิกการเรนเดอร์</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>ไม่สามารถล็อกตัวป้องกันเซสชันร่วมของ SoundCurrent ได้</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>ไม่สามารถเชื่อมต่อสตรีม PipeWire ได้</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>ไม่สามารถสร้างลูป PipeWire ได้</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>ไม่สามารถสร้างสตรีม PipeWire ได้</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>ไม่สามารถสร้างโฟลเดอร์โปรไฟล์เครื่องขยายเสียงได้</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>ไม่สามารถสร้างไฟล์ WAVE ขาออกได้</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>ไม่สามารถสร้างไดเรกทอรีเตรียมเอาต์พุตได้</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>ไม่สามารถสร้างโฟลเดอร์โปรไฟล์ได้</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>ไม่สามารถสร้างตัวป้องกันเซสชันร่วมของ SoundCurrent ได้</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>ไม่สามารถสร้างไดเรกทอรีการตั้งค่าผู้ใช้ได้</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>ตรวจสอบอีควอไลเซอร์ที่กำลังทำงานไม่สำเร็จ SoundCurrent จะไม่เปิดการประมวลผล</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>บันทึกโปรไฟล์เครื่องขยายเสียงไม่สำเร็จ</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>บันทึกคลังโปรไฟล์ไม่สำเร็จ</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>บันทึกการตั้งค่าไม่สำเร็จ</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>ไม่สามารถตรวจสอบอีควอไลเซอร์ที่กำลังทำงานได้ SoundCurrent จะไม่เปิดการประมวลผล</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>ไม่สามารถเปิดไฟล์ WAVE ขาเข้าได้</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>ไม่สามารถป้องกันไดเรกทอรีเอาต์พุตชั่วคราวได้</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>ไม่สามารถเผยแพร่เอาต์พุตได้: %1; เลือกชื่อใหม่บนระบบไฟล์ที่รองรับฮาร์ดลิงก์</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>ไม่สามารถอ่านคลังโปรไฟล์ได้</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>ไม่สามารถอ่านโปรไฟล์ได้ หรือไฟล์มีขนาดเกิน 1 MiB</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>ไม่สามารถอ่านข้อมูลการตอบสนองได้ หรือไฟล์มีขนาดเกิน 1 MiB</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>ไม่สามารถบันทึกโปรไฟล์เครื่องขยายเสียงได้</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>ไม่สามารถบันทึกคลังโปรไฟล์ได้</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>ไม่สามารถบันทึกโปรไฟล์ได้</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>ไม่สามารถบันทึกการตั้งค่าได้</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>ไม่สามารถเลื่อนไปยังตำแหน่งข้อมูลเสียง WAVE ได้</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>ไม่สามารถเริ่มการวัดได้: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>ไบต์ที่บันทึก: %1, ไบต์เสียงรบกวน: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>บันทึกค่าอ้างอิง</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>เชลโล</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>กึ่งกลาง</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>กลาง</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>ลำโพงเซ็นเตอร์</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>เปลี่ยนจุดปลายทางเสียงเริ่มต้น</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>เปลี่ยนเป็นมุมมองรายละเอียด</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>เปลี่ยนเป็นมุมมองรายการ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>การเปลี่ยนแปลงมีผลทันที</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>การเปลี่ยนแปลงมีผลทันที มืดคือรูปลักษณ์ดั้งเดิมของ SoundCurrent ตามระบบจะสลับระหว่างมืดและสว่างตามการตั้งค่าระบบ และใช้ความคมชัดสูงเมื่อเปิดอยู่ สีเน้นใดก็ใช้กับธีมใดก็ได้ และจะปรับเมื่อจำเป็นเพื่อให้ข้อความยังอ่านได้</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>แชนเนล</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>ช่อง %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>จำนวนการกำหนดค่าช่องเสียงไม่ตรงกับเอนจิน</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>เกนแชนเนล ปรับครั้งละ 0.5 dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>ดัชนีช่องสัญญาณเริ่มจาก 1 และต้องอ้างถึงช่องสัญญาณที่มีอยู่</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>ดัชนีช่องสัญญาณเริ่มจาก 1 ไฟล์เอาต์พุตที่มีอยู่จะไม่ถูกเขียนทับ</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>มิเตอร์ช่องเสียง</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>ตัวปรับเสียงช่องสัญญาณ</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>ช่องสัญญาณ</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>แชนเนลและการกำหนดเส้นทาง</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>ตรวจหาอัปเดต</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>กำลังตรวจสอบ %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>กำลังตรวจหาอัปเดตที่เผยแพร่…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>ตรวจสอบรุ่นที่เผยแพร่และตัวติดตั้งที่ดาวน์โหลด จะไม่ติดตั้งอัปเดตโดยอัตโนมัติ</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>เลือก</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>เลือกชื่อที่ไม่ซ้ำกับพรีเซ็ตที่มีมาให้</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>เลือกแหล่งเล่นเสียง</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>เลือกการดำเนินการตั้งค่าเสียงเพียงหนึ่งรายการ</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>เลือกโฟลเดอร์อัปเดต…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>โครมาติก</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>บล็อกข้อมูลเกินขอบเขต RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>ลำโพงโรงภาพยนตร์</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>ความชัด</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>คลาสสิก</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>เสียงพูดชัด</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>ล้างการชดเชยอุปกรณ์ที่นำเข้า</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>คลิกเพื่อเปิดหรือปิดอีควอไลเซอร์</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>เสี่ยงต่อสัญญาณคลิป · พีกโดยประมาณ %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>ปิด</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>ปิดกล่องโต้ตอบโดยคงการแก้ไขที่ใช้อยู่</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>ลำโพงคอลัมน์</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>การตอบสนองรวมของลำโพง/เครื่องขยายเสียง/ไมโครโฟน/ห้อง ไม่ใช่การวัดอุปกรณ์ชิ้นเดียวแยกต่างหาก %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>การบีบอัด</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>เวลาเริ่มทำงานของคอมเพรสเซอร์</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>อัตราส่วนคอมเพรสเซอร์</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>เวลาปล่อยของคอมเพรสเซอร์</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>ระดับเริ่มทำงานของคอมเพรสเซอร์</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>เงื่อนไข</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>เชื่อมต่อเอาต์พุตและไมโครโฟนก่อนวัด</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>เชื่อมต่อเสียง</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>ลำโพงที่มีความกว้างลำเสียงคงที่</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>คัดลอก</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>EQ สำหรับแก้ไข</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>ตัวกรองการแก้ไข:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>โปรไฟล์ชดเชย (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>ไม่สามารถจัดสรรหน่วยความจำสถานะเอฟเฟกต์ได้</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>ไม่สามารถปิดไฟล์ WAVE ขาออกได้</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>ไม่สามารถสร้างโฟลเดอร์ทดสอบส่วนตัวได้</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>ไม่สามารถสร้างโฟลเดอร์การตั้งค่าไมโครโฟนได้</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>ไม่สามารถสร้างโฟลเดอร์พรีเซ็ตได้</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>ไม่สามารถสร้างสัญญาณกวาดความถี่ระดับเบาได้</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>ไม่สามารถสร้างเสียงทดสอบได้</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>ไม่สามารถสร้างซ็อกเก็ตการเปิดใช้งานภายในเครื่องสำหรับ %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>ไม่สามารถลบโฟลเดอร์ได้</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>บันทึกพรีเซ็ตไม่สำเร็จ</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>ไม่สามารถเขียนข้อมูลที่ค้างในบัฟเฟอร์ขาออก WAVE ได้</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>ไม่สามารถเริ่มต้น COM เสียง Windows ได้</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>ไม่สามารถเปิดไฟล์คลื่นเสียงทดสอบได้</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>ไม่สามารถเล่นเสียงทดสอบระดับเบาได้</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>ไม่สามารถเล่นเสียงทดสอบผ่านเอาต์พุตที่เลือกได้</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>ไม่สามารถอ่านระดับเสียงเอาต์พุตได้</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>ไม่สามารถเรียกใช้ %1 ได้</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>ไม่สามารถบันทึกพรีเซ็ตได้</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>ไม่สามารถเริ่มการตั้งค่าเสียงได้: %1 แอปยังเปิดอยู่</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>ไม่สามารถเริ่มรับเสียงจากไมโครโฟนได้</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>ไม่สามารถเริ่มฟิลเตอร์ไมโครโฟนได้</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>ไม่สามารถเริ่มตัวป้องกันความปลอดภัยของระดับเสียงเอาต์พุตได้</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>ไม่สามารถเริ่มการมอนิเตอร์การเล่นได้</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>ไม่สามารถเริ่มการวัดได้</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>ไม่สามารถอัปเดตการตั้งค่าการเริ่มต้นได้</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>ไม่สามารถเขียนข้อมูลเสียง WAVE ได้</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>ไม่สามารถเขียนส่วนหัว WAVE ได้</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>ไม่สามารถเขียนสัญญาณกวาดความถี่ได้</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>ไม่สามารถเขียนการตั้งค่าไมโครโฟนได้</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>ไม่สามารถเขียนเสียงทดสอบได้</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>นับจุดปลายทางเสียง</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>สร้างโฟลเดอร์ใหม่</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>สร้างโปรไฟล์การแก้ไขใหม่</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>สร้างโปรไฟล์ไมโครโฟน</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>สร้างโฟลเดอร์ใหม่</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>สร้างโปรไฟล์</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>คง EQ ปัจจุบันไว้แล้ว</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>กำหนดเอง</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>สีเน้นแบบกำหนดเอง ในรูปแบบ #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>พื้นหลังแบบกำหนดเอง</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>สีพื้นหลังแบบกำหนดเอง ในรูปแบบ #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>สีที่กำหนดเอง</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>สำเนาที่ปรับแต่งของ %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>ตัด</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>การลดทอน</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>แดนซ์</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>มืด</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>วันที่แก้ไข</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>เวลาสลาย</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>เบสลึก</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>ดีเลย์ / เสียงสะท้อน</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>การตั้งค่าดีเลย์อยู่นอกช่วงที่รองรับ</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>เวลาดีเลย์</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>สัดส่วนผสมเสียงดีเลย์</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>สัดส่วนผสมเสียงดีเลย์เป็นเปอร์เซ็นต์</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>สัดส่วนผสมเสียงดีเลย์ · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>ลบ</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>ลบโปรไฟล์กำหนดเองที่บันทึกไว้นี้</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>เดนิม</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>ข้อมูลเมตาของการอนุมานเกิน 32 KiB</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>ข้อมูลเมตาของการอนุมานต้องใช้โปรไฟล์โดยประมาณ</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>มุมมองรายละเอียด</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>โฟลเดอร์</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>โฟลเดอร์:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>ปิดการเข้าถึงไมโครโฟน</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>ละทิ้ง</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>ขีดจำกัดบนของการแสดงผล</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>ความไวการแสดงผล</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>บริจาค</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>ดับเบิลคลิกตำแหน่งว่างบนกราฟเพื่อเพิ่มแบนด์ที่ตำแหน่งนั้น</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>กำลังดาวน์โหลดการอัปเดต %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>กำลังดาวน์โหลดการอัปเดต %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>ดาวน์โหลดตัวติดตั้งจากรีลีส GitHub ของแอปนี้ ตรวจสอบลายเซ็นของรีลีสและ checksum SHA-256 แล้วถามก่อนติดตั้ง</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>ลากจุดบนกราฟหรือปรับย่านที่เลือกด้านล่าง</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>ลากจุดเพื่อปรับเส้นโค้งแก้ไข ดับเบิลคลิกเพื่อเพิ่มจุด</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>รอให้การเล่นเสียงทดสอบเสร็จสิ้น</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>การแก้ไขที่วาดเป็นการปรับเพื่อการฟัง ไม่ใช่การวัดอุปกรณ์</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>ไดรฟ์</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>การตั้งค่าไดรเวอร์ล้มเหลว (รหัส %1) ไม่มีการเปลี่ยนแปลงการตั้งค่าความปลอดภัยของ Windows</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>เสียงต้นฉบับ</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>การเชื่อมต่อเสียง Studio ซ้ำกัน</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>สนธยา</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>เสียงสะท้อนและมิติห้อง</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>แก้ไข / บันทึกสำเนา</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>แก้ไขสำเนาโดยคงต้นฉบับไว้</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>พรีเซ็ตเอฟเฟกต์</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>ช่วงเสียงเอฟเฟกต์ที่ค้างอยู่</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>เอฟเฟกต์</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>เอฟเฟกต์ใช้หน่วยความจำสถานะเกินขีดจำกัด 128 MiB ของการฟังตัวอย่าง</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>อิเล็กทรอนิกส์</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>การปรับปรุงเสียงอยู่นอกช่วงที่รองรับ</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>แจกแจงอุปกรณ์เสียง</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>แจกแจงจุดปลายทาง</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>อีควอไลเซอร์</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>หน้าอีควอไลเซอร์และการตั้งค่า</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>ข้อขัดแย้งระหว่างอีควอไลเซอร์</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>กราฟอีควอไลเซอร์ เลือกจุดหรือลากเพื่อปรับความถี่และเกน</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>ปิดอีควอไลเซอร์แล้ว Windows เลือกเอาต์พุตจริงโดยตรง</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>ปิดอีควอไลเซอร์แล้ว เสียงใช้เอาต์พุตปกติ</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>อีควอไลเซอร์ยังทำงานอยู่ ใช้ไอคอนถาดระบบเพื่อเปิดหน้าต่างอีกครั้งหรือออกจากแอป</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>อีควอไลเซอร์ปิด</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>อีควอไลเซอร์เปิด</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>เปิดหรือปิดอีควอไลเซอร์</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>แบรนด์อุปกรณ์</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>ตระกูลรุ่นอุปกรณ์</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>ชนิดอุปกรณ์ต้องเป็นลำโพง ไมโครโฟน หรือเครื่องขยายเสียง</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>โปรไฟล์อุปกรณ์ (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>ตัวแก้ไขโปรไฟล์อุปกรณ์</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>โปรไฟล์อุปกรณ์ (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>โปรไฟล์อุปกรณ์ตามแบรนด์ ตระกูลรุ่น และรุ่น</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>โปรไฟล์อุปกรณ์ — แบรนด์ / ตระกูลรุ่น / รุ่น</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>ไม่พบทรัพยากรอุปกรณ์</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>ประเภทย่อยอุปกรณ์</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>ประเภทอุปกรณ์</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>เอสเพรสโซ</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>ประมาณค่าโปรไฟล์</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>ระดับเอาต์พุตโดยประมาณใกล้ย่าน %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>เอาต์พุตโดยประมาณใกล้ %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>พีกเอาต์พุตโดยประมาณและความเสี่ยงต่อสัญญาณคลิป</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>ระดับเอาต์พุตรวมโดยประมาณ</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>พีกเอาต์พุตรวมโดยประมาณ: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>พีกโดยประมาณ %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>พีกโดยประมาณ: EQ ปิด</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>พีกโดยประมาณ: รอเสียง</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>ระดับโดยประมาณหลัง EQ ใกล้ความถี่นี้</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>พีกเอาต์พุตโดยประมาณหลัง EQ รวมเกนหลัง EQ และสมดุลซ้าย–ขวา</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>โปรไฟล์โดยประมาณ</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>สคีมา 4 ต้องมีสถานะโปรไฟล์โดยประมาณ</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>โปรไฟล์โดยประมาณต้องมีข้อมูลเมตาของการอนุมาน</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>โปรไฟล์โดยประมาณต้องมีวิธีและข้อจำกัด</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>การตอบสนองโดยประมาณเกินช่วงที่รองรับ</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>จำนวนบล็อก RIFF มากเกินไป</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>ออกจาก SoundCurrent Studio และคืนเสียงปกติ</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>ภาษาทดสอบข้อความขยาย</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>ขยาย / บีบอัดไดนามิก</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>ต้องเป็นโปรไฟล์อุปกรณ์ JSON นำเข้าข้อความการตอบสนองด้วยปุ่มนำเข้าการตอบสนอง</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>ทุกบรรทัดข้อมูลต้องมีความถี่เป็น Hz และการตอบสนองสัมพัทธ์ที่วัดได้เป็น dB</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>ส่งออก</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>ส่งออก JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>ส่งออกโปรไฟล์</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>ส่งออกโปรไฟล์ที่เลือกเป็นไฟล์ JSON</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>ขนาด FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>เสียงฝีเท้าในเกม FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>ตระกูลรุ่น</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>เสียงป้อนกลับ</translation>
    </message>
    <message>
      <source>File</source>
      <translation>ไฟล์</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>ชื่อไฟล์:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>ไฟล์</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>ชนิดไฟล์:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>ค่า Q ของฟิลเตอร์</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>ประเภทฟิลเตอร์</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>ค่าฟิลเตอร์ต้องเป็นตัวเลข</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>ฟิลเตอร์เกินขีดจำกัดความถี่ เกน หรือ Q</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>ค้นหาโฟลเดอร์</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>ราบ</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>ลำโพงตั้งพื้น</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>โฟลเดอร์</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>ตามระบบ</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>ป่า</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>ไปข้างหน้า</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>เฟรม: %1 · FFT: %2 ms · ความละเอียด: %3 · หน้าต่าง: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>ตรึงการแสดงผล</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>ความถี่</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>ความถี่ Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>มาตราส่วนความถี่</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>การปรับแต่งแชนเนลหน้าซ้าย/ขวา (รองรับโมโน) แชนเนลอื่นคงเอฟเฟกต์ Studio ของตนไว้ ค่า 0 บายพาสการปรับแต่งแต่ละรายการ</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>ด้านหน้าซ้าย</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>ด้านหน้าขวา</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>เกน</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>เกน / ขั้วสัญญาณ</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>เกน dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>เล่นเกม</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>ย้อนกลับ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>ไปข้างหน้า</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>ไปยังโฟลเดอร์แม่</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>ทอง</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>กราไฟต์</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>เทา</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>เขียว</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>เส้นตาราง</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>กีตาร์</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>หูฟัง</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>เฮเทอร์</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>ช่วยเหลือ</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>ซ่อนตัวควบคุมขั้นสูง</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>ความคมชัดสูง</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>ผ่านความถี่สูง</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>ไฮเชลฟ์</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>ตัวกรองเชลฟ์ความถี่สูง</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>ฮิปฮอป</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>ระยะเวลาประวัติ</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>จำนวนเดซิเบลที่กราฟแสดงใต้ขอบบน เพิ่มค่านี้เพื่อดูระดับสัญญาณรบกวนพื้นฐาน กด Ctrl+หมุนล้อเมาส์บนกราฟก็เปลี่ยนค่านี้ได้เช่นกัน</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>ฉันเข้าใจว่าผลที่ไม่ทราบจากห้อง ไมโครโฟน เสื้อผ้า และตำแหน่งยังรวมอยู่ในค่าประมาณนี้</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>น้ำแข็ง</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>ละเว้น</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>นำเข้า</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>นำเข้า JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>นำเข้า สร้าง และแก้ไขโปรไฟล์อุปกรณ์</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>นำเข้าโปรไฟล์อุปกรณ์</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>นำเข้าการชดเชยเครื่องขยายเสียงที่ได้จากการวัด</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>นำเข้าโปรไฟล์ที่ได้จากการวัด</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>นำเข้าโปรไฟล์หรือไม่?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>นำเข้าการตอบสนองสัมพัทธ์ที่วัดได้</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>นำเข้าข้อความการตอบสนอง</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>นำเข้า %1 แล้ว; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>ลำโพงฝังผนัง</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>รวมรุ่นพรีวิว</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>ข้อมูลขาออก WAVE ไม่ครบถ้วน</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>เตรียมการจับเสียง</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>เตรียมการบันทึกเสียงไมโครโฟน</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>เตรียมเอาต์พุตลำโพง</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>เตรียมการเล่นเสียงทดสอบ</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>ไฟล์ WAVE อินพุต</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>แชนเนลอินพุต</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>เกนขาเข้า</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>อินพุตมีแชนเนลมากกว่าโครงร่าง Studio ให้เลือกโครงร่างที่ตรงกันหรือใหญ่กว่า</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>ไฟล์ขาเข้าสั้นเกินไปสำหรับ RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>อินพุต: PCM16/24/32 หรือ float32 RIFF/WAVE เอาต์พุต: float32 ในรูปแบบ WAVE แบบขยายได้</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>ติดตั้ง SoundCurrent Audio ผ่านการตั้งค่าไดรเวอร์เสียง แล้วเปิดแอปใหม่เพื่อเปิดใช้เส้นทางไมโครโฟน</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>ติดตั้ง VB-CABLE หากยังไม่มี (ต้องได้รับอนุมัติจากผู้ดูแลระบบ)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>ติดตั้งแพ็กเกจใหม่ทับเวอร์ชันนี้ได้โดยไม่ต้องถอนการติดตั้ง พรีเซ็ตและโปรไฟล์จะคงอยู่ บันทึกงาน ใช้ ออกจากแอป (การปิดหน้าต่างจะทำให้แอปยังทำงานอยู่) ติดตั้งอัปเดต แล้วเปิดใหม่</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>ติดตั้งหรืออัปเดต %1 ไม่จำเป็นต้องถอนการติดตั้งเวอร์ชันเก่า การตั้งค่า ค่าที่ตั้งไว้ล่วงหน้า และโปรไฟล์อุปกรณ์ของคุณจะยังคงอยู่</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>ติดตั้งหรืออัปเดตไดรเวอร์ SoundCurrent Audio ที่ใช้ร่วมกัน</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>ติดตั้งการอัปเดต</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>เวอร์ชันที่ติดตั้ง: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>เครื่องดนตรี</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>ภาษาของส่วนติดต่อ</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>แถบ EQ ไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>ขนาด RIFF ไม่ถูกต้อง</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>จำนวนช่องสัญญาณ Studio ไม่ถูกต้อง</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>ชื่อช่องสัญญาณ Studio หรือรายการตัวกรองไม่ถูกต้อง</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>จำนวนช่องสัญญาณในโปรไฟล์ Studio ไม่ถูกต้อง</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>การเชื่อมต่อเสียง Studio ไม่ถูกต้อง</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>เมทริกซ์กำหนดเส้นทางของ Studio ไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>การตั้งค่า Studio ไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>การจัดแนวเฟรมหรืออัตราไบต์ของ WAVE ไม่ถูกต้อง</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>บัฟเฟอร์อ่าน WAVE ไม่ถูกต้อง</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>การตั้งค่าการวิเคราะห์ไม่ถูกต้อง หน้าต่าง FFT ต้องไม่เกิน 250 ms และความถี่ต้องอยู่ในย่านเสียงที่บันทึกได้</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>เส้นทางเสียงไม่ถูกต้อง: การบันทึกเสียงแบบลูปแบ็กต้องใช้แหล่งเล่นเสียงแยกต่างหาก</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>โพรเซสที่ร้องขอการตั้งค่าเสียงไม่ถูกต้อง</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>เสียงปรับเทียบไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>เกนช่องเสียงไม่ถูกต้องหรือมีแถบ EQ มากเกินไป</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>จำนวนพารามิเตอร์ปรับปรุงเสียงไม่ถูกต้อง</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>ชนิดข้อมูลของพารามิเตอร์ปรับปรุงเสียงไม่ถูกต้อง</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>การตั้งค่าปรับปรุงเสียงไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>การตั้งค่าอีควอไลเซอร์ไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>ประเภทย่อยอุปกรณ์หรือประเภทกำลังขับไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>ประเภทอุปกรณ์โดยประมาณไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>สถานะโปรไฟล์โดยประมาณไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>ชนิดตัวกรองไม่ถูกต้อง</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>ฟิลเตอร์ไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>อาร์กิวเมนต์ตัวเลขที่มีค่าจำกัดไม่ถูกต้อง</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>รูปแบบ WAVE แบบทศนิยมลอยตัวไม่ถูกต้อง</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>เกนขาเข้าไม่ถูกต้อง</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>โปรไฟล์เครื่องขยายเสียงที่วัดได้ไม่ถูกต้อง ต้องมีรุ่น แหล่งข้อมูลการวัด HTTPS เงื่อนไข และฟิลเตอร์ PK/LS/HS จำนวน 1–16 ตัวที่มีค่าอยู่ในขอบเขต ดูรูปแบบโปรไฟล์ใน README</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>การปรับไมโครโฟนไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>การตอบสนองที่วัดได้ไม่ถูกต้องหรือไม่เรียงลำดับ</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>ข้อมูลการตอบสนองไม่ถูกต้องหรือไม่เรียงลำดับ</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>รูปแบบ WAVE ขาออกไม่ถูกต้อง</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>บิตมาสก์ช่องลำโพงขาออกไม่ถูกต้อง</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>บัฟเฟอร์การประมวลผลไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>คลังโปรไฟล์ไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>การตอบกลับจาก pactl ไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>จุดข้อมูลการตอบสนองไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>ดัชนีช่องสัญญาณหรือสัมประสิทธิ์การผสมเสียงไม่ถูกต้อง</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>ค่าตัวเลขในการเชื่อมต่อเสียงไม่ถูกต้อง</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>บัฟเฟอร์การกำหนดเส้นทางไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>เมทริกซ์การกำหนดเส้นทางไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>จำนวนฟิลเตอร์ชดเชยลำโพงไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>ประเภทฟิลเตอร์ลำโพงไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>ข้อมูลระบุลำโพงไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>รูปแบบมิกซ์ลำโพงไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>จำนวนบิตที่ใช้ได้ไม่ถูกต้อง</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>แจ๊ส</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>คง EQ ปัจจุบัน</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>คงแหล่งเล่นเสียงก่อนหน้าไว้</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>การตอบสนองของส่วนประกอบที่ทราบ</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>ภาษาและการตั้งค่าภูมิภาค</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>โถงใหญ่</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>ลาเวนเดอร์</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>โครงร่าง</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>ซ้าย</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>สมดุลซ้าย–ขวา</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>ช่วงเวลารีเฟรชตัวแสดงระดับ</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>รีเฟรชระดับ</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>คลังมีขนาดเกิน 16 MiB</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>สว่าง</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>ลิมิตเตอร์</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>เชิงเส้น</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>เกนเส้นทางแบบเชิงเส้น (ค่าลบ = กลับขั้ว)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>รับรายการจุดปลายทางเสียง</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>รายการตำแหน่งและที่คั่นหน้า</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>มุมมองรายการ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>พรีเซ็ตการฟัง</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>สด</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>รูปแบบที่ใช้งานต่างจากรูปแบบที่เตรียมไว้</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>โลไฟ</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>โหลดพรีเซ็ต</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>ล็อก EQ</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>ล็อกการตั้งค่าอีควอไลเซอร์</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>ลอการิทึม</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>ค้นหาใน:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>ลาวด์เนส</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>ผ่านความถี่ต่ำ</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>โลว์เชลฟ์</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>ตัวกรองเชลฟ์ความถี่ต่ำ</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>เกนชดเชย</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>จัดการโปรไฟล์</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>แมนโดลิน</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>ผู้ผลิต</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>ความถี่สูงสุด</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>ถึงจำนวนสูงสุด 32 โปรไฟล์เครื่องขยายเสียงแล้ว</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>ความกว้างสเตอริโอสูงสุด</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>วัด</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>วัดด้วยไมโครโฟนว่าลำโพงและห้องเปลี่ยนเสียงอย่างไร แล้วดูตัวอย่างการแก้ไข EQ การเล่นที่แนะนำ</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>วัดการตอบสนองของลำโพง ห้อง และไมโครโฟน</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>สายสัญญาณที่วัดแล้ว</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>ตำแหน่งฟังที่วัดแล้ว</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>การชดเชยรุ่นที่ได้จากการวัดจะเพิ่มเข้าไปใน EQ สำหรับฟังของคุณ คุณยังเพิ่มเบสหรือปรับย่านใดก็ได้ มีขีดจำกัดเกนแบบระมัดระวัง การชดเชยผลของห้องและเครื่องขยายเสียงต้องวัดทั้งระบบ</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>ผลตอบสนองที่วัดได้</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>การตอบสนองที่วัดได้ หากมี สเกลแนวตั้งเป็น dB สัมพัทธ์</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>การตอบสนองที่วัดต้องทับซ้อนกันอย่างน้อยสองอ็อกเทฟ</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>ต้องระบุเงื่อนไขการวัด</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>เงื่อนไขการวัด: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>ข้อมูลการวัดไม่ครบถ้วน</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>การวัดล้มเหลว ลองเพิ่มระดับทดสอบหรือขยับไมโครโฟนให้ใกล้ขึ้น</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>การวัดล้มเหลว: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>หยุดการวัดแล้ว</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>การวัด: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>เมทัล</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>มิเตอร์แสดงเสียงที่กำลังเล่น</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>เกนไมโครโฟน</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>ไมโครโฟน</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>การปรับไมโครโฟน %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>EQ ไมโครโฟนปิดอยู่</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>ปิดการเข้าถึงไมโครโฟนอยู่</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>ไม่สามารถเริ่มสะพานเสียงไมโครโฟนได้</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>การรับเสียงจากไมโครโฟนหยุดระหว่างเล่นเสียง</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>การรับเสียงจากไมโครโฟนหยุดระหว่างทดสอบ</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>ข้อผิดพลาดไมโครโฟน: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>ฟิลเตอร์ไมโครโฟนไม่ปรากฏ</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>ฟิลเตอร์ไมโครโฟนหายไป</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>การปรับเกนไมโครโฟน</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>อุปกรณ์อินพุตไมโครโฟน</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>การประมวลผลการบันทึกไมโครโฟนหยุดค้าง</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>การบันทึกไมโครโฟนเกิดสัญญาณคลิป ลดเกนไมโครโฟนหรือบูสต์แล้ววัดใหม่</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>การตอบสนองไมโครโฟน</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>เส้นทางไมโครโฟน</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>หมดเวลารอเริ่มไมโครโฟน</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>เที่ยงคืน</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>ความถี่ต่ำสุด</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>มินต์</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>ไม่มีไบต์เติมช่องว่าง RIFF</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>ไม่มีค่าของตัวเลือก</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>ข้อมูลเสียง WAVE ไม่มีหรือไม่ครบถ้วน</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>ข้อมูลเมตารูปแบบ WAVE ไม่มี ซ้ำ หรือใหญ่เกินไป</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>ผสม</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>มิกเซอร์</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>รุ่น</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>โมโน</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>มอส</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>เลื่อนไปทางขวาเพื่อขยายช่วงการปรับ</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>เลื่อนไปทาง L หรือ R เพื่อลดระดับแชนเนลตรงข้าม ตำแหน่งกึ่งกลางคงทั้งสองแชนเนลไว้ที่ระดับเต็ม</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>ภาพยนตร์</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>ไม่รองรับบล็อกข้อมูล WAVE หลายบล็อก</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>โหมดดนตรี</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>ปิดเสียง</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>อุปกรณ์ของฉัน</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>ชื่อ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>EQ ไมโครโฟนเสียงธรรมชาติ</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>EQ ไมโครโฟนเสียงธรรมชาติเปิด · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>เปิดหรือปิดอีควอไลเซอร์ไมโครโฟนเสียงธรรมชาติ</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>กรมท่า</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>โฟลเดอร์ใหม่</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>โปรไฟล์ใหม่</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>ไฟล์ WAVE ที่เรนเดอร์ใหม่</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>ฟังยามค่ำคืน</translation>
    </message>
    <message>
      <source>No</source>
      <translation>ไม่</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>ไม่มีสตรีมเสียงของแอปพลิเคชันที่ทำงานอยู่</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>ไม่พบเส้นทางเสียง</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>ไม่ได้เลือกการชดเชยอุปกรณ์ที่นำเข้า</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>ไม่ได้เลือกการชดเชยเครื่องขยายเสียงที่ได้จากการวัด สเปกช่วงความถี่ทางการตลาดไม่เพียงพอสำหรับสร้างกราฟชดเชย</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>ไม่ได้เชื่อมต่อไมโครโฟน</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>ไม่ได้เลือกการชดเชยรุ่น EQ สำหรับฟังของคุณทำงานตามปกติ</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>ไม่พบรุ่นที่เผยแพร่ใหม่กว่า ตรวจสอบตัวติดตั้งที่ดาวน์โหลดด้วย</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>ไม่มีอุปกรณ์เอาต์พุตที่ใช้งานได้</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>ไม่ได้เชื่อมต่ออุปกรณ์เอาต์พุต</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>ไม่ได้เลือกแหล่งเล่นเสียงไว้ จึงใช้ %1 คุณเปลี่ยนได้ที่แหล่งเล่นเสียง</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>ไม่ทั้งหมด</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>ไม่มี — ใช้ EQ ของฉันเอง</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>ข้อมูลอ้างอิงย่านกว้างไม่เพียงพอ</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>ตารางโน้ต</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>กำลังเล่น: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>รูปแบบตัวเลขและวันที่</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>จำนวนย่านอีควอไลเซอร์</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>ตกลง</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>มหาสมุทร</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>อ็อกเทฟ</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>ออฟไลน์</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>เรนเดอร์ WAVE ออฟไลน์</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>แก้ไขออฟไลน์ — คงการเล่นเสียงปัจจุบันไว้</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>การแก้ไขแบบออฟไลน์ การเล่นเสียงปัจจุบันยังคงใช้การกำหนดค่า Studio แบบเรียลไทม์ล่าสุด</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>การเรนเดอร์ออฟไลน์และการทดสอบมิเตอร์แบบเงียบรองรับทุกแชนเนล</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>ลำโพงรอบทิศทาง</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>เปิด · เล่นผ่าน %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>รองรับเฉพาะ WAVE แบบ PCM16/24/32 หรือ float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>รองรับเฉพาะ RIFF/WAVE ที่เรียงไบต์แบบ little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>มีแอป SoundCurrent เพียงตัวเดียวที่เริ่มเมื่อเข้าสู่ระบบ การเปิดตัวเลือกนี้จะแทนที่การตั้งค่าเริ่มต้นของอีกแอป แอปจะเริ่มในเบื้องหลังเมื่อมีไอคอนถาดระบบ</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>เปิด</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>เปิดการตั้งค่า Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>เปิดแผงควบคุมของ VB-Audio เพื่อปรับความหน่วงของสายและอัตราสุ่มภายใน การเปลี่ยนค่าเหล่านี้ขณะเสียงทำงานอาจขัดจังหวะการเล่น</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>เปิดแผงควบคุม VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>เปิดการตั้งค่าทั้งหมดที่บันทึกไว้ (.scall) สำหรับ Studio และ EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>เปิดทั้งหมด</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>เปิดสตรีมเสียง</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>เปิดสตรีมจับเสียงของสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>เปิดจุดปลายทางการบันทึกของสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>เปิดจุดปลายทาง</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>เปิดอินเทอร์เฟซระดับเสียงของจุดปลายทาง</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>เปิดอินเทอร์เฟซอ่านข้อมูลไมโครโฟน</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>เปิดหน้าดาวน์โหลดรุ่นที่เผยแพร่</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>เปิดจุดปลายทางลำโพง</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>เปิดสตรีมเล่นเสียงของลำโพง</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>เปิดอินเทอร์เฟซเขียนข้อมูลสำหรับการเล่นเสียงทดสอบ</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>เปิดการตอบสนองโดยประมาณและการแก้ไขในตัวแก้ไข ยังไม่มีการบันทึกหรือนำไปใช้</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>เปิดโฟลเดอร์อัปเดต</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>กำลังเปิดโปรแกรมติดตั้ง %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>ส้ม</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>ลำโพงกลางแจ้ง</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>เอาต์พุตมีอยู่แล้ว ให้เลือกชื่อไฟล์ใหม่</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>อุปกรณ์เอาต์พุต</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>อุปกรณ์เอาต์พุตไม่พร้อมใช้งานอีกต่อไป</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>ข้อมูลขาออกเกินขีดจำกัด RIFF/WAVE ที่ 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>เกนขาออก</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>เอาต์พุตไม่มีแชนเนลควบคุมระดับเสียง</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>เอาต์พุต บัฟเฟอร์ ลักษณะที่ปรากฏ ภาษา การเริ่มต้น และการอัปเดต</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>เอาต์พุตรวม</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>ฟ้าอ่อน</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>เขียวอ่อน</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>ชุดสี</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>ลำโพงแบบแผง</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>กระดาษ</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>โฟลเดอร์แม่</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>วาง</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>พีก</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>ค่าสูงสุดก่อนคลิป: %1; จำนวนตัวอย่างที่ถูกคลิป: %2; จำนวนตัวอย่างที่ไม่ถูกต้อง: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>เพดานพีค</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>ค้างค่าสูงสุด</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>เครื่องหมายพีก</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>พีกกิง</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>ตัวกรองรูปทรงระฆัง</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>ฟอสฟอร์</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>เปียโน</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>ชมพู</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>พิงก์นอยส์</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>สตรีม PipeWire แบบเรียลไทม์รองรับสูงสุด 64 ช่องเสียง สำหรับรูปแบบการจัดช่องเสียงที่ใหญ่กว่านี้ ให้ใช้การเรนเดอร์แบบออฟไลน์</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>สตรีม PipeWire ล้มเหลว</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>เล่นเสียงทดสอบระดับเบาและดูตัวอย่างการเปลี่ยน EQ สำหรับเล่นเสียงที่แนะนำ</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>การเล่นเสียง</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>มอนิเตอร์การเล่น</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>แหล่งเล่นเสียง</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>อุปกรณ์แหล่งเล่นเสียง</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>กำลังเล่นสัญญาณกวาดความถี่แบบลอการิทึมจาก 20 Hz ถึง 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>กำลังเล่นบราวน์นอยส์ประมาณ %1 วินาที</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>กำลังเล่นพิงก์นอยส์ประมาณ %1 วินาที</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>กำลังเล่นเสียงทดสอบระดับเบา หยุดหากรู้สึกไม่สบายหู</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>กำลังเล่นไวท์นอยส์ประมาณ %1 วินาที</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>เสียบไมโครโฟนเพื่อเลือกโปรไฟล์ไมโครโฟน</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>พลัม</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>พอดแคสต์</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>ป๊อป</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>ลำโพง PA แบบพกพา</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>เกนหลัง EQ</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>เกนหลังอีควอไลซ์</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>เกนเอาต์พุตต้องเป็นค่าจำกัดและอยู่ระหว่าง -84 ถึง +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>ค่าเกนหลัง EQ เป็นเดซิเบล</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>เพรเซนซ์</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>ความถี่เพรเซนซ์</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>ชื่อพรีเซ็ต:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>ป้องกันการเปลี่ยนพรีเซ็ต ย่าน EQ เกนหลัง EQ และสมดุลซ้าย–ขวา</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>ฟังตัวอย่าง</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>การฟังตัวอย่างมีผลชั่วคราว เมื่อปิดตัวแก้ไขจะคืนค่าการแก้ไขเดิม</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>โปรไฟล์</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>รายละเอียดโปรไฟล์</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>โปรไฟล์เกินขีดจำกัด 1 MiB</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>คลังโปรไฟล์เกิน 16 MiB</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>ข้อมูลกำกับโปรไฟล์ยาวเกินไป</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>โปรไฟล์ต้องอ่านได้และมีขนาดเล็กกว่า 64 KiB</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>โปรไฟล์จะมีผลทันทีเมื่อเลือก</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>โปรไฟล์ต้องมีฟิลเตอร์ชดเชย 1–32 ตัว</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>แหล่งข้อมูลการวัดที่เผยแพร่: &lt;a href="https://www.spinorama.org/"&gt;การวัดลำโพง / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;การปรับเทียบ Dayton ตามหมายเลขเครื่อง&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;การปรับเทียบ miniDSP ตามหมายเลขเครื่อง&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;กราฟไมโครโฟน Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;กราฟการตอบสนอง AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;การวัดเครื่องขยายเสียง&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>โปรไฟล์ที่เผยแพร่ต้องมีแหล่งข้อมูลการวัด HTTPS</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>ไม่สามารถตรวจสอบรุ่นที่เผยแพร่ได้ ใช้ เปิดหน้าดาวน์โหลดรุ่นที่เผยแพร่ ตัวติดตั้งที่ดาวน์โหลดยังคงตรวจพบในเครื่อง</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>การตอบสนองที่เผยแพร่และกราฟชดเชยที่แก้ไขได้</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>มีอัปเดต %1 ที่เผยแพร่แล้ว เปิดหน้าดาวน์โหลดรุ่นที่เผยแพร่ จากนั้นติดตั้งทับเวอร์ชันนี้และเปิดใหม่</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>มีการอัปเดตที่เผยแพร่แล้ว %1 ใช้ ติดตั้งการอัปเดต เพื่อดาวน์โหลด ตรวจสอบ และติดตั้ง</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>เบสกระชับหนักแน่น</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>ม่วง</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>สัญญาณกวาดลอการิทึมระดับเบา</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>ออก</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>ออกจาก %1 ก่อนถอนการติดตั้ง</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>ออกจาก %1 ก่อนอัปเดต การปิดหน้าต่างจะยังคงให้แอปทำงานต่อ ไม่จำเป็นต้องถอนการติดตั้ง</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>ออกจาก SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>ออกจากแอป SoundCurrent ทั้งหมดที่กำลังทำงานก่อนเปลี่ยนไดรเวอร์ที่ใช้ร่วมกัน เมื่อถอนการติดตั้งแอปหนึ่ง ไดรเวอร์จะยังคงอยู่หากอีกแอปยังใช้งานไดรเวอร์นั้น</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>ออกจากตัวปรับแต่งเสียงทั้งหมดที่กำลังทำงานก่อนติดตั้งไดรเวอร์ เมื่อถอนการติดตั้งแอป SoundCurrent แอปสุดท้าย โปรแกรมถอนการติดตั้งจะมีตัวเลือกให้ลบ VB-CABLE ซอฟต์แวร์อื่นอาจต้องใช้สายนี้ด้วย สาย A/B เพิ่มเติมไม่ได้รวมอยู่ในแพ็กเกจ</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>ออกจากแอป</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>ปิดแอป SoundCurrent ที่กำลังทำงาน และรอให้การกู้คืนเสียงเสร็จสิ้นก่อนเปลี่ยนไดรเวอร์เสียงที่ใช้ร่วมกัน</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>ก่อนเปลี่ยน VB-CABLE ให้ปิดรายการต่อไปนี้: %1</translation>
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
      <translation>อ่านจุดปลายทางเสียง</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>อ่านรหัสจุดปลายทางเสียง</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>อ่านชื่อจุดปลายทางเสียง</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>อ่านคุณสมบัติจุดปลายทางเสียง</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>อ่านเสียงจากสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>รับอินเทอร์เฟซจับเสียงของสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>อ่านรูปแบบการจัดช่องเสียงของสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>อ่านขนาดแพ็กเก็ตของสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>อ่านมาสก์ลำโพงของสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>อ่านรหัสเอาต์พุตเริ่มต้น</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>อ่านจุดปลายทางเอาต์พุตเริ่มต้น</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>อ่านรูปแบบมิกซ์เสียงของไมโครโฟน</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>อ่านขนาดแพ็กเก็ตไมโครโฟน</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>อ่านค่าตัวอย่างเสียงไมโครโฟน</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>อ่านขนาดแพ็กเก็ตถัดไปของสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>อ่านแพ็กเก็ตไมโครโฟนถัดไป</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>อ่านปริมาณข้อมูลในบัฟเฟอร์เอาต์พุต</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>อ่านระดับสัญญาณเอาต์พุต</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>อ่านสถานะปิดเสียงเอาต์พุต</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>อ่านระดับสัญญาณลำโพง</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>อ่านรูปแบบมิกซ์เสียงของลำโพง</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>อ่านสถานะปิดเสียงลำโพง</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>รับอินเทอร์เฟซเล่นเสียงของลำโพง</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>อ่านระดับความดังของลำโพง</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>อ่านจำนวนเฟรมเสียงในบัฟเฟอร์การเล่นเสียงทดสอบ</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>อ่านรูปแบบมิกซ์เสียงของเอาต์พุตเสมือน</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>ด้านหลังซ้าย</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>ด้านหลังขวา</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>ตำแหน่งล่าสุด</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>แดง</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>ทำซ้ำ</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>ทำซ้ำการเปลี่ยนอีควอไลเซอร์ล่าสุดที่เลิกทำ</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>ทำซ้ำการเปลี่ยนแปลงล่าสุดที่เลิกทำในหน้าที่เลือก (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>การเปรียบเทียบอ้างอิงรวมผลจากแหล่งเสียง ห้อง และไมโครโฟนอ้างอิง จึงไม่ใช่การวัดไมโครโฟนเพียงอย่างเดียวหรือการวัดที่ผ่านการรับรอง</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>รีเฟรชแอปพลิเคชัน</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>รีเฟรชอุปกรณ์</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>การวัดสัมพัทธ์รวมการตอบสนองของลำโพง ห้อง และไมโครโฟน การเปลี่ยนที่เสนอจำกัดไว้ที่ 3 dB ต่อความถี่ที่วัด

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>คืนแพ็กเก็ตเสียงของสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>คืนแพ็กเก็ตไมโครโฟน</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>คืนบัฟเฟอร์ลำโพง</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>คืนบัฟเฟอร์การเล่นเสียงทดสอบ</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>เตือนเมื่อมีอัปเดตหรือต้องเริ่มใหม่</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>ลบ VB-CABLE หรือไม่?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>ลบจุด</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>ลบรายการที่เลือก</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>ลบเส้นทางที่เลือก</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>ลบไดรเวอร์ VB-CABLE ที่ใช้ร่วมกันด้วยหรือไม่? ผู้ใช้อื่น แอปบันทึกเสียง หรือเครื่องมือเสียงอาจต้องใช้ ยืนยันเพื่อเปิดโปรแกรมถอนการติดตั้งอย่างเป็นทางการ แล้วคลิก Remove Driver ปฏิเสธเพื่อเก็บสายสัญญาณไว้และถอนการติดตั้งเฉพาะ SoundCurrent</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>เปลี่ยนชื่อ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>เรนเดอร์ไฟล์เสียง…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>ยกเลิกการเรนเดอร์แล้ว ไม่ได้เผยแพร่ไฟล์เอาต์พุต</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>เรนเดอร์: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>เรนเดอร์แล้ว: ช่องสัญญาณ %1 -&gt; %2, จำนวนเฟรม %3 ที่ %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>เรนเดอร์ %1 แชนเนลแล้ว ตัวอย่างสัญญาณที่คลิป: %2 %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>กำลังเรนเดอร์…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>ซ่อมแซมการติดตั้ง VB-CABLE ที่ไม่สมบูรณ์</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>รีเซ็ต</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>รีเซ็ตสีเน้น</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>รีเซ็ตทั้งหมด</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>รีเซ็ตการตั้งค่าแอปพลิเคชันทั้งหมดและออกหรือไม่ โปรไฟล์อุปกรณ์ที่กำหนดเองและไฟล์ที่บันทึกไว้จะยังคงอยู่ การดำเนินการนี้ไม่สามารถเลิกทำได้</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>รีเซ็ตเส้นทางทั้งหมด</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>รีเซ็ตการปรับแต่งเสียง</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>รีเซ็ตโทนไมโครโฟน</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>รีเซ็ตเป็นราบ</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>ข้อมูลการตอบสนอง (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>การตอบสนองมีมากกว่า 4096 จุด</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>ความถี่การตอบสนองต้องเพิ่มขึ้นตามลำดับ โดยมีค่าจำกัดที่เป็นจำนวนจำกัด</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>การตอบสนองไม่มีช่วงเสียงที่ใช้ได้</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>นำเข้าการตอบสนอง</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>การตอบสนองต้องมีจุดที่วัดได้ 2–4096 จุด</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>เริ่ม Windows ใหม่ก่อนใช้ VB-CABLE การตั้งค่าเสียงเสร็จสมบูรณ์แล้ว แต่ไดรเวอร์และการตั้งค่าของไดรเวอร์ต้องเริ่มระบบใหม่</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>เริ่ม Windows ใหม่ก่อนใช้อีควอไลเซอร์หรือการตั้งค่า VB-CABLE การเปลี่ยนไดรเวอร์เสียงต้องเริ่มระบบใหม่</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>เริ่มใหม่ตอนนี้ด้วยภาษาและรูปแบบที่เลือก เสียงจะหยุดชั่วครู่ระหว่างที่แอปเริ่มใหม่</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>คืนค่าเริ่มต้น</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>คืนการตั้งค่า EQ ที่คุณเลิกทำ (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>คืนการตั้งค่า EQ ก่อนหน้า (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>ลองอีกครั้ง</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>รีเวิร์บ</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>การหน่วงเสียงก้อง</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>เวลาจางหายของเสียงก้อง</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>การตั้งค่ารีเวิร์บอยู่นอกช่วงที่รองรับ</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>สัดส่วนผสมเสียงรีเวิร์บ</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>สัดส่วนผสมเสียงรีเวิร์บเป็นเปอร์เซ็นต์</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>สัดส่วนผสมเสียงรีเวิร์บ · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>ตรวจสอบโปรไฟล์โดยประมาณ</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>เสียงสะท้อนตามจังหวะ</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>ขวา</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>ภาษาทดสอบจากขวาไปซ้าย</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>ร็อก</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>เสียงก้องห้อง</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>กุหลาบ</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>เกนของเส้นทางต้องอยู่ระหว่าง -120 ถึง +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>ส่งเข้าแชนเนลเอาต์พุตที่เลือก</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>เสจ</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>ทราย</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>บันทึก</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>บันทึกทั้งหมด</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>บันทึกพรีเซ็ต EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>บันทึกการตั้งค่า Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>บันทึกทั้งหมดเป็น…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>บันทึกเป็น</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>บันทึกสำเนา</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>บันทึกภาพ</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>บันทึกโปรไฟล์ที่แก้ไขหรือไม่?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>บันทึกพรีเซ็ต</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>บันทึกโปรไฟล์</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>บันทึกโปรไฟล์การตอบสนองของระบบ</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>บันทึกงานและออกจากแอปที่กำลังทำงานก่อนดำเนินการต่อ การปิดหน้าต่างจะยังคงให้แอปทำงานในเบื้องหลัง</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>บันทึกพรีเซ็ต “%1” แล้ว</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>ความเร็วการเลื่อน</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>ค้นหาแบรนด์ ตระกูลรุ่น รุ่น หรือเงื่อนไขการวัด</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>สายเสมือนตัวที่สองสำหรับ EQ ไมโครโฟน</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>เลือกฟิลเตอร์ที่จะอัปเดต หรือลบฟิลเตอร์ก่อนเพิ่มอีก</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>เลือกทั้งหมด</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>เลือกย่าน %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>เลือกการตอบสนองของส่วนประกอบที่ทราบหนึ่งถึงแปดรายการ</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>เลือกย่านนี้เพื่อแก้ไขความถี่ เกน และ Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>อุปกรณ์เสียงที่เลือกไม่พร้อมใช้งาน</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>ย่านที่เลือก</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>ค่า Q ของฟิลเตอร์ย่านที่เลือก</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>ความถี่ย่านที่เลือก</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>เกนย่านที่เลือก</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>แชนเนลที่เลือก</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>ฟิลเตอร์ EQ ของแชนเนลที่เลือก</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>อุปกรณ์เอาต์พุตที่เลือกไม่พร้อมใช้งานอีกต่อไป</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>เอาต์พุตที่เลือกถูกถอดออกแล้ว เปลี่ยนเป็นเอาต์พุตอัตโนมัติ</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>ลำโพงที่เลือกถูกตัดการเชื่อมต่อ</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>เสียงทดสอบระดับเบาแยกกัน</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>ตั้งระดับลำโพงสูงสุดสำหรับอีควอไลเซอร์</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>ตั้งระดับสัญญาณเอาต์พุต</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>ตั้งสถานะปิดเสียงเอาต์พุต</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>ตั้งเส้นทาง</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>ตั้งค่า %1 สำหรับ %2</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>กำลังตั้งค่าไดรเวอร์ %1 ที่ใช้ร่วมกัน...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>การตั้งค่า</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>การตั้งค่า &amp;&amp; การปรับเทียบ</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>รีเซ็ตการตั้งค่าแล้ว</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>ไม่สามารถอ่านการตั้งค่าได้ หรือมีขนาดเกิน 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>โปรแกรมติดตั้งไม่สามารถตรวจสอบไดรเวอร์ได้ คุณสามารถลองอีกครั้งด้วย %1 ในแอปหรือเมนูเริ่ม</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>โปรแกรมติดตั้งจะเปิดโปรแกรมติดตั้งที่มีลายเซ็นดิจิทัลของ VB-Audio คลิก Install Driver แล้วรีสตาร์ท Windows ก่อนใช้ตัวปรับแต่งเสียงหรือการตั้งค่า VB-CABLE</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>EQ ส่วนกลางและ EQ ของช่องสัญญาณมีตัวกรองรวมเกิน 96 ตัว ให้ลบตัวกรองของช่องสัญญาณบางส่วน</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>การลบไดรเวอร์เสียงที่ใช้ร่วมกันยังไม่เสร็จสมบูรณ์ แอปนี้ยังคงอยู่เพื่อให้คุณลองใหม่ได้ ออกจากแอป SoundCurrent ทั้งหมดที่กำลังทำงาน แล้วลองถอนการติดตั้งอีกครั้ง</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>ทางลัด</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>ช่วงเวลาที่สั้นลงจะอัปเดตระดับบ่อยขึ้นและใช้ CPU มากขึ้น การส่งเสียงอาจจำกัดอัตราจริง</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>แสดงกราฟการตอบสนอง EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>แสดงเส้นค้างพีกที่ค่อย ๆ ลดลงบนระดับแต่ละความถี่</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>แสดงตัวควบคุมขั้นสูง</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>แสดงคอร์ด</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>แสดงวันที่แก้ไข</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>แสดงคำสั่งก่อนหน้า</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>แสดงไฟล์ที่ซ่อนอยู่</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>แสดงคำสั่งเพิ่มเติม</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>แสดงสิ่งที่กำลังเล่น</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>แสดงเครื่องหมายพีกบนระดับความถี่</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>แสดงโน้ตเบา</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>แสดงเฉพาะโปรไฟล์กำหนดเองที่บันทึกไว้</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>แสดงขนาด</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>แสดงชนิด</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>ด้านข้างซ้าย</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>ด้านข้างขวา</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>แถบด้านข้าง</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>ขนาด</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>หาขนาดบัฟเฟอร์จับเสียง</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>หาขนาดบัฟเฟอร์เอาต์พุต</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>หาขนาดบัฟเฟอร์การเล่นเสียงทดสอบ</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>ท้องฟ้า</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>เสียงสะท้อนสั้นแบบสแลปแบ็ก</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>เทาหินชนวน</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>ลำโพงขนาดเล็ก</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>ห้องเล็ก</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>บัฟเฟอร์ที่เล็กลงช่วยลดความหน่วง แต่อาจมีเสียงแตก โหมดอัตโนมัติคงค่าเริ่มต้นของ Linux และร้องขอ 40 มิลลิวินาทีบน Windows อุปกรณ์อาจปรับค่าที่ร้องขอ การนำไปใช้จะเริ่มเสียงที่ทำงานอยู่ใหม่ชั่วครู่</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>เสียงแหลมนุ่ม</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>โซโล</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>การปรับแต่งเสียง</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>มี SoundCurrent Audio อยู่แล้ว หากยังเปิดใช้งานการตั้งค่าไดรเวอร์ โปรแกรมติดตั้งจะลงทะเบียนแอปนี้และคงไดรเวอร์ที่ใช้ร่วมกันไว้ให้แอป SoundCurrent อีกแอปใช้งาน</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio พร้อมแล้ว เปิดแอปแล้วเลือกลำโพงหรือหูฟังของคุณ</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio มีเส้นทางไมโครโฟนของตนเองเมื่อติดตั้งแล้ว สำหรับ VB-CABLE การใช้ EQ ไมโครโฟนและลำโพงพร้อมกันต้องมีสายตัวที่สอง (A หรือ B) ที่ติดตั้งแยกต่างหาก เลือกสายนั้นในแอปบันทึกเสียง โหมดอัตโนมัติจะเลือกเส้นทาง SoundCurrent ก่อนเมื่อมีให้ใช้</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio ส่งเสียงที่เล่นผ่านแอป เลือกลำโพงหรือหูฟังจริงของคุณภายในแอป ไดรเวอร์ฮาร์ดแวร์ของอุปกรณ์เหล่านั้นจะยังคงอยู่</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ กำลังประมวลผลเสียงที่เล่นอยู่ ให้ออกจากแอปนั้นก่อนเปิดใช้ SoundCurrent Studio</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>ตัวเรนเดอร์แบบออฟไลน์ SoundCurrent Studio (ไม่ต้องใช้อุปกรณ์เสียง)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>การตั้งค่า SoundCurrent ฉบับสมบูรณ์ (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent ต้องใช้เอนด์พอยต์เสียงเสมือนเพื่อกำหนดเส้นทางการเล่นเสียงของคุณ และจะไม่ติดตั้งให้เอง โปรดติดตั้งไดรเวอร์เสียงเสมือนจากเว็บไซต์ของผู้ผลิต แล้วรีสตาร์ท Windows</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>การวัด SoundCurrent ด้วยการกวาดความถี่หรือโทนเสียง โดยเทียบกับมัธยฐานและข้าม EQ ไมโครโฟน อาจรวมผลของ EQ การเล่นเสียงด้วย</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>ซาวด์บาร์</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>แหล่งที่มา</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>แหล่งที่มา: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>ลำโพง</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>การปรับเทียบลำโพง &amp;&amp; ห้อง</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>ตรวจสอบลำโพง + ห้อง</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>การวัดลำโพงและห้อง</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>ฟิลเตอร์ลำโพงอยู่นอกขอบเขตแบบระมัดระวัง</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>ผู้ผลิตลำโพง</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>บิตมาสก์ช่องลำโพงไม่ตรงกับจำนวนช่อง</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>โปรไฟล์รุ่นลำโพง</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>รายละเอียดโปรไฟล์ลำโพง</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>ไม่พบทรัพยากรโปรไฟล์ลำโพง</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>ประเภทลำโพง</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>การแก้ไขตามรุ่นลำโพง/แอมป์</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>สเปกโตรแกรม</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>สเปกตรัม</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: เกนการแก้ไขจำกัดไว้ที่ %1 และ Q ที่ %2 การเพิ่มเกนต่ำกว่า %3 จะถูกละเว้น พรีเซ็ตการฟังของคุณจะถูกเพิ่มแยกต่างหาก</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>เริ่มจับเสียงจากสายสัญญาณเสมือน</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>เริ่มบันทึกเสียงไมโครโฟน</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>เริ่มด้วยเสียงเบา เพิ่มเฉพาะเมื่อไมโครโฟนไม่ได้ยินเสียงทดสอบ</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>เริ่มเอาต์พุตลำโพง</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>เริ่มเล่นเสียงทดสอบ</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>เริ่มเมื่อฉันเข้าสู่ระบบ</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>การเริ่มต้น</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>เหล็ก</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>ลดค่า</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>เพิ่มค่า</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>สเตอริโอ</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>ความกว้างสเตอริโอ</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>หิน</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>หยุดการปรับเทียบไมโครโฟนก่อนเปลี่ยนไดรเวอร์เสียง</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>หยุดเสียงทดสอบ</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>จำนวนแชนเนล Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>ระดับเอาต์พุตแชนเนล Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>แชนเนล &amp;&amp; เอฟเฟกต์ Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>พรีเซ็ตเอฟเฟกต์ Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>โปรไฟล์ Studio มีฟิลด์บูลีนที่ไม่ถูกต้อง</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>โปรไฟล์ Studio มีฟิลด์ตัวเลขที่ไม่ถูกต้อง</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>แชนเนล Studio ที่เลือก</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>การตั้งค่า Studio พร้อมแล้ว เปิดการเล่นเสียงในแท็บอีควอไลเซอร์</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>การตั้งค่า Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>โหลดการตั้งค่า Studio เพื่อดูออฟไลน์แล้ว ยกเลิกการเลือกแก้ไขออฟไลน์เพื่อใช้สด</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>บันทึกการตั้งค่า Studio แล้ว</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>ลบการตอบสนองที่วัดและทราบแล้วออกจากการตอบสนองของสายสัญญาณ แล้วตรวจสอบการแก้ไขโดยประมาณ</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>ใช้ EQ ที่แนะนำแล้ว ใช้ บันทึกพรีเซ็ต เพื่อเก็บไว้</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>การเปลี่ยน EQ สำหรับเล่นเสียงที่แนะนำ</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>ลำโพงเซอร์ราวด์</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>สีเน้นของระบบ</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>เปิดตัวแก้ไขโปรไฟล์การตอบสนองของระบบแล้ว โปรไฟล์ที่บันทึกมีอยู่ในคลังอุปกรณ์</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>ระดับเสียงระบบ</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>บทสนทนา TV</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>ระยะเวลาหางเสียงของเอฟเฟกต์ต้องอยู่ระหว่าง 0 ถึง 30 วินาที</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>เขียวอมฟ้า</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>ทดสอบมิเตอร์แชนเนลด้วยสัญญาณเงียบที่สร้างขึ้น</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>ระดับทดสอบ</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>ระดับทดสอบอยู่นอกช่วงที่อนุญาต</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>โหมดทดสอบ</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>ตำแหน่งนี้อยู่ใกล้แบนด์ที่มีอยู่มากเกินไป ให้ลากแบนด์นั้นแทน</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>ไม่พบแพ็กเกจ VB-CABLE โปรดซ่อมแซมการติดตั้ง SoundCurrent</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>ตัวประมวลผลเสียงหยุดโดยไม่คาดคิด</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>ไม่พบตัวช่วยตรวจสอบความพร้อมของเสียง โปรดซ่อมแซมการติดตั้ง SoundCurrent</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>คลังกำหนดเองรองรับสูงสุด 256 โปรไฟล์</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>ตัวติดตั้งที่ดาวน์โหลดเปลี่ยนแปลงหลังจากตรวจสอบแล้ว ไม่มีการติดตั้งใดๆ</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>ตัวติดตั้งที่ดาวน์โหลดไม่ตรงกับ checksum ที่เผยแพร่ของรีลีสและถูกลบแล้ว ไม่มีการติดตั้งใดๆ</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>ตัวติดตั้งที่ดาวน์โหลดมีลายเซ็นดิจิทัลที่ไม่ถูกต้องและถูกลบแล้ว ไม่มีการติดตั้งใดๆ</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>ตัวจัดการไดรเวอร์ไม่ได้ลงลายเซ็น โปรดติดตั้ง SoundCurrent รุ่นที่ลงลายเซ็นแล้ว</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>แพ็กเกจไดรเวอร์ไม่สมบูรณ์ หรือ Windows ไม่สามารถตรวจสอบลายเซ็นของแพ็กเกจได้</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>อีควอไลเซอร์มีจำนวนแบนด์สูงสุดแล้ว (%1)</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>ลบการติดตั้ง VB-CABLE ที่ไม่สมบูรณ์แล้ว เริ่ม Windows ใหม่ เปิด %1 อีกครั้ง คลิก Install Driver แล้วเริ่มใหม่อีกครั้ง</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>ไม่สามารถเริ่มตัวติดตั้งได้ เปิดโฟลเดอร์อัปเดตแล้วเรียกใช้หลังจากออกจากแอป</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>ไม่พบโปรแกรมช่วยตั้งค่าที่คงการกำหนดเส้นทางเสียงไว้</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>ไม่พบตัวจัดการไดรเวอร์ที่ใช้ร่วมกัน โปรดซ่อมแซมการติดตั้งแอป</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>ไม่สามารถบันทึกการอัปเดตลงในโฟลเดอร์อัปเดตได้ ไม่มีการติดตั้งใดๆ</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>ไม่สามารถตรวจสอบการอัปเดตได้เนื่องจากไม่มี checksum ที่เผยแพร่ ไม่มีการติดตั้งใดๆ</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>การดาวน์โหลดการอัปเดตไม่เสร็จสมบูรณ์ ไม่มีการติดตั้งใดๆ</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>การตอบกลับอัปเดตไม่ถูกต้อง ไม่ได้เปิดตัวติดตั้ง</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>ลายเซ็นรีลีสของการอัปเดตหายไปหรือไม่ถูกต้อง ไม่มีการติดตั้งใดๆ</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>ธีม</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>ค่าเริ่มต้นของธีม</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>โครงร่าง Studio นี้มีแชนเนลมากกว่าอุปกรณ์เอาต์พุต ใช้การแก้ไขออฟไลน์หรือเลือกอุปกรณ์ที่เข้ากันได้</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>นี่เป็นการนำเข้าการตอบสนองที่วัดได้ ไม่ใช่เกน EQ ที่กลับค่าแล้ว ยืนยันประเภทอุปกรณ์ SPL สัมบูรณ์ต้องปรับให้อยู่ในมาตรฐานก่อนนำเข้า</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>นี่คือการตอบสนองคงเหลือโดยประมาณ ไม่ใช่การวัดอุปกรณ์ที่ได้รับการรับรอง ผลที่ไม่ทราบจากห้อง ไมโครโฟน เสื้อผ้า ตำแหน่ง หรืออินเทอร์เฟซยังคงรวมอยู่ เส้นโค้งที่เผยแพร่อาจไม่ตรงกับระบบของคุณ อย่าแก้ไขจุดหักล้างลึกหรือความถี่ที่ไม่ได้วัด</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>โปรไฟล์นี้มีการเปลี่ยนแปลง บันทึกสำเนากำหนดเองก่อนออกหรือไม่?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>หมดเวลารอเอาต์พุตเสมือนอีควอไลเซอร์: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>เสียงทดสอบที่ถึงไมโครโฟนเบาเกินไป ขยับให้ใกล้ขึ้นหรือเพิ่มระดับทดสอบเล็กน้อย</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>มีตัวกรองในช่องสัญญาณ Studio มากเกินไป</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>มีการเชื่อมต่อเสียง Studio มากเกินไป</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>ลำโพง PA สำหรับทัวร์แสดง</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>เครื่องหมายเสียงชั่วขณะ</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>ความครอบคลุมการแปล: %1 จาก %2 ข้อความ ข้อความที่ยังไม่แปลใช้ภาษาอังกฤษ ชุดภาษายังไม่ผ่านการยืนยันและรอผู้ใช้ภาษาแม่ตรวจสอบ</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>รายละเอียดเสียงแหลม</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>เกนปรับละเอียด</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>เกนปรับละเอียด · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>ไฟล์ WAVE ไม่ครบถ้วน</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>ส่วนหัวบล็อกข้อมูลไม่ครบถ้วน</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>โครงสร้างรูปแบบ WAVE แบบขยายได้ไม่ครบถ้วน</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>เครื่องตั้งเสียง</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>ปิดอีควอไลเซอร์</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>เปิดอีควอไลเซอร์</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>แปลงข้อมูลการตอบสนองที่วัดได้เป็นเส้นโค้งแก้ไข</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>เปิดอีควอไลเซอร์หรือ EQ ไมโครโฟนก่อนฟังตัวอย่าง</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>ปิดการเล่นเสียงก่อนใช้รูปแบบการจัดช่องเสียงใหม่สำหรับการประมวลผลแบบเรียลไทม์</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>ประเภท</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>อูคูเลเล่</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>อุปกรณ์ที่ยังไม่จัดประเภท</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>เลิกทำ</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>เลิกทำการเปลี่ยนอีควอไลเซอร์ล่าสุด</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>เลิกทำการเปลี่ยนแปลงล่าสุดในหน้าที่เลือก (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>ถอนการติดตั้ง</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>ไม่ทราบ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>แอปพลิเคชันที่ไม่รู้จัก</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>ตัวเลือกที่ไม่รู้จัก: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>ปลดล็อก EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>ปลดล็อกตัวควบคุมและวัดให้เสร็จก่อนแก้ไขโปรไฟล์</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>เปิดเสียงลำโพงสำหรับอีควอไลเซอร์</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>ไม่รองรับรูปแบบโปรไฟล์ Studio นี้</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>ไม่รองรับอัตราการสุ่มตัวอย่างหรือจำนวนช่องของ WAVE</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>ไม่รองรับจำนวนแชนเนลของสาย</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>ไม่รองรับรุ่นโครงสร้างโปรไฟล์อุปกรณ์ (ต้องเป็น 2/3)</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>ไม่รองรับสคีมาโปรไฟล์อุปกรณ์ (ต้องเป็น 2/3/4)</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>ไม่รองรับชนิดย่อยของรูปแบบ WAVE แบบขยายได้</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>ไม่รองรับประเภทฟิลเตอร์</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>ไม่รองรับโครงร่างแชนเนลไมโครโฟน</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>ไม่รองรับรูปแบบการบันทึก</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>ไม่รองรับโครงร่างแชนเนลลำโพงหรืออัตราสุ่ม</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>ไม่รองรับรูปแบบตัวอย่างของมิกซ์ลำโพง</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>ไม่รองรับรุ่นโครงสร้างโปรไฟล์ลำโพง</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>อัปเดต</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>ดาวน์โหลดและตรวจสอบการอัปเดต %1 แล้ว: %2</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>ดาวน์โหลดอัปเดต %1 แล้ว: %2 ออกจากแอป ติดตั้งทับแอปเดิม แล้วเปิดใหม่</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>การอัปเดต %1 ลงนามด้วยคีย์รีลีสของ SoundCurrent และตรงกับ checksum ที่เผยแพร่

%2 จะปิดและตัวติดตั้งจะเปิดขึ้น ติดตั้งตอนนี้หรือไม่</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>โฟลเดอร์ดาวน์โหลดอัปเดต</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>อัปเดตรายการที่เลือก</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>วิธีใช้: %1 [ตัวเลือก]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>ใช้ห้องเงียบ วัดลำโพง ห้อง และไมโครโฟนร่วมกัน ผลรวมการตอบสนองของไมโครโฟนด้วย</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>ใช้ผลการวัดที่นำเข้าของสายสัญญาณทั้งหมด เลือกเฉพาะการตอบสนองที่วัดของส่วนประกอบในสายสัญญาณนั้น จะไม่ลบตัวกรองแก้ไขออกเด็ดขาด</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>ใช้ภาษาของระบบ</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>ใช้การตั้งค่าภูมิภาคของระบบ</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>ใช้โปรไฟล์ที่เลือกกับอุปกรณ์นี้</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>สำหรับใช้งานโดยไม่มีไดรเวอร์เสียงเสมือน: เลือกเอาต์พุตว่างที่ไม่มีอะไรเสียบอยู่และตั้งไว้ที่ 48 kHz อุปกรณ์ที่เสียบเข้ากับช่องนั้นจะเล่นเสียงที่ยังไม่ประมวลผลด้วย</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>ผลตอบสนองความถี่สัมพัทธ์ที่ผู้ใช้นำเข้า ระบุทิศทาง / หมายเลขซีเรียลของไมโครโฟนหรือเงื่อนไขการวัดลำโพงก่อนใช้งาน</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>โปรไฟล์ที่ผู้ใช้สร้าง</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE มีข้อมูลไดรเวอร์ที่ลงทะเบียนไว้ แต่ไม่มีจุดปลายทางเสียงที่ใช้งานได้ โปรแกรมติดตั้งมีตัวเลือกซ่อมแซม: ถอนการติดตั้งไดรเวอร์ รีสตาร์ทคอมพิวเตอร์ ติดตั้งใหม่ แล้วรีสตาร์ทอีกครั้ง</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>ติดตั้ง VB-CABLE อยู่แล้ว หากเพิ่งติดตั้งหรืออัปเดต ให้เริ่ม Windows ใหม่ก่อนใช้อีควอไลเซอร์หรือการตั้งค่า VB-CABLE มิฉะนั้น ให้เลือกลำโพงของคุณใน SoundCurrent</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>มี VB-CABLE อยู่แล้วและจะใช้ต่อไป SoundCurrent จะคืนค่าเอาต์พุตปกติเมื่อปิดใช้งานหรือเมื่อคุณใช้ %1</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>ยังไม่ได้ติดตั้ง VB-CABLE เปิด "%1" แล้วเริ่ม Windows ใหม่ก่อนเปิดการตั้งค่าสายสัญญาณ</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>ไม่พบ VB-CABLE หากมีคำขอให้เริ่ม Windows ใหม่ ให้ดำเนินการแล้วลองตั้งค่าเสียงอีกครั้ง</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE ยังอยู่ หากการลบร้องขอให้เริ่มใหม่ ให้เริ่ม Windows ใหม่แล้วลองถอนการติดตั้ง SoundCurrent อีกครั้ง มิฉะนั้น ให้ดำเนินการ Remove Driver ให้เสร็จในโปรแกรมติดตั้งอย่างเป็นทางการ</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>ค่าตรวจสอบของแพ็กเกจ VB-CABLE ไม่ตรงกัน โปรดซ่อมแซมการติดตั้ง</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>การลบ VB-CABLE ยังไม่เสร็จสมบูรณ์ แอปนี้ยังคงอยู่เพื่อให้คุณลองใหม่ได้</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE ส่งเสียงที่เล่นผ่านแอป เลือกลำโพงใน SoundCurrent โดย VB-CABLE เป็นซอฟต์แวร์ของ VB-Audio ที่ได้รับการสนับสนุนด้วยเงินบริจาค: https://vb-cable.com — ยินดีรับบริจาค</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>การตั้งค่า VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>ไม่สามารถเปิดการตั้งค่า VB-CABLE ได้ หากเพิ่งติดตั้งหรืออัปเดตไดรเวอร์ ให้เริ่ม Windows ใหม่แล้วลองอีกครั้ง</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>การตั้งค่า VB-CABLE เสร็จสมบูรณ์แล้ว เริ่ม Windows ใหม่ตอนนี้ก่อนใช้อีควอไลเซอร์หรือการตั้งค่า VB-CABLE เก็บอุปกรณ์เสียงเริ่มต้นเดิมไว้ในกรณีที่ยังใช้งานได้</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>การตั้งค่า VB-CABLE ต้องรีสตาร์ต Windows ให้รีสตาร์ตก่อนใช้ตัวปรับแต่งความถี่เสียงหรือเปิดการตั้งค่า VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>การตั้งค่า VB-CABLE ถูกยกเลิกหรือไม่เสร็จสมบูรณ์ (รหัส %1) SoundCurrent ยังคงติดตั้งอยู่เพื่อให้ลองอีกครั้งได้</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE ยังไม่มีอุปกรณ์เล่นหรือบันทึกเสียงที่ใช้งานได้ ให้ดำเนินการ Remove Driver ในโปรแกรมติดตั้งอย่างเป็นทางการให้เสร็จ รีสตาร์ต Windows แล้วเปิด %1 อีกครั้งเพื่อติดตั้งไดรเวอร์ใหม่ ต้องเปิดใช้งาน CABLE Input และ CABLE Output ในการตั้งค่าเสียงของ Windows</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>การตั้งค่าระดับเสียง VB-CABLE ยังไม่สมบูรณ์ (รหัส %1) SoundCurrent ยังคงติดตั้งอยู่ เปิดการตั้งค่าไดรเวอร์เสียงโดยได้รับอนุมัติจากผู้ดูแลระบบ แล้วเริ่ม Windows ใหม่</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>เก็บ VB-CABLE ไว้เนื่องจากยังติดตั้งแอป SoundCurrent อีกแอปอยู่ ให้ลบพร้อมกับแอปสุดท้ายหากไม่มีซอฟต์แวร์อื่นต้องใช้</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>เวกเตอร์สโคป</translation>
    </message>
    <message>
      <source>View</source>
      <translation>มุมมอง</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>วิโอลา</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>ไวโอลิน</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>เอาต์พุตเสมือนต้องใช้โครงร่างแชนเนล 48 kHz แบบทศนิยมลอยตัวที่รองรับ</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>เน้นเสียงร้อง</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>เสียงร้อง</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>เสียง WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>ข้อมูลขาออก WAVE เกินความยาวที่ระบุไว้</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>กำลังรอไมโครโฟน</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>เสียงอุ่น</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>โถงเสียงอุ่น</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>ความอุ่น</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>รูปคลื่น</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>ตำแหน่งที่ Windows ส่งเสียงไปประมวลผล: SoundCurrent Audio หรือไดรเวอร์เสียงเสมือนตัวอื่น ต้องใช้ 48 kHz และจะถูกซ่อนจากรายการเอาต์พุตขณะที่เลือกอยู่</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>ไวท์นอยส์</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>ระบบการฟังทั้งหมด</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>ความกว้าง</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM เสียง Windows ไม่พร้อมใช้งาน</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows ไม่สามารถตรวจสอบลายเซ็นของไฟล์ปฏิบัติการ VB-Audio ได้</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows มีข้อมูลไดรเวอร์ VB-CABLE แต่ไม่มีจุดปลายทางของสายที่ใช้งานได้ ก่อนอื่นตรวจสอบว่าเปิดใช้งาน CABLE Input และ CABLE Output ในการตั้งค่าเสียงของ Windows แล้ว หากต้องการติดตั้งใหม่ ให้คลิก Remove Driver ในโปรแกรมติดตั้งอย่างเป็นทางการที่จะเปิดต่อไป รีสตาร์ท Windows แล้วเปิด %1 ในแอปอีกครั้งและคลิก Install Driver รีสตาร์ทอีกหนึ่งครั้งก่อนเล่นเสียงผ่าน SoundCurrent การลบสายที่ใช้ร่วมกันนี้จะส่งผลต่อแอปอื่นที่ใช้สายนี้ด้วย</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows มีข้อมูลไดรเวอร์ VB-CABLE แต่จุดปลายทางสำหรับเล่นหรือบันทึกเสียงใช้งานไม่ได้ หากเริ่มใหม่แล้ว ให้เปิด %1 เพื่อซ่อมแซม หาก CABLE Input และ CABLE Output ถูกปิดใช้งาน ให้เปิดใช้งานในการตั้งค่าเสียงของ Windows</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows จะขออนุมัติจากผู้ดูแลระบบสำหรับโปรแกรมจัดการไดรเวอร์ที่มีลายเซ็นดิจิทัล โปรแกรมติดตั้งจะแจ้งว่าจำเป็นต้องรีสตาร์ตหรือไม่</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>ไวน์</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>เขียนข้อมูลลงบัฟเฟอร์ลำโพง</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>เขียนเสียงทดสอบสำหรับการเล่น</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>จำนวนช่องข้อมูลที่คั่นด้วยเครื่องหมายทวิภาคไม่ถูกต้อง</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>ใช่</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>ใช่ทั้งหมด</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>ค่า 0 ปิดเอฟเฟกต์แต่ละตัว เอฟเฟกต์สำหรับฟังเหล่านี้ใช้กับเสียงที่เล่นผ่านลำโพง ไม่ใช่การชดเชยไมโครโฟน</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>เพิ่ม 0-30 วินาทีเพื่อเรนเดอร์หางเสียงของเอฟเฟกต์</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>บายพาส EQ, เอฟเฟกต์, เกน และการปิดเสียง</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>ปิดเฮดรูม EQ อัตโนมัติ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>เกนเมทริกซ์ที่ระบุชัดเจน; การใช้เส้นทางใดก็ตามจะลบเส้นทางเริ่มต้น</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>ภาษาของส่วนติดต่อ; แท็กภาษาที่ไม่รองรับจะใช้ภาษาอังกฤษ</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>ฟิลเตอร์ผ่านความถี่สูงของช่องสัญญาณแบบเลือกใช้</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>ฟิลเตอร์ผ่านความถี่ต่ำของช่องสัญญาณแบบเลือกใช้ (เช่น LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>ปรับระดับช่องสัญญาณเอาต์พุต ตั้งแต่ -60 ถึง +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>โพสต์เกนโดยรวม ตั้งแต่ -84 ถึง +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ แบบพีกสำหรับช่องสัญญาณเอาต์พุตหนึ่งช่อง; ระบุซ้ำได้ตามต้องการ</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>สัดส่วนสัญญาณที่ผ่านเอฟเฟกต์ 0-1 (เปิดใช้ดีเลย์)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>สัดส่วนสัญญาณที่ผ่านเอฟเฟกต์ 0-1 (เปิดใช้รีเวิร์บ)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>