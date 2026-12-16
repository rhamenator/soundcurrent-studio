<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="ar" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (محدد حاليًا)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (الطراز الأصلي؛ وليس SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (تمت استعادة الاختيار)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [مخصص]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> و</translation>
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
      <translation> · أحادي</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · لم يُكتشف ميكروفون USB</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · ستيريو</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

تفاصيل تقنية:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
لم يُعثر على الدّليل.
رجاءً تحقّق من إعطائك الاسم الصحيح للدّليل.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
لم يُعثر على الملفّ.
رجاءً تحقّق من إعطائك الاسم الصحيح للملفّ.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
يبقى التطبيق مفتوحًا؛ تم الاحتفاظ بإعداداتك.</translation>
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
هل تريد الاستيراد إلى مكتبتك؟</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: القياس %2%3 dB؛ المقترح %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: الإشارة %2، الخلفية %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: الصوت أخفض من أن يُقاس</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>‏%1 موجود بالفعل.
أتريد استبداله؟</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>تم فصل %1. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>فشلت العملية: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 قيد التشغيل بالفعل أو أن قفل النسخة غير متاح</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 قيد التشغيل. أغلقه قبل استخدام SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>لم يكتمل إعداد %1. تطبيق %2 نفسه مثبّت. استخدم %3 في قائمة ابدأ لإعادة المحاولة؛ راجع تفاصيل الإعداد لمعرفة السبب.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>لم يكتمل إعداد %1. أعد المحاولة باستخدام الاختصار في قائمة ابدأ.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>‏’%1‘ محميّ ضدّ الكتابة.
أتريد حذفه بأيّ حال؟</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 ثوانٍ (الافتراضي: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (الافتراضي: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (الافتراضي: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (الافتراضي: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 قناة إخراج (الافتراضي: عدد قنوات الإدخال)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 قناة</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>لا يمكن طرح المكوّن مرتين أو من نفسه.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>يلزم وجود استجابة مقاسة للسلسلة؛ لا يمكن طرح مرشحات التصحيح.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>يلزم وجود استجابة مقاسة للمكوّن؛ لا يمكن طرح مرشحات التصحيح.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>يلزم وجود مجلد تشغيل خاص بالمستخدم</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>إيقاف العملية</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>لون التمييز</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>أكوستيك</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>نشط / سلبي / غير معروف</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>أضف ملف تعريف JSON إلى مكتبتك المحفوظة.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>إضافة مرشح</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>إضافة نقطة</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>اضبط الخرج من -60 إلى +12 dB بعد معادل الصوت. قد يؤدي رفع الكسب إلى قص قمم الإشارة.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>اضبط نطاق التردد هذا حول ملف الصوت الطبيعي</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>معادل صوت قابل للضبط على مستوى النظام باستخدام PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>متقدم</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>عناصر تحكم متقدمة لتحسين الصوت</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>هواء</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>كل العلامات التجارية</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>كل المعدات</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>كل العائلات</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>كلّ الملفّات (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>كل الشركات المصنعة</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>كل أنواع مكبرات الصوت</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>كل الأنواع الفرعية</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>السماح بمخرج حقيقي كمصدر للتشغيل</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>إزالة VB-CABLE أيضًا (باستخدام أداة الإزالة الرسمية؛ يلزم إعادة التشغيل)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>كهرماني</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>تفاصيل المضخم</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>مضخم</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>مضخم / جهاز استقبال</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>ملف طراز المضخم</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>تفاصيل ملف المضخم</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>تتطلب ملفات المضخمات قياسات كهربائية بحمل مكبر صوت ومدخل وإعدادات نغمة معروفة. استورد ملف تصحيح مقاسًا؛ لا تُفترض منحنيات المضخم من المواصفات التسويقية.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>السعة</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>تم تثبيت تحديث للتطبيق. استخدم إنهاء ثم أعد فتحه لتحميل التحديث؛ إغلاق هذه النافذة يبقي الإصدار القديم قيد التشغيل.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>التحليل &amp;&amp; المعايرة</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>معدل أخذ عينات التحليل</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>يوجد خرج افتراضي آخر لـ SoundCurrent Studio قيد التشغيل</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>يوجد تطبيق SoundCurrent آخر أو إعداد برنامج تشغيل صوت قيد التشغيل. أنهه قبل فتح هذا التطبيق.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>يوجد معادل SoundCurrent آخر قيد التشغيل. أنهِ EQ أو Studio قبل فتح التطبيق الآخر.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>يوجد مرشح ميكروفون SoundCurrent آخر قيد التشغيل</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>يوجد مسار معادل صوت آخر: %1. أنهه قبل استخدام SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>المظهر</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>مازج التطبيقات</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>تدفقات التطبيقات غير متاحة. تلزم خدمة توافق PulseAudio في PipeWire والأداة pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>تدفقات التطبيقات على جهاز الإخراج الحالي. تغيّر عناصر التحكم هذه مستوى صوت كل تطبيق في نظام التشغيل.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>تحديث التطبيق</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>تحديثات التطبيق</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>تم التطبيق</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>تطبيق</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>هل تريد تطبيق تصحيح مضخّم الصوت؟</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>تطبيق التغييرات</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>طبّق التصحيح فقط إذا كانت هذه الظروف مطابقة لنظامك.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>تطبيق الملف</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>تطبيق الإعدادات</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>تطبيق معادلة الصوت المقترحة</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>أتريد حقًّا حذف ’%1‘؟</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>تعدّل مفاتيح الأسهم النقطة المحددة؛ ويحذفها مفتاح Delete.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>لم يبدأ جسر الصوت</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>التخزين المؤقت للصوت</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>إعداد برنامج تشغيل الصوت</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>اكتمل إعداد برنامج تشغيل الصوت. أعد تشغيل Windows قبل استخدام SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>لم يكتمل إعداد برنامج تشغيل الصوت: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>خطأ صوتي: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>مساعد استرداد الصوت</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>تعذر بدء البرنامج المساعد لاستعادة مسار الصوت. أصلح SoundCurrent أو أعد تثبيته.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>إعداد الصوت</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>تعذر إكمال إعداد الصوت</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>فشل إعداد الصوت. أعد تشغيل Windows إذا تم تثبيت VB-CABLE للتو، ثم حاول مجددًا.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>إعداد الصوت مفقود. أصلح SoundCurrent أو أعد تثبيته.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>إعداد الصوت قيد التشغيل. المعالجة متوقفة مؤقتًا؛ يبقى التطبيق مفتوحًا.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>هامش مستوى تلقائي %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>تلقائي</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>تلقائي (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>تلقائي (يتبع الأجهزة المتصلة)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>تلقائي (يتبع الميكروفونات المتصلة)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>هامش مستوى تلقائي للمعادل</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>توجيه الصوت التلقائي غير متاح</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>نطاق تلقائي</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>تشكيل صوت الميكروفون المتصل تلقائيًا؛ انقر لتجاوز معادل الميكروفون</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>المتوسط</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>الطيف المتوسط</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>ارجع</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>لون الخلفية</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>التوازن</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>موضع التوازن</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>متوازن</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>كسب النطاق %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>النطاقات</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>تعرض الأشرطة بجانب أشرطة التمرير مستويات تقديرية بعد المعادل. يحذر نص القمم الأحمر من احتمال قص قمم الإشارة.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>تعزيز الجهير</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>خفض الجهير</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>تعزيز الجهير</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>يضيف تعزيز الجهير ثقلًا للترددات المنخفضة؛ ويضيف الحضور تفاصيل للترددات العالية؛ ويوسّع عرض الستيريو صورة الستيريو؛ ويضيف صدى الغرفة انعكاسات الغرفة؛ ويوازن الضغط المستويات ويرفع المقاطع الأهدأ تحت سقف للذروة. قد ترفع هذه المؤثرات مستوى الإخراج.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>تردد الجهير</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>غيتار باس</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>أسود</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>أزرق</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>مكبر صوت للرفوف</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>رنين صندوقي</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>العلامة التجارية</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>العلامة التجارية والعائلة والطراز مطلوبة (بحد أقصى 120 محرفًا لكل منها).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>ساطع</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>بني</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>ضجيج بني</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>تصفح جميع ملفات تعريف المعدات / المحرر</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>عنابي</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>تجاوز معالجة Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>حزمة الكابل تتجاوز سعة مخزن الالتقاط</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>نقطة نهاية التسجيل للكابل الافتراضي لا تدعم صوتًا ستيريو بتنسيق الفاصلة العائمة عند 48 kHz في الوضع المشترك</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>إشارة اختبار المعايرة</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>مستوى نغمة المعايرة</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>تعمل المعايرة مع طرق العرض البيانية. اختر طريقة عرض غير الموالف.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>إلغاء</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>إلغاء التصيير</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>تعذر الحصول على حارس جلسة SoundCurrent المشترك.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>تعذر توصيل تدفقات PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>تعذر إنشاء حلقة PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>تعذر إنشاء تدفقات PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>تعذر إنشاء مجلد ملفات تعريف مضخم الصوت.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>تعذّر إنشاء ملف الإخراج WAVE</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>تعذر إنشاء مجلد تجهيز المخرجات</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>تعذر إنشاء مجلد ملفات التعريف.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>تعذر إنشاء حارس جلسة SoundCurrent المشترك.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>تعذر إنشاء مجلد إعدادات المستخدم</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>تعذر إكمال فحص معادلات الصوت قيد التشغيل؛ لن يفعّل SoundCurrent المعالجة.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>تعذر إكمال حفظ ملف تعريف مضخم الصوت.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>تعذر إكمال حفظ مكتبة ملفات التعريف.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>تعذر إكمال حفظ الإعداد.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>تعذر فحص معادلات الصوت قيد التشغيل؛ لن يفعّل SoundCurrent المعالجة.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>تعذّر فتح ملف الإدخال WAVE</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>تعذّر حماية دليل الإخراج المؤقت</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>تعذّر نشر الإخراج: %1؛ اختر اسمًا جديدًا على نظام ملفات يدعم الروابط الصلبة</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>تعذر قراءة مكتبة ملفات التعريف.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>تعذر قراءة ملف التعريف، أو يتجاوز حجم الملف 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>تعذر قراءة الاستجابة، أو يتجاوز حجم الملف 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>تعذر حفظ ملف تعريف مضخم الصوت.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>تعذر حفظ مكتبة ملفات التعريف.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>تعذر حفظ ملف التعريف.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>تعذر حفظ الإعداد</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>تعذّر الانتقال إلى موضع بيانات الصوت WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>تعذر بدء القياس: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>بايتات التسجيل: %1، بايتات الضجيج: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>التقاط المرجع</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>تشيلو</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>الوسط</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>وسط</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>مكبر صوت للقناة المركزية</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>تغيير نقطة نهاية الصوت الافتراضية</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>غيّر إلى وضع المنظور التّفصيليّ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>غيّر إلى وضع المنظور القائميّ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>تُطبَّق التغييرات فورًا</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>تُطبَّق التغييرات فورًا. داكن هو مظهر SoundCurrent الأصلي. يبدّل «اتباع النظام» بين داكن وفاتح حسب إعداد نظامك، ويستخدم تباين عالٍ عند تشغيله. يمكن استخدام أي لون تمييز مع أي سمة، ويُعدَّل عند الحاجة ليبقى النص مقروءًا.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>القناة</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>القناة %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>عدد إعدادات القنوات لا يطابق المحرك</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>كسب القناة بخطوات مقدارها نصف dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>تبدأ فهارس القنوات من 1 ويجب أن تشير إلى قنوات موجودة</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>تبدأ فهارس القنوات من 1. لا تتم الكتابة فوق ملفات الإخراج الموجودة مطلقًا.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>مقاييس القنوات</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>مازج القنوات</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>القنوات</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>القنوات والتوجيه</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>التحقق من وجود تحديثات</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>فحص %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>جارٍ التحقق من التحديثات المنشورة…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>يتحقق من الإصدارات المنشورة وبرامج التثبيت التي تم تنزيلها. لا يتم تثبيت أي تحديث تلقائيًا.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>اختر</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>اختر اسمًا لا يطابق اسم إعداد مسبق مدمج.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>اختر مصدر التشغيل</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>اختر إجراء واحدًا فقط لإعداد الصوت.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>اختيار مجلد التحديث…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>كروماتيكي</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>كتلة البيانات تتجاوز حدود RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>مكبر صوت للسينما</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>الوضوح</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>موسيقى كلاسيكية</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>صوت واضح</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>مسح تصحيحات المعدات المستوردة</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>انقر لتشغيل معادل الصوت أو إيقافه</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>خطر قص قمم الإشارة · القمة المقدرة %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>إغلاق</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>أغلق مربع الحوار مع إبقاء التصحيح المطبق.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>مكبر صوت عمودي</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>استجابة مشتركة للسماعات ومضخم الصوت والميكروفون والغرفة؛ ليست قياسًا منفصلًا لجهاز واحد. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>الضغط</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>زمن هجوم الضاغط</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>نسبة الضاغط</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>زمن تحرير الضاغط</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>عتبة الضاغط</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>الظروف</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>وصّل مخرجًا وميكروفونًا قبل القياس.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>توصيل الصوت</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>مكبر صوت بعرض حزمة ثابت</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>نسخ</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>معادل التصحيح</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>مرشحات التصحيح:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>ملف تعريف التصحيح (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>تعذر تخصيص ذاكرة لحالة التأثيرات</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>تعذّر إغلاق ملف الإخراج WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>تعذر إنشاء مجلد اختبار خاص</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>تعذر إنشاء مجلد إعدادات الميكروفون</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>تعذر إنشاء مجلد الإعدادات المسبقة.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>تعذر إنشاء مسح ترددي منخفض الصوت</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>تعذر إنشاء نغمة اختبار</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>تعذر إنشاء مقبس التنشيط المحلي لـ %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>تعذّر حذف الدّليل.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>تعذر إكمال حفظ الإعداد المسبق.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>تعذّرت كتابة البيانات المتبقية في مخزن إخراج WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>تعذرت تهيئة COM لصوت Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>تعذر فتح الموجة الصوتية للاختبار</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>تعذر تشغيل صوت اختبار منخفض المستوى</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>تعذر تشغيل صوت الاختبار عبر المخرج المحدد</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>تعذر قراءة مستوى صوت المخرج</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>تعذر تشغيل %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>تعذر حفظ الإعداد المسبق.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>تعذر بدء إعداد الصوت: %1. يظل التطبيق مفتوحًا.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>تعذر بدء التقاط صوت الميكروفون</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>تعذر بدء مرشح الميكروفون</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>تعذر بدء حارس أمان مستوى صوت المخرج</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>تعذر بدء مراقبة التشغيل</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>تعذر بدء القياس.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>تعذر تحديث إعدادات بدء التشغيل.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>تعذّرت كتابة بيانات الصوت WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>تعذّرت كتابة ترويسة WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>تعذر كتابة المسح الترددي</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>تعذر كتابة إعدادات الميكروفون</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>تعذر كتابة نغمة الاختبار</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>عد نقاط نهاية الصوت</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>أنشئ مجلّدًا جديدًا</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>أنشئ ملف تعريف تصحيح جديدًا.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>إنشاء ملف تعريف ميكروفون</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>أنشئ مجلّدًا جديدًا</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>إنشاء ملف تعريف</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>تم الاحتفاظ بإعدادات معادل الصوت الحالية.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>مخصص</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>لون تمييز مخصص بصيغة #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>خلفية مخصصة</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>لون خلفية مخصص، بصيغة #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>لون مخصص</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>نسخة مخصصة من %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>قص</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>التخميد</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>موسيقى رقص</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>داكن</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>تاريخ التّعديل</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>زمن الاضمحلال</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>جهير عميق</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>تأخير / صدى</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>إعدادات التأخير خارج النطاق المدعوم</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>زمن التأخير</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>مزج إشارة التأخير المعالجة</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>النسبة المئوية لإشارة التأخير المعالجة في المزيج</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>مزج إشارة التأخير المعالجة · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>حذف</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>احذف ملف التعريف المخصص المحفوظ هذا.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>جينز</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>تتجاوز بيانات الاشتقاق 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>تتطلب بيانات الاشتقاق ملف تعريف تقديريًا.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>منظور تفصيليّ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>الأدّلة</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>الدّليل:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>تعطيل الوصول إلى الميكروفون</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>تجاهل التغييرات</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>الحد الأعلى للعرض</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>حساسية العرض</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>تبرّع</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>انقر نقرًا مزدوجًا على موضع فارغ في الرسم البياني لإضافة نطاق هناك.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>جارٍ تنزيل التحديث %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>جارٍ تنزيل التحديث %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>ينزّل المثبّت من إصدار GitHub الخاص بهذا التطبيق، ويتحقق من توقيع الإصدار ومجاميع SHA-256، ثم يسأل قبل التثبيت.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>اسحب نقاط المنحنى أو اضبط النطاق المحدد أدناه.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>اسحب النقاط لتشكيل التصحيح. انقر مرتين لإضافة نقطة.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>إكمال تشغيل صوت الاختبار</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>التصحيحات المرسومة هي تعديلات للاستماع وليست قياسات للمعدات.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>محرك أقراص</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>فشل إعداد برنامج التشغيل (الرمز %1). لم يتم تغيير أي إعدادات أمان في Windows.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>إشارة غير معالجة</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>توصيل صوتي مكرر في Studio</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>غسق</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>الصدى والحيز الصوتي</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>تحرير / حفظ نسخة</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>حرّر نسخة مع إبقاء الأصل دون تغيير.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>إعداد مسبق للمؤثرات</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>ذيل المؤثر</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>المؤثرات</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>تتجاوز التأثيرات حد ذاكرة الحالة للمعاينة البالغ 128 MiB</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>موسيقى إلكترونية</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>تحسينات الصوت خارج النطاقات المدعومة</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>تعداد أجهزة الصوت</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>تعداد نقاط النهاية</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>معادل الصوت</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>صفحتا معادل الصوت والإعدادات</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>تعارض بين برامج معادلة الصوت</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>منحنى معادل الصوت. حدد نقطة أو اسحبها لضبط التردد والكسب.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>معادل الصوت متوقف. اختار Windows المخرج الفعلي مباشرةً.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>معادل الصوت متوقف. يستخدم الصوت مخرجه المعتاد.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>معادل الصوت ما زال يعمل. استخدم أيقونة علبة النظام لإعادة فتحه أو إنهائه.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>معادل الصوت متوقف</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>معادل الصوت يعمل</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>تشغيل معادل الصوت أو إيقافه</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>العلامة التجارية للمعدات</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>عائلة المعدات</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>يجب أن يكون نوع المعدات مكبر صوت أو ميكروفونًا أو مضخم صوت.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>ملف تعريف المعدات (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>محرر ملفات تعريف المعدات</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>ملفات تعريف المعدات (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>ملفات تعريف المعدات حسب العلامة التجارية والعائلة والطراز</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>ملفات تعريف المعدات — العلامة التجارية / العائلة / الطراز</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>مورد المعدات مفقود.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>النوع الفرعي للمعدات</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>نوع المعدات</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>إسبريسو</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>تقدير ملف تعريف</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>مستوى المخرج المقدر قرب النطاق %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>المخرج المقدر قرب %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>قمة المخرج المقدرة وخطر قص قمم الإشارة</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>المستوى العام المقدر للمخرج</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>القمة العامة المقدرة للمخرج: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>القمة المقدرة %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>القمة المقدرة: معادل الصوت متوقف</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>القمة المقدرة: بانتظار الصوت</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>مستوى الصوت المقدر بعد المعادلة قرب هذا التردد</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>قمة المخرج المقدرة بعد المعادلة، بما يشمل الكسب اللاحق والتوازن</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>ملف تعريف تقديري</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>يتطلب المخطط 4 حالة ملف تعريف تقديري.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>تتطلب ملفات التعريف التقديرية بيانات اشتقاق.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>تتطلب ملفات التعريف التقديرية طريقة وقيودًا.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>تتجاوز الاستجابة المقدّرة النطاق المدعوم.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>عدد كتل RIFF مفرط</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>إنهاء SoundCurrent Studio واستعادة الصوت المعتاد</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>لغة اختبار النص الموسع</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>توسيع / ضغط</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>المطلوب ملف تعريف معدات بصيغة JSON. استورد نص الاستجابة باستخدام زر استيراد الاستجابة.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>يُتوقع تردد بوحدة Hz واستجابة مقاسة نسبية بوحدة dB في كل سطر بيانات.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>تصدير</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>تصدير JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>تصدير ملف التعريف</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>صدّر ملف التعريف المحدد إلى ملف JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>حجم FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>خطوات ألعاب التصويب من منظور الشخص الأول</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>العائلة</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>التغذية الراجعة</translation>
    </message>
    <message>
      <source>File</source>
      <translation>ملف</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>اسم الملفّ:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>الملفّات</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>الملفّات من النّوع:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>معامل جودة المرشح Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>نوع المرشح</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>يجب أن تكون قيم المرشحات أرقامًا.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>تتجاوز المرشحات حدود التردد أو الكسب أو Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>اعثر على دليل</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>مسطح</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>مكبر صوت قائم على الأرض</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>مجلد</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>اتباع النظام</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>غابة</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>تقدّم</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>الإطارات: %1 · FFT: %2 ms · الدقة: %3 · النافذة: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>تجميد العرض</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>التردد</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>التردد Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>مقياس التردد</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>تحسينات القناتين الأماميتين L/R (الصوت الأحادي مدعوم)؛ تحتفظ القنوات الأخرى بمؤثرات Studio الخاصة بها. تتجاوز القيم الصفرية كل تحسين.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>أمامي يسار</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>أمامي يمين</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>الكسب</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>الكسب / القطبية</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>الكسب dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>الألعاب</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>اذهب للخلف</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>اذهب للأمام</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>اذهب إلى الدّليل الأمّ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>ذهبي</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>جرافيت</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>رمادي</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>أخضر</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>الشبكة</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>غيتار</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>سماعات الرأس</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>خلنج</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>المساعدة</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>إخفاء عناصر التحكم المتقدمة</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>تباين عالٍ</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>مرشح تمرير الترددات العالية</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>مرشح رف الترددات العالية</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>مرشح رف للترددات العالية</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>هيب هوب</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>مدة السجل</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>عدد الديسيبلات التي يعرضها الرسم البياني أسفل حده العلوي. ارفعه لرؤية مستوى الضوضاء الأساسي. يغيّره أيضًا Ctrl+عجلة الفأرة على الرسم البياني.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>أفهم أن التأثيرات غير المعروفة للغرفة والميكروفون والملابس والموضع تبقى ضمن هذا التقدير.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>جليدي</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>تجاهل</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>استيراد</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>استيراد JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>استيراد ملفات تعريف المعدات وإنشاؤها وتحريرها</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>استيراد ملف تعريف المعدات</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>استيراد تصحيح مقاس لمضخم الصوت</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>استيراد ملف تعريف مقاس</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>استيراد ملف التعريف؟</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>استيراد الاستجابة المقاسة النسبية</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>استيراد نص الاستجابة</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>تم استيراد %1؛ SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>مكبر صوت مدمج في الحائط</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>تضمين الإصدارات التجريبية</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>إخراج WAVE غير مكتمل</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>تهيئة التقاط الصوت</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>تهيئة التسجيل من الميكروفون</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>تهيئة خرج مكبرات الصوت</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>تهيئة تشغيل صوت الاختبار</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>ملف WAVE للإدخال</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>قناة الإدخال</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>كسب الدخل</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>يتضمن الإدخال قنوات أكثر من تخطيط Studio؛ اختر تخطيطًا مطابقًا أو أكبر</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>ملف الإدخال أقصر مما يتطلبه RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>الإدخال: PCM16/24/32 أو float32 RIFF/WAVE. الإخراج: float32 بصيغة WAVE القابلة للتوسعة.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>ثبّت SoundCurrent Audio باستخدام إعداد برنامج تشغيل الصوت، ثم أعد فتح التطبيق لتفعيل مسار الميكروفون.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>تثبيت VB-CABLE إذا كان غير موجود (موافقة المسؤول)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>ثبّت الحزم الجديدة فوق هذا الإصدار — لا حاجة لإلغاء التثبيت. تُحفظ الإعدادات المسبقة وملفات التعريف. احفظ عملك، واستخدم إنهاء (إغلاق النافذة يُبقي التطبيق قيد التشغيل)، وثبّت التحديث، ثم أعد فتح التطبيق.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>ثبّت %1 أو حدّثه. لا حاجة إلى إلغاء تثبيت إصدار أقدم. سيتم الاحتفاظ بإعداداتك وإعداداتك المسبقة وملفات تعريف المعدات.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>تثبيت برنامج تشغيل SoundCurrent Audio المشترك أو تحديثه</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>تثبيت التحديث</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>الإصدار المثبت: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>الآلة</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>لغة الواجهة</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>نطاق المعادل غير صالح</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>حجم RIFF غير صالح</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>عدد قنوات Studio غير صالح</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>اسم قناة Studio أو قائمة المرشحات غير صالحين</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>عدد القنوات في ملف إعدادات Studio غير صالح</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>توصيل صوتي غير صالح في Studio</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>مصفوفة توجيه Studio غير صالحة</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>إعدادات Studio غير صالحة</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>محاذاة إطارات WAVE أو معدل البايتات غير صالح</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>مخزن قراءة WAVE غير صالح</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>إعدادات التحليل غير صالحة. يجب ألا تتجاوز نافذة FFT مقدار 250 ms وأن تبقى الترددات ضمن النطاق الصوتي الملتقط.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>مسار صوت غير صالح: يتطلب التقاط صوت التشغيل مصدر تشغيل منفصلًا</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>عملية طلب إعداد الصوت غير صالحة.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>صوت معايرة غير صالح</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>كسب القناة غير صالح أو عدد نطاقات المعادل كبير جدًا</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>عدد معاملات تحسين الصوت غير صالح</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>نوع بيانات معامل تحسين الصوت غير صالح</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>إعدادات تحسين الصوت غير صالحة</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>إعدادات معادل الصوت غير صالحة</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>النوع الفرعي للمعدات أو نوع التغذية بالطاقة غير صالح</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>نوع المعدات المقدّرة غير صالح.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>حالة ملف التعريف التقديري غير صالحة.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>نوع المرشح غير صالح</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>مرشح غير صالح.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>قيمة عددية منتهية غير صالحة</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>تنسيق WAVE بالفاصلة العائمة غير صالح</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>كسب دخل غير صالح</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>ملف تعريف مضخم الصوت المقاس غير صالح. يتطلب طرازًا ومصدر قياس عبر HTTPS وظروف القياس و1–16 مرشحًا من أنواع PK/LS/HS ضمن الحدود. راجع تنسيق ملف التعريف في README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>ضبط الميكروفون غير صالح</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>الاستجابة المقاسة غير صالحة أو غير مرتبة.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>بيانات الاستجابة غير صالحة أو غير مرتبة.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>تنسيق إخراج WAVE غير صالح</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>قناع قنوات مكبّرات الصوت للإخراج غير صالح</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>مخزن معالجة مؤقت غير صالح</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>مكتبة ملفات التعريف غير صالحة.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>استجابة غير صالحة من pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>نقطة استجابة غير صالحة.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>فهارس القنوات أو معامل المزج غير صالحة</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>قيمة رقمية غير صالحة في التوصيل الصوتي</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>مخزن توجيه مؤقت غير صالح</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>مصفوفة توجيه غير صالحة</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>عدد مرشحات تصحيح مكبر الصوت غير صالح</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>نوع مرشح مكبر الصوت غير صالح</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>هوية مكبر الصوت غير صالحة</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>تنسيق مزج مكبرات الصوت غير صالح</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>عدد البتات الصالحة غير صحيح</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>جاز</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>الاحتفاظ بإعدادات معادل الصوت الحالية</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>تم الإبقاء على مصدر التشغيل السابق.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>استجابات المكونات المعروفة</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>اللغة والإعدادات الإقليمية</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>قاعة كبيرة</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>خزامى</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>التخطيط</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>يسار</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>توازن اليسار واليمين</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>الفاصل الزمني لتحديث مؤشرات المستوى</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>تحديث المستوى</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>تتجاوز المكتبة 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>فاتح</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>محدد الذروة</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>خطي</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>الكسب الخطي للمسار (سالب = عكس القطبية)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>جلب قائمة نقاط نهاية الصوت</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>قائمة الأماكن والعلامات</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>منظور قائميّ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>إعداد مسبق للاستماع</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>مباشر</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>يختلف التخطيط النشط عن التخطيط المُجهَّز</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>لو فاي</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>تحميل إعداد مسبق</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>قفل معادل الصوت</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>قفل إعدادات معادل الصوت</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>لوغاريتمي</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>اعثر في:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>تعويض جهارة الصوت</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>مرشح تمرير الترددات المنخفضة</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>مرشح رف الترددات المنخفضة</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>مرشح رف للترددات المنخفضة</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>كسب التعويض</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>إدارة الملفات التعريفية</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>مندولين</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>الشركة المصنعة</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>أقصى تردد</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>تم بلوغ الحد الأقصى البالغ 32 ملف تعريف لمضخم الصوت.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>أقصى عرض للصورة المجسمة</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>قياس</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>قِس باستخدام ميكروفون كيف تغيّر مكبرات الصوت والغرفة الصوت، ثم عاين تصحيحات معادل التشغيل المقترحة.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>قياس استجابة مكبر الصوت والغرفة والميكروفون</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>السلسلة المقاسة</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>موضع الاستماع المقاس</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>يُضاف تصحيح الطراز المقاس إلى إعدادات معادل الصوت للاستماع. يمكنك إضافة الجهير أو ضبط أي نطاق. يتضمن حدودًا تحفظية للكسب؛ تتطلب تأثيرات الغرفة ومضخم الصوت قياس النظام.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>الاستجابة المقاسة</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>الاستجابة المقيسة، عند توفرها. المقياس الرأسي بالديسيبل النسبي.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>يجب أن تتداخل الاستجابات المقاسة بمقدار أوكتافين على الأقل.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>ظروف القياس مطلوبة.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>ظروف القياس: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>بيانات القياس غير مكتملة.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>فشل القياس. جرّب مستوى اختبار أعلى أو قرّب الميكروفون.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>فشل القياس: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>توقف القياس.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>القياس: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>ميتال</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>تعرض المقاييس التشغيل الحالي</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>كسب الميكروفون</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>الميكروفون</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>ضبط الميكروفون %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>معادل صوت الميكروفون متوقف.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>الوصول إلى الميكروفون معطّل.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>لم يبدأ جسر صوت الميكروفون</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>توقف التقاط صوت الميكروفون أثناء التشغيل</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>توقف التقاط صوت الميكروفون أثناء الاختبار</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>خطأ في الميكروفون: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>لم يظهر مرشح الميكروفون</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>اختفى مرشح الميكروفون</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>ضبط كسب الميكروفون</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>جهاز إدخال الميكروفون</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>توقفت معالجة تسجيل الميكروفون عن التقدم</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>يتعرض تسجيل الميكروفون لقص قمم الإشارة. اخفض كسب الميكروفون أو تعزيزه وأعد القياس.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>استجابة الميكروفون</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>مسار الميكروفون</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>انتهت مهلة بدء الميكروفون</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>منتصف الليل</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>أدنى تردد</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>نعناع</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>بايت الحشو RIFF مفقود</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>قيمة الخيار مفقودة</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>بيانات الصوت WAVE مفقودة أو غير مكتملة</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>بيانات تنسيق WAVE الوصفية مفقودة أو مكررة أو كبيرة جدًا</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>مزج</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>مازج</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>الطراز</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>أحادي</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>طحلب</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>حرّك إلى اليمين لتوسيع نطاق التعديل.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>حرّك نحو L أو R لخفض مستوى القناة المقابلة؛ يُبقي الوسط القناتين بكامل المستوى</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>أفلام</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>كتل بيانات WAVE المتعددة غير مدعومة</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>وضع الموسيقى</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>كتم الصوت</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>أجهزتي</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>الاسم</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>معادل صوت طبيعي للميكروفون</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>معادل صوت طبيعي للميكروفون يعمل · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>تشغيل معادل الصوت الطبيعي للميكروفون أو إيقافه</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>كحلي</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>مجلّد جديد</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>ملف تعريف جديد</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>ملف WAVE جديد مصيّر</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>استماع ليلي</translation>
    </message>
    <message>
      <source>No</source>
      <translation>لا</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>لا توجد تدفقات صوتية نشطة للتطبيقات.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>لم يتم العثور على مسار صوتي</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>لم يتم تحديد تصحيح مستورد للمعدات.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>لم يتم تحديد تصحيح مقاس لمضخم الصوت. مواصفات نطاق التردد التسويقية غير كافية لاشتقاق منحنى تصحيح.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>لا يوجد ميكروفون متصل.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>لم يتم تحديد تصحيح للطراز. تعمل إعدادات معادل الصوت للاستماع كالمعتاد.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>لم يُعثر على إصدار منشور أحدث. يجري التحقق أيضًا من برامج التثبيت التي تم تنزيلها.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>لا يتوفر جهاز إخراج.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>لا يوجد جهاز إخراج متصل.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>لم يتم اختيار مصدر تشغيل، لذا يُستخدم %1. يمكنك تغييره من «مصدر التشغيل».</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>لا للكل</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>بدون — استخدام إعدادات معادل الصوت الخاصة بي</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>لا تتوفر بيانات مرجعية عريضة النطاق كافية.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>شبكة النغمات</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>قيد التشغيل: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>تنسيق الأرقام والتواريخ</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>عدد نطاقات معادل الصوت</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>موافق</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>محيط</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>أوكتاف</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>دون اتصال</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>تصيير WAVE دون اتصال</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>تحرير دون اتصال — إبقاء التشغيل الحالي كما هو</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>تحرير غير فوري. يحتفظ التشغيل الحالي بآخر إعداد Studio للمعالجة في الوقت الفعلي.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>يدعم التصيير دون اتصال واختبارات المؤشرات الصامتة جميع القنوات.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>مكبر صوت شامل الاتجاهات</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>يعمل · تشغيل عبر %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>يُدعم فقط WAVE بصيغة PCM16/24/32 أو float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>يُدعم فقط RIFF/WAVE بترتيب بايتات little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>يبدأ تطبيق SoundCurrent واحد فقط عند تسجيل الدخول. يؤدي تفعيل هذا الخيار إلى استبدال إعداد بدء التشغيل للتطبيق الآخر. يبدأ في الخلفية عند توفر أيقونة علبة النظام.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>فتح</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>فتح إعداد Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>فتح لوحة تحكم VB-Audio لضبط زمن استجابة الكابل ومعدل العينات الداخلي. قد يؤدي تغييرهما أثناء تشغيل الصوت إلى مقاطعة التشغيل.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>فتح لوحة تحكم VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>افتح إعدادًا كاملًا محفوظًا (‎.scall) لـ Studio وEQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>فتح الكل</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>فتح تدفق الصوت</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>فتح تدفق الالتقاط للكابل الافتراضي</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>فتح نقطة نهاية التسجيل للكابل الافتراضي</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>فتح نقطة النهاية</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>فتح واجهة مستوى صوت نقطة النهاية</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>فتح واجهة قراءة الميكروفون</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>فتح تنزيلات الإصدارات</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>فتح نقطة نهاية مكبرات الصوت</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>فتح تدفق تشغيل مكبرات الصوت</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>فتح واجهة كتابة صوت الاختبار</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>فتح الاستجابة المقدّرة والتصحيح في المحرر. لن يُحفظ أو يُطبّق شيء بعد.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>فتح مجلد التحديث</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>جارٍ فتح إعداد %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>برتقالي</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>مكبر صوت للاستخدام الخارجي</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>المخرج موجود بالفعل؛ اختر اسم ملف جديدًا</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>جهاز الإخراج</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>جهاز الإخراج لم يعد متاحًا</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>الإخراج يتجاوز حد RIFF/WAVE البالغ 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>كسب الخرج</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>المخرج لا يتضمن قنوات للتحكم في مستوى الصوت</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>الإخراج والتخزين المؤقت والمظهر واللغة وبدء التشغيل والتحديثات</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>المخرج العام</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>أزرق فاتح</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>أخضر فاتح</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>لوحة الألوان</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>مكبر صوت لوحي</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>ورق</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>الدّليل الأمّ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>لصق</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>القمة</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>الذروة قبل القص: %1؛ العينات المقصوصة: %2؛ العينات غير الصالحة: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>سقف الذروة</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>الاحتفاظ بالقمم</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>علامات القمم</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>مرشح ذروة</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>مرشح جرسي</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>فوسفوري</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>بيانو</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>وردي</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>ضجيج وردي</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>تدعم تدفقات PipeWire في الوقت الفعلي ما يصل إلى 64 قناة؛ استخدم التصيير غير الفوري للتخطيطات الأكبر</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>فشل تدفق PipeWire</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>تشغيل صوت اختبار منخفض المستوى ومعاينة التغييرات المقترحة لمعادل صوت التشغيل</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>التشغيل</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>مراقبة التشغيل</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>مصدر التشغيل</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>جهاز مصدر التشغيل</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>تشغيل مسح ترددي لوغاريتمي من 20 Hz إلى 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>جارٍ تشغيل الضجيج البني لنحو %1 ثانية</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>جارٍ تشغيل الضجيج الوردي لنحو %1 ثانية</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>يجري تشغيل صوت اختبار منخفض المستوى. أوقفه إذا كان مزعجًا.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>جارٍ تشغيل الضجيج الأبيض لنحو %1 ثانية</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>وصّل الميكروفون لاختيار ملف تعريف له</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>برقوقي</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>بودكاست</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>بوب</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>مكبر صوت محمول لنظام مخاطبة الجمهور</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>الكسب اللاحق</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>الكسب اللاحق بعد المعادلة</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>يجب أن يكون كسب الخرج عددًا منتهيًا وبين -84 و+24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>قيمة الكسب اللاحق بالديسيبل</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>الحضور</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>تردد الحضور</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>اسم الإعداد المسبق:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>منع تغيير الإعدادات المسبقة ونطاقات المعادل والكسب اللاحق والتوازن</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>معاينة</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>المعاينة مؤقتة. إغلاق المحرر يعيد التصحيح السابق.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>ملف التعريف</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>تفاصيل ملف التعريف</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>يتجاوز ملف التعريف الحد البالغ 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>تتجاوز مكتبة ملفات التعريف 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>البيانات الوصفية لملف التعريف طويلة جدًا.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>يجب أن يكون ملف التعريف قابلًا للقراءة وأصغر من 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>تُطبَّق الملفات التعريفية فور اختيارها.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>تتطلب ملفات التعريف 1–32 مرشح تصحيح.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>مصادر القياسات المنشورة: &lt;a href="https://www.spinorama.org/"&gt;قياسات مكبرات الصوت / المعادلة&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;معايرة Dayton حسب الرقم التسلسلي&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;معايرة miniDSP حسب الرقم التسلسلي&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;رسوم استجابة ميكروفونات Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;رسم استجابة AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;قياسات مضخمات الصوت&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>تتطلب ملفات التعريف المنشورة مصدر قياس عبر HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>تعذر التحقق من الإصدارات المنشورة. استخدم فتح تنزيلات الإصدارات؛ لا يزال اكتشاف برامج التثبيت المنزلة محليًا متاحًا.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>الاستجابة المنشورة ومنحنيات التصحيح القابلة للتحرير</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>يتوفر التحديث المنشور %1. افتح تنزيلات الإصدارات، ثم ثبّته فوق هذا الإصدار وأعد فتح التطبيق.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>التحديث المنشور %1 متاح. استخدم تثبيت التحديث لتنزيله والتحقق منه وتثبيته.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>جهير قوي</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>بنفسجي</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>مسح لوغاريتمي منخفض الصوت</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>إنهاء</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>اخرج من %1 قبل إلغاء تثبيته.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>اخرج من %1 قبل التحديث. إغلاق النافذة يُبقي التطبيق قيد التشغيل. لا حاجة إلى إلغاء تثبيته.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>إنهاء SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>أغلق جميع تطبيقات SoundCurrent قيد التشغيل قبل تغيير برنامج التشغيل المشترك. تحتفظ إزالة أحد التطبيقين ببرنامج التشغيل إذا كان التطبيق الآخر لا يزال يستخدمه.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>أغلق جميع المعادلات الصوتية قيد التشغيل قبل تثبيت برنامج التشغيل. عند إزالة آخر تطبيق من SoundCurrent، يتيح برنامج إلغاء التثبيت إزالة VB-CABLE. قد تحتاج برامج أخرى إلى الكبل أيضًا. كبلات A/B الإضافية غير مرفقة.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>إنهاء التطبيق</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>أغلق تطبيقات SoundCurrent قيد التشغيل وانتظر حتى يكتمل استرداد الصوت قبل تغيير برنامج تشغيل الصوت المشترك.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>قبل تغيير VB-CABLE، أغلق ما يلي: %1.</translation>
    </message>
    <message>
      <source>R</source>
      <translation>R</translation>
    </message>
    <message>
      <source>R&amp;B</source>
      <translation>آر أند بي</translation>
    </message>
    <message>
      <source>Read audio endpoint</source>
      <translation>قراءة نقطة نهاية الصوت</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>قراءة معرّف نقطة نهاية الصوت</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>قراءة اسم نقطة نهاية الصوت</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>قراءة خصائص نقطة نهاية الصوت</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>قراءة صوت الكابل الافتراضي</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>جلب واجهة الالتقاط للكابل الافتراضي</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>قراءة تخطيط قنوات الكابل الافتراضي</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>قراءة حجم حزمة الكابل الافتراضي</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>قراءة قناع مكبرات الصوت للكابل الافتراضي</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>قراءة معرّف الخرج الافتراضي</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>قراءة نقطة نهاية الخرج الافتراضية</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>قراءة تنسيق مزج الميكروفون</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>قراءة حجم حزمة الميكروفون</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>قراءة عينات الميكروفون</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>قراءة حجم الحزمة التالية للكابل الافتراضي</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>قراءة حزمة الميكروفون التالية</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>قراءة مستوى امتلاء مخزن الخرج المؤقت</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>قراءة مستوى الخرج</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>قراءة حالة كتم صوت الخرج</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>قراءة مستوى مكبرات الصوت</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>قراءة تنسيق مزج مكبرات الصوت</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>قراءة حالة كتم مكبرات الصوت</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>جلب واجهة تشغيل مكبرات الصوت</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>قراءة مستوى صوت مكبرات الصوت</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>قراءة عدد إطارات صوت الاختبار في المخزن المؤقت</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>قراءة تنسيق مزج الخرج الافتراضي</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>خلفي يسار</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>خلفي يمين</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>الأماكن الحديثة</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>أحمر</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>إعادة</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>إعادة آخر تغيير لمعادل الصوت تم التراجع عنه</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>إعادة آخر تغيير تم التراجع عنه في الصفحة المحددة (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>تشمل المقارنات المرجعية مصدر الصوت والغرفة والميكروفون المرجعي. وهي ليست قياسًا معزولًا أو معتمدًا للميكروفون.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>تحديث التطبيقات</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>تحديث الأجهزة</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>تشمل القياسات النسبية استجابة مكبر الصوت والغرفة والميكروفون. تقتصر التغييرات المقترحة على 3 dB لكل تردد مقاس.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>تحرير حزمة صوت الكابل الافتراضي</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>تحرير حزمة الميكروفون</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>تحرير المخزن المؤقت لمكبرات الصوت</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>تحرير المخزن المؤقت لتشغيل صوت الاختبار</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>تذكيري عند توفر تحديثات أو الحاجة إلى إعادة التشغيل</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>إزالة VB-CABLE؟</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>إزالة النقطة</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>إزالة المحدد</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>إزالة المسار المحدد</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>هل تريد إزالة برنامج تشغيل VB-CABLE المشترك أيضًا؟ قد يحتاج إليه مستخدمون آخرون أو تطبيقات تسجيل أو أدوات صوتية. أكّد لفتح برنامج الإزالة الرسمي، ثم انقر على Remove Driver. ارفض للاحتفاظ بالكابل وإلغاء تثبيت SoundCurrent فقط.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>أعد التّسمية</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>تصيير ملف صوتي…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>أُلغي التصيير؛ لم يتم نشر أي ملف إخراج</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>التصيير: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>تم التصيير: القنوات %1 -&gt; %2، الإطارات %3 عند %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>القنوات المصيّرة: %1. العينات التي تعرضت لقص القمم: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>جارٍ التصيير…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>إصلاح تثبيت VB-CABLE غير المكتمل</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>إعادة الضبط</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>إعادة تعيين لون التمييز</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>إعادة تعيين الكل</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>هل تريد إعادة تعيين جميع إعدادات التطبيق والخروج؟ سيتم الاحتفاظ بملفات تعريف المعدات المخصصة والملفات المحفوظة. لا يمكن التراجع عن ذلك.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>إعادة ضبط جميع المسارات</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>إعادة ضبط التحسينات</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>إعادة ضبط النبرة الصوتية للميكروفون</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>إعادة الضبط إلى استجابة مسطحة</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>بيانات الاستجابة (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>تتجاوز الاستجابة 4096 نقطة.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>يجب أن تكون ترددات الاستجابة متزايدة، مع قيم محدودة ومنتهية.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>لا تتضمن الاستجابة نطاقًا صوتيًا قابلًا للاستخدام.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>استيراد الاستجابة</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>تتطلب الاستجابة 2–4096 نقطة مقاسة.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>أعد تشغيل Windows قبل استخدام VB-CABLE. اكتمل إعداد الصوت، لكن برنامج التشغيل وإعداداته يتطلبان إعادة تشغيل النظام.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>أعد تشغيل Windows قبل استخدام معادل الصوت أو إعدادات VB-CABLE. تتطلب تغييرات برنامج تشغيل الصوت إعادة تشغيل النظام.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>أعد التشغيل الآن باللغة والتنسيقات المحددة. يتوقف الصوت لفترة وجيزة أثناء إعادة تشغيل التطبيق.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>استعادة الإعدادات الافتراضية</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>استعادة إعداد معادل الصوت الذي تراجعت عنه (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>استعادة إعداد معادل الصوت السابق (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>إعادة المحاولة</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>ارتداد صوتي</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>تخميد الصدى</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>زمن اضمحلال الصدى</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>إعدادات الارتداد الصوتي خارج النطاق المدعوم</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>مزج إشارة الارتداد الصوتي المعالجة</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>النسبة المئوية لإشارة الارتداد الصوتي المعالجة في المزيج</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>مزج إشارة الارتداد الصوتي المعالجة · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>مراجعة ملف التعريف التقديري</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>صدى إيقاعي</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>يمين</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>لغة اختبار من اليمين إلى اليسار</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>روك</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>صدى الغرفة</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>وردي</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>يجب أن يكون كسب المسار بين -120 و+12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>مسارات إلى قناة الإخراج المحددة</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>مريمية</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>رملي</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>حفظ</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>حفظ الكل</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>حفظ إعداد مسبق لمعادل الصوت</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>حفظ إعداد Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>حفظ الكل باسم…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>احفظ كَ‍</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>حفظ نسخة</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>حفظ الصورة</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>حفظ ملف التعريف المعدّل؟</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>حفظ الإعداد المسبق</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>حفظ ملف التعريف</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>حفظ ملف تعريف استجابة النظام</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>احفظ عملك واخرج من التطبيق قيد التشغيل قبل المتابعة. إغلاق نافذته يُبقيه قيد التشغيل في الخلفية.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>تم حفظ الإعداد المسبق «%1».</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>سرعة التمرير</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>البحث حسب العلامة التجارية أو العائلة أو الطراز أو ظروف القياس</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>كابل افتراضي ثانٍ لمعادلة صوت الميكروفون</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>حدد مرشحًا لتحديثه، أو أزل مرشحات قبل إضافة المزيد</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>تحديد الكل</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>تحديد النطاق %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>اختر من استجابة واحدة إلى ثماني استجابات معروفة للمكونات.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>حدد هذا النطاق لتحرير التردد والكسب وQ</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>جهاز الصوت المحدد غير متاح</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>النطاق المحدد</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>معامل جودة مرشح النطاق المحدد Q</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>تردد النطاق المحدد</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>كسب النطاق المحدد</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>القناة المحددة</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>مرشحات معادل الصوت للقناة المحددة</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>جهاز الإخراج المحدد لم يعد متاحًا</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>تم فصل المخرج المحدد. تم التحويل إلى اختيار المخرج تلقائيًا.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>مكبرات الصوت المحددة غير متصلة</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>نغمات منفصلة منخفضة الصوت</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>ضبط مستوى مكبرات الصوت على الحد الأقصى للمعادل</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>ضبط مستوى الخرج</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>ضبط حالة كتم صوت الخرج</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>تعيين المسار</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>إعداد %1 لاستخدامه مع %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>جارٍ إعداد برنامج التشغيل المشترك %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>الإعدادات</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>الإعدادات &amp;&amp; المعايرة</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>تمت إعادة تعيين الإعدادات.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>تعذر قراءة الإعداد، أو يتجاوز حجمه 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>تعذّر على برنامج التثبيت التحقق من برنامج التشغيل. يمكنك المحاولة مجددًا باستخدام %1 في التطبيق أو قائمة ابدأ.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>يفتح برنامج الإعداد برنامج التثبيت الموقّع من VB-Audio. انقر على Install Driver، ثم أعد تشغيل Windows قبل استخدام المعادل أو إعدادات VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>يتجاوز مجموع مرشحات معادل الصوت المشترك ومعادل القناة 96 مرشحاً؛ أزل بعض مرشحات القناة</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>لم تكتمل إزالة برنامج تشغيل الصوت المشترك. أُبقي هذا التطبيق لتتمكن من إعادة المحاولة. اخرج من جميع تطبيقات SoundCurrent قيد التشغيل، ثم أعد محاولة إلغاء التثبيت.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>اختصار</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>تحدّث الفواصل الأقصر المستويات بوتيرة أعلى وتستهلك مزيدًا من المعالج؛ قد يحد تدفق الصوت من معدل التحديث الفعلي</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>إظهار منحنى استجابة EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>عرض خط تثبيت قمة يتراجع على مؤشر مستوى كل تردد</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>إظهار عناصر التحكم المتقدمة</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>إظهار الأوتار</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>إظهار تاريخ التعديل</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>إظهار الأوامر السابقة</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>أظهر الملفّات المخفيّة</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>إظهار مزيد من الأوامر</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>إظهار ما يتم تشغيله</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>إظهار علامات القمم على مؤشرات مستويات الترددات</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>إظهار النغمات الهادئة</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>اعرض ملفات التعريف المخصصة المحفوظة فقط.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>إظهار الحجم</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>إظهار النوع</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>جانبي يسار</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>جانبي يمين</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>الشّريط الجانبيّ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>الحجم</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>تحديد حجم المخزن المؤقت للالتقاط</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>تحديد حجم المخزن المؤقت للخرج</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>تحديد حجم المخزن المؤقت لتشغيل صوت الاختبار</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>سماء</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>صدى قصير متأخر</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>أردوازي</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>مكبرات صوت صغيرة</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>غرفة صغيرة</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>تقلل المخازن الأصغر التأخير ولكن قد تسبب طقطقة. يحافظ الوضع التلقائي على إعدادات Linux الافتراضية ويطلب 40 مللي ثانية في Windows. قد تعدّل الأجهزة الطلب. يعيد زر تطبيق تشغيل الصوت النشط لفترة وجيزة.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>ترددات عالية ناعمة</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>استماع منفرد</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>تحسينات الصوت</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio موجود بالفعل. إذا ظل إعداد برنامج التشغيل مفعّلًا، فسيسجّل برنامج التثبيت هذا التطبيق ويبقي برنامج التشغيل المشترك متاحًا لتطبيق SoundCurrent الآخر.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio جاهز. افتح التطبيق واختر مكبرات الصوت أو سماعات الرأس.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>يوفر SoundCurrent Audio مسار الميكروفون الخاص به عند تثبيته. مع VB-CABLE، تتطلب معادلة صوت الميكروفون ومكبرات الصوت في الوقت نفسه كابلًا ثانيًا مثبتًا بشكل منفصل (A أو B). اختر ذلك الكابل في تطبيقات التسجيل. يفضّل الوضع التلقائي مسار SoundCurrent عند توفره.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>يوجّه SoundCurrent Audio تشغيل الصوت عبر التطبيق. اختر مكبرات الصوت أو سماعات الرأس الفعلية داخل التطبيق. تبقى برامج تشغيل أجهزتها محفوظة.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>يعالج SoundCurrent EQ صوت التشغيل بالفعل. أنهِه قبل تفعيل SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>مصيّر SoundCurrent Studio دون اتصال (لا يتطلب جهاز صوت)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>إعداد SoundCurrent الكامل (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>يحتاج SoundCurrent إلى نقطة نهاية صوتية افتراضية لتوجيه التشغيل، ولا يقوم بتثبيت أي منها. ثبّت برنامج تشغيل صوت افتراضي من موقع الشركة المصنّعة له، ثم أعد تشغيل Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>قياس SoundCurrent بمسح ترددي أو نغمات؛ بالنسبة إلى الوسيط؛ تم تجاوز معادل الميكروفون. قد يتضمن معادل التشغيل.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>شريط صوت</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>المصدر</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>المصدر: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>مكبر الصوت</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>معايرة مكبر الصوت &amp;&amp; الغرفة</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>فحص مكبر الصوت والغرفة</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>قياس مكبر الصوت والغرفة</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>مرشح مكبر الصوت خارج الحدود التحفظية</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>الشركة المصنعة لمكبر الصوت</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>قناع قنوات مكبّرات الصوت لا يطابق عدد القنوات</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>ملف تعريف طراز مكبر الصوت</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>تفاصيل ملف تعريف مكبر الصوت</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>مورد ملف تعريف مكبر الصوت مفقود</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>نوع مكبر الصوت</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>تصحيح طراز مكبر الصوت/المضخم</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>مخطط طيفي زمني</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>الطيف</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: كسب التصحيح محدود بـ %1 وQ بـ %2. تُحذف التعزيزات دون %3. يُضاف إعداد الاستماع المسبق بشكل منفصل.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>بدء التقاط صوت الكابل الافتراضي</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>بدء التسجيل من الميكروفون</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>ابدأ بمستوى منخفض. ارفعه فقط إذا لم يلتقط الميكروفون النغمات.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>بدء خرج مكبرات الصوت</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>بدء تشغيل صوت الاختبار</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>البدء عند تسجيل دخولي</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>بدء التشغيل</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>فولاذي</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>خفض القيمة</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>زيادة القيمة</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>مجسم</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>عرض الستيريو</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>حجري</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>أوقف معايرة الميكروفون قبل تغيير برنامج تشغيل الصوت.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>إيقاف النغمات</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>عدد قنوات Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>مستويات إخراج قنوات Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>قنوات Studio &amp;&amp; المؤثرات</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>إعداد مسبق لمؤثرات Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>يحتوي ملف إعدادات Studio على حقل منطقي غير صالح</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>يحتوي ملف إعدادات Studio على حقل رقمي غير صالح</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>القناة المحددة في Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>إعدادات Studio جاهزة. فعّل التشغيل في علامة تبويب المعادل.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>إعداد Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>تم تحميل إعداد Studio للمراجعة دون اتصال. ألغِ تحديد التحرير دون اتصال لاستخدامه مباشرةً.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>تم حفظ إعداد Studio.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>طرح الاستجابات المقاسة المعروفة من استجابة السلسلة ثم مراجعة التصحيح المقدّر.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>تم تطبيق المعادلة المقترحة. استخدم حفظ الإعداد المسبق للاحتفاظ بها.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>التغييرات المقترحة لمعادل صوت التشغيل</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>مكبر صوت محيطي</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>لون تمييز النظام</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>تم فتح محرر ملف تعريف استجابة النظام. تتوفر ملفات التعريف المحفوظة في مكتبة المعدات.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>مستوى صوت النظام</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>حوار تلفزيوني</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>يجب أن تكون مدة تلاشي المؤثرات بين 0 و30 ثانية</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>أزرق مخضر</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>اختبار مؤشرات القنوات بإشارة مولدة صامتة</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>مستوى الاختبار</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>مستوى الاختبار خارج النطاق المسموح</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>وضع الاختبار</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>هذا الموضع قريب جدًا من نطاق موجود. اسحب ذلك النطاق بدلاً من ذلك.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>حزمة VB-CABLE مفقودة. أصلح تثبيت SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>توقف معالج الصوت بشكل غير متوقع.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>مساعد التحقق من جاهزية الصوت مفقود. أصلح تثبيت SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>تستوعب المكتبة المخصصة حتى 256 ملف تعريف.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>تغيّر المثبّت الذي تم تنزيله بعد التحقق منه. لم يُثبَّت أي شيء.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>المثبّت الذي تم تنزيله لا يطابق المجموع الاختباري المنشور مع الإصدار وقد حُذف. لم يُثبَّت أي شيء.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>المثبّت الذي تم تنزيله يحمل توقيعًا رقميًا غير صالح وقد حُذف. لم يُثبَّت أي شيء.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>مدير برامج التشغيل غير موقّع. ثبّت إصدارًا موقّعًا من SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>حزمة برنامج التشغيل غير مكتملة أو يتعذر على Windows التحقق من توقيعها.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>يحتوي معادل الصوت بالفعل على أكبر عدد من النطاقات (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>تمت إزالة تثبيت VB-CABLE غير المكتمل. أعد تشغيل Windows، وافتح %1 مرة أخرى، وانقر على Install Driver، ثم أعد التشغيل مرة أخرى.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>تعذّر تشغيل المثبّت. افتح مجلد التحديثات وشغّله بعد الإنهاء.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>أداة الإعداد المساعدة التي تحافظ على توجيه الصوت مفقودة.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>مدير برامج التشغيل المشترك مفقود. أصلح تثبيت التطبيق.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>تعذّر حفظ التحديث في مجلد التحديثات. لم يُثبَّت أي شيء.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>تعذّر التحقق من التحديث لأن المجموع الاختباري المنشور مفقود. لم يُثبَّت أي شيء.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>لم يكتمل تنزيل التحديث. لم يُثبَّت أي شيء.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>كانت استجابة التحديث غير صالحة. لم يتم فتح أي برنامج تثبيت.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>توقيع إصدار التحديث مفقود أو غير صالح. لم يُثبَّت أي شيء.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>السمة</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>الافتراضي للسمة</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>يتضمن تخطيط Studio هذا قنوات أكثر من جهاز الإخراج. استخدم التحرير دون اتصال أو اختر جهازًا متوافقًا.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>يستورد هذا الاستجابة المقاسة، وليس قيم كسب المعادلة المعكوسة مسبقًا. تأكد من نوع المعدات. يحتاج مستوى ضغط الصوت المطلق SPL إلى تطبيع قبل الاستيراد.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>هذه استجابة متبقية تقديرية وليست قياسًا معتمدًا للمعدات. تبقى تأثيرات الغرفة والميكروفون والملابس والموضع أو الواجهة غير المعروفة مشمولة. قد لا تطابق المنحنيات المنشورة إعدادك. لا تصحح الإلغاءات العميقة أو الترددات غير المقاسة.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>تم تغيير ملف التعريف هذا. هل تريد حفظ نسخة مخصصة قبل المغادرة؟</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>انتهت مهلة انتظار مخرج معادل الصوت: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>وصل صوت اختبار ضعيف جدًا إلى الميكروفون. قرّبه أو ارفع مستوى الاختبار قليلًا.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>عدد كبير جداً من المرشحات في قناة Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>عدد كبير جداً من التوصيلات الصوتية في Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>مكبر صوت لنظام مخاطبة الجمهور في الجولات</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>علامات العبور</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>تغطية الترجمة: %1 من %2 رسالة. تستخدم الترجمات المفقودة الإنجليزية. حزم اللغات غير متحقق منها وتنتظر مراجعة متحدثين أصليين.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>تفاصيل الترددات العالية</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>ضبط الكسب</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>ضبط الكسب · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>ملف WAVE غير مكتمل</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>ترويسة كتلة البيانات غير مكتملة</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>بنية تنسيق WAVE القابل للتوسيع غير مكتملة</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>ضابط النغمات</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>إيقاف معادل الصوت</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>تشغيل معادل الصوت</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>حوّل بيانات الاستجابة المقاسة إلى منحنى تصحيح.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>شغّل المعادل أو معادل الميكروفون قبل المعاينة.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>أوقف التشغيل قبل تطبيق تخطيط قنوات جديد للمعالجة في الوقت الفعلي</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>النوع</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>يوكليلي</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>معدات غير مصنفة</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>تراجع</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>التراجع عن آخر تغيير لمعادل الصوت</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>التراجع عن آخر تغيير في الصفحة المحددة (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>إلغاء التثبيت</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>غير معروف</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>تطبيق غير معروف</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>خيار غير معروف: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>فتح قفل معادل الصوت</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>افتح قفل عناصر التحكم وأكمل القياس قبل تحرير ملفات التعريف.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>إلغاء كتم مكبرات الصوت للمعادل</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>تنسيق ملف إعدادات Studio غير مدعوم</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>معدل أخذ العينات أو عدد القنوات في WAVE غير مدعوم</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>عدد قنوات الكابل غير مدعوم</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>مخطط ملف تعريف المعدات غير مدعوم (المتوقع 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>مخطط ملف المعدات غير مدعوم (المتوقع 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>نوع فرعي غير مدعوم لتنسيق WAVE القابل للتوسيع</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>نوع المرشح غير مدعوم.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>تخطيط قنوات الميكروفون غير مدعوم</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>تنسيق التسجيل غير مدعوم</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>تخطيط قنوات مكبرات الصوت أو معدل أخذ العينات غير مدعوم</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>تنسيق عينات مزج مكبرات الصوت غير مدعوم</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>مخطط ملف تعريف مكبر الصوت غير مدعوم</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>تحديث</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>تم تنزيل التحديث %1 والتحقق منه: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>تم تنزيل التحديث %1: %2. أنهِ التطبيق، وثبّته فوق التطبيق الحالي، ثم أعد فتحه.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>التحديث %1 موقّع بمفتاح إصدار SoundCurrent ويطابق مجاميعه الاختبارية المنشورة.

سيتم إغلاق %2 وسيفتح المثبّت. هل تريد التثبيت الآن؟</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>مجلد تنزيل التحديثات</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>تحديث المحدد</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>الاستخدام: %1 [الخيارات]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>استخدم غرفة هادئة. يقيس مكبرات الصوت والغرفة والميكروفون معًا؛ تتضمن النتائج استجابة الميكروفون.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>استخدم قياسًا مستوردًا للسلسلة الكاملة. اختر فقط الاستجابات المقاسة لمكونات تلك السلسلة. لا تُطرح مرشحات التصحيح مطلقًا.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>استخدام لغة النظام</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>استخدام الإعدادات الإقليمية للنظام</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>استخدم ملف التعريف المحدد لهذا الجهاز.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>للاستخدام دون برنامج تشغيل صوت افتراضي: اختر مخرجًا احتياطيًا غير موصول به شيء ومضبوطًا على 48 kHz. أي جهاز يوصل به سيشغّل الصوت غير المعالَج أيضًا.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>استجابة ترددية نسبية استوردها المستخدم؛ حدد اتجاه الميكروفون / رقمه التسلسلي أو ظروف قياس مكبر الصوت قبل الاستخدام.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>ملف تعريف أنشأه المستخدم</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE مسجّل كبرنامج تشغيل، لكن لا توجد نقاط نهاية صوتية قابلة للاستخدام. يتيح برنامج الإعداد الإصلاح: أزل برنامج التشغيل، ثم أعد تشغيل الكمبيوتر، وأعد تثبيته، ثم أعد تشغيل الكمبيوتر مرة أخرى.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE مثبت بالفعل. إذا تم تثبيته أو تحديثه للتو، فأعد تشغيل Windows قبل استخدام المعادل أو إعدادات VB-CABLE. وإلا فاختر مكبرات الصوت في SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE موجود بالفعل وسيُستخدم مجددًا. يعيد SoundCurrent إخراج الصوت المعتاد عند تعطيله أو عند استخدام %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE غير مثبت. افتح "%1"، ثم أعد تشغيل Windows قبل فتح إعدادات الكابل.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE غير موجود. أعد تشغيل Windows إذا طُلب منك ذلك، ثم أعد محاولة إعداد الصوت.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE لا يزال موجودًا. إذا طلبت عملية الإزالة إعادة تشغيل، فأعد تشغيل Windows وحاول إلغاء تثبيت SoundCurrent مرة أخرى؛ وإلا فأكمل Remove Driver في برنامج الإعداد الرسمي.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>المجموع الاختباري لحزمة VB-CABLE غير مطابق. أصلح التثبيت.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>لم تكتمل إزالة VB-CABLE. أُبقي هذا التطبيق لتتمكن من إعادة المحاولة.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>يوجّه VB-CABLE التشغيل عبر التطبيق. اختر مكبرات الصوت داخل SoundCurrent. VB-CABLE برنامج من VB-Audio تدعمه التبرعات: https://vb-cable.com — التبرعات مرحّب بها.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>إعدادات VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>تعذر فتح إعدادات VB-CABLE. أعد تشغيل Windows إذا تم تثبيت برنامج التشغيل أو تحديثه للتو، ثم حاول مرة أخرى.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>اكتمل إعداد VB-CABLE. أعد تشغيل Windows الآن قبل استخدام المعادل أو إعدادات VB-CABLE. تم الاحتفاظ بأجهزة الصوت الافتراضية السابقة حيث كانت لا تزال متاحة.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>يتطلب إعداد VB-CABLE إعادة تشغيل Windows. أعد التشغيل قبل استخدام معادل الصوت أو فتح إعدادات VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>تم إلغاء إعداد VB-CABLE أو لم يكتمل (الرمز %1). بقي SoundCurrent مثبتًا لإعادة المحاولة.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>ما زالت VB-CABLE تفتقر إلى أجهزة تشغيل أو تسجيل قابلة للاستخدام. أكمل Remove Driver في برنامج التثبيت الرسمي، وأعد تشغيل Windows، ثم افتح %1 مجددًا لإعادة تثبيت برنامج التشغيل. يجب تمكين CABLE Input وCABLE Output في إعدادات الصوت في Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>إعداد مستوى الصوت في VB-CABLE غير مكتمل (الرمز %1). يظل SoundCurrent مثبتًا. افتح إعداد برنامج تشغيل الصوت بموافقة المسؤول، ثم أعد تشغيل Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>تم الاحتفاظ بـ VB-CABLE لأن تطبيق SoundCurrent الآخر مثبت. أزله مع التطبيق الأخير إذا لم يكن أي برنامج آخر بحاجة إليه.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>راسم المتجهات</translation>
    </message>
    <message>
      <source>View</source>
      <translation>العرض</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>فيولا</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>كمان</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>يتطلب الخرج الافتراضي تخطيط قنوات مدعومًا بتردد 48 kHz وتنسيق الفاصلة العائمة</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>تركيز على الصوت البشري</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>صوت</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>صوت WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>إخراج WAVE يتجاوز طوله المُعلن</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>بانتظار ميكروفون.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>دافئ</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>قاعة دافئة</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>الدفء</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>شكل الموجة</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>الجهاز الذي يرسل إليه Windows الصوت للمعالجة: SoundCurrent Audio أو برنامج تشغيل صوت افتراضي آخر. يجب أن يعمل بتردد 48 kHz ويُخفى من قائمة الإخراج أثناء تحديده.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>ضجيج أبيض</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>نظام الاستماع بالكامل</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>العرض</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM لصوت Windows غير متاح</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>تعذّر على Windows التحقق من توقيع ملف VB-Audio التنفيذي.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>يحتوي Windows على سجل لبرنامج تشغيل VB-CABLE، لكن لا توجد نقاط نهاية قابلة للاستخدام للكبل. تحقق أولًا من تمكين CABLE Input وCABLE Output في إعدادات الصوت في Windows. لإعادة التثبيت: انقر على Remove Driver في برنامج الإعداد الرسمي الذي سيفتح بعد ذلك، وأعد تشغيل Windows، ثم افتح %1 في التطبيق مجددًا وانقر على Install Driver. أعد التشغيل مرة أخرى قبل تشغيل الصوت عبر SoundCurrent. إزالة هذا الكبل المشترك تؤثر في التطبيقات الأخرى التي تستخدمه.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>يوجد سجل لبرنامج تشغيل VB-CABLE في Windows، لكن نقطة التشغيل أو التسجيل غير متاحة. إذا كنت قد أعدت التشغيل بالفعل، فافتح %1 للإصلاح. فعّل CABLE Input وCABLE Output في إعدادات الصوت في Windows إذا كانا معطّلين.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>سيطلب Windows موافقة المسؤول لتشغيل مدير برامج التشغيل الموقّع. سيخبرك برنامج التثبيت إذا كانت إعادة التشغيل مطلوبة.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>نبيذي</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>الكتابة في المخزن المؤقت لمكبرات الصوت</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>كتابة صوت الاختبار للتشغيل</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>عدد غير صحيح من الحقول المفصولة بنقطتين رأسيتين</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>نعم</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>نعم للكل</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>تُوقف القيمة الصفرية كل مؤثر. تُطبّق مؤثرات الاستماع هذه على تشغيل مكبرات الصوت، وليس على تصحيح الميكروفون.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>إضافة 0-30 ثانية لتصيير تلاشي المؤثرات</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>تجاوز EQ والمؤثرات والكسب والكتم</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>تعطيل هامش مستوى EQ التلقائي</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>كسب صريح للمصفوفة؛ أي مسار يزيل المسارات الافتراضية</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>لغة الواجهة؛ تستخدم رموز اللغات غير المدعومة الإنجليزية</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>مرشح تمرير مرتفع اختياري للقناة</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>مرشح تمرير منخفض اختياري للقناة (مثل LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>ضبط مستوى قناة الإخراج، من -60 إلى +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>الكسب العام بعد المعالجة، من -84 إلى +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ بمرشح جرسي لقناة إخراج واحدة؛ كرر حسب الحاجة</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>نسبة الإشارة المعالجة 0-1 (تفعّل التأخير)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>نسبة الإشارة المعالجة 0-1 (تفعّل الارتداد الصوتي)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>