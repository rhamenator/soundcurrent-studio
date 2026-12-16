<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="he" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (נבחר כעת)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (הדגם המקורי; לא SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (הבחירה שוחזרה)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [מותאם אישית]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> ו</translation>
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
      <translation> · מונו</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · לא זוהה מיקרופון USB</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · סטריאו</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

פרטים טכניים:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
ספרייה לא נמצאה.
אנא ודא כי ניתן שם ספרייה מדויק.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
הקובץ לא נמצא.
אנא ודא כי שם הקובץ הנכון הוזן.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
האפליקציה נשארת פתוחה; ההגדרות שלך נשמרו.</translation>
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
לייבא לספרייה שלך?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: נמדד %2%3 dB; מוצע %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: אות %2, רקע %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: חלש מדי למדידה</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>‏%1 כבר קיים.
האם ברצונך להחליף אותו?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 נותק. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>הפעולה נכשלה: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 כבר פועל או שנעילת המופע שלו אינה זמינה</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 פועל. יש לסגור אותו לפני השימוש ב-SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>ההתקנה של %1 לא הושלמה. האפליקציה %2 עצמה מותקנת. יש להשתמש ב־%3 בתפריט התחל כדי לנסות שוב; הסיבה מופיעה בפרטי ההתקנה.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>ההתקנה של %1 לא הושלמה. יש לנסות שוב באמצעות קיצור הדרך בתפריט התחל.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>%1 מוגן בפני כתיבה.
האם ברצונך למחוק אותו בכל זאת?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 שניות (ברירת מחדל: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (ברירת מחדל: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (ברירת מחדל: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (ברירת מחדל: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 ערוצי פלט (ברירת מחדל: מספר ערוצי הקלט)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 ערוצים</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>אי אפשר להחסיר רכיב פעמיים או מעצמו.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>נדרשת תגובה מדודה של השרשרת; אי אפשר להחסיר מסנני תיקון.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>נדרשת תגובה מדודה של הרכיב; אי אפשר להחסיר מסנני תיקון.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>נדרשת תיקיית זמן ריצה פרטית למשתמש</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>ביטול הפעולה</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>צבע הדגשה</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>אקוסטי</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>אקטיבי / פסיבי / לא ידוע</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>הוסף פרופיל JSON לספרייה השמורה.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>הוספת מסנן</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>הוסף נקודה</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>כוונון היציאה מ־-60 עד +12 dB לאחר האקולייזר. הגבר גבוה יותר עלול לגרום לקיטום.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>כוונון תחום צליל זה סביב פרופיל הקול הטבעי</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>אקולייזר מתכוונן לכל המערכת עם PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>מתקדם</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>פקדי שיפור מתקדמים</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>אוויריות</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>כל המותגים</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>כל הציוד</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>כל המשפחות</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>כל הקבצים (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>כל היצרנים</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>כל סוגי הרמקולים</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>כל תתי־הסוגים</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>לאפשר יציאה אמיתית כמקור ההשמעה</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>הסר גם את VB-CABLE (באמצעות כלי ההסרה הרשמי שלו; נדרשת הפעלה מחדש)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>ענבר</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>פרטי המגבר</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>מגבר</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>מגבר / רסיבר</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>פרופיל דגם המגבר</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>פרטי פרופיל המגבר</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>פרופילי מגברים דורשים מדידות חשמליות עם עומס רמקול, קלט והגדרות צליל ידועים. יש לייבא קובץ תיקון שנמדד; אין הסקת עקומות מגבר ממפרטים שיווקיים.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>משרעת</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>הותקן עדכון לאפליקציה. יש לבחור יציאה ולפתוח מחדש כדי לטעון אותו; סגירת חלון זה משאירה את הגרסה הישנה פועלת.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>ניתוח &amp;&amp; כיול</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>קצב דגימת הניתוח</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>יציאת SoundCurrent Studio אחרת כבר פועלת</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>אפליקציית SoundCurrent אחרת או התקנת מנהל התקן שמע פועלת. יש לסיים אותה לפני פתיחת אפליקציה זו.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>אקולייזר SoundCurrent אחר פועל. יש לצאת מ־EQ או מ־Studio לפני פתיחת האפליקציה השנייה.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>מסנן מיקרופון אחר של SoundCurrent פועל</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>קיים נתיב אקולייזר אחר: %1. יש לסיים אותו לפני השימוש ב־SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>מראה</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>מערבל יישומים</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>זרמי היישומים אינם זמינים. נדרשים שירות התאימות PulseAudio של PipeWire והכלי pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>זרמי יישומים בהתקן הפלט הנוכחי. פקדים אלה משנים את עוצמת הקול לכל יישום במערכת ההפעלה.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>עדכון האפליקציה</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>עדכוני האפליקציה</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>הוחל</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>החלה</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>להחיל תיקון למגבר?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>החלת השינויים</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>יש להחיל רק אם תנאים אלה תואמים למערכת שלך.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>החלת פרופיל</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>החלת הגדרות</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>החלת האקולייזר המוצע</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>האם אתה בטוח כי ברצונך למחוק את '%1'?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>מקשי החצים משנים את הנקודה שנבחרה; Delete מסיר אותה.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>גשר השמע לא הופעל</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>אגירת שמע</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>התקנת מנהל התקן שמע</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>הגדרת מנהל התקן השמע הושלמה. הפעילו מחדש את Windows לפני השימוש ב-SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>הגדרת מנהל התקן השמע לא הושלמה: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>שגיאת שמע: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>כלי עזר לשחזור שמע</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>לא ניתן להפעיל את תוכנית העזר לשחזור נתיב השמע. יש לתקן או להתקין מחדש את SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>הגדרת שמע</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>לא ניתן היה להשלים את הגדרת השמע</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>הגדרת השמע נכשלה. אם VB-CABLE הותקן זה עתה, יש להפעיל מחדש את Windows ולנסות שוב.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>רכיב הגדרת השמע חסר. יש לתקן או להתקין מחדש את SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>הגדרת השמע פועלת. העיבוד מושהה; האפליקציה נשארת פתוחה.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>מרווח עוצמה אוטומטי %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>אוטומטי</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>אוטומטי (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>אוטומטי (מעקב אחר מכשירים מחוברים)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>אוטומטי (מעקב אחר מיקרופונים מחוברים)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>מרווח עוצמה אוטומטי של האקולייזר</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>ניתוב שמע אוטומטי אינו זמין</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>טווח אוטומטי</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>עיצוב אוטומטי של צליל מיקרופון מחובר; לחיצה עוקפת את אקולייזר המיקרופון</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>ממוצע</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>ספקטרום ממוצע</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>אחורה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>צבע רקע</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>איזון</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>מיקום האיזון</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>מאוזן</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>הגבר תחום %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>תחומים</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>העמודות לצד המחוונים מציגות רמות משוערות לאחר האקולייזר. טקסט שיא אדום מזהיר מפני קיטום אפשרי.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>הגברת בס</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>הפחתת בס</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>הגברת בס</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>הגברת בס מוסיפה משקל לתדרים הנמוכים; נוכחות מוסיפה פירוט לתדרים הגבוהים; רוחב סטריאו מרחיב את התמונה הסטריאופונית; הדהוד חדר מוסיף החזרים מהחדר; דחיסה מאזנת את הרמות ומגבירה קטעים שקטים יותר מתחת לתקרת שיא. הם עלולים להעלות את רמת הפלט.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>תדר הבס</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>גיטרת בס</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>שחור</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>כחול</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>רמקול מדף</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>צליל קופסתי</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>מותג</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>נדרשים מותג, משפחה ודגם (עד 120 תווים לכל אחד).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>בהיר</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>חום</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>רעש חום</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>עיון בכל פרופילי הציוד / עורך</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>בורדו</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>עקיפת העיבוד של Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>חבילת הכבל חורגת מקיבולת מאגר הלכידה</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>נקודת קצה ההקלטה של הכבל הווירטואלי אינה תומכת בשמע סטריאו בנקודה צפה בקצב 48 kHz במצב משותף</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>אות בדיקת כיול</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>עוצמת צליל הכיול</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>הכיול פועל עם תצוגות הגרף. בחרו תצוגה שאינה הטיונר.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>ביטול</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>ביטול העיבוד לקובץ</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>לא ניתן להשיג את הגנת ההפעלה המשותפת של SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>לא ניתן לחבר זרמי PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>לא ניתן ליצור לולאת PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>לא ניתן ליצור זרמי PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>לא ניתן ליצור תיקיית פרופילי מגברים.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>לא ניתן ליצור את קובץ הפלט WAVE</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>לא ניתן ליצור תיקיית הכנה לפלט</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>לא ניתן ליצור תיקיית פרופילים.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>לא ניתן ליצור את הגנת ההפעלה המשותפת של SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>לא ניתן ליצור את תיקיית הגדרות המשתמש</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>לא ניתן להשלים את בדיקת האקולייזרים הפועלים; SoundCurrent לא יפעיל עיבוד.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>לא ניתן להשלים את שמירת פרופיל המגבר.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>לא ניתן להשלים את שמירת ספריית הפרופילים.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>לא ניתן להשלים את שמירת התצורה.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>לא ניתן לבדוק אקולייזרים פועלים; SoundCurrent לא יפעיל עיבוד.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>לא ניתן לפתוח את קובץ הקלט WAVE</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>לא ניתן להגן על תיקיית הפלט הזמנית</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>לא ניתן לפרסם את הפלט: %1; יש לבחור שם חדש במערכת קבצים התומכת בקישורים קשיחים</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>לא ניתן לקרוא את ספריית הפרופילים.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>לא ניתן לקרוא את הפרופיל, או שהקובץ גדול מ־1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>לא ניתן לקרוא את התגובה, או שהקובץ גדול מ־1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>לא ניתן לשמור את פרופיל המגבר.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>לא ניתן לשמור את ספריית הפרופילים.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>לא ניתן לשמור את הפרופיל.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>לא ניתן לשמור את התצורה</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>לא ניתן לעבור למיקום נתוני השמע WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>לא ניתן להתחיל מדידה: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>בתים שנקלטו: %1, בתי רעש: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>לכידת ייחוס</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>צ׳לו</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>מרכז</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>מרכז</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>רמקול מרכזי</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>שינוי נקודת קצה השמע המוגדרת כברירת מחדל</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>החלף למצב תצוגת פרטים</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>החלף למצב תצוגת רשימה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>השינויים מוחלים מיד</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>השינויים חלים מיד. כהה הוא המראה המקורי של SoundCurrent. ‏'לפי המערכת' עובר בין כהה לבהיר לפי הגדרת המערכת, ומשתמש בניגודיות גבוהה כשהיא מופעלת. כל צבע הדגשה מתאים לכל ערכת נושא, והוא מותאם לפי הצורך כדי שהטקסט יישאר קריא.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>ערוץ</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>ערוץ %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>מספר תצורות הערוצים אינו תואם למנוע</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>הגבר הערוץ בצעדים של חצי dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>מספור הערוצים מתחיל ב־1 וחייב להפנות לערוצים קיימים</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>מספור הערוצים מתחיל ב־1. קובצי פלט קיימים לעולם אינם נדרסים.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>מדי ערוצים</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>מערבל ערוצים</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>ערוצים</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>ערוצים וניתוב</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>בדיקת עדכונים</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>בדיקת %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>מתבצעת בדיקת עדכונים שפורסמו…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>בדיקת גרסאות שפורסמו ותוכנות התקנה שהורדו. אף עדכון אינו מותקן אוטומטית.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>בחר</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>יש לבחור שם שאינו שם של קביעה מוגדרת מראש מובנית.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>בחר מקור הפעלה</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>יש לבחור פעולה אחת בלבד להגדרת שמע.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>בחירת תיקיית עדכונים…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>כרומטי</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>מקטע הנתונים חורג מגבולות RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>רמקול קולנוע</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>בהירות</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>מוזיקה קלאסית</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>קול ברור</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>ניקוי תיקוני הציוד שיובאו</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>לחיצה להפעלה או לכיבוי של האקולייזר</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>סיכון לקיטום · שיא משוער %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>סגירה</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>סגור את החלון והשאר את התיקון שהוחל.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>רמקול עמוד</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>תגובה משולבת של הרמקולים/המגבר/המיקרופון/החדר; זו אינה מדידה נפרדת של ציוד יחיד. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>דחיסה</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>זמן התקפה של המדחס</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>יחס המדחס</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>זמן שחרור של המדחס</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>סף המדחס</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>תנאים</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>יש לחבר יציאה ומיקרופון לפני המדידה.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>חיבור שמע</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>רמקול בעל רוחב אלומה קבוע</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>העתקה</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>אקולייזר תיקון</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>מסנני תיקון:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>פרופיל תיקון (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>לא ניתן להקצות זיכרון למצב האפקטים</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>לא ניתן לסגור את קובץ הפלט WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>לא ניתן ליצור תיקיית בדיקה פרטית</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>לא ניתן ליצור תיקיית הגדרות מיקרופון</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>לא ניתן ליצור תיקיית קביעות מוגדרות מראש.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>לא ניתן ליצור סריקת תדרים שקטה</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>לא ניתן ליצור צליל בדיקה</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>לא ניתן ליצור את שקע ההפעלה המקומי עבור %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>אין אפשרות למחוק ספרייה.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>לא ניתן להשלים את שמירת הקביעה המוגדרת מראש.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>לא ניתן לרוקן את מאגר הפלט של WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>לא ניתן לאתחל COM לשמע של Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>לא ניתן לפתוח את צורת הגל לבדיקה</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>לא ניתן להשמיע שמע בדיקה שקט</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>לא ניתן להשמיע את שמע הבדיקה דרך היציאה שנבחרה</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>לא ניתן לקרוא את עוצמת היציאה</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>לא ניתן להפעיל את %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>לא ניתן לשמור את הקביעה המוגדרת מראש.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>לא ניתן להתחיל את הגדרת השמע: %1. האפליקציה נשארת פתוחה.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>לא ניתן להתחיל לכידת שמע מהמיקרופון</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>לא ניתן להפעיל מסנן מיקרופון</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>לא ניתן להפעיל את הגנת הבטיחות לעוצמת היציאה</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>לא ניתן להפעיל ניטור השמעה</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>לא ניתן להתחיל את המדידה.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>לא ניתן לעדכן את הגדרות ההפעלה האוטומטית.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>לא ניתן לכתוב את נתוני השמע WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>לא ניתן לכתוב את כותרת הקובץ WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>לא ניתן לכתוב סריקת תדרים</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>לא ניתן לכתוב תצורת מיקרופון</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>לא ניתן לכתוב צליל בדיקה</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>ספירת נקודות קצה של שמע</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>צור תיקייה חדשה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>צור פרופיל תיקון חדש.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>יצירת פרופיל מיקרופון</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>צור תיקייה חדשה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>יצירת פרופיל</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>הגדרות האקולייזר הנוכחיות נשמרו.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>מותאם אישית</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>צבע הדגשה מותאם אישית, בתבנית #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>רקע מותאם אישית</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>צבע רקע מותאם אישית, בתבנית #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>צבע מותאם אישית</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>עותק מותאם אישית של %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>גזירה</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>ריסון</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>דאנס</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>כהה</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>תאריך שינוי</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>זמן דעיכה</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>בס עמוק</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>השהיה / הד</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>הגדרות ההשהיה מחוץ לטווח הנתמך</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>זמן ההשהיה</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>מיזוג אות ההשהיה המעובד</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>אחוז אות ההשהיה המעובד במיזוג</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>מיזוג אות ההשהיה המעובד · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>מחיקה</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>מחק פרופיל מותאם אישית שמור זה.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>ג'ינס</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>מטא־נתוני הגזירה חורגים מ־32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>מטא־נתוני הגזירה מחייבים פרופיל מוערך.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>תצוגת פרטים</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>ספריות</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>ספרייה:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>השבתת הגישה למיקרופון</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>ביטול השינויים</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>גבול תצוגה עליון</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>רגישות תצוגה</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>תרומה</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>לחצו פעמיים על מקום ריק בגרף כדי להוסיף שם רצועה.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>מוריד את העדכון %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>מוריד את העדכון %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>מוריד את תוכנית ההתקנה מגרסת ה-GitHub של האפליקציה, בודק את חתימת הגרסה ואת סכומי SHA-256, ושואל לפני ההתקנה.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>יש לגרור נקודות בעקומה או לכוונן את התחום הנבחר למטה.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>גרור נקודות לעיצוב התיקון. לחץ פעמיים להוספת נקודה.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>השלמת ניגון הבדיקה</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>תיקונים מצוירים הם התאמות להאזנה, לא מדידות של ציוד.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>כונן</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>הגדרת מנהל ההתקן נכשלה (קוד %1). לא שונו הגדרות אבטחה של Windows.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>ללא עיבוד</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>חיבור שמע Studio כפול</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>דמדומים</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>הד ומרחב</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>עריכה / שמירת עותק</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>ערוך עותק והשאר את המקור ללא שינוי.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>קביעה מוגדרת מראש לאפקטים</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>זנב האפקט</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>אפקטים</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>האפקטים חורגים מתקציב זיכרון המצב של התצוגה המקדימה, 128 MiB</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>מוזיקה אלקטרונית</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>שיפורי השמע מחוץ לטווחים הנתמכים</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>מניית התקני שמע</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>מניית נקודות קצה</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>אקולייזר</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>דפי האקולייזר והתצורה</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>התנגשות בין אקולייזרים</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>עקומת האקולייזר. יש לבחור נקודה או לגרור אותה כדי לכוונן תדר והגבר.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>האקולייזר כבוי. Windows בחר ישירות ביציאה הפיזית.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>האקולייזר כבוי. השמע משתמש ביציאה הרגילה שלו.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>האקולייזר עדיין פועל. יש להשתמש בסמל במגש המערכת כדי לפתוח מחדש או לצאת.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>האקולייזר כבוי</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>האקולייזר פועל</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>הפעלה או כיבוי של האקולייזר</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>מותג הציוד</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>משפחת הציוד</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>סוג הציוד חייב להיות רמקול, מיקרופון או מגבר.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>פרופיל ציוד (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>עורך פרופילי ציוד</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>פרופילי ציוד (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>פרופילי ציוד לפי מותג, משפחה ודגם</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>פרופילי ציוד — מותג / משפחה / דגם</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>משאב הציוד חסר.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>תת־סוג הציוד</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>סוג הציוד</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>אספרסו</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>אמידת פרופיל</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>רמת יציאה משוערת ליד תחום %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>יציאה משוערת ליד %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>שיא יציאה משוער וסיכון לקיטום</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>רמת יציאה כוללת משוערת</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>שיא יציאה כולל משוער: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>שיא משוער %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>שיא משוער: האקולייזר כבוי</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>שיא משוער: בהמתנה לשמע</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>רמה משוערת לאחר האקולייזר ליד תדר זה</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>שיא יציאה משוער לאחר האקולייזר, כולל הגבר לאחר העיבוד ואיזון</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>פרופיל מוערך</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>סכמה 4 מחייבת מצב פרופיל מוערך.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>פרופילים מוערכים מחייבים מטא־נתוני גזירה.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>פרופילים מוערכים מחייבים שיטה ומגבלות.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>התגובה המוערכת חורגת מהטווח הנתמך.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>מספר רב מדי של מקטעי RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>יציאה מ־SoundCurrent Studio ושחזור השמע הרגיל</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>שפת בדיקה עם טקסט מורחב</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>הרחבה / דחיסה</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>נדרש פרופיל ציוד מסוג JSON. יש לייבא טקסט תגובה באמצעות לחצן ייבוא התגובה.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>נדרשים תדר ב־Hz ותגובה יחסית שנמדדה ב־dB בכל שורת נתונים.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>ייצוא</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>ייצוא JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>ייצוא פרופיל</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>ייצא את הפרופיל שנבחר לקובץ JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>גודל FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>צעדים במשחקי יריות בגוף ראשון</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>משפחה</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>משוב</translation>
    </message>
    <message>
      <source>File</source>
      <translation>קובץ</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>שם קובץ:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>קבצים</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>קבצים מסוג:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>מקדם האיכות של המסנן Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>סוג המסנן</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>ערכי המסננים חייבים להיות מספרים.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>המסננים חורגים ממגבלות התדר, ההגבר או Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>חפש ספרייה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>שטוח</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>רמקול רצפתי</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>תיקייה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>לפי המערכת</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>יער</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>קדימה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>מסגרות: %1 · FFT: %2 ms · רזולוציה: %3 · חלון: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>הקפאת תצוגה</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>תדר</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>תדר Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>סולם תדרים</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>שיפורים לערוצים הקדמיים L/R (מונו נתמך); הערוצים האחרים שומרים על אפקטי Studio משלהם. ערכים אפסיים עוקפים כל שיפור.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>קדמי שמאל</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>קדמי ימין</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>הגבר</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>הגבר / קוטביות</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>הגבר dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>משחקים</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>לך אחורה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>לך קדימה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>לך אל ספרייה מעלה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>זהב</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>גרפיט</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>אפור</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>ירוק</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>רשת</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>גיטרה</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>אוזניות</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>אברש</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>עזרה</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>הסתרת פקדים מתקדמים</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>ניגודיות גבוהה</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>מסנן מעביר גבוהים</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>מסנן מדף גבוה</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>מסנן מדף לתדרים גבוהים</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>היפ הופ</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>משך היסטוריה</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>כמה דציבלים הגרף מציג מתחת לקצה העליון שלו. הגדילו את הערך כדי לראות את רצפת הרעש. גם Ctrl+גלגלת העכבר על הגרף משנה אותו.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>ברור לי שההשפעות הלא ידועות של החדר, המיקרופון, הבגדים והמיקום נשארות באומדן.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>קרח</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>התעלמות</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>ייבוא</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>ייבוא JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>ייבוא, יצירה ועריכה של פרופילי ציוד</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>ייבוא פרופיל ציוד</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>ייבוא תיקון מגבר שנמדד</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>ייבוא פרופיל שנמדד</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>לייבא פרופיל?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>ייבוא תגובה יחסית שנמדדה</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>ייבוא טקסט תגובה</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>יובא %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>רמקול שקוע בקיר</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>הכללת גרסאות מקדימות</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>פלט WAVE לא שלם</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>אתחול לכידת שמע</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>אתחול הקלטה מהמיקרופון</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>אתחול פלט הרמקולים</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>אתחול ניגון הבדיקה</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>קובץ WAVE לקלט</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>ערוץ קלט</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>הגבר כניסה</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>לקלט יש יותר ערוצים מאשר בתצורת Studio; יש לבחור תצורה תואמת או גדולה יותר</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>קובץ הקלט קצר מדי עבור RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>קלט: PCM16/24/32 או float32 RIFF/WAVE. פלט: float32 בפורמט WAVE הניתן להרחבה.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>יש להתקין את SoundCurrent Audio באמצעות הגדרת מנהל התקן השמע, ולאחר מכן לפתוח את היישום מחדש כדי להפעיל את נתיב המיקרופון.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>התקנת VB-CABLE אם אינו מותקן (אישור מנהל מערכת)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>יש להתקין חבילות חדשות על גרסה זו — אין צורך להסיר את ההתקנה. הקביעות המוגדרות מראש והפרופילים נשמרים. יש לשמור את העבודה, לבחור יציאה (סגירת החלון משאירה את האפליקציה פועלת), להתקין את העדכון ולפתוח מחדש.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>התקנה או עדכון של %1. אין צורך להסיר גרסה ישנה יותר. ההגדרות, ההגדרות הקבועות מראש ופרופילי הציוד שלך יישמרו.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>התקנה או עדכון של מנהל ההתקן המשותף SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>התקן עדכון</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>הגרסה המותקנת: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>כלי נגינה</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>שפת הממשק</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>תחום אקולייזר אינו תקין</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>גודל RIFF לא תקין</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>מספר ערוצי Studio לא תקין</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>שם ערוץ Studio או רשימת מסננים לא תקינים</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>מספר הערוצים בפרופיל Studio לא תקין</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>חיבור שמע Studio לא תקין</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>מטריצת ניתוב Studio אינה תקינה</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>הגדרות Studio אינן תקינות</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>יישור המסגרות או קצב הבתים של WAVE אינו תקין</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>מאגר הקריאה של WAVE אינו תקין</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>הגדרות הניתוח אינן תקינות. חלון FFT חייב להיות באורך של עד 250 ms והתדרים חייבים להיות בתחום תדרי השמע שנקלט.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>ניתוב שמע לא תקין: לכידת שמע ההשמעה דורשת מקור השמעה נפרד</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>התהליך המבקש הגדרת שמע אינו תקין.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>שמע כיול אינו תקין</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>הגבר הערוץ אינו תקין או שיש יותר מדי תחומי אקולייזר</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>מספר פרמטרים לשיפור שמע לא תקין</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>סוג נתונים לא תקין של פרמטר לשיפור שמע</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>הגדרות שיפור השמע אינן תקינות</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>הגדרות האקולייזר אינן תקינות</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>תת־סוג הציוד או סוג ההזנה החשמלית אינו תקין</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>סוג הציוד המוערך אינו תקין.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>מצב הפרופיל המוערך אינו תקין.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>סוג מסנן לא תקין</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>מסנן לא תקין.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>ארגומנט מספרי סופי אינו תקין</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>פורמט WAVE בנקודה צפה אינו תקין</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>הגבר כניסה לא תקין</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>פרופיל מגבר שנמדד אינו תקין. נדרשים דגם, מקור מדידה ב־HTTPS, תנאים ו־1–16 מסנני PK/LS/HS בטווח המותר. יש לעיין בפורמט הפרופיל ב־README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>כוונון המיקרופון אינו תקין</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>התגובה שנמדדה אינה תקינה או אינה מסודרת.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>נתוני התגובה אינם תקינים או אינם מסודרים.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>פורמט הפלט WAVE אינו תקין</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>מסכת ערוצי הרמקולים לפלט אינה תקינה</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>מאגר עיבוד לא תקין</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>ספריית הפרופילים אינה תקינה.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>תגובה לא תקינה מ־pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>נקודת תגובה לא תקינה.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>אינדקסי ערוצים או מקדם ערבול לא תקינים</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>ערך מספרי לא תקין בחיבור השמע</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>מאגר ניתוב לא תקין</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>מטריצת ניתוב לא תקינה</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>מספר מסנני תיקון הרמקול אינו תקין</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>סוג מסנן הרמקול אינו תקין</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>זהות הרמקול אינה תקינה</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>תבנית ערבול הרמקולים אינה תקינה</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>מספר הביטים התקפים אינו תקין</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>ג׳אז</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>שמירת הגדרות האקולייזר הנוכחיות</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>מקור ההפעלה הקודם נשמר.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>תגובות רכיבים ידועות</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>שפה והגדרות אזוריות</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>אולם גדול</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>לבנדר</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>תצורת ערוצים</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>שמאל</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>איזון שמאל וימין</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>מרווח רענון מחווני הרמה</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>רענון הרמה</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>הספרייה גדולה מ־16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>בהיר</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>מגביל</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>ליניארי</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>הגבר נתיב ליניארי (שלילי = היפוך קוטביות)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>קבלת רשימת נקודות קצה של שמע</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>רשימת מיקומים וסימניות</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>תצוגת רשימה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>קביעה מוגדרת מראש להאזנה</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>עיבוד חי</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>הפריסה הפעילה שונה מהפריסה שהוכנה</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>לו־פיי</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>טעינת הגדרה קבועה</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>נעילת האקולייזר</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>נעילת הגדרות האקולייזר</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>לוגריתמי</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>חפש בתוך:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>פיצוי עוצמה</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>מסנן מעביר נמוכים</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>מסנן מדף נמוך</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>מסנן מדף לתדרים נמוכים</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>הגבר פיצוי</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>ניהול פרופילים</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>מנדולינה</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>יצרן</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>תדר מרבי</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>הגעת למספר המרבי של 32 פרופילי מגברים.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>רוחב סטריאו מרבי</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>מדידה</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>מדדו באמצעות מיקרופון כיצד הרמקולים והחדר משנים את הצליל, וצפו בתצוגה מקדימה של תיקוני האקולייזר המוצעים להשמעה.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>מדידת תגובת הרמקולים, החדר והמיקרופון</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>שרשרת שנמדדה</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>מיקום ההאזנה שנמדד</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>תיקון הדגם שנמדד מתווסף לאקולייזר ההאזנה שלך. עדיין ניתן להוסיף בס או לכוונן כל תחום. כולל מגבלות הגבר שמרניות; השפעות החדר והמגבר דורשות מדידת מערכת.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>תגובה שנמדדה</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>התגובה שנמדדה, כשהיא זמינה. הסולם האנכי הוא ב-dB יחסי.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>התגובות המדודות חייבות לחפוף בשתי אוקטבות לפחות.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>נדרשים תנאי המדידה.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>תנאי המדידה: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>נתוני המדידה לא היו שלמים.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>המדידה נכשלה. יש לנסות עוצמת בדיקה גבוהה יותר או לקרב את המיקרופון.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>המדידה נכשלה: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>המדידה הופסקה.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>מדידה: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>מטאל</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>המדים מציגים את ההשמעה הנוכחית</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>הגבר המיקרופון</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>מיקרופון</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>כוונון %1 של המיקרופון</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>אקולייזר המיקרופון כבוי.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>הגישה למיקרופון מושבתת.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>גשר השמע של המיקרופון לא הופעל</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>לכידת שמע מהמיקרופון הופסקה במהלך ההשמעה</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>לכידת שמע מהמיקרופון הופסקה במהלך הבדיקה</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>שגיאת מיקרופון: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>מסנן המיקרופון לא הופיע</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>מסנן המיקרופון נעלם</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>כוונון הגבר המיקרופון</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>מכשיר קלט המיקרופון</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>עיבוד הקלטת המיקרופון נתקע</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>הקלטת המיקרופון נקטמת. יש להפחית את הגבר המיקרופון או את ההגברה הנוספת ולחזור על המדידה.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>תגובת מיקרופון</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>נתיב המיקרופון</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>תם הזמן הקצוב להפעלת המיקרופון</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>חצות</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>תדר מינימלי</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>מנטה</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>בית הריפוד של RIFF חסר</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>ערך האפשרות חסר</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>נתוני השמע WAVE חסרים או לא שלמים</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>מטא-נתוני פורמט WAVE חסרים, כפולים או גדולים מדי</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>מיקס</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>מיקסר</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>דגם</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>מונו</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>טחב</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>הזז ימינה להתאמה רחבה יותר.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>יש להזיז לעבר L או R כדי להפחית את הערוץ הנגדי; המרכז שומר את שני הערוצים ברמה מלאה</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>סרטים</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>מקטעי נתונים מרובים של WAVE אינם נתמכים</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>מצב מוזיקה</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>השתקה</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>הציוד שלי</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>שם</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>אקולייזר מיקרופון טבעי</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>אקולייזר מיקרופון טבעי פועל · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>הפעלה או כיבוי של אקולייזר המיקרופון הטבעי</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>כחול כהה</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>תיקייה חדשה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>פרופיל חדש</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>קובץ WAVE חדש לאחר עיבוד</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>האזנה לילית</translation>
    </message>
    <message>
      <source>No</source>
      <translation>לא</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>אין זרמי שמע פעילים של יישומים.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>לא נמצא נתיב שמע</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>לא נבחר תיקון ציוד מיובא.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>לא נבחר תיקון מגבר שנמדד. מפרטי טווח תדרים שיווקיים אינם מספיקים להפקת עקומת תיקון.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>אין מיקרופון מחובר.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>לא נבחר תיקון דגם. אקולייזר ההאזנה שלך פועל כרגיל.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>לא נמצאה גרסה חדשה יותר שפורסמה. נבדקות גם תוכנות התקנה שהורדו.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>אין מכשיר יציאה זמין.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>אין מכשיר יציאה מחובר.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>לא נבחר מקור הפעלה, ולכן נעשה שימוש ב-%1. אפשר לשנות זאת תחת מקור הפעלה.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>לא לכול</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>ללא — שימוש באקולייזר שלי</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>אין די נתוני ייחוס רחבי פס.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>רשת תווים</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>מתנגן כעת: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>פורמט מספרים ותאריכים</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>מספר תחומי האקולייזר</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>אישור</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>אוקיינוס</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>אוקטבה</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>לא מקוון</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>עיבוד WAVE לקובץ ללא חיבור</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>עריכה ללא חיבור — השארת ההשמעה הנוכחית ללא שינוי</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>עריכה שאינה בזמן אמת. הניגון הנוכחי שומר על תצורת Studio האחרונה שלו לעיבוד בזמן אמת.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>עיבוד לא מקוון ובדיקות מחוונים שקטות תומכים בכל הערוצים.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>רמקול כל־כיווני</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>פועל · השמעה דרך %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>נתמך רק WAVE מסוג PCM16/24/32 או float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>נתמך רק RIFF/WAVE בסדר בתים little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>רק אפליקציית SoundCurrent אחת מופעלת בכניסה למערכת. הפעלת אפשרות זו מחליפה את הגדרת ההפעלה של האפליקציה השנייה. היא מתחילה ברקע כאשר סמל מגש המערכת זמין.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>פתיחה</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>פתיחת תצורת Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>פתיחת לוח הבקרה של VB-Audio להשהיית הכבל ולקצב הדגימה הפנימי. שינוי ערכים אלה בזמן שהשמע פועל עלול להפסיק את ההשמעה.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>פתיחת לוח הבקרה של VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>פתיחת הגדרה מלאה שמורה (‎.scall) עבור Studio ו-EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>פתיחת הכול</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>פתיחת זרם שמע</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>פתיחת זרם הלכידה של הכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>פתיחת נקודת קצה ההקלטה של הכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>פתיחת נקודת קצה</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>פתיחת ממשק עוצמת הקול של נקודת הקצה</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>פתיחת ממשק הקריאה מהמיקרופון</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>פתיחת הורדות גרסאות</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>פתיחת נקודת קצה הרמקולים</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>פתיחת זרם הניגון של הרמקולים</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>פתיחת ממשק הכתיבה לניגון הבדיקה</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>פתיחת התגובה המוערכת והתיקון בעורך. דבר אינו נשמר או מוחל עדיין.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>פתיחת תיקיית העדכונים</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>נפתחת תוכנית ההתקנה של %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>כתום</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>רמקול חוץ</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>הפלט כבר קיים; יש לבחור שם קובץ חדש</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>מכשיר יציאה</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>מכשיר היציאה אינו זמין עוד</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>הפלט חורג ממגבלת RIFF/WAVE של 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>הגבר יציאה</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>ליציאה אין ערוצי עוצמה</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>פלט, אגירה, מראה, שפה, הפעלה ועדכונים</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>יציאה כוללת</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>כחול בהיר</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>ירוק בהיר</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>לוח צבעים</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>רמקול פאנל</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>נייר</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>ספרייה מעלה</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>הדבקה</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>שיא</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>שיא לפני קיטום: %1; דגימות קטומות: %2; דגימות לא תקינות: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>תקרת שיא</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>החזקת שיאים</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>סמני שיא</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>מסנן פעמון</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>מסנן פעמון</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>זרחן</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>פסנתר</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>ורוד</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>רעש ורוד</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>זרמי PipeWire בזמן אמת תומכים ב־64 ערוצים לכל היותר; לפריסות גדולות יותר יש להשתמש ברינדור שאינו בזמן אמת</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>זרם PipeWire נכשל</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>השמעת שמע בדיקה שקט ותצוגה מקדימה של שינויים מוצעים באקולייזר ההשמעה</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>השמעה</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>ניטור השמעה</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>מקור הפעלה</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>התקן מקור ההפעלה</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>השמעת סריקה לוגריתמית מ־20 Hz עד 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>מנגן רעש חום במשך כ-%1 שניות</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>מנגן רעש ורוד במשך כ-%1 שניות</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>מושמע שמע בדיקה שקט. יש להפסיק אם הוא אינו נעים.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>מנגן רעש לבן במשך כ-%1 שניות</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>יש לחבר מיקרופון כדי לבחור פרופיל מיקרופון</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>שזיף</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>פודקאסט</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>פופ</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>רמקול הגברה נייד</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>הגבר לאחר העיבוד</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>הגבר לאחר האקולייזר</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>הגבר הפלט חייב להיות סופי ובטווח שבין -84 ל־+24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>ערך ההגבר לאחר העיבוד בדציבלים</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>נוכחות</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>תדר נוכחות</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>שם הקביעה המוגדרת מראש:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>מניעת שינויים בקביעות מוגדרות מראש, בתחומי האקולייזר, בהגבר לאחר העיבוד ובאיזון</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>תצוגה מקדימה</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>התצוגה המקדימה זמנית. סגירת העורך משחזרת את התיקון הקודם.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>פרופיל</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>פרטי פרופיל</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>הפרופיל חורג ממגבלת 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>ספריית הפרופילים גדולה מ־16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>מטא־נתוני הפרופיל ארוכים מדי.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>הפרופיל חייב להיות קריא וקטן מ־64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>הפרופילים מוחלים מיד עם בחירתם.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>פרופילים דורשים 1–32 מסנני תיקון.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>מקורות מדידה שפורסמו: &lt;a href="https://www.spinorama.org/"&gt;מדידות רמקולים / אקולייזר&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;כיול Dayton לפי מספר סידורי&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;כיול miniDSP לפי מספר סידורי&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;גרפי מיקרופונים של Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;גרף תגובת AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;מדידות מגברים&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>פרופילים שפורסמו דורשים מקור מדידה ב־HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>לא ניתן היה לבדוק גרסאות שפורסמו. יש להשתמש בפתיחת הורדות גרסאות; תוכנות התקנה שהורדו עדיין מזוהות מקומית.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>תגובה שפורסמה ועקומות תיקון ניתנות לעריכה</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>עדכון %1 שפורסם זמין. יש לפתוח את הורדות הגרסאות, להתקין על גרסה זו ולפתוח מחדש.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>העדכון שפורסם %1 זמין. השתמש בהתקן עדכון כדי להוריד, לאמת ולהתקין אותו.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>בס נמרץ</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>סגול</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>סריקה לוגריתמית שקטה</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>יציאה</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>יש לצאת מ־%1 לפני הסרת האפליקציה.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>יש לצאת מ־%1 לפני העדכון. סגירת החלון משאירה את האפליקציה פועלת. אין צורך להסיר אותה.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>יציאה מ־SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>יש לצאת מכל יישום SoundCurrent שפועל לפני שינוי מנהל ההתקן המשותף. הסרת יישום אחד משאירה את מנהל ההתקן אם היישום האחר עדיין משתמש בו.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>יש לצאת מכל אקולייזר פועל לפני התקנת מנהל ההתקן. בעת הסרת אפליקציית SoundCurrent האחרונה, תוכנית ההסרה שלה מציעה להסיר את VB-CABLE. ייתכן שגם תוכנות אחרות זקוקות לכבל. כבלי A/B נוספים אינם כלולים.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>יציאה מהאפליקציה</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>צאו מאפליקציות SoundCurrent שפועלות והמתינו לסיום שחזור השמע לפני שינוי מנהל התקן השמע המשותף.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>לפני שינוי VB-CABLE, סגרו את הבאים: %1.</translation>
    </message>
    <message>
      <source>R</source>
      <translation>R</translation>
    </message>
    <message>
      <source>R&amp;B</source>
      <translation>רית׳ם אנד בלוז</translation>
    </message>
    <message>
      <source>Read audio endpoint</source>
      <translation>קריאת נקודת קצה של שמע</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>קריאת מזהה נקודת קצה של שמע</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>קריאת שם נקודת קצה של שמע</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>קריאת מאפייני נקודת קצה של שמע</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>קריאת השמע מהכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>קבלת ממשק הלכידה של הכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>קריאת פריסת הערוצים של הכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>קריאת גודל החבילה של הכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>קריאת מסכת הרמקולים של הכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>קריאת מזהה הפלט המוגדר כברירת מחדל</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>קריאת נקודת קצה הפלט המוגדרת כברירת מחדל</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>קריאת תבנית המיקס של המיקרופון</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>קריאת גודל חבילת המיקרופון</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>קריאת דגימות המיקרופון</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>קריאת גודל החבילה הבאה של הכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>קריאת חבילת המיקרופון הבאה</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>קריאת רמת המילוי של מאגר הפלט</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>קריאת רמת הפלט</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>קריאת מצב השתקת הפלט</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>קריאת רמת הרמקולים</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>קריאת תבנית המיקס של הרמקולים</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>קריאת מצב השתקת הרמקולים</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>קבלת ממשק הניגון של הרמקולים</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>קריאת עוצמת הקול של הרמקולים</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>קריאת מספר מסגרות השמע שבמאגר לניגון הבדיקה</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>קריאת תבנית המיקס של הפלט הווירטואלי</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>אחורי שמאל</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>אחורי ימין</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>מיקומים אחרונים</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>אדום</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>ביצוע מחדש</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>ביצוע מחדש של שינוי האקולייזר האחרון שבוטל</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>ביצוע מחדש של השינוי האחרון שבוטל בדף שנבחר (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>השוואות הייחוס כוללות את מקור הקול, החדר ומיקרופון הייחוס. הן אינן מדידה מבודדת או מוסמכת של המיקרופון.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>רענון יישומים</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>רענון מכשירים</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>מדידות יחסיות כוללות את תגובת הרמקול, החדר והמיקרופון. השינויים המוצעים מוגבלים ל־3 dB לכל תדר שנמדד.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>שחרור חבילת השמע של הכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>שחרור חבילת המיקרופון</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>שחרור מאגר הרמקולים</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>שחרור מאגר ניגון הבדיקה</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>תזכורת כאשר עדכונים זמינים או נדרשת הפעלה מחדש</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>להסיר את VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>הסר נקודה</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>הסרת הנבחר</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>הסרת הנתיב הנבחר</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>להסיר גם את מנהל ההתקן המשותף של VB-CABLE? משתמשים אחרים, אפליקציות הקלטה או כלי קול עשויים להזדקק לו. אשרו כדי לפתוח את כלי ההסרה הרשמי, ואז לחצו על Remove Driver. סרבו כדי לשמור את הכבל ולהסיר רק את SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>שנה שם</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>עיבוד קובץ שמע…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>העיבוד בוטל; לא פורסם קובץ פלט</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>עיבוד לקובץ: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>הרינדור הושלם: ערוצים %1 -&gt; %2, מסגרות %3 בתדר %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>ערוצים שעובדו: %1. דגימות שנקטמו: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>מתבצע עיבוד לקובץ…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>תיקון התקנת VB-CABLE שלא הושלמה</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>איפוס</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>איפוס צבע ההדגשה</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>איפוס הכול</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>לאפס את כל הגדרות היישום ולצאת? פרופילי ציוד מותאמים אישית וקבצים שמורים יישמרו. לא ניתן לבטל פעולה זו.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>איפוס כל הניתוב</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>איפוס השיפורים</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>איפוס צליל המיקרופון</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>איפוס לתגובה שטוחה</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>נתוני תגובה (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>התגובה כוללת יותר מ־4096 נקודות.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>תדרי התגובה חייבים לעלות, עם ערכים סופיים בטווח המותר.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>לתגובה אין טווח שמע שימושי.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>ייבוא תגובה</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>התגובה דורשת 2–4096 נקודות שנמדדו.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>הפעילו מחדש את Windows לפני השימוש ב-VB-CABLE. הגדרת השמע הושלמה, אך מנהל ההתקן והגדרותיו דורשים הפעלה מחדש של המערכת.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>יש להפעיל מחדש את Windows לפני השימוש באקולייזר או בהגדרות VB-CABLE. שינויים במנהל התקן השמע דורשים הפעלה מחדש של המערכת.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>הפעלה מחדש עכשיו בשפה ובתבניות שנבחרו. השמע נקטע לזמן קצר בזמן שהיישום מופעל מחדש.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>שחזור ברירות המחדל</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>שחזור הגדרת האקולייזר שביטלת (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>שחזור הגדרת האקולייזר הקודמת (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>ניסיון חוזר</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>הדהוד</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>ריסון הדהוד</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>דעיכת הדהוד</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>הגדרות ההדהוד מחוץ לטווח הנתמך</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>מיזוג אות ההדהוד המעובד</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>אחוז אות ההדהוד המעובד במיזוג</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>מיזוג אות ההדהוד המעובד · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>סקירת הפרופיל המוערך</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>הד קצבי</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>ימין</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>שפת בדיקה מימין לשמאל</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>רוק</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>הדהוד חדר</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>ורוד</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>ההגבר של הנתיב חייב להיות בין -120 ל־+12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>נתיבים לערוץ היציאה הנבחר</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>מרווה</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>חול</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>שמירה</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>שמירת הכול</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>שמירת קביעה מוגדרת מראש לאקולייזר</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>שמירת תצורת Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>שמירת הכול בשם…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>שמירה בשם</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>שמור עותק</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>שמירת תמונה</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>לשמור את הפרופיל ששונה?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>שמירת קביעה מוגדרת מראש</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>שמירת פרופיל</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>שמירת פרופיל תגובת המערכת</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>יש לשמור את עבודתך ולצאת מהאפליקציה הפועלת לפני ההמשך. סגירת החלון שלה משאירה אותה פועלת ברקע.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>הקביעה המוגדרת מראש ״%1״ נשמרה.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>מהירות גלילה</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>חיפוש לפי מותג, משפחה, דגם או תנאי מדידה</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>כבל וירטואלי שני לאקולייזר המיקרופון</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>יש לבחור מסנן לעדכון, או להסיר מסננים לפני הוספת נוספים</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>בחירת הכול</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>בחירת תחום %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>יש לבחור תגובה ידועה אחת עד שמונה של רכיבים.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>יש לבחור תחום זה כדי לערוך תדר, הגבר ו־Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>מכשיר השמע הנבחר אינו זמין</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>התחום הנבחר</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>מקדם האיכות Q של מסנן התחום הנבחר</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>תדר התחום הנבחר</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>הגבר התחום הנבחר</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>הערוץ הנבחר</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>מסנני האקולייזר של הערוץ הנבחר</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>מכשיר היציאה הנבחר אינו זמין עוד</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>היציאה הנבחרת נותקה. בוצע מעבר לבחירת יציאה אוטומטית.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>הרמקולים שנבחרו מנותקים</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>צלילים שקטים נפרדים</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>הגדרת רמת הרמקולים למרבית עבור האקולייזר</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>הגדרת רמת הפלט</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>הגדרת מצב השתקת הפלט</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>הגדרת נתיב</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>הגדרת %1 עבור %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>מתבצעת הגדרת מנהל ההתקן המשותף %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>הגדרות</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>הגדרות &amp;&amp; כיול</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>ההגדרות אופסו.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>לא ניתן לקרוא את התצורה, או שגודלה עולה על 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>תוכנית ההתקנה לא הצליחה לבדוק את מנהל ההתקן. ניתן לנסות שוב באמצעות %1 ביישום או בתפריט התחל.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>תוכנית ההתקנה פותחת את תוכנית ההתקנה החתומה של VB-Audio. יש ללחוץ על Install Driver, ואז להפעיל מחדש את Windows לפני השימוש באקולייזר או בהגדרות VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>האקולייזר המשותף ואקולייזר הערוץ חורגים מ־96 מסננים; יש להסיר חלק ממסנני הערוץ</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>הסרת מנהל התקן השמע המשותף לא הושלמה. האפליקציה הזאת נשמרה כדי לאפשר ניסיון נוסף. יש לצאת מכל אפליקציות SoundCurrent הפועלות ואז לנסות להסיר שוב.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>קיצור דרך</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>מרווחים קצרים יותר מרעננים רמות לעיתים קרובות יותר וצורכים יותר מעבד; אספקת השמע עשויה להגביל את הקצב בפועל</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>הצגת עקומת תגובת EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>הצגת קו החזקת שיא יורד בכל מחוון רמת תדר</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>הצגת פקדים מתקדמים</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>הצג אקורדים</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>הצגת תאריך שינוי</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>הצגת הפקודות הקודמות</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>הצג קבצים מוסתרים</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>הצגת פקודות נוספות</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>הצג מה מתנגן</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>הצגת סמני שיא ברמות התדרים</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>הצג תווים שקטים</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>הצג רק פרופילים מותאמים אישית שנשמרו.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>הצגת גודל</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>הצגת סוג</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>צד שמאל</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>צד ימין</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>סרגל צד</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>גודל</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>קביעת גודל מאגר הלכידה</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>קביעת גודל מאגר הפלט</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>קביעת גודל מאגר ניגון הבדיקה</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>שמיים</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>הד חוזר קצר</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>צפחה</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>רמקולים קטנים</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>חדר קטן</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>מאגרים קטנים יותר מפחיתים השהיה אך עלולים לגרום לפצפוצים. המצב האוטומטי שומר על ברירות המחדל של Linux ומבקש 40 אלפיות שנייה ב־Windows. התקנים עשויים להתאים את הבקשה. החלה מפעילה מחדש לזמן קצר את השמע הפעיל.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>תדרים גבוהים רכים</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>סולו</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>שיפורי שמע</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio כבר קיים. אם הגדרת מנהל ההתקן תישאר מופעלת, תוכנית ההתקנה תרשום יישום זה ותשאיר את מנהל ההתקן המשותף זמין ליישום SoundCurrent האחר.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio מוכן. פתחו את האפליקציה ובחרו ברמקולים או באוזניות.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio מספק נתיב מיקרופון משלו כשהוא מותקן. עם VB-CABLE, שימוש בו־זמני באקולייזר למיקרופון ולרמקולים דורש כבל שני המותקן בנפרד (A או B). יש לבחור כבל זה באפליקציות הקלטה. מצב אוטומטי מעדיף את נתיב SoundCurrent כשהוא זמין.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio מנתב את ההשמעה דרך היישום. בחרו את הרמקולים או האוזניות הפיזיים בתוך היישום. מנהלי ההתקנים של החומרה נשמרים.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ כבר מעבד את ההשמעה. יש לצאת ממנו לפני הפעלת SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>מנוע רינדור לא מקוון של SoundCurrent Studio (לא נדרש התקן שמע)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>הגדרת SoundCurrent מלאה (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent זקוק לנקודת קצה שמע וירטואלית כדי לנתב את ההשמעה, והוא אינו מתקין כזו. התקינו דרייבר שמע וירטואלי מאתר היצרן שלו ולאחר מכן הפעילו מחדש את Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>מדידת SoundCurrent באמצעות סריקת תדרים או צלילים; ביחס לחציון; אקולייזר המיקרופון נעקף. ייתכן שאקולייזר ההשמעה נכלל.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>מקרן קול</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>מקור</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>מקור: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>רמקול</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>כיול רמקול &amp;&amp; חדר</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>בדיקת רמקול וחדר</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>מדידת רמקול וחדר</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>מסנן הרמקול חורג מהגבולות השמרניים</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>יצרן הרמקול</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>מסכת ערוצי הרמקולים אינה תואמת למספר הערוצים</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>פרופיל דגם הרמקול</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>פרטי פרופיל הרמקול</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>משאב פרופיל הרמקול חסר</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>סוג הרמקול</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>תיקון דגם רמקול/מגבר</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>ספקטרוגרמה</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>ספקטרום</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: הגבר התיקון מוגבל ל־%1 ו־Q ל־%2. הגברות מתחת ל־%3 מושמטות. הגדרת ההאזנה שלך מתווספת בנפרד.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>התחלת לכידת שמע מהכבל הווירטואלי</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>התחלת הקלטה מהמיקרופון</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>יש להתחיל בעוצמה שקטה. יש להעלות אותה רק אם המיקרופון אינו קולט את הצלילים.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>התחלת פלט הרמקולים</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>התחלת ניגון הבדיקה</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>הפעלה בכניסה למערכת</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>הפעלה אוטומטית</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>פלדה</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>הקטנת הערך</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>הגדלת הערך</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>סטריאו</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>רוחב סטריאו</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>אבן</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>יש לעצור את כיול המיקרופון לפני שינוי מנהל התקן השמע.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>עצירת הצלילים</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>מספר ערוצי Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>רמות היציאה של ערוצי Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>ערוצי Studio &amp;&amp; אפקטים</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>קביעה מוגדרת מראש לאפקטי Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>פרופיל Studio מכיל שדה בוליאני לא תקין</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>פרופיל Studio מכיל שדה מספרי לא תקין</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>הערוץ הנבחר ב־Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>הגדרות Studio מוכנות. יש להפעיל ניגון בלשונית אקולייזר.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>תצורת Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>תצורת Studio נטענה לבדיקה ללא חיבור. יש לבטל עריכה ללא חיבור כדי להשתמש בה בעיבוד חי.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>תצורת Studio נשמרה.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>החסרת תגובות מדודות ידועות מתגובת השרשרת וסקירת התיקון המוערך.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>האקולייזר המוצע הוחל. יש להשתמש בשמירת קביעה מוגדרת מראש כדי לשמור אותו.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>שינויים מוצעים באקולייזר ההשמעה</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>רמקול סראונד</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>צבע ההדגשה של המערכת</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>עורך פרופיל תגובת המערכת נפתח. פרופילים שנשמרו זמינים בספריית הציוד.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>עוצמת הקול של המערכת</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>דיאלוג בטלוויזיה</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>משך דעיכת האפקטים חייב להיות בין 0 ל־30 שניות</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>טורקיז</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>בדיקת מחווני ערוצים באמצעות אות שקט שנוצר</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>עוצמת בדיקה</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>עוצמת הבדיקה חורגת מהטווח המותר</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>מצב בדיקה</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>המקום הזה קרוב מדי לרצועה קיימת. גררו את הרצועה הזו במקום זאת.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>חבילת VB-CABLE חסרה. יש לתקן את התקנת SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>מעבד השמע נעצר באופן בלתי צפוי.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>כלי העזר לבדיקת מוכנות השמע חסר. תקנו את התקנת SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>הספרייה המותאמת אישית מכילה עד 256 פרופילים.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>תוכנית ההתקנה שהורדה השתנתה לאחר שאומתה. דבר לא הותקן.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>תוכנית ההתקנה שהורדה אינה תואמת לסכום הביקורת שפורסם עם הגרסה ונמחקה. דבר לא הותקן.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>לתוכנית ההתקנה שהורדה יש חתימה דיגיטלית לא חוקית והיא נמחקה. דבר לא הותקן.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>כלי ניהול מנהלי ההתקנים אינו חתום. התקינו גרסה חתומה של SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>חבילת מנהל ההתקן אינה שלמה או ש-Windows אינו יכול לאמת את חתימתה.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>לאקולייזר כבר יש את מספר הרצועות המרבי (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>התקנת VB-CABLE שלא הושלמה הוסרה. הפעילו מחדש את Windows, פתחו שוב את %1, לחצו על Install Driver ואז הפעילו מחדש פעם נוספת.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>לא ניתן היה להפעיל את תוכנית ההתקנה. פתח את תיקיית העדכונים והפעל אותה לאחר היציאה.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>תוכנית העזר להגדרה ששומרת על ניתוב השמע חסרה.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>כלי ניהול מנהלי ההתקנים המשותף חסר. תקנו את התקנת האפליקציה.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>לא ניתן היה לשמור את העדכון בתיקיית העדכונים. דבר לא הותקן.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>לא ניתן היה לאמת את העדכון כי סכום הביקורת שפורסם חסר. דבר לא הותקן.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>הורדת העדכון לא הסתיימה. דבר לא הותקן.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>תגובת העדכון לא הייתה תקינה. לא נפתחה תוכנת התקנה.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>חתימת הגרסה של העדכון חסרה או לא חוקית. דבר לא הותקן.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>ערכת נושא</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>ברירת המחדל של ערכת הנושא</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>לתצורת Studio זו יש יותר ערוצים מאשר למכשיר היציאה. יש להשתמש בעריכה ללא חיבור או לבחור מכשיר תואם.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>פעולה זו מייבאת תגובה שנמדדה, ולא ערכי הגבר אקולייזר שכבר הומרו לתיקון הפוך. יש לאשר את סוג הציוד. SPL מוחלט דורש נרמול לפני הייבוא.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>זוהי תגובה שיורית מוערכת, לא מדידה מוסמכת של הציוד. השפעות לא ידועות של החדר, המיקרופון, הבגדים, המיקום או הממשק נשארות כלולות. העקומות שפורסמו עשויות לא להתאים למערכת. אין לתקן ביטולים עמוקים או תדרים שלא נמדדו.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>פרופיל זה השתנה. לשמור עותק מותאם אישית לפני היציאה?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>תם זמן ההמתנה ליציאת האקולייזר: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>מעט מדי שמע בדיקה הגיע למיקרופון. יש לקרב אותו או להעלות מעט את עוצמת הבדיקה.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>יותר מדי מסננים בערוץ Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>יותר מדי חיבורי שמע Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>רמקול הגברה לסיבובי הופעות</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>סמני מעברים</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>כיסוי התרגום: %1 מתוך %2 הודעות. הודעות ללא תרגום משתמשות באנגלית. חבילות השפה לא אומתו וממתינות לבדיקת דוברי שפת אם.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>פירוט תדרים גבוהים</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>כוונון הגבר</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>כוונון הגבר · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>קובץ WAVE קטוע</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>כותרת מקטע הנתונים קטועה</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>מבנה פורמט WAVE הניתן להרחבה קטוע</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>מכוון כלי נגינה</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>כיבוי האקולייזר</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>הפעלת האקולייזר</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>המר נתוני תגובה שנמדדו לעקומת תיקון.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>הפעל את האקולייזר או את EQ המיקרופון לפני התצוגה המקדימה.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>יש לכבות את הניגון לפני החלת פריסת ערוצים חדשה לעיבוד בזמן אמת</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>סוג</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>יוקולילי</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>ציוד לא מסווג</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>ביטול הפעולה האחרונה</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>ביטול השינוי האחרון באקולייזר</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>ביטול השינוי האחרון בדף שנבחר (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>הסרה</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>לא ידוע</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>יישום לא מוכר</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>אפשרות לא מוכרת: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>שחרור נעילת האקולייזר</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>יש לשחרר את נעילת הפקדים ולסיים את המדידה לפני עריכת פרופילים.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>ביטול השתקת הרמקולים עבור האקולייזר</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>פורמט פרופיל Studio אינו נתמך</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>קצב הדגימה או מספר הערוצים של WAVE אינו נתמך</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>מספר ערוצי הכבל אינו נתמך</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>סכמת פרופיל ציוד אינה נתמכת (נדרשת 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>סכמת פרופיל ציוד אינה נתמכת (נדרשת 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>תת-סוג של פורמט WAVE הניתן להרחבה אינו נתמך</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>סוג המסנן אינו נתמך.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>תצורת ערוצי המיקרופון אינה נתמכת</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>תבנית ההקלטה אינה נתמכת</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>פריסת ערוצי הרמקולים או קצב הדגימה אינם נתמכים</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>תבנית הדגימות של ערבול הרמקולים אינה נתמכת</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>סכמת פרופיל הרמקול אינה נתמכת</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>עדכון</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>העדכון %1 הורד ואומת: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>עדכון %1 הורד: %2. יש לצאת, להתקין על האפליקציה הקיימת ולפתוח מחדש.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>העדכון %1 חתום במפתח הגרסאות של SoundCurrent ותואם לסכומי הביקורת שפורסמו.

%2 ייסגר ותוכנית ההתקנה תיפתח. להתקין עכשיו?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>תיקיית הורדת עדכונים</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>עדכון הנבחר</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>שימוש: %1 [אפשרויות]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>יש להשתמש בחדר שקט. המדידה כוללת יחד את הרמקולים, החדר והמיקרופון; התוצאות כוללות את תגובת המיקרופון.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>יש להשתמש במדידה מיובאת של השרשרת כולה. יש לבחור רק תגובות מדודות של רכיבים באותה שרשרת. מסנני תיקון אינם מוחסרים לעולם.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>שימוש בשפת המערכת</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>שימוש בהגדרות האזוריות של המערכת</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>השתמש בפרופיל שנבחר עבור ציוד זה.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>שימוש ללא מנהל התקן שמע וירטואלי: בחרו יציאה פנויה שלא מחובר אליה דבר, המוגדרת ל-48 kHz. כל מה שיחובר אליה ישמיע גם את הצליל הלא מעובד.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>תגובת תדר יחסית שיובאה על ידי המשתמש; יש לציין את כיוון המיקרופון / המספר הסידורי או את תנאי מדידת הרמקול לפני השימוש.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>פרופיל שיצר המשתמש</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE רשום כמנהל התקן, אך אין נקודות קצה שמע שמישות. תוכנית ההתקנה מציעה תיקון: להסיר את מנהל ההתקן, להפעיל מחדש, להתקין שוב ולהפעיל מחדש פעם נוספת.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE כבר מותקן. אם הוא הותקן או עודכן זה עתה, הפעילו מחדש את Windows לפני השימוש באקולייזר או בהגדרות VB-CABLE. אחרת, בחרו ברמקולים שלכם ב-SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE כבר קיים וייעשה בו שימוש חוזר. SoundCurrent משחזר את הפלט הרגיל כשהוא מושבת או כשמשתמשים ב־%1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE אינו מותקן. פתחו את "%1", ואז הפעילו מחדש את Windows לפני פתיחת הגדרות הכבל.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE אינו קיים. הפעילו מחדש את Windows אם התבקשתם לכך, ואז נסו שוב להגדיר את השמע.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE עדיין קיים. אם ההסרה ביקשה הפעלה מחדש, הפעילו מחדש את Windows ונסו שוב להסיר את SoundCurrent; אחרת, השלימו את Remove Driver בתוכנית ההתקנה הרשמית.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>סכום הביקורת של חבילת VB-CABLE אינו תואם. יש לתקן את ההתקנה.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>הסרת VB-CABLE לא הושלמה. האפליקציה הזאת נשמרה כדי לאפשר ניסיון נוסף.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE מנתב את ההשמעה דרך האפליקציה. יש לבחור רמקולים בתוך SoundCurrent. VB-CABLE הוא תוכנה של VB-Audio הנתמכת בתרומות: https://vb-cable.com — תרומות מתקבלות בברכה.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>הגדרות VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>לא ניתן לפתוח את הגדרות VB-CABLE. הפעילו מחדש את Windows אם מנהל ההתקן הותקן או עודכן זה עתה, ואז נסו שוב.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>הגדרת VB-CABLE הסתיימה. הפעילו מחדש את Windows עכשיו לפני השימוש באקולייזר או בהגדרות VB-CABLE. התקני השמע הקודמים שהוגדרו כברירת מחדל נשמרו במקומות שבהם עדיין היו זמינים.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>הגדרת VB-CABLE מחייבת הפעלה מחדש של Windows. יש להפעיל מחדש לפני השימוש באקולייזר או פתיחת הגדרות VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>הגדרת VB-CABLE בוטלה או לא הושלמה (קוד %1). SoundCurrent נשאר מותקן כדי לאפשר ניסיון נוסף.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>עדיין אין ל־VB-CABLE התקני השמעה או הקלטה שמישים. יש להשלים את Remove Driver בתוכנית ההתקנה הרשמית, להפעיל מחדש את Windows ולפתוח שוב את %1 להתקנה מחדש של מנהל ההתקן. יש להפעיל את CABLE Input ואת CABLE Output בהגדרות הצליל של Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>הגדרת עוצמת הקול של VB-CABLE לא הושלמה (קוד %1). SoundCurrent נשאר מותקן. יש לפתוח את הגדרת מנהל התקן השמע באישור מנהל מערכת ולאחר מכן להפעיל מחדש את Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE נשמר משום שאפליקציית SoundCurrent האחרת מותקנת. הסירו אותו עם האפליקציה האחרונה אם תוכנות אחרות אינן זקוקות לו.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>וקטורסקופ</translation>
    </message>
    <message>
      <source>View</source>
      <translation>תצוגה</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>ויולה</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>כינור</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>הפלט הווירטואלי דורש פריסת ערוצים נתמכת של 48 kHz בתבנית נקודה צפה</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>מיקוד בקול</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>קול</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>שמע WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>פלט WAVE חורג מהאורך המוצהר שלו</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>בהמתנה למיקרופון.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>חם</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>אולם חם</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>חמימות</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>צורת גל</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>לאן Windows שולח את הצליל לעיבוד: SoundCurrent Audio או מנהל התקן שמע וירטואלי אחר. עליו להשתמש ב-48 kHz והוא מוסתר מרשימת הפלט כל עוד הוא נבחר.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>רעש לבן</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>מערכת ההאזנה כולה</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>רוחב</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM לשמע של Windows אינו זמין</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows לא הצליח לאמת את חתימת קובץ ההפעלה של VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>ב־Windows קיימת רשומת מנהל התקן של VB-CABLE, אך אין נקודות קצה שמישות של הכבל. יש לבדוק תחילה ש־CABLE Input ו־CABLE Output מופעלים בהגדרות השמע של Windows. להתקנה מחדש: יש ללחוץ על Remove Driver בתוכנית ההתקנה הרשמית שתיפתח כעת, להפעיל מחדש את Windows, ואז לפתוח שוב את %1 באפליקציה וללחוץ על Install Driver. יש להפעיל מחדש פעם נוספת לפני השמעת שמע דרך SoundCurrent. הסרת הכבל המשותף הזה משפיעה על אפליקציות אחרות שמשתמשות בו.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>ב-Windows יש רישום של מנהל התקן VB-CABLE, אך נקודת הקצה להשמעה או להקלטה אינה זמינה. אם כבר הפעלתם מחדש, פתחו את %1 לתיקון. הפעילו את CABLE Input ואת CABLE Output בהגדרות השמע של Windows אם הם מושבתים.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows יבקש אישור מנהל מערכת עבור תוכנת ניהול מנהלי ההתקנים החתומה. תוכנית ההתקנה תודיע אם נדרשת הפעלה מחדש.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>יין</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>כתיבה למאגר הרמקולים</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>כתיבת שמע הבדיקה לניגון</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>מספר שגוי של שדות המופרדים בנקודתיים</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>כן</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>כן לכול</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>אפס מכבה כל אפקט. אפקטי האזנה אלה חלים על השמעה ברמקולים, ולא על תיקון המיקרופון.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>הוספת 0-30 שניות לרינדור דעיכת האפקטים</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>עקיפת EQ, אפקטים, הגברים והשתקה</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>ביטול מרווח הרמה האוטומטי של EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>הגבר מפורש של המטריצה; כל נתיב מסיר את נתיבי ברירת המחדל</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>שפת הממשק; קודי שפה שאינם נתמכים משתמשים באנגלית</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>מסנן מעביר גבוהים אופציונלי לערוץ</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>מסנן מעביר נמוכים אופציונלי לערוץ (למשל LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>כוונון רמת ערוץ הפלט, בין -60 ל־+24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>הגבר כולל לאחר העיבוד, בין -84 ל־+24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ מסוג פעמון לערוץ פלט אחד; אפשר לחזור לפי הצורך</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>יחס האות המעובד 0-1 (מפעיל השהיה)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>יחס האות המעובד 0-1 (מפעיל הדהוד)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>