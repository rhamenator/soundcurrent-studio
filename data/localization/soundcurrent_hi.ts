<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="hi" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (अभी चयनित)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (मूल मॉडल; SS-CS5M2 नहीं)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (बहाल किया गया चयन)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [कस्टम]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> और </translation>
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
      <translation> · मोनो</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · कोई USB माइक्रोफ़ोन नहीं मिला</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · स्टीरियो</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

तकनीकी विवरण:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
निर्देशिका नहीं मिली।
कृपया जाँचें कि निर्देशिका का नाम सही है।</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
फ़ाइल नहीं मिली।
कृपया जाँचें कि फ़ाइल का नाम सही है।</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
ऐप खुला रहता है; आपकी सेटिंग सुरक्षित रखी गई हैं।</translation>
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
अपनी लाइब्रेरी में आयात करें?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: मापा गया %2%3 dB; सुझाया गया %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: संकेत %2, पृष्ठभूमि %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: मापने के लिए आवाज़ बहुत धीमी है</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 पहले से मौजूद है।
क्या आप इसे बदलना चाहते हैं?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 का कनेक्शन टूट गया। </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>कार्रवाई विफल हुई: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 पहले से चल रहा है या उसका इंस्टेंस लॉक उपलब्ध नहीं है</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 चल रहा है। SoundCurrent का उपयोग करने से पहले इसे बंद करें।</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>%1 सेटअप पूरा नहीं हुआ। %2 ऐप स्वयं इंस्टॉल है। फिर कोशिश करने के लिए स्टार्ट मेनू में %3 का उपयोग करें; कारण जानने के लिए सेटअप विवरण देखें।</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>%1 सेटअप पूरा नहीं हुआ। स्टार्ट मेनू के शॉर्टकट से फिर कोशिश करें।</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' लिखने से सुरक्षित है।
क्या आप फिर भी इसे मिटाना चाहते हैं?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 सेकंड (डिफ़ॉल्ट: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (डिफ़ॉल्ट: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (डिफ़ॉल्ट: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (डिफ़ॉल्ट: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 आउटपुट चैनल (डिफ़ॉल्ट: इनपुट चैनलों की संख्या)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 चैनल</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>किसी घटक को दो बार या उसी में से नहीं घटाया जा सकता।</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>पूरी शृंखला की मापी गई प्रतिक्रिया चाहिए; सुधार फ़िल्टर नहीं घटा सकते।</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>घटक की मापी गई प्रतिक्रिया चाहिए; सुधार फ़िल्टर नहीं घटा सकते।</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>उपयोगकर्ता के लिए निजी रनटाइम निर्देशिका आवश्यक है</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>बंद करें</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>एक्सेंट रंग</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>अकूस्टिक</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>ऐक्टिव / पैसिव / अज्ञात</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>सहेजी गई लाइब्रेरी में JSON प्रोफ़ाइल जोड़ें।</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>फ़िल्टर जोड़ें</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>बिंदु जोड़ें</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>EQ के बाद आउटपुट को -60 से +12 dB तक समायोजित करें। अधिक गेन से क्लिपिंग हो सकती है।</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>स्वाभाविक आवाज़ की प्रोफ़ाइल के आधार पर इस टोन बैंड को समायोजित करें</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>PipeWire के लिए पूरे सिस्टम का समायोज्य इक्वलाइज़र</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>उन्नत</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>उन्नत ध्वनि सुधार नियंत्रण</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>एयर</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>सभी ब्रांड</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>सभी उपकरण</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>सभी उत्पाद परिवार</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>सभी फ़ाइलें (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>सभी निर्माता</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>सभी स्पीकर प्रकार</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>सभी उपप्रकार</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>असली आउटपुट को प्लेबैक स्रोत के रूप में अनुमति दें</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>VB-CABLE भी हटाएँ (इसके आधिकारिक रिमूवर का उपयोग करता है; पुनः आरंभ आवश्यक है)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>एम्बर</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>ऐम्प का विवरण</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>ऐम्प्लिफ़ायर</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>ऐम्प्लिफ़ायर / रिसीवर</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>ऐम्प्लिफ़ायर मॉडल प्रोफ़ाइल</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>ऐम्प्लिफ़ायर प्रोफ़ाइल का विवरण</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>ऐम्प्लिफ़ायर प्रोफ़ाइल के लिए ज्ञात स्पीकर लोड, इनपुट और टोन सेटिंग के साथ विद्युत माप आवश्यक हैं। मापी गई सुधार फ़ाइल आयात करें; प्रचार संबंधी विनिर्देशों से ऐम्प्लिफ़ायर की प्रतिक्रिया वक्र का अनुमान नहीं लगाया जाता।</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>आयाम</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>ऐप अपडेट इंस्टॉल हो गया है। उसे लोड करने के लिए ऐप से बाहर निकलें और दोबारा खोलें; केवल यह विंडो बंद करने से पुराना संस्करण चलता रहता है।</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>विश्लेषण &amp;&amp; कैलिब्रेशन</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>विश्लेषण सैंपल दर</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>एक अन्य SoundCurrent Studio सिंक पहले से चल रहा है</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>एक अन्य SoundCurrent ऐप या ऑडियो ड्राइवर सेटअप चल रहा है। इस ऐप को खोलने से पहले उसे बंद करें।</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>एक अन्य SoundCurrent इक्वलाइज़र चल रहा है। दूसरा ऐप खोलने से पहले EQ या Studio से बाहर निकलें।</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>एक अन्य SoundCurrent माइक्रोफ़ोन फ़िल्टर चल रहा है</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>एक अन्य इक्वलाइज़र रूट मौजूद है: %1। SoundCurrent इस्तेमाल करने से पहले उसे बंद करें।</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>रूप-रंग</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>ऐप्लिकेशन मिक्सर</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>ऐप्लिकेशन स्ट्रीम उपलब्ध नहीं हैं। PipeWire की PulseAudio संगतता सेवा और pactl आवश्यक हैं।</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>वर्तमान आउटपुट डिवाइस पर ऐप्लिकेशन स्ट्रीम। ये नियंत्रण ऑपरेटिंग सिस्टम में प्रत्येक ऐप्लिकेशन की आवाज़ बदलते हैं।</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>ऐप अपडेट</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>ऐप अपडेट</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>लागू किया गया</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>लागू करें</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>एम्प्लीफायर का सुधार लागू करें?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>बदलाव लागू करें</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>केवल तभी लागू करें जब ये स्थितियाँ आपके सिस्टम से मेल खाती हों।</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>प्रोफ़ाइल लागू करें</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>सेटिंग लागू करें</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>सुझाया गया EQ लागू करें</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>क्या आप वाकई '%1' को मिटाना चाहते हैं?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>तीर कुंजियाँ चुने गए बिंदु को समायोजित करती हैं; Delete उसे हटाता है।</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>ऑडियो ब्रिज शुरू नहीं हुआ</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>ऑडियो बफ़रिंग</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>ऑडियो ड्राइवर सेटअप</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>ऑडियो ड्राइवर सेटअप पूरा हुआ। SoundCurrent का उपयोग करने से पहले Windows को पुनरारंभ करें।</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>ऑडियो ड्राइवर सेटअप पूरा नहीं हुआ: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>ऑडियो त्रुटि: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>ऑडियो बहाली सहायक</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>ऑडियो रूट पुनर्प्राप्ति सहायक शुरू नहीं हो सका। SoundCurrent की मरम्मत करें या उसे फिर से इंस्टॉल करें।</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>ऑडियो सेटअप</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>ऑडियो सेटअप पूरा नहीं हो सका</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>ऑडियो सेटअप विफल हुआ। यदि VB-CABLE अभी इंस्टॉल किया है, तो Windows पुनः प्रारंभ करके फिर कोशिश करें।</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>ऑडियो सेटअप नहीं मिला। SoundCurrent की मरम्मत करें या दोबारा इंस्टॉल करें।</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>ऑडियो सेटअप चल रहा है। प्रोसेसिंग रुकी हुई है; ऐप खुला रहता है।</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>स्वचालित हेडरूम %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>स्वचालित</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>स्वचालित (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>स्वचालित (कनेक्ट किए गए उपकरणों के अनुसार)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>स्वचालित (कनेक्ट किए गए माइक्रोफ़ोन के अनुसार)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>स्वचालित EQ हेडरूम</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>स्वचालित ऑडियो रूटिंग उपलब्ध नहीं है</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>स्वचालित सीमा</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>कनेक्ट किए गए माइक्रोफ़ोन की ध्वनि को अपने आप सुधारें; माइक्रोफ़ोन EQ को बायपास करने के लिए क्लिक करें</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>औसत</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>औसत स्पेक्ट्रम</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>पीछे</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>बैकग्राउंड रंग</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>बैलेंस</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>बैलेंस की स्थिति</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>संतुलित</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>बैंड %1 गेन</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>बैंड</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>स्लाइडर के पास की पट्टियाँ EQ के बाद के अनुमानित स्तर दिखाती हैं। लाल पीक टेक्स्ट संभावित क्लिपिंग की चेतावनी देता है।</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>बास बूस्ट</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>बास कट</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>बास संवर्धन</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>बास संवर्धन निम्न आवृत्तियों में भार जोड़ता है; प्रेज़ेंस उच्च आवृत्तियों में बारीकी जोड़ता है; स्टीरियो चौड़ाई स्टीरियो छवि को चौड़ा करती है; कमरे की रिवर्ब कमरे के परावर्तन जोड़ती है; कंप्रेशन स्तरों को समतल करता है और शांत हिस्सों को पीक सीमा के नीचे ऊपर उठाता है। ये आउटपुट स्तर बढ़ा सकते हैं।</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>बास आवृत्ति</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>बास गिटार</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>काला</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>नीला</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>बुकशेल्फ़ स्पीकर</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>डिब्बेनुमा ध्वनि</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>ब्रांड</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>ब्रांड, उत्पाद परिवार और मॉडल आवश्यक हैं (प्रत्येक में अधिकतम 120 अक्षर)।</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>उज्ज्वल ध्वनि</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>भूरा</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>ब्राउन नॉइज़</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>सभी उपकरण प्रोफ़ाइल देखें / संपादित करें</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>बरगंडी</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Studio प्रोसेसिंग बायपास करें</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>केबल पैकेट कैप्चर बफ़र की क्षमता से बड़ा है</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>वर्चुअल केबल का रिकॉर्डिंग एंडपॉइंट साझा मोड में 48 kHz स्टीरियो फ़्लोटिंग-पॉइंट ऑडियो का समर्थन नहीं करता</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>कैलिब्रेशन परीक्षण सिग्नल</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>कैलिब्रेशन टोन स्तर</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>कैलिब्रेशन ग्राफ़ दृश्यों के साथ काम करता है। ट्यूनर के अलावा कोई दृश्य चुनें।</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>रद्द करें</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>रेंडरिंग रद्द करें</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>साझा SoundCurrent सेशन गार्ड प्राप्त नहीं किया जा सकता।</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>PipeWire स्ट्रीम कनेक्ट नहीं की जा सकतीं</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>PipeWire लूप नहीं बनाया जा सकता</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>PipeWire स्ट्रीम नहीं बनाई जा सकतीं</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>ऐम्प्लिफ़ायर प्रोफ़ाइल फ़ोल्डर नहीं बनाया जा सकता।</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>आउटपुट WAVE फ़ाइल नहीं बनाई जा सकती</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>आउटपुट की अस्थायी संग्रह निर्देशिका नहीं बनाई जा सकती</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>प्रोफ़ाइल फ़ोल्डर नहीं बनाया जा सकता।</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>साझा SoundCurrent सेशन गार्ड नहीं बनाया जा सकता।</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>उपयोगकर्ता सेटिंग्स की निर्देशिका नहीं बनाई जा सकती</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>चल रहे इक्वलाइज़र की जाँच पूरी नहीं की जा सकती; SoundCurrent प्रोसेसिंग चालू नहीं करेगा।</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>ऐम्प्लिफ़ायर प्रोफ़ाइल सहेजना पूरा नहीं किया जा सकता।</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>प्रोफ़ाइल लाइब्रेरी सहेजना पूरा नहीं किया जा सकता।</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>सेटअप सहेजना पूरा नहीं किया जा सकता।</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>चल रहे इक्वलाइज़र की जाँच नहीं की जा सकती; SoundCurrent प्रोसेसिंग चालू नहीं करेगा।</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>इनपुट WAVE फ़ाइल नहीं खोली जा सकती</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>अस्थायी आउटपुट डायरेक्टरी को सुरक्षित नहीं किया जा सकता</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>आउटपुट प्रकाशित नहीं किया जा सकता: %1; हार्ड लिंक का समर्थन करने वाले फ़ाइल सिस्टम पर नया नाम चुनें</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>प्रोफ़ाइल लाइब्रेरी नहीं पढ़ी जा सकती।</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>प्रोफ़ाइल नहीं पढ़ी जा सकती या फ़ाइल 1 MiB से बड़ी है।</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>आवृत्ति प्रतिक्रिया नहीं पढ़ी जा सकती या फ़ाइल 1 MiB से बड़ी है।</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>ऐम्प्लिफ़ायर प्रोफ़ाइल नहीं सहेजी जा सकती।</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>प्रोफ़ाइल लाइब्रेरी नहीं सहेजी जा सकती।</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>प्रोफ़ाइल नहीं सहेजी जा सकती।</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>सेटअप नहीं सहेजा जा सकता</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>WAVE ऑडियो डेटा की स्थिति पर नहीं पहुँचा जा सकता</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>माप शुरू नहीं किया जा सकता: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>रिकॉर्ड किए गए बाइट: %1, शोर के बाइट: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>संदर्भ कैप्चर करें</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>चेलो</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>मध्य</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>केंद्र</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>सेंटर स्पीकर</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>डिफ़ॉल्ट ऑडियो एंडपॉइंट बदलना</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>विस्तृत दृश्य में बदलें</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>सूची दृश्य में बदलें</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>बदलाव तुरंत लागू होते हैं</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>बदलाव तुरंत लागू होते हैं। गहरा SoundCurrent का मूल रूप है। सिस्टम के अनुसार आपकी सिस्टम सेटिंग के हिसाब से गहरा और हल्का के बीच बदलता है, और हाई कॉन्ट्रास्ट चालू होने पर उसका उपयोग करता है। कोई भी एक्सेंट रंग किसी भी थीम के साथ चल सकता है, और टेक्स्ट पढ़ने योग्य रखने के लिए ज़रूरत पड़ने पर समायोजित होता है।</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>चैनल</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>चैनल %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>चैनल कॉन्फ़िगरेशन की संख्या इंजन से मेल नहीं खाती</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>चैनल गेन (0.5 dB के चरणों में)</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>चैनल सूचकांक 1 से शुरू होते हैं और उन्हें मौजूद चैनलों को दर्शाना चाहिए</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>चैनल सूचकांक 1 से शुरू होते हैं। मौजूदा आउटपुट फ़ाइलें कभी ओवरराइट नहीं की जातीं।</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>चैनल मीटर</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>चैनल मिक्सर</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>चैनल</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>चैनल और रूटिंग</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>अपडेट की जाँच करें</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>%1 Hz की जाँच हो रही है</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>प्रकाशित अपडेट की जाँच हो रही है…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>प्रकाशित रिलीज़ और डाउनलोड किए गए इंस्टॉलर की जाँच करता है। कोई अपडेट अपने आप इंस्टॉल नहीं किया जाता।</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>चुनें</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>ऐसा नाम चुनें जो पहले से उपलब्ध प्रीसेट का न हो।</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>प्लेबैक स्रोत चुनें</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>ऑडियो सेटअप के लिए केवल एक कार्रवाई चुनें।</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>अपडेट फ़ोल्डर चुनें…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>क्रोमैटिक</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>डेटा खंड RIFF की सीमाओं से बाहर जाता है</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>सिनेमा स्पीकर</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>स्पष्टता</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>शास्त्रीय संगीत</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>स्पष्ट आवाज़</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>आयात किए गए उपकरण सुधार हटाएँ</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>इक्वलाइज़र चालू या बंद करने के लिए क्लिक करें</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>क्लिपिंग का जोखिम · अनुमानित पीक %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>बंद करें</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>संवाद बंद करें; लागू सुधार बनाए रखें।</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>कॉलम स्पीकर</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>स्पीकर/एम्प्लीफायर/माइक्रोफ़ोन/कमरे की संयुक्त प्रतिक्रिया; यह किसी एक उपकरण का अलग मापन नहीं है। %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>कंप्रेशन</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>कंप्रेसर अटैक</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>कंप्रेसर अनुपात</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>कंप्रेसर रिलीज़</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>कंप्रेसर थ्रेशोल्ड</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>माप की स्थितियाँ</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>मापने से पहले आउटपुट उपकरण और माइक्रोफ़ोन कनेक्ट करें।</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>ऑडियो कनेक्ट करें</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>स्थिर बीम चौड़ाई वाला स्पीकर</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>कॉपी करें</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>सुधार EQ</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>सुधार फ़िल्टर:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>सुधार प्रोफ़ाइल (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>इफ़ेक्ट स्टेट के लिए मेमोरी आवंटित नहीं की जा सकी</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>आउटपुट WAVE फ़ाइल बंद नहीं की जा सकी</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>निजी परीक्षण फ़ोल्डर नहीं बनाया जा सका</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>माइक्रोफ़ोन कॉन्फ़िगरेशन फ़ोल्डर नहीं बनाया जा सका</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>प्रीसेट फ़ोल्डर नहीं बनाया जा सका।</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>धीमी आवाज़ वाला आवृत्ति स्वीप नहीं बनाया जा सका</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>परीक्षण टोन नहीं बनाया जा सका</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>%1 के लिए स्थानीय सक्रियण सॉकेट नहीं बनाया जा सका: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>निर्देशिका नहीं मिटाई जा सकी।</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>प्रीसेट सहेजना पूरा नहीं हो सका।</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>WAVE आउटपुट बफ़र का डेटा नहीं लिखा जा सका</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Windows ऑडियो COM शुरू नहीं किया जा सका</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>परीक्षण वेवफ़ॉर्म नहीं खोला जा सका</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>धीमी आवाज़ वाला परीक्षण ऑडियो नहीं चलाया जा सका</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>चयनित आउटपुट से परीक्षण ऑडियो नहीं चलाया जा सका</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>आउटपुट वॉल्यूम नहीं पढ़ा जा सका</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>%1 नहीं चलाया जा सका</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>प्रीसेट नहीं सहेजा जा सका।</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>ऑडियो सेटअप शुरू नहीं किया जा सका: %1। ऐप खुला रहता है।</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>माइक्रोफ़ोन रिकॉर्डिंग शुरू नहीं की जा सकी</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>माइक्रोफ़ोन फ़िल्टर शुरू नहीं किया जा सका</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>आउटपुट वॉल्यूम सुरक्षा गार्ड शुरू नहीं किया जा सका</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>प्लेबैक मॉनिटरिंग शुरू नहीं हो सकी</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>माप शुरू नहीं किया जा सका।</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>स्वचालित प्रारंभ की सेटिंग अपडेट नहीं की जा सकीं।</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>WAVE ऑडियो डेटा नहीं लिखा जा सका</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>WAVE हेडर नहीं लिखा जा सका</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>आवृत्ति स्वीप नहीं लिखा जा सका</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>माइक्रोफ़ोन कॉन्फ़िगरेशन नहीं लिखा जा सका</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>परीक्षण टोन नहीं लिखा जा सका</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>ऑडियो एंडपॉइंट की संख्या गिनना</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>नया फ़ोल्डर बनाएँ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>नई सुधार प्रोफ़ाइल बनाएँ।</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>माइक्रोफ़ोन प्रोफ़ाइल बनाएँ</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>नया फ़ोल्डर बनाएँ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>प्रोफ़ाइल बनाएँ</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>वर्तमान EQ बनाए रखा गया।</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>कस्टम</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>कस्टम एक्सेंट रंग, #RRGGBB के रूप में</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>कस्टम बैकग्राउंड</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>कस्टम बैकग्राउंड रंग, #RRGGBB के रूप में</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>कस्टम रंग</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>%1 की अनुकूलित प्रतिलिपि</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>काटें</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>डैम्पिंग</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>डांस</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>गहरा</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>संशोधन की तारीख</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>क्षय समय</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>गहरा बास</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>डिले / इको</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>डिले सेटिंग्स समर्थित सीमा से बाहर हैं</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>डिले समय</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>डिले वेट मिक्स</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>डिले वेट मिक्स प्रतिशत</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>डिले वेट मिक्स · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>हटाएँ</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>इस सहेजी गई कस्टम प्रोफ़ाइल को हटाएँ।</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>डेनिम</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>व्युत्पत्ति मेटाडेटा 32 KiB से अधिक है।</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>व्युत्पत्ति मेटाडेटा के लिए अनुमानित प्रोफ़ाइल चाहिए।</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>विस्तृत दृश्य</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>निर्देशिकाएँ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>निर्देशिका:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>माइक्रोफ़ोन का ऐक्सेस बंद करें</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>बदलाव छोड़ें</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>दृश्य की ऊपरी सीमा</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>दृश्य संवेदनशीलता</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>दान करें</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>वहाँ बैंड जोड़ने के लिए ग्राफ़ में किसी खाली जगह पर डबल-क्लिक करें।</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>अपडेट %1 डाउनलोड हो रहा है…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>अपडेट %1 डाउनलोड हो रहा है… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>इस ऐप की GitHub रिलीज़ से इंस्टॉलर डाउनलोड करता है, रिलीज़ का हस्ताक्षर और SHA-256 चेकसम जाँचता है, फिर इंस्टॉल करने से पहले पूछता है।</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>वक्र के बिंदु खींचें या नीचे चयनित बैंड समायोजित करें।</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>सुधार को आकार देने के लिए बिंदु खींचें। बिंदु जोड़ने के लिए दो बार क्लिक करें।</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>परीक्षण प्लेबैक पूरा करना</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>बनाए गए सुधार सुनने के समायोजन हैं, उपकरण के माप नहीं।</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>ड्राइव</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>ड्राइवर सेटअप विफल हुआ (कोड %1)। Windows की कोई सुरक्षा सेटिंग नहीं बदली गई।</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>ड्राई</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Studio ऑडियो कनेक्शन दोहराया गया है</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>सांझ</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>इको और स्थानिक प्रभाव</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>संपादित करें / कॉपी सहेजें</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>प्रतिलिपि संपादित करें; मूल को अपरिवर्तित रखें।</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>इफ़ेक्ट प्रीसेट</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>इफ़ेक्ट की शेष गूँज</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>इफ़ेक्ट</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>इफ़ेक्ट पूर्वावलोकन की स्टेट मेमोरी की 128 MiB सीमा से अधिक हैं</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>इलेक्ट्रॉनिक</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>ध्वनि सुधार समर्थित सीमाओं से बाहर हैं</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>ऑडियो डिवाइस की सूची बनाना</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>एंडपॉइंट की सूची बनाना</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>इक्वलाइज़र</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>इक्वलाइज़र और कॉन्फ़िगरेशन पृष्ठ</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>इक्वलाइज़रों के बीच टकराव</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>इक्वलाइज़र वक्र। आवृत्ति और गेन समायोजित करने के लिए बिंदु चुनें या खींचें।</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>इक्वलाइज़र बंद है। Windows ने सीधे भौतिक आउटपुट चुना है।</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>इक्वलाइज़र बंद है। आपका ऑडियो अपने सामान्य आउटपुट का उपयोग करता है।</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>इक्वलाइज़र अभी भी चल रहा है। दोबारा खोलने या ऐप से बाहर निकलने के लिए ट्रे आइकन का उपयोग करें।</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>इक्वलाइज़र बंद</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>इक्वलाइज़र चालू</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>इक्वलाइज़र चालू या बंद</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>उपकरण का ब्रांड</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>उपकरण का उत्पाद परिवार</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>उपकरण की श्रेणी स्पीकर, माइक्रोफ़ोन या ऐम्प्लिफ़ायर होनी चाहिए।</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>उपकरण प्रोफ़ाइल (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>उपकरण प्रोफ़ाइल संपादक</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>उपकरण प्रोफ़ाइल (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>ब्रांड, उत्पाद परिवार और मॉडल के अनुसार उपकरण प्रोफ़ाइल</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>उपकरण प्रोफ़ाइल — ब्रांड / उत्पाद परिवार / मॉडल</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>उपकरण संसाधन नहीं मिला।</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>उपकरण का उपप्रकार</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>उपकरण का प्रकार</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>एस्प्रेसो</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>प्रोफ़ाइल का अनुमान लगाएँ</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>बैंड %1 के पास अनुमानित आउटपुट स्तर</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>%1 के पास अनुमानित आउटपुट: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>अनुमानित आउटपुट पीक और क्लिपिंग का जोखिम</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>अनुमानित कुल आउटपुट स्तर</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>अनुमानित कुल आउटपुट पीक: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>अनुमानित पीक %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>अनुमानित पीक: EQ बंद</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>अनुमानित पीक: ऑडियो की प्रतीक्षा</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>इस आवृत्ति के पास EQ के बाद का अनुमानित स्तर</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>पोस्ट गेन और बैलेंस सहित EQ के बाद का अनुमानित आउटपुट पीक</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>अनुमानित प्रोफ़ाइल</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>स्कीमा 4 के लिए अनुमानित प्रोफ़ाइल स्थिति चाहिए।</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>अनुमानित प्रोफ़ाइल के लिए व्युत्पत्ति मेटाडेटा चाहिए।</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>अनुमानित प्रोफ़ाइल के लिए विधि और सीमाएँ चाहिए।</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>अनुमानित प्रतिक्रिया समर्थित सीमा से बाहर है।</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>RIFF डेटा खंडों की संख्या अत्यधिक है</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>SoundCurrent Studio से बाहर निकलें और सामान्य ऑडियो बहाल करें</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>विस्तारित परीक्षण भाषा</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>विस्तार / संपीड़न</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>JSON उपकरण प्रोफ़ाइल अपेक्षित है। प्रतिक्रिया टेक्स्ट को प्रतिक्रिया आयात बटन से आयात करें।</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>हर डेटा पंक्ति में आवृत्ति (Hz) और सापेक्ष मापी गई प्रतिक्रिया (dB) अपेक्षित है।</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>निर्यात करें</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>JSON निर्यात करें</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>प्रोफ़ाइल निर्यात करें</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>चुनी गई प्रोफ़ाइल को JSON फ़ाइल में निर्यात करें।</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>FFT आकार</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>FPS में कदमों की आवाज़</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>उत्पाद परिवार</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>फ़ीडबैक</translation>
    </message>
    <message>
      <source>File</source>
      <translation>फ़ाइल</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>फ़ाइल का नाम:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>फ़ाइलें</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>फ़ाइलों का प्रकार:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>फ़िल्टर Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>फ़िल्टर प्रकार</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>फ़िल्टर के मान संख्याएँ होने चाहिए।</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>फ़िल्टर आवृत्ति, गेन या Q की सीमा से बाहर हैं।</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>निर्देशिका खोजें</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>फ़्लैट</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>फ़्लोरस्टैंडिंग स्पीकर</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>फ़ोल्डर</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>सिस्टम के अनुसार</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>जंगल</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>आगे</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>फ़्रेम: %1 · FFT: %2 ms · रिज़ॉल्यूशन: %3 · विंडो: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>दृश्य स्थिर करें</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>आवृत्ति</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>आवृत्ति (Hz)</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>आवृत्ति पैमाना</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>सामने के L/R चैनल में ध्वनि सुधार (मोनो समर्थित); अन्य चैनल अपने Studio इफ़ेक्ट बनाए रखते हैं। किसी सुधार की मात्रा शून्य करने पर वह बायपास हो जाता है।</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>सामने बायाँ</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>सामने दायाँ</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>गेन</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>गेन / पोलैरिटी</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>गेन (dB)</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>गेमिंग</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>पीछे जाएँ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>आगे जाएँ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>मूल निर्देशिका में जाएँ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>सुनहरा</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>ग्रेफ़ाइट</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>धूसर</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>हरा</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>ग्रिड</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>गिटार</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>हेडफ़ोन</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>हीदर</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>सहायता</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>उन्नत नियंत्रण छिपाएँ</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>हाई कॉन्ट्रास्ट</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>हाई पास</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>हाई शेल्फ़</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>हाई-शेल्फ फ़िल्टर</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>हिप-हॉप</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>इतिहास अवधि</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>ग्राफ़ अपने ऊपरी किनारे से नीचे कितने डेसिबल दिखाता है। नॉइज़ फ़्लोर देखने के लिए इसे बढ़ाएँ। ग्राफ़ पर Ctrl+माउस व्हील भी इसे बदलता है।</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>मैं समझता हूँ कि कमरे, माइक्रोफ़ोन, कपड़ों और स्थान के अज्ञात प्रभाव इस अनुमान में शामिल रहते हैं।</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>बर्फ़ीला</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>अनदेखा करें</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>आयात करें</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>JSON आयात करें</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>उपकरण प्रोफ़ाइल आयात करें, बनाएँ और संपादित करें</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>उपकरण प्रोफ़ाइल आयात करें</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>मापा गया ऐम्प्लिफ़ायर सुधार आयात करें</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>मापी गई प्रोफ़ाइल आयात करें</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>प्रोफ़ाइल आयात करें?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>सापेक्ष मापी गई प्रतिक्रिया आयात करें</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>प्रतिक्रिया टेक्स्ट आयात करें</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>%1 आयात किया गया; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>दीवार में लगे स्पीकर</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>प्रीव्यू रिलीज़ शामिल करें</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>अधूरा WAVE आउटपुट</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>ऑडियो कैप्चर आरंभ करने की तैयारी</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>माइक्रोफ़ोन रिकॉर्डिंग आरंभ करने की तैयारी</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>स्पीकर आउटपुट आरंभ करने की तैयारी</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>परीक्षण प्लेबैक आरंभ करने की तैयारी</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>इनपुट WAVE फ़ाइल</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>इनपुट चैनल</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>इनपुट गेन</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>इनपुट में Studio लेआउट से अधिक चैनल हैं; समान या अधिक चैनल वाला लेआउट चुनें</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>इनपुट फ़ाइल RIFF/WAVE के लिए बहुत छोटी है</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>इनपुट: PCM16/24/32 या float32 RIFF/WAVE। आउटपुट: float32 विस्तारणीय WAVE।</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>ऑडियो ड्राइवर सेटअप से SoundCurrent Audio इंस्टॉल करें, फिर माइक्रोफ़ोन रूट चालू करने के लिए ऐप दोबारा खोलें।</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>VB-CABLE न होने पर इंस्टॉल करें (व्यवस्थापक की अनुमति)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>इस संस्करण के ऊपर नए पैकेज इंस्टॉल करें — अनइंस्टॉल करने की आवश्यकता नहीं है। प्रीसेट और प्रोफ़ाइल सुरक्षित रहते हैं। अपना काम सहेजें, ऐप से बाहर निकलें (केवल विंडो बंद करने से ऐप चलता रहता है), अपडेट इंस्टॉल करें और फिर दोबारा खोलें।</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>%1 इंस्टॉल या अपडेट करें। पुराने संस्करण को अनइंस्टॉल करने की ज़रूरत नहीं है। आपकी सेटिंग, प्रीसेट और उपकरण प्रोफ़ाइल सुरक्षित रखी जाएँगी।</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>साझा SoundCurrent Audio ड्राइवर इंस्टॉल या अपडेट करें</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>अपडेट इंस्टॉल करें</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>इंस्टॉल किया गया संस्करण: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>वाद्य</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>इंटरफ़ेस की भाषा</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>अमान्य EQ बैंड</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>अमान्य RIFF आकार</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Studio चैनलों की संख्या अमान्य है</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Studio चैनल का नाम या फ़िल्टर सूची अमान्य है</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Studio प्रोफ़ाइल में चैनलों की संख्या अमान्य है</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Studio ऑडियो कनेक्शन अमान्य है</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>अमान्य Studio रूटिंग मैट्रिक्स</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>अमान्य Studio सेटिंग्स</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>अमान्य WAVE फ़्रेम संरेखण या बाइट दर</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>अमान्य WAVE रीड बफ़र</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>विश्लेषण सेटिंग्स अमान्य हैं। FFT विंडो 250 ms से अधिक न रखें और आवृत्तियाँ कैप्चर किए गए ऑडियो बैंड के भीतर रखें।</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>अमान्य ऑडियो रूट: लूपबैक कैप्चर के लिए अलग प्लेबैक स्रोत आवश्यक है</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>ऑडियो सेटअप का अनुरोध करने वाली प्रक्रिया अमान्य है।</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>अमान्य कैलिब्रेशन ऑडियो</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>चैनल गेन अमान्य है या EQ बैंड बहुत अधिक हैं</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>ध्वनि सुधार पैरामीटरों की संख्या अमान्य है</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>ध्वनि सुधार पैरामीटर का डेटा प्रकार अमान्य है</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>अमान्य ध्वनि सुधार सेटिंग्स</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>अमान्य इक्वलाइज़र सेटिंग्स</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>उपकरण का उपप्रकार या पावर प्रकार अमान्य है</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>अनुमानित उपकरण का प्रकार अमान्य है।</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>अनुमानित प्रोफ़ाइल की स्थिति अमान्य है।</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>फ़िल्टर का प्रकार अमान्य है</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>अमान्य फ़िल्टर।</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>अमान्य परिमित संख्यात्मक आर्ग्युमेंट</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>अमान्य फ़्लोटिंग-पॉइंट WAVE प्रारूप</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>अमान्य इनपुट गेन</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>मापी गई ऐम्प्लिफ़ायर प्रोफ़ाइल अमान्य है। मॉडल, HTTPS माप स्रोत, माप की स्थितियाँ और सीमा के भीतर 1–16 PK/LS/HS फ़िल्टर आवश्यक हैं। README में प्रोफ़ाइल प्रारूप देखें।</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>अमान्य माइक्रोफ़ोन समायोजन</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>मापी गई प्रतिक्रिया अमान्य है या सही क्रम में नहीं है।</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>प्रतिक्रिया डेटा अमान्य है या सही क्रम में नहीं है।</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>अमान्य आउटपुट WAVE प्रारूप</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>अमान्य आउटपुट स्पीकर चैनल मास्क</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>अमान्य प्रोसेसिंग बफ़र</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>अमान्य प्रोफ़ाइल लाइब्रेरी।</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>pactl से अमान्य उत्तर</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>अमान्य प्रतिक्रिया बिंदु।</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>चैनल सूचकांक या मिक्स गुणांक अमान्य हैं</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>ऑडियो कनेक्शन में संख्यात्मक मान अमान्य है</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>अमान्य रूटिंग बफ़र</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>अमान्य रूटिंग मैट्रिक्स</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>स्पीकर सुधार फ़िल्टर की संख्या अमान्य है</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>स्पीकर फ़िल्टर का प्रकार अमान्य है</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>स्पीकर की पहचान अमान्य है</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>अमान्य स्पीकर मिक्स फ़ॉर्मैट</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>मान्य बिटों की संख्या अमान्य है</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>जैज़</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>वर्तमान EQ बनाए रखें</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>पिछला प्लेबैक स्रोत बनाए रखा गया।</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>घटकों की ज्ञात प्रतिक्रियाएँ</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>भाषा और क्षेत्रीय सेटिंग</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>बड़ा हॉल</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>लैवेंडर</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>लेआउट</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>बायाँ</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>बाएँ-दाएँ बैलेंस</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>स्तर संकेतक का अपडेट अंतराल</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>स्तर अपडेट</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>लाइब्रेरी 16 MiB से बड़ी है।</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>हल्का</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>लिमिटर</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>रैखिक</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>रूट का रैखिक गेन (ऋणात्मक = पोलैरिटी उलटें)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>ऑडियो एंडपॉइंट की सूची प्राप्त करना</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>स्थानों और बुकमार्क की सूची</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>सूची दृश्य</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>सुनने का प्रीसेट</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>लाइव</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>सक्रिय लेआउट तैयार लेआउट से अलग है</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>लो-फ़ाई</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>प्रीसेट लोड करें</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>EQ लॉक करें</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>इक्वलाइज़र सेटिंग लॉक करें</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>लघुगणकीय</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>इसमें देखें:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>लाउडनेस सुधार</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>लो पास</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>लो शेल्फ़</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>लो-शेल्फ फ़िल्टर</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>मेकअप गेन</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>प्रोफ़ाइल प्रबंधित करें</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>मैंडोलिन</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>निर्माता</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>अधिकतम आवृत्ति</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>अधिकतम 32 ऐम्प्लिफ़ायर प्रोफ़ाइल की सीमा पूरी हो गई है।</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>अधिकतम स्टीरियो विस्तार</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>मापें</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>माइक्रोफ़ोन से मापें कि आपके स्पीकर और कमरा ध्वनि को कैसे बदलते हैं, फिर सुझाए गए प्लेबैक EQ सुधारों का पूर्वावलोकन देखें।</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>स्पीकर, कमरे और माइक्रोफ़ोन की प्रतिक्रिया मापें</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>मापी गई पूरी शृंखला</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>मापी गई सुनने की स्थिति</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>मापा गया मॉडल सुधार आपके सुनने के EQ में जोड़ा जाता है। उसके बाद भी आप बास बढ़ा सकते हैं या कोई बैंड समायोजित कर सकते हैं। गेन की सावधानीपूर्ण सीमाएँ लागू होती हैं; कमरे और ऐम्प्लिफ़ायर के प्रभाव के लिए पूरे सिस्टम का माप आवश्यक है।</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>मापी गई प्रतिक्रिया</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>मापी गई प्रतिक्रिया, यदि दी गई हो। ऊर्ध्वाधर पैमाना सापेक्ष dB में है।</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>मापी गई प्रतिक्रियाएँ कम से कम दो सप्तक तक मिलनी चाहिए।</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>माप की स्थितियाँ आवश्यक हैं।</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>मापन की स्थितियाँ: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>माप डेटा अधूरा था।</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>माप विफल हुआ। परीक्षण स्तर बढ़ाकर या माइक्रोफ़ोन पास लाकर कोशिश करें।</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>माप विफल हुआ: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>माप रोक दिया गया।</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>मापन: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>मेटल</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>मीटर वर्तमान प्लेबैक दिखाते हैं</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>माइक गेन</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>माइक्रोफ़ोन</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>माइक्रोफ़ोन %1 समायोजन</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>माइक्रोफ़ोन EQ बंद है।</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>माइक्रोफ़ोन का ऐक्सेस बंद है।</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>माइक्रोफ़ोन ऑडियो ब्रिज शुरू नहीं हुआ</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>प्लेबैक के दौरान माइक्रोफ़ोन रिकॉर्डिंग रुक गई</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>परीक्षण के दौरान माइक्रोफ़ोन रिकॉर्डिंग रुक गई</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>माइक्रोफ़ोन त्रुटि: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>माइक्रोफ़ोन फ़िल्टर दिखाई नहीं दिया</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>माइक्रोफ़ोन फ़िल्टर गायब हो गया</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>माइक्रोफ़ोन गेन समायोजन</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>माइक्रोफ़ोन इनपुट उपकरण</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>माइक्रोफ़ोन रिकॉर्डिंग की प्रोसेसिंग अटक गई है</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>माइक्रोफ़ोन रिकॉर्डिंग में क्लिपिंग हो रही है। माइक्रोफ़ोन गेन या बूस्ट घटाकर दोबारा मापें।</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>माइक्रोफ़ोन प्रतिक्रिया</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>माइक्रोफ़ोन रूट</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>माइक्रोफ़ोन शुरू करने का समय समाप्त हो गया</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>आधी रात</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>न्यूनतम आवृत्ति</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>पुदीना</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>RIFF पैडिंग बाइट गायब है</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>विकल्प का मान गायब है</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>WAVE ऑडियो डेटा गायब या अधूरा है</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>WAVE प्रारूप मेटाडेटा गायब, दोहराया गया या बहुत बड़ा है</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>मिश्रण</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>मिक्सर</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>मॉडल</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>मोनो</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>काई</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>समायोजन को चौड़ा करने के लिए दाईं ओर ले जाएँ।</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>L या R की ओर खिसकाने से दूसरे चैनल का स्तर घटता है; मध्य में दोनों का पूरा स्तर बना रहता है</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>फ़िल्में</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>एक से अधिक WAVE डेटा खंड समर्थित नहीं हैं</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>संगीत मोड</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>म्यूट</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>मेरे उपकरण</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>नाम</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>स्वाभाविक माइक EQ</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>स्वाभाविक माइक EQ चालू · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>स्वाभाविक माइक्रोफ़ोन इक्वलाइज़र चालू या बंद</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>नेवी</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>नया फ़ोल्डर</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>नई प्रोफ़ाइल</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>नई रेंडर की गई WAVE फ़ाइल</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>रात में सुनना</translation>
    </message>
    <message>
      <source>No</source>
      <translation>नहीं</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>कोई सक्रिय ऐप्लिकेशन ऑडियो स्ट्रीम नहीं है।</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>कोई ऑडियो मार्ग नहीं मिला</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>कोई आयात किया गया उपकरण सुधार चयनित नहीं है।</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>कोई मापा गया ऐम्प्लिफ़ायर सुधार चयनित नहीं है। प्रचार संबंधी आवृत्ति-सीमा विनिर्देश सुधार वक्र निकालने के लिए पर्याप्त नहीं हैं।</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>कोई माइक्रोफ़ोन कनेक्ट नहीं है।</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>कोई मॉडल सुधार चयनित नहीं है। आपका सुनने का EQ सामान्य रूप से काम करता है।</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>कोई नई प्रकाशित रिलीज़ नहीं मिली। डाउनलोड किए गए इंस्टॉलर भी जाँचे जाते हैं।</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>कोई आउटपुट उपकरण उपलब्ध नहीं है।</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>कोई आउटपुट उपकरण कनेक्ट नहीं है।</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>कोई प्लेबैक स्रोत नहीं चुना गया था, इसलिए %1 का उपयोग हो रहा है। आप इसे प्लेबैक स्रोत में बदल सकते हैं।</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>सभी के लिए नहीं</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>कोई नहीं — अपना EQ इस्तेमाल करें</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>पर्याप्त ब्रॉडबैंड संदर्भ डेटा नहीं है।</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>स्वर ग्रिड</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>अभी चल रहा है: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>संख्या और तारीख का प्रारूप</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>इक्वलाइज़र बैंड की संख्या</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>ठीक है</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>समुद्र</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>सप्तक</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>ऑफ़लाइन</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>ऑफ़लाइन WAVE रेंडरिंग</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>ऑफ़लाइन संपादन — वर्तमान प्लेबैक यथावत रखें</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>ऑफ़लाइन संपादन। वर्तमान प्लेबैक अपना पिछला रीयल-टाइम Studio कॉन्फ़िगरेशन बनाए रखता है।</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>ऑफ़लाइन रेंडरिंग और मूक मीटर परीक्षण सभी चैनलों का समर्थन करते हैं।</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>सर्वदिशात्मक स्पीकर</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>चालू · %1 से चल रहा है</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>केवल PCM16/24/32 या float32 WAVE समर्थित है</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>केवल little-endian बाइट क्रम वाला RIFF/WAVE समर्थित है</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>साइन इन करने पर केवल एक SoundCurrent ऐप शुरू होता है। इसे सक्षम करने से दूसरे ऐप की स्टार्टअप सेटिंग बदल जाती है। ट्रे आइकन उपलब्ध होने पर यह बैकग्राउंड में शुरू होता है।</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>खोलें</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Studio सेटअप खोलें</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>केबल की लेटेंसी और आंतरिक सैंपल रेट के लिए VB-Audio का कंट्रोल पैनल खोलें। ऑडियो चलते समय इन्हें बदलने से प्लेबैक बाधित हो सकता है।</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>VB-CABLE कंट्रोल पैनल खोलें</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Studio और EQ के लिए सहेजा गया पूरा सेटअप (.scall) खोलें</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>सभी खोलें</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>ऑडियो स्ट्रीम खोलना</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>वर्चुअल केबल की कैप्चर स्ट्रीम खोलना</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>वर्चुअल केबल का रिकॉर्डिंग एंडपॉइंट खोलना</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>एंडपॉइंट खोलना</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>एंडपॉइंट का वॉल्यूम इंटरफ़ेस खोलना</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>माइक्रोफ़ोन का रीड इंटरफ़ेस खोलना</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>रिलीज़ डाउनलोड पृष्ठ खोलें</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>स्पीकर एंडपॉइंट खोलना</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>स्पीकर की प्लेबैक स्ट्रीम खोलना</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>परीक्षण प्लेबैक का राइट इंटरफ़ेस खोलना</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>अनुमानित प्रतिक्रिया और सुधार को संपादक में खोलें। अभी कुछ सहेजा या लागू नहीं किया जाता।</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>अपडेट फ़ोल्डर खोलें</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>%1 सेटअप खोला जा रहा है...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>नारंगी</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>बाहरी उपयोग का स्पीकर</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>आउटपुट पहले से मौजूद है; नया फ़ाइल नाम चुनें</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>आउटपुट उपकरण</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>आउटपुट उपकरण अब उपलब्ध नहीं है</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>आउटपुट RIFF/WAVE की 4 GiB सीमा से अधिक है</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>आउटपुट गेन</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>आउटपुट में वॉल्यूम चैनल नहीं हैं</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>आउटपुट, बफ़रिंग, रूप-रंग, भाषा, स्टार्टअप और अपडेट</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>कुल आउटपुट</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>हल्का नीला</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>हल्का हरा</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>रंग-पट्टी</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>पैनल स्पीकर</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>काग़ज़</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>मूल निर्देशिका</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>चिपकाएँ</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>पीक</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>क्लिपिंग से पहले शिखर: %1; क्लिप किए गए सैंपल: %2; अमान्य सैंपल: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>पीक सीमा</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>पीक होल्ड</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>पीक चिह्न</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>पीकिंग</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>बेल फ़िल्टर</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>फ़ॉस्फ़र</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>पियानो</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>गुलाबी</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>पिंक नॉइज़</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>PipeWire की रीयल-टाइम स्ट्रीम अधिकतम 64 चैनल का समर्थन करती हैं; बड़े चैनल विन्यास के लिए ऑफ़लाइन रेंडरिंग का उपयोग करें</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>PipeWire स्ट्रीम विफल हुई</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>धीमी आवाज़ वाला परीक्षण ऑडियो चलाएँ और सुझाए गए प्लेबैक EQ बदलाव का प्रीव्यू देखें</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>प्लेबैक</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>प्लेबैक मॉनिटर</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>प्लेबैक स्रोत</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>प्लेबैक स्रोत डिवाइस</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>20 Hz से 25 kHz तक लघुगणकीय स्वीप चल रहा है</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>लगभग %1 सेकंड के लिए ब्राउन नॉइज़ चल रहा है</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>लगभग %1 सेकंड के लिए पिंक नॉइज़ चल रहा है</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>धीमी आवाज़ वाला परीक्षण ऑडियो चल रहा है। असुविधा होने पर रोकें।</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>लगभग %1 सेकंड के लिए व्हाइट नॉइज़ चल रहा है</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>माइक्रोफ़ोन प्रोफ़ाइल चुनने के लिए अपना माइक्रोफ़ोन कनेक्ट करें</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>प्लम</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>पॉडकास्ट</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>पॉप</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>पोर्टेबल PA स्पीकर</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>पोस्ट गेन</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>इक्वलाइज़ेशन के बाद पोस्ट गेन</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>आउटपुट गेन सीमित मान होना चाहिए और -84 से +24 dB के बीच होना चाहिए</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>डेसीबल में पोस्ट गेन का मान</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>प्रेज़ेंस</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>प्रेज़ेंस आवृत्ति</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>प्रीसेट का नाम:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>प्रीसेट, EQ बैंड, पोस्ट गेन और बैलेंस में बदलाव रोकें</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>पूर्वावलोकन</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>पूर्वावलोकन अस्थायी है। संपादक बंद करने पर पिछला सुधार लौट आता है।</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>प्रोफ़ाइल</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>प्रोफ़ाइल का विवरण</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>प्रोफ़ाइल 1 MiB की सीमा से बड़ी है।</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>प्रोफ़ाइल लाइब्रेरी 16 MiB से बड़ी है।</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>प्रोफ़ाइल का मेटाडेटा बहुत लंबा है।</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>प्रोफ़ाइल पढ़ने योग्य और 64 KiB से छोटी होनी चाहिए।</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>प्रोफ़ाइल चुनते ही लागू हो जाती हैं।</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>प्रोफ़ाइल में 1–32 सुधार फ़िल्टर आवश्यक हैं।</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>प्रकाशित माप स्रोत: &lt;a href="https://www.spinorama.org/"&gt;स्पीकर माप / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton सीरियल नंबर के अनुसार कैलिब्रेशन&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP सीरियल नंबर के अनुसार कैलिब्रेशन&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann माइक्रोफ़ोन ग्राफ़&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 प्रतिक्रिया ग्राफ़&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;ऐम्प्लिफ़ायर माप&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>प्रकाशित प्रोफ़ाइल के लिए HTTPS माप स्रोत आवश्यक है।</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>प्रकाशित रिलीज़ की जाँच नहीं हो सकी। रिलीज़ डाउनलोड पृष्ठ खोलें; डाउनलोड किए गए इंस्टॉलर स्थानीय रूप से अब भी पहचाने जाते हैं।</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>प्रकाशित प्रतिक्रिया और संपादन योग्य सुधार वक्र</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>प्रकाशित अपडेट %1 उपलब्ध है। रिलीज़ डाउनलोड पृष्ठ खोलें, फिर इस संस्करण के ऊपर इंस्टॉल करके दोबारा खोलें।</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>प्रकाशित अपडेट %1 उपलब्ध है। इसे डाउनलोड, सत्यापित और इंस्टॉल करने के लिए अपडेट इंस्टॉल करें का उपयोग करें।</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>दमदार बास</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>बैंगनी</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>धीमी आवाज़ वाला लॉगरिदमिक स्वीप</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>बाहर निकलें</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>अनइंस्टॉल करने से पहले %1 से बाहर निकलें।</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>अपडेट करने से पहले %1 से बाहर निकलें। विंडो बंद करने पर ऐप चलता रहता है। अनइंस्टॉल करने की ज़रूरत नहीं है।</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>SoundCurrent Studio से बाहर निकलें</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>साझा ड्राइवर बदलने से पहले चल रहे सभी SoundCurrent ऐप बंद करें। एक ऐप हटाने पर ड्राइवर बना रहता है, अगर दूसरा ऐप अभी भी उसका इस्तेमाल करता है।</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>ड्राइवर सेटअप से पहले सभी चल रहे इक्वलाइज़र पूरी तरह बंद करें। आखिरी SoundCurrent ऐप हटाते समय उसका अनइंस्टॉलर VB-CABLE हटाने का विकल्प देता है। दूसरे सॉफ़्टवेयर को भी केबल की ज़रूरत हो सकती है। अतिरिक्त A/B केबल पैकेज में शामिल नहीं हैं।</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>ऐप से बाहर निकलें</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>साझा ऑडियो ड्राइवर बदलने से पहले चल रहे SoundCurrent ऐप बंद करें और ऑडियो बहाली पूरी होने की प्रतीक्षा करें।</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>VB-CABLE बदलने से पहले इन्हें बंद करें: %1।</translation>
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
      <translation>ऑडियो एंडपॉइंट पढ़ना</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>ऑडियो एंडपॉइंट का ID पढ़ना</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>ऑडियो एंडपॉइंट का नाम पढ़ना</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>ऑडियो एंडपॉइंट के गुण पढ़ना</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>वर्चुअल केबल का ऑडियो पढ़ना</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>वर्चुअल केबल का कैप्चर इंटरफ़ेस प्राप्त करना</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>वर्चुअल केबल का चैनल विन्यास पढ़ना</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>वर्चुअल केबल के पैकेट का आकार पढ़ना</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>वर्चुअल केबल का स्पीकर मास्क पढ़ना</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>डिफ़ॉल्ट आउटपुट का ID पढ़ना</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>डिफ़ॉल्ट आउटपुट एंडपॉइंट पढ़ना</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>माइक्रोफ़ोन का मिक्स फ़ॉर्मैट पढ़ना</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>माइक्रोफ़ोन पैकेट का आकार पढ़ना</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>माइक्रोफ़ोन के सैंपल मान पढ़ना</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>वर्चुअल केबल के अगले पैकेट का आकार पढ़ना</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>माइक्रोफ़ोन का अगला पैकेट पढ़ना</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>आउटपुट बफ़र के भराव का स्तर पढ़ना</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>आउटपुट स्तर पढ़ना</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>आउटपुट की म्यूट स्थिति पढ़ना</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>स्पीकर का स्तर पढ़ना</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>स्पीकर का मिक्स फ़ॉर्मैट पढ़ना</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>स्पीकर की म्यूट स्थिति पढ़ना</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>स्पीकर का प्लेबैक इंटरफ़ेस प्राप्त करना</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>स्पीकर का वॉल्यूम पढ़ना</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>परीक्षण प्लेबैक बफ़र में ऑडियो फ़्रेम की संख्या पढ़ना</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>वर्चुअल आउटपुट का मिक्स फ़ॉर्मैट पढ़ना</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>पीछे बायाँ</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>पीछे दायाँ</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>हाल के स्थान</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>लाल</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>फिर करें</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>पूर्ववत किया गया अंतिम इक्वलाइज़र बदलाव फिर करें</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>चुने गए पृष्ठ पर पूर्ववत किया गया अंतिम बदलाव फिर करें (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>संदर्भ तुलना में ध्वनि स्रोत, कमरा और संदर्भ माइक्रोफ़ोन शामिल होते हैं। यह केवल माइक्रोफ़ोन का अलग या प्रमाणित मापन नहीं है।</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>ऐप्लिकेशन रीफ़्रेश करें</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>उपकरण सूची अपडेट करें</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>सापेक्ष माप में स्पीकर, कमरे और माइक्रोफ़ोन की प्रतिक्रिया शामिल होती है। प्रस्तावित बदलाव प्रत्येक मापी गई आवृत्ति पर 3 dB तक सीमित हैं।

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>वर्चुअल केबल का ऑडियो पैकेट रिलीज़ करना</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>माइक्रोफ़ोन पैकेट रिलीज़ करना</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>स्पीकर बफ़र रिलीज़ करना</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>परीक्षण प्लेबैक बफ़र रिलीज़ करना</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>अपडेट उपलब्ध होने या पुनः प्रारंभ आवश्यक होने पर याद दिलाएँ</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>VB-CABLE हटाएँ?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>बिंदु हटाएँ</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>चयनित हटाएँ</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>चयनित रूट हटाएँ</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>क्या साझा VB-CABLE ड्राइवर भी हटाना है? अन्य उपयोगकर्ताओं, रिकॉर्डिंग ऐप या वॉइस उपकरणों को इसकी आवश्यकता हो सकती है। आधिकारिक हटाने का प्रोग्राम खोलने के लिए पुष्टि करें, फिर Remove Driver पर क्लिक करें। केबल को रखने और केवल SoundCurrent हटाने के लिए अस्वीकार करें।</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>नाम बदलें</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>ऑडियो फ़ाइल रेंडर करें…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>रेंडरिंग रद्द हुई; कोई आउटपुट फ़ाइल जारी नहीं की गई</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>रेंडर: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>रेंडर पूरा हुआ: चैनल %1 -&gt; %2, फ़्रेम %3, सैंपल दर %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>रेंडर किए गए चैनल: %1। क्लिप हुए सैंपल: %2। %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>रेंडरिंग हो रही है…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>अधूरी VB-CABLE स्थापना की मरम्मत करें</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>रीसेट करें</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>एक्सेंट रंग रीसेट करें</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>सभी रीसेट करें</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>सभी ऐप्लिकेशन सेटिंग रीसेट करके बाहर निकलें? कस्टम उपकरण प्रोफ़ाइल और सहेजी गई फ़ाइलें रखी जाएँगी। इसे पूर्ववत नहीं किया जा सकता।</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>सभी रूटिंग रीसेट करें</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>ध्वनि सुधार रीसेट करें</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>माइक टोन रीसेट करें</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>फ़्लैट पर रीसेट करें</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>प्रतिक्रिया डेटा (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>प्रतिक्रिया में 4096 से अधिक बिंदु हैं।</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>प्रतिक्रिया की आवृत्तियाँ बढ़ते क्रम में होनी चाहिए और मान सीमित तथा निर्धारित सीमा के भीतर होने चाहिए।</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>प्रतिक्रिया में उपयोग योग्य ऑडियो आवृत्ति क्षेत्र नहीं है।</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>प्रतिक्रिया आयात</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>प्रतिक्रिया में 2–4096 मापे गए बिंदु आवश्यक हैं।</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>VB-CABLE का उपयोग करने से पहले Windows को पुनरारंभ करें। ऑडियो सेटअप पूरा हुआ है, लेकिन ड्राइवर और उसकी सेटिंग के लिए सिस्टम को पुनरारंभ करना आवश्यक है।</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>इक्वलाइज़र या VB-CABLE सेटिंग का उपयोग करने से पहले Windows पुनः प्रारंभ करें। ऑडियो ड्राइवर में बदलाव के लिए सिस्टम पुनः प्रारंभ करना आवश्यक है।</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>चुनी गई भाषा और प्रारूपों के साथ अभी पुनः आरंभ करें। ऐप के पुनः आरंभ होने के दौरान ऑडियो थोड़ी देर के लिए रुकता है।</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>डिफ़ॉल्ट बहाल करें</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>पूर्ववत की गई EQ सेटिंग बहाल करें (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>पिछली EQ सेटिंग बहाल करें (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>दोबारा कोशिश करें</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>रीवर्ब</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>रिवर्ब डैम्पिंग</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>रिवर्ब क्षय</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>रीवर्ब सेटिंग्स समर्थित सीमा से बाहर हैं</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>रीवर्ब वेट मिक्स</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>रीवर्ब वेट मिक्स प्रतिशत</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>रीवर्ब वेट मिक्स · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>अनुमानित प्रोफ़ाइल की समीक्षा करें</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>लयबद्ध इको</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>दायाँ</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>दाएँ से बाएँ परीक्षण भाषा</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>रॉक</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>कमरे की रिवर्ब</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>गुलाबी</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>रूट का गेन -120 से +12 dB के बीच होना चाहिए</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>चयनित आउटपुट चैनल में जाने वाले रूट</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>सेज</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>रेतीला</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>सहेजें</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>सभी सहेजें</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>EQ प्रीसेट सहेजें</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Studio सेटअप सहेजें</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>सभी इस रूप में सहेजें…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>इस रूप में सहेजें</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>प्रतिलिपि सहेजें</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>छवि सहेजें</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>बदली गई प्रोफ़ाइल सहेजें?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>प्रीसेट सहेजें</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>प्रोफ़ाइल सहेजें</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>सिस्टम प्रतिक्रिया प्रोफ़ाइल सहेजें</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>आगे बढ़ने से पहले अपना काम सेव करें और चल रहे ऐप से बाहर निकलें। उसकी विंडो बंद करने पर ऐप बैकग्राउंड में चलता रहता है।</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>प्रीसेट “%1” सहेजा गया।</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>स्क्रॉल गति</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>ब्रांड, उत्पाद परिवार, मॉडल या माप की स्थितियाँ खोजें</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>माइक्रोफ़ोन EQ के लिए दूसरी वर्चुअल केबल</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>अपडेट करने के लिए फ़िल्टर चुनें या और जोड़ने से पहले फ़िल्टर हटाएँ</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>सभी चुनें</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>बैंड %1 चुनें</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>घटकों की एक से आठ ज्ञात प्रतिक्रियाएँ चुनें।</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>आवृत्ति, गेन और Q संपादित करने के लिए यह बैंड चुनें</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>चयनित ऑडियो उपकरण उपलब्ध नहीं है</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>चयनित बैंड</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>चयनित बैंड का फ़िल्टर Q</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>चयनित बैंड की आवृत्ति</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>चयनित बैंड का गेन</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>चयनित चैनल</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>चयनित चैनल के EQ फ़िल्टर</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>चयनित आउटपुट उपकरण अब उपलब्ध नहीं है</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>चयनित आउटपुट डिस्कनेक्ट हो गया। स्वचालित आउटपुट पर स्विच किया गया।</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>चुने गए स्पीकर डिस्कनेक्ट हैं</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>अलग-अलग धीमी आवाज़ वाले टोन</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>इक्वलाइज़र के लिए स्पीकर का स्तर अधिकतम पर सेट करना</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>आउटपुट स्तर सेट करना</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>आउटपुट की म्यूट स्थिति सेट करना</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>रूट सेट करें</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>%2 के लिए %1 सेट अप करें।</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>साझा %1 ड्राइवर सेट किया जा रहा है...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>सेटिंग्स</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>सेटिंग &amp;&amp; कैलिब्रेशन</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>सेटिंग रीसेट कर दी गईं।</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>सेटअप नहीं पढ़ा जा सकता या वह 8 MiB से बड़ा है</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>इंस्टॉलर ड्राइवर की जाँच नहीं कर सका। आप ऐप या स्टार्ट मेन्यू में %1 से फिर कोशिश कर सकते हैं।</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>सेटअप VB-Audio का डिजिटल हस्ताक्षर वाला इंस्टॉलर खोलता है। Install Driver पर क्लिक करें, फिर इक्वलाइज़र या VB-CABLE सेटिंग का उपयोग करने से पहले Windows रीस्टार्ट करें।</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>साझा EQ और चैनल EQ में कुल 96 से अधिक फ़िल्टर हैं; कुछ चैनल फ़िल्टर हटाएँ</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>साझा ऑडियो ड्राइवर हटाने की प्रक्रिया पूरी नहीं हुई। फिर कोशिश करने के लिए यह ऐप रखा गया है। सभी चल रहे SoundCurrent ऐप से बाहर निकलें, फिर अनइंस्टॉल करने की दोबारा कोशिश करें।</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>शॉर्टकट</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>छोटे अंतराल पर स्तर अधिक बार अपडेट होते हैं और CPU का उपयोग बढ़ता है; ऑडियो डेटा की आपूर्ति वास्तविक दर को सीमित कर सकती है</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>EQ प्रतिक्रिया वक्र दिखाएँ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>हर आवृत्ति स्तर पर धीरे-धीरे गिरती पीक होल्ड रेखा दिखाएँ</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>उन्नत नियंत्रण दिखाएँ</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>कॉर्ड दिखाएँ</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>संशोधन की तारीख दिखाएँ</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>पिछले कमांड दिखाएँ</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>छिपी हुई फ़ाइलें दिखाएँ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>और कमांड दिखाएँ</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>जो चल रहा है उसे दिखाएँ</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>आवृत्ति स्तरों पर पीक चिह्न दिखाएँ</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>धीमे स्वर दिखाएँ</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>केवल सहेजी गई कस्टम प्रोफ़ाइल दिखाएँ।</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>आकार दिखाएँ</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>प्रकार दिखाएँ</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>बगल बायाँ</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>बगल दायाँ</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>पार्श्व पट्टी</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>आकार</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>कैप्चर बफ़र का आकार निर्धारित करना</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>आउटपुट बफ़र का आकार निर्धारित करना</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>परीक्षण प्लेबैक बफ़र का आकार निर्धारित करना</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>आसमान</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>स्लैपबैक इको</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>स्लेट</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>छोटे स्पीकर</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>छोटा कमरा</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>छोटे बफ़र देरी घटाते हैं, लेकिन चटखने की आवाज़ आ सकती है। स्वचालित विकल्प Linux के डिफ़ॉल्ट रखता है और Windows पर 40 मिलीसेकंड का अनुरोध करता है। उपकरण अनुरोध बदल सकते हैं। लागू करें से चालू ऑडियो थोड़ी देर के लिए फिर शुरू होता है।</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>मृदु ऊँची आवृत्तियाँ</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>सोलो</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>ध्वनि सुधार</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio पहले से मौजूद है। ड्राइवर सेटअप सक्षम रहने पर इंस्टॉलर इस ऐप को पंजीकृत करेगा और साझा ड्राइवर को दूसरे SoundCurrent ऐप के लिए उपलब्ध रखेगा।</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio तैयार है। ऐप खोलें और अपने स्पीकर या हेडफ़ोन चुनें।</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio इंस्टॉल होने पर अपना माइक्रोफ़ोन रूट प्रदान करता है। VB-CABLE में माइक्रोफ़ोन और स्पीकर EQ साथ चलाने के लिए अलग से इंस्टॉल की गई दूसरी केबल (A या B) आवश्यक है। रिकॉर्डिंग ऐप में वह केबल चुनें। स्वचालित विकल्प उपलब्ध होने पर SoundCurrent रूट को प्राथमिकता देता है।</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio प्लेबैक को ऐप के ज़रिए भेजता है। ऐप में अपने वास्तविक स्पीकर या हेडफ़ोन चुनें। उनके हार्डवेयर ड्राइवर सुरक्षित रखे जाते हैं।</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ पहले से प्लेबैक प्रोसेस कर रहा है। SoundCurrent Studio सक्षम करने से पहले उससे बाहर निकलें।</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>SoundCurrent Studio ऑफ़लाइन रेंडरर (ऑडियो उपकरण आवश्यक नहीं)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>पूर्ण SoundCurrent सेटअप (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent को आपके प्लेबैक को रूट करने के लिए एक वर्चुअल ऑडियो एंडपॉइंट की आवश्यकता होती है, और यह उसे इंस्टॉल नहीं करता। निर्माता की वेबसाइट से वर्चुअल ऑडियो ड्राइवर इंस्टॉल करें, फिर Windows को पुनः प्रारंभ करें।</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>SoundCurrent स्वीप या टोन मापन; माध्यिका के सापेक्ष; माइक्रोफ़ोन EQ बायपास किया गया। प्लेबैक EQ शामिल हो सकता है।</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>साउंडबार</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>स्रोत</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>स्रोत: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>स्पीकर</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>स्पीकर &amp;&amp; कमरे का कैलिब्रेशन</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>स्पीकर + कमरे की जाँच</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>स्पीकर और कमरे का माप</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>स्पीकर फ़िल्टर सावधानीपूर्ण सीमा से बाहर है</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>स्पीकर निर्माता</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>स्पीकर चैनल मास्क चैनलों की संख्या से मेल नहीं खाता</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>स्पीकर मॉडल प्रोफ़ाइल</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>स्पीकर प्रोफ़ाइल का विवरण</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>स्पीकर प्रोफ़ाइल संसाधन नहीं मिला</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>स्पीकर प्रकार</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>स्पीकर/एम्पलीफ़ायर मॉडल सुधार</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>स्पेक्ट्रोग्राम</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>स्पेक्ट्रम</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: सुधार का गेन %1 और Q %2 तक सीमित है। %3 से नीचे के बूस्ट हटाए जाते हैं। आपका सुनने का प्रीसेट अलग से जोड़ा जाता है।</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>वर्चुअल केबल का ऑडियो कैप्चर शुरू करना</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>माइक्रोफ़ोन रिकॉर्डिंग शुरू करना</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>धीमी आवाज़ से शुरू करें। केवल तभी बढ़ाएँ जब माइक्रोफ़ोन टोन न सुन पाए।</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>स्पीकर आउटपुट शुरू करना</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>परीक्षण प्लेबैक शुरू करना</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>साइन इन करने पर शुरू करें</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>स्टार्टअप</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>स्टील</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>मान घटाएँ</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>मान बढ़ाएँ</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>स्टीरियो</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>स्टीरियो चौड़ाई</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>पत्थर</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>ऑडियो ड्राइवर बदलने से पहले माइक्रोफ़ोन कैलिब्रेशन रोकें।</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>टोन रोकें</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Studio चैनल की संख्या</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Studio चैनल आउटपुट स्तर</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Studio चैनल &amp;&amp; इफ़ेक्ट</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Studio इफ़ेक्ट प्रीसेट</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Studio प्रोफ़ाइल में अमान्य बूलियन फ़ील्ड है</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Studio प्रोफ़ाइल में अमान्य संख्यात्मक फ़ील्ड है</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Studio में चयनित चैनल</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Studio सेटिंग्स तैयार हैं। इक्वलाइज़र टैब में प्लेबैक चालू करें।</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Studio सेटअप (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>ऑफ़लाइन समीक्षा के लिए Studio सेटअप लोड किया गया। लाइव उपयोग के लिए ऑफ़लाइन संपादन का चयन हटाएँ।</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Studio सेटअप सहेजा गया।</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>पूरी शृंखला की प्रतिक्रिया से ज्ञात मापी गई प्रतिक्रियाएँ घटाएँ, फिर अनुमानित सुधार की समीक्षा करें।</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>सुझाया गया EQ लागू हुआ। इसे बनाए रखने के लिए प्रीसेट सहेजें।</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>प्लेबैक EQ के लिए सुझाए गए बदलाव</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>सराउंड स्पीकर</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>सिस्टम का एक्सेंट रंग</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>सिस्टम प्रतिक्रिया प्रोफ़ाइल संपादक खोला गया। सहेजी गई प्रोफ़ाइल उपकरण लाइब्रेरी में उपलब्ध हैं।</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>सिस्टम वॉल्यूम</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>टीवी संवाद</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>इफ़ेक्ट के क्षय की अवधि 0 से 30 सेकंड के बीच होनी चाहिए</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>हरा-नीला</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>उत्पन्न मूक सिग्नल से चैनल मीटर जाँचें</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>परीक्षण स्तर</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>परीक्षण स्तर अनुमत सीमा से बाहर है</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>परीक्षण मोड</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>यह जगह किसी मौजूदा बैंड के बहुत पास है। इसके बजाय उस बैंड को खींचें।</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>VB-CABLE पैकेज उपलब्ध नहीं है। SoundCurrent की स्थापना की मरम्मत करें।</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>ऑडियो प्रोसेसर अप्रत्याशित रूप से रुक गया।</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>ऑडियो तत्परता जाँच सहायक मौजूद नहीं है। SoundCurrent की स्थापना की मरम्मत करें।</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>कस्टम लाइब्रेरी में अधिकतम 256 प्रोफ़ाइल रखी जा सकती हैं।</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>डाउनलोड किया गया इंस्टॉलर सत्यापन के बाद बदल गया। कुछ भी इंस्टॉल नहीं किया गया।</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>डाउनलोड किया गया इंस्टॉलर रिलीज़ के प्रकाशित चेकसम से मेल नहीं खाता और उसे हटा दिया गया। कुछ भी इंस्टॉल नहीं किया गया।</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>डाउनलोड किए गए इंस्टॉलर का डिजिटल हस्ताक्षर अमान्य है और उसे हटा दिया गया। कुछ भी इंस्टॉल नहीं किया गया।</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>ड्राइवर प्रबंधक पर हस्ताक्षर नहीं हैं। SoundCurrent का हस्ताक्षरित संस्करण स्थापित करें।</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>ड्राइवर पैकेज अधूरा है या Windows उसके हस्ताक्षर की पुष्टि नहीं कर सकता।</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>इक्वलाइज़र में पहले से ही सबसे अधिक बैंड हैं (%1)।</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>अधूरी VB-CABLE स्थापना हटा दी गई। Windows को पुनरारंभ करें, %1 फिर से खोलें, Install Driver पर क्लिक करें और फिर एक बार और पुनरारंभ करें।</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>इंस्टॉलर शुरू नहीं हो सका। अपडेट फ़ोल्डर खोलें और ऐप से बाहर निकलने के बाद उसे चलाएँ।</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>ऑडियो रूटिंग सुरक्षित रखने वाला सेटअप सहायक उपलब्ध नहीं है।</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>साझा ड्राइवर प्रबंधक मौजूद नहीं है। ऐप की स्थापना की मरम्मत करें।</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>अपडेट को अपडेट फ़ोल्डर में सहेजा नहीं जा सका। कुछ भी इंस्टॉल नहीं किया गया।</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>अपडेट सत्यापित नहीं हो सका क्योंकि उसका प्रकाशित चेकसम मौजूद नहीं है। कुछ भी इंस्टॉल नहीं किया गया।</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>अपडेट का डाउनलोड पूरा नहीं हुआ। कुछ भी इंस्टॉल नहीं किया गया।</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>अपडेट का उत्तर अमान्य था। कोई इंस्टॉलर नहीं खोला गया।</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>अपडेट का रिलीज़ हस्ताक्षर मौजूद नहीं है या अमान्य है। कुछ भी इंस्टॉल नहीं किया गया।</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>थीम</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>थीम का डिफ़ॉल्ट</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>इस Studio लेआउट में आउटपुट उपकरण से अधिक चैनल हैं। ऑफ़लाइन संपादन का उपयोग करें या संगत उपकरण चुनें।</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>यह मापी गई प्रतिक्रिया आयात करता है, पहले से उलटे गए EQ गेन नहीं। उपकरण का प्रकार सुनिश्चित करें। पूर्ण SPL मानों को आयात से पहले सामान्यीकृत करना आवश्यक है।</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>यह अनुमानित अवशिष्ट प्रतिक्रिया है, उपकरण का प्रमाणित माप नहीं। कमरे, माइक्रोफ़ोन, कपड़ों, स्थान या इंटरफ़ेस के अज्ञात प्रभाव शामिल रहते हैं। प्रकाशित वक्र आपके सेटअप से अलग हो सकते हैं। गहरे निरस्तीकरण या बिना मापी आवृत्तियों को ठीक न करें।</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>इस प्रोफ़ाइल में बदलाव हुआ है। बाहर जाने से पहले कस्टम कॉपी सहेजें?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>इक्वलाइज़र सिंक की प्रतीक्षा का समय समाप्त हुआ: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>माइक्रोफ़ोन तक बहुत कम परीक्षण ऑडियो पहुँचा। उसे पास लाएँ या परीक्षण स्तर थोड़ा बढ़ाएँ।</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Studio चैनल में बहुत अधिक फ़िल्टर हैं</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Studio में बहुत अधिक ऑडियो कनेक्शन हैं</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>टूरिंग PA स्पीकर</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>ट्रांज़िएंट चिह्न</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>अनुवाद कवरेज: %2 में से %1 संदेश। अनुपलब्ध अनुवाद के स्थान पर अंग्रेज़ी दिखाई जाती है। भाषा पैक असत्यापित हैं और मातृभाषी समीक्षा की प्रतीक्षा में हैं।</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>ऊँची आवृत्तियों का बारीक विवरण</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>ट्रिम</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>ट्रिम · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>अधूरी WAVE फ़ाइल</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>अधूरा डेटा खंड हेडर</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>एक्स्टेंसिबल WAVE प्रारूप संरचना अधूरी है</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>ट्यूनर</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>इक्वलाइज़र बंद करें</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>इक्वलाइज़र चालू करें</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>मापे गए प्रतिक्रिया डेटा से सुधार वक्र बनाएँ।</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>पूर्वावलोकन से पहले इक्वलाइज़र या माइक्रोफ़ोन EQ चालू करें।</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>रीयल-टाइम प्रोसेसिंग के लिए नया चैनल विन्यास लागू करने से पहले प्लेबैक बंद करें</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>प्रकार</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>यूकुलेले</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>अवर्गीकृत उपकरण</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>पूर्ववत करें</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>पिछला इक्वलाइज़र बदलाव पूर्ववत करें</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>चुने गए पृष्ठ पर अंतिम बदलाव पूर्ववत करें (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>अनइंस्टॉल करें</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>अज्ञात</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>अज्ञात ऐप्लिकेशन</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>अज्ञात विकल्प: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>EQ अनलॉक करें</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>प्रोफ़ाइल संपादित करने से पहले नियंत्रण अनलॉक करें और माप समाप्त करें।</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>इक्वलाइज़र के लिए स्पीकर को अनम्यूट करना</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Studio प्रोफ़ाइल का प्रारूप समर्थित नहीं है</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>WAVE सैंपल दर या चैनलों की संख्या समर्थित नहीं है</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>केबल की चैनल संख्या समर्थित नहीं है</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>असमर्थित उपकरण प्रोफ़ाइल स्कीमा (अपेक्षित संस्करण 2/3)।</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>उपकरण प्रोफ़ाइल स्कीमा समर्थित नहीं है (2/3/4 अपेक्षित)।</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>एक्स्टेंसिबल WAVE उपप्रकार समर्थित नहीं है</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>असमर्थित फ़िल्टर प्रकार।</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>असमर्थित माइक्रोफ़ोन चैनल लेआउट</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>रिकॉर्डिंग फ़ॉर्मैट समर्थित नहीं है</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>स्पीकर चैनल लेआउट या सैंपल रेट समर्थित नहीं है</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>स्पीकर मिक्स का सैंपल फ़ॉर्मैट समर्थित नहीं है</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>असमर्थित स्पीकर प्रोफ़ाइल स्कीमा</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>अपडेट करें</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>अपडेट %1 डाउनलोड और सत्यापित हो गया: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>अपडेट %1 डाउनलोड हो गया है: %2। ऐप से बाहर निकलें, मौजूदा ऐप के ऊपर इंस्टॉल करें और दोबारा खोलें।</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>अपडेट %1 SoundCurrent रिलीज़ कुंजी से हस्ताक्षरित है और अपने प्रकाशित चेकसम से मेल खाता है।

%2 बंद हो जाएगा और इंस्टॉलर खुलेगा। अभी इंस्टॉल करें?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>अपडेट डाउनलोड फ़ोल्डर</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>चयनित अपडेट करें</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>उपयोग: %1 [विकल्प]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>शांत कमरे का उपयोग करें। स्पीकर, कमरा और माइक्रोफ़ोन एक साथ मापे जाते हैं; परिणाम में माइक्रोफ़ोन की प्रतिक्रिया शामिल होती है।</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>पूरी शृंखला का आयातित माप इस्तेमाल करें। केवल उसी शृंखला के घटकों की मापी गई प्रतिक्रियाएँ चुनें। सुधार फ़िल्टर कभी नहीं घटाए जाते।</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>सिस्टम की भाषा इस्तेमाल करें</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>सिस्टम की क्षेत्रीय सेटिंग इस्तेमाल करें</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>इस उपकरण के लिए चुनी गई प्रोफ़ाइल का उपयोग करें।</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>वर्चुअल ऑडियो ड्राइवर के बिना उपयोग: 48 kHz पर सेट ऐसा खाली आउटपुट चुनें जिससे कुछ भी जुड़ा न हो। उसमें लगाया गया कोई भी उपकरण बिना प्रोसेस की गई ध्वनि भी बजाएगा।</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>उपयोगकर्ता द्वारा आयात की गई सापेक्ष आवृत्ति प्रतिक्रिया; उपयोग से पहले माइक्रोफ़ोन की दिशा / क्रमांक या स्पीकर मापन की स्थितियाँ दर्ज करें।</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>उपयोगकर्ता द्वारा बनाई गई प्रोफ़ाइल</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE का ड्राइवर रिकॉर्ड मौजूद है, लेकिन उपयोग करने योग्य ऑडियो एंडपॉइंट नहीं हैं। सेटअप मरम्मत का विकल्प देता है: ड्राइवर हटाएँ, कंप्यूटर रीस्टार्ट करें, फिर से इंस्टॉल करें और दोबारा रीस्टार्ट करें।</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE पहले से स्थापित है। यदि इसे अभी स्थापित या अपडेट किया गया है, तो इक्वलाइज़र या VB-CABLE की सेटिंग उपयोग करने से पहले Windows को पुनरारंभ करें। अन्यथा, SoundCurrent में अपने स्पीकर चुनें।</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE पहले से मौजूद है और दोबारा इस्तेमाल किया जाएगा। SoundCurrent बंद किए जाने या %1 इस्तेमाल करने पर आपका सामान्य आउटपुट वापस बहाल करता है।</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE स्थापित नहीं है। "%1" खोलें, फिर केबल की सेटिंग खोलने से पहले Windows को पुनरारंभ करें।</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE मौजूद नहीं है। यदि पुनरारंभ करने को कहा गया था, तो Windows को पुनरारंभ करें और ऑडियो सेटअप फिर से आज़माएँ।</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE अभी भी मौजूद है। यदि हटाते समय पुनरारंभ करने को कहा गया था, तो Windows को पुनरारंभ करें और SoundCurrent हटाने का प्रयास फिर करें; अन्यथा आधिकारिक सेटअप में Remove Driver पूरा करें।</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>VB-CABLE पैकेज का चेकसम मेल नहीं खाता। स्थापना की मरम्मत करें।</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>VB-CABLE हटाने की प्रक्रिया पूरी नहीं हुई। फिर कोशिश करने के लिए यह ऐप रखा गया है।</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE प्लेबैक को ऐप के ज़रिए भेजता है। SoundCurrent में स्पीकर चुनें। VB-CABLE, VB-Audio का दान से समर्थित सॉफ़्टवेयर है: https://vb-cable.com — दान का स्वागत है।</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>VB-CABLE सेटिंग</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>VB-CABLE की सेटिंग नहीं खुल सकीं। यदि ड्राइवर अभी स्थापित या अपडेट किया गया है, तो Windows को पुनरारंभ करके फिर प्रयास करें।</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>VB-CABLE सेटअप पूरा हुआ। इक्वलाइज़र या VB-CABLE की सेटिंग उपयोग करने से पहले अब Windows को पुनरारंभ करें। पहले के डिफ़ॉल्ट ऑडियो उपकरण जहाँ अब भी उपलब्ध थे, वहाँ बनाए रखे गए।</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>VB-CABLE सेटअप के लिए Windows को पुनः शुरू करना आवश्यक है। इक्वलाइज़र इस्तेमाल करने या VB-CABLE सेटिंग खोलने से पहले पुनः शुरू करें।</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>VB-CABLE सेटअप रद्द कर दिया गया या पूरा नहीं हुआ (कोड %1)। दोबारा प्रयास करने के लिए SoundCurrent स्थापित रखा गया है।</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE में अभी भी उपयोग योग्य प्लेबैक या रिकॉर्डिंग डिवाइस नहीं हैं। आधिकारिक इंस्टॉलर में Remove Driver पूरा करें, Windows को पुनः शुरू करें, फिर ड्राइवर दोबारा इंस्टॉल करने के लिए %1 फिर से खोलें। Windows की ध्वनि सेटिंग में CABLE Input और CABLE Output सक्षम होने चाहिए।</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>VB-CABLE की वॉल्यूम सेटिंग अधूरी है (कोड %1)। SoundCurrent इंस्टॉल रहेगा। व्यवस्थापक की अनुमति से ऑडियो ड्राइवर सेटअप खोलें, फिर Windows को पुनः प्रारंभ करें।</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE को रखा गया क्योंकि दूसरा SoundCurrent ऐप स्थापित है। यदि किसी अन्य सॉफ़्टवेयर को इसकी आवश्यकता नहीं है, तो इसे अंतिम ऐप के साथ हटा दें।</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>वेक्टरस्कोप</translation>
    </message>
    <message>
      <source>View</source>
      <translation>दृश्य</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>वायोला</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>वायलिन</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>वर्चुअल आउटपुट के लिए समर्थित 48 kHz फ़्लोटिंग-पॉइंट चैनल लेआउट चाहिए</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>गायन पर ज़ोर</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>आवाज़</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>WAVE ऑडियो (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>WAVE आउटपुट अपनी घोषित लंबाई से अधिक है</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>माइक्रोफ़ोन की प्रतीक्षा है।</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>गर्माहट वाली ध्वनि</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>गर्माहट वाला हॉल</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>गर्माहट</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>तरंगरूप</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Windows प्रोसेसिंग के लिए ध्वनि कहाँ भेजता है: SoundCurrent Audio या कोई दूसरा वर्चुअल ऑडियो ड्राइवर। इसे 48 kHz का उपयोग करना होगा और चुने रहने तक यह आउटपुट सूची से छिपा रहता है।</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>व्हाइट नॉइज़</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>संपूर्ण श्रवण प्रणाली</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>चौड़ाई</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>Windows ऑडियो COM उपलब्ध नहीं है</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows, VB-Audio की निष्पादन योग्य फ़ाइल के हस्ताक्षर को सत्यापित नहीं कर सका।</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows में VB-CABLE ड्राइवर का रिकॉर्ड है, लेकिन केबल के उपयोग करने योग्य एंडपॉइंट नहीं हैं। पहले जाँचें कि Windows की साउंड सेटिंग में CABLE Input और CABLE Output सक्षम हैं। दोबारा इंस्टॉल करने के लिए: आगे खुलने वाले आधिकारिक सेटअप में Remove Driver पर क्लिक करें, Windows रीस्टार्ट करें, फिर ऐप में %1 दोबारा खोलें और Install Driver पर क्लिक करें। SoundCurrent से ऑडियो चलाने से पहले एक बार और रीस्टार्ट करें। इस साझा केबल को हटाने से इसका उपयोग करने वाले अन्य ऐप प्रभावित होते हैं।</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows में VB-CABLE ड्राइवर का रिकॉर्ड है, लेकिन उसका प्लेबैक या रिकॉर्डिंग एंडपॉइंट उपलब्ध नहीं है। यदि आपने पहले ही पुनरारंभ किया है, तो मरम्मत के लिए %1 खोलें। यदि CABLE Input और CABLE Output अक्षम हैं, तो उन्हें Windows की ध्वनि सेटिंग में सक्षम करें।</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows हस्ताक्षरित ड्राइवर प्रबंधक के लिए व्यवस्थापक की अनुमति माँगेगा। इंस्टॉलर बताएगा कि पुनः शुरू करना आवश्यक है या नहीं।</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>वाइन</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>स्पीकर बफ़र में लिखना</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>प्लेबैक के लिए परीक्षण ऑडियो लिखना</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>कोलन से अलग किए गए फ़ील्ड की संख्या गलत है</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>हाँ</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>सभी के लिए हाँ</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>शून्य करने पर प्रत्येक इफ़ेक्ट बंद हो जाता है। ये सुनने के इफ़ेक्ट स्पीकर प्लेबैक पर लागू होते हैं, माइक्रोफ़ोन सुधार पर नहीं।</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>इफ़ेक्ट के क्षय को रेंडर करने के लिए 0-30 सेकंड जोड़ें</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>EQ, इफ़ेक्ट, गेन और म्यूट को बायपास करें</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>स्वचालित EQ हेडरूम बंद करें</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>मैट्रिक्स का स्पष्ट गेन; कोई भी रूट देने पर डिफ़ॉल्ट रूट हट जाते हैं</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>इंटरफ़ेस की भाषा; असमर्थित भाषा टैग के लिए अंग्रेज़ी</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>वैकल्पिक चैनल हाई-पास फ़िल्टर</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>वैकल्पिक चैनल लो-पास फ़िल्टर (जैसे LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>आउटपुट चैनल स्तर समायोजन, -60 से +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>समग्र पोस्ट गेन, -84 से +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>एक आउटपुट चैनल के लिए पीकिंग EQ; ज़रूरत के अनुसार दोहराएँ</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>प्रोसेस किए गए सिग्नल का अनुपात 0-1 (डिले सक्रिय करता है)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>प्रोसेस किए गए सिग्नल का अनुपात 0-1 (रीवरब सक्रिय करता है)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>