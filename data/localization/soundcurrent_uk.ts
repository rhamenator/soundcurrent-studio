<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="uk" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (зараз вибрано)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (оригінальна модель; не SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (відновлений вибір)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [власний]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> і </translation>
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
      <translation> · моно</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · USB-мікрофон не виявлено</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · стерео</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

Технічні подробиці:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Тека не знайдена.
Будь ласка, перевірте, що вказане правильне ім'я теки.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Файл не знайдено.
Будь ласка, перевірте, що вказане правильне ім'я файлу.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Програма залишається відкритою; ваші налаштування збережено.</translation>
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
Імпортувати до вашої бібліотеки?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: виміряно %2%3 dB; запропоновано %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: сигнал %2, фон %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: надто тихо для вимірювання</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 вже існує.
Бажаєте перезаписати його?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 від’єднано. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Операція не вдалася: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 вже запущено або блокування його екземпляра недоступне</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 працює. Закрийте його перед використанням SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Налаштування %1 не завершено. Саму програму %2 установлено. Скористайтеся %3 у меню «Пуск», щоб повторити спробу; причину наведено в деталях установлення.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Налаштування %1 не завершено. Спробуйте знову через ярлик у меню «Пуск».</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' захищено від запису.
Бажаєте видалити незважаючи на це?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 секунд (типово: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (типово: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (типово: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (типово: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 вихідних каналів (типово: кількість вхідних каналів)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 каналів</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Компонент не можна відняти двічі або від нього самого.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Потрібна виміряна характеристика тракту; коригувальні фільтри віднімати не можна.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Потрібна виміряна характеристика компонента; коригувальні фільтри віднімати не можна.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Потрібен приватний каталог середовища виконання користувача</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Перервати</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Колір акценту</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Акустика</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Активний / пасивний / невідомий</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Додати профіль JSON до збереженої бібліотеки.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Додати фільтр</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Додати точку</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Налаштуйте вихід після еквалайзера в діапазоні від −60 до +12 dB. Більше підсилення може спричинити кліпінг.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Налаштуйте цю частотну смугу відносно профілю природного голосу</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Налаштовуваний загальносистемний еквалайзер для PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Додатково</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Розширені елементи керування звуковими ефектами</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Повітряність</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Усі бренди</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Усе обладнання</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Усі серії</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Усі файли (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Усі виробники</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Усі типи акустичних систем</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Усі підтипи</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Дозволити справжній вихід як джерело відтворення</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Також видалити VB-CABLE (використовується офіційний засіб видалення; потрібне перезавантаження)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Бурштин</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Відомості про підсилювач</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Підсилювач</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Підсилювач / ресивер</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Профіль моделі підсилювача</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Відомості про профіль підсилювача</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Профілі підсилювачів потребують електричних вимірювань із відомим навантаженням акустичних систем, входом і налаштуваннями тембру. Імпортуйте файл виміряної корекції; криві підсилювачів не виводяться з маркетингових характеристик.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Амплітуда</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Установлено оновлення програми. Скористайтеся командою виходу та відкрийте програму знову, щоб завантажити його; закриття цього вікна залишає попередню версію запущеною.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Аналіз &amp;&amp; калібрування</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Частота дискретизації аналізу</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Інший вихід SoundCurrent Studio уже працює</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Уже працює інша програма SoundCurrent або засіб установлення аудіодрайвера. Завершіть її роботу перед відкриттям цієї програми.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Уже працює інший еквалайзер SoundCurrent. Завершіть роботу EQ або Studio перед відкриттям іншої програми.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Уже працює інший мікрофонний фільтр SoundCurrent</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Виявлено аудіотракт іншого еквалайзера: %1. Завершіть його роботу перед використанням SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Вигляд</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Мікшер програм</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Потоки програм недоступні. Потрібні служба сумісності PulseAudio у PipeWire та pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Потоки програм на поточному пристрої виведення. Ці регулятори змінюють гучність окремих програм в операційній системі.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Оновлення програми</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Оновлення програми</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Застосовано</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Застосувати</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Застосувати корекцію підсилювача?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Застосувати зміни</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Застосовуйте лише якщо ці умови відповідають вашій системі.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Застосувати профіль</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Застосувати налаштування</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Застосувати запропоновані налаштування EQ</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Ви впевнені, що хочете видалити '%1'?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Стрілки змінюють вибрану точку; Delete видаляє її.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Аудіоміст не запустився</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Буферизація звуку</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Установлення аудіодрайвера</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Налаштування аудіодрайвера завершено. Перезапустіть Windows перед використанням SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Налаштування аудіодрайвера не завершено: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Помилка аудіо: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Помічник відновлення аудіо</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Не вдалося запустити допоміжну програму відновлення маршруту аудіо. Відновіть або перевстановіть SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Налаштування аудіо</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Не вдалося завершити налаштування аудіо</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Помилка налаштування аудіо. Якщо VB-CABLE щойно встановлено, перезапустіть Windows і спробуйте знову.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Засіб налаштування аудіо відсутній. Відновіть або повторно встановіть SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Триває налаштування аудіо. Обробку призупинено; програма залишається відкритою.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Автоматичний запас %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Автоматично</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Автоматично (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Автоматично (за під’єднаними пристроями)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Автоматично (за під’єднаними мікрофонами)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Автоматичний запас рівня EQ</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Автоматична маршрутизація аудіо недоступна</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Автоматичний діапазон</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Автоматично коригувати звук під’єднаного мікрофона; натисніть, щоб обійти мікрофонний EQ</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Середнє</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Усереднений спектр</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Назад</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Колір тла</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Баланс</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Положення балансу</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Збалансований</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Підсилення смуги %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Смуги</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Індикатори поруч із повзунками показують оцінені рівні після EQ. Червоний текст піків попереджає про можливий кліпінг.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Підсилення басів</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Послаблення басів</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Підсилення басів</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Підсилення басів додає ваги низьким частотам; присутність додає деталізації високим частотам; ширина стерео розширює стереообраз; реверберація приміщення додає відбиття кімнати; компресія вирівнює рівні й піднімає тихіші фрагменти під піковою стелею. Це може підвищити вихідний рівень.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Частота басів</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Бас-гітара</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Чорна</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Синій</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Поличкова акустична система</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Коробкове забарвлення</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Бренд</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Бренд, серія та модель обов’язкові (не більше 120 символів у кожному полі).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Яскравий</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Коричневий</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Коричневий шум</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Перегляд усіх профілів обладнання / редактор</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Бордовий</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Обійти обробку Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Пакет кабелю перевищує місткість буфера захоплення</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Кінцевий пристрій запису віртуального кабелю не підтримує стереозвук 48 kHz у форматі з рухомою комою в спільному режимі</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Калібрувальний тестовий сигнал</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Рівень калібрувального тону</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Калібрування працює з графічними видами. Виберіть вид, відмінний від тюнера.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Скасувати</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Скасувати рендеринг</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Не вдалося отримати блокування спільного сеансу SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Не вдалося підключити потоки PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Не вдалося створити цикл PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Не вдалося створити потоки PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Не вдалося створити папку профілів підсилювача.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Не вдалося створити вихідний файл WAVE</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Не вдалося створити тимчасовий вихідний каталог</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Не вдалося створити папку профілів.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Не вдалося створити блокування спільного сеансу SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Не вдалося створити каталог налаштувань користувача</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Не вдалося завершити перевірку запущених еквалайзерів; SoundCurrent не ввімкне обробку.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Не вдалося завершити збереження профілю підсилювача.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Не вдалося завершити збереження бібліотеки профілів.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Не вдалося завершити збереження налаштувань.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Не вдалося перевірити запущені еквалайзери; SoundCurrent не ввімкне обробку.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Не вдалося відкрити вхідний файл WAVE</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Не вдалося захистити тимчасовий каталог виводу</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Не вдалося опублікувати вихідний файл: %1; виберіть нове ім’я у файловій системі, що підтримує жорсткі посилання</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Не вдалося прочитати бібліотеку профілів.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Не вдалося прочитати профіль або файл перевищує 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Не вдалося прочитати частотну характеристику або файл перевищує 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Не вдалося зберегти профіль підсилювача.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Не вдалося зберегти бібліотеку профілів.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Не вдалося зберегти профіль.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Не вдалося зберегти налаштування</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Не вдалося перейти до позиції аудіоданих WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Не вдалося почати вимірювання: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Записано байтів: %1, байтів шуму: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Записати еталон</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Віолончель</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Центр</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Центральний</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Центральна акустична система</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Змінити стандартний аудіопристрій</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Перейти до детального перегляду</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Перейти до перегляду списком</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Зміни застосовуються негайно</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Зміни діють одразу. Темна — початковий вигляд SoundCurrent. «Як у системі» перемикає Темну й Світлу за налаштуванням системи та використовує Високу контрастність, коли її ввімкнено. Будь-який колір акценту підходить до будь-якої теми й за потреби коригується, щоб текст лишався читабельним.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Канал</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>Канал %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>Кількість конфігурацій каналів не відповідає рушію</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Підсилення каналу з кроком пів децибела</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Індекси каналів починаються з 1 і мають указувати на наявні канали</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Індекси каналів починаються з 1. Наявні вихідні файли ніколи не перезаписуються.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Індикатори каналів</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Мікшер каналів</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Канали</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Канали та маршрутизація</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Перевірити оновлення</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Перевірка %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Перевірка опублікованих оновлень…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Перевіряє опубліковані версії та завантажені інсталятори. Жодне оновлення не встановлюється автоматично.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Обрати</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Виберіть назву, яка не належить вбудованому пресету.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Виберіть джерело відтворення</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Виберіть лише одну дію налаштування аудіо.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Вибрати папку оновлень…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Хроматичний</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Блок даних виходить за межі RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Акустична система для кінотеатру</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Чіткість</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Класична музика</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Чистий голос</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Очистити імпортовані корекції обладнання</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Натисніть, щоб увімкнути або вимкнути еквалайзер</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Ризик кліпінгу · оцінений пік %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Закрити</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Закрити діалог, зберігши застосовану корекцію.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Колонна акустична система для озвучення</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Сумарна характеристика динаміків/підсилювача/мікрофона/кімнати; це не окреме вимірювання обладнання. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Компресія</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Атака компресора</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Коефіцієнт компресора</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Відновлення компресора</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Поріг компресора</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Умови</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Перед вимірюванням під’єднайте вихід і мікрофон.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Підключення звуку</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Акустична система зі сталою шириною променя</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Копіювати</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Коригувальний еквалайзер</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Фільтри корекції:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Профіль корекції (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Не вдалося виділити пам’ять для стану ефектів</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Не вдалося закрити вихідний файл WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Не вдалося створити приватну тестову папку</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Не вдалося створити папку налаштувань мікрофона</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Не вдалося створити папку пресетів.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Не вдалося створити тихий сигнал із плавною зміною частоти</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Не вдалося створити тестовий тон</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Не вдалося створити локальний сокет активації для %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Не вдалося видалити теку.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Не вдалося завершити збереження пресету.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Не вдалося скинути буфер виводу WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Не вдалося ініціалізувати COM для аудіо Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Не вдалося відкрити тестовий звуковий файл</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Не вдалося відтворити тихий тестовий звук</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Не вдалося відтворити тестовий звук через вибраний вихід</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Не вдалося прочитати вихідну гучність</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Не вдалося запустити %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Не вдалося зберегти пресет.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Не вдалося почати налаштування аудіо: %1. Програма залишається відкритою.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Не вдалося почати запис із мікрофона</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Не вдалося запустити мікрофонний фільтр</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Не вдалося запустити захист вихідної гучності</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Не вдалося запустити моніторинг відтворення</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Не вдалося почати вимірювання.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Не вдалося оновити налаштування автозапуску.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Не вдалося записати аудіодані WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Не вдалося записати заголовок WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Не вдалося записати сигнал із плавною зміною частоти</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Не вдалося записати налаштування мікрофона</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Не вдалося записати тестовий тон</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Підрахувати аудіопристрої</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Створити нову теку</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Створити новий профіль корекції.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Створити профіль мікрофона</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Створити нову теку</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Створити профіль</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Поточні налаштування EQ збережено.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Власний</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Власний колір акценту у форматі #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Власне тло</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Власний колір тла у вигляді #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Власний колір</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Власна копія %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Вирізати</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Загасання</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Танцювальна музика</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Темна</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Дата зміни</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Тривалість згасання</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Глибокі баси</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Затримка / ехо</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Налаштування затримки виходять за підтримуваний діапазон</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Час затримки</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Частка ефекту затримки</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Частка ефекту затримки у відсотках</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Частка ефекту затримки · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Видалити</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Видалити цей збережений власний профіль.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Денім</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Метадані виведення перевищують 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Метадані виведення потребують оціненого профілю.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Детально</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Теки</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Тека:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Вимкнути доступ до мікрофона</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Відкинути</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Верхня межа відображення</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Чутливість відображення</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Пожертвувати</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Двічі клацніть порожнє місце на графіку, щоб додати туди смугу.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Завантаження оновлення %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Завантаження оновлення %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Завантажує інсталятор із випуску цього застосунку на GitHub, перевіряє підпис випуску й контрольні суми SHA-256 і запитує перед установленням.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Перетягуйте точки кривої або налаштовуйте вибрану смугу нижче.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Перетягуйте точки, щоб формувати корекцію. Подвійне клацання додає точку.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Спорожнити буфер тестового відтворення</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Намальована корекція є налаштуванням прослуховування, а не вимірюванням обладнання.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Диск</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Налаштування драйвера не вдалося (код %1). Жодні параметри безпеки Windows не змінено.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Без ефекту</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Дубльоване аудіоз’єднання Studio</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Сутінки</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Ехо та простір</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Редагувати / зберегти копію</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Редагувати копію, не змінюючи оригінал.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Пресет ефектів</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Хвіст ефекту</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Ефекти</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Ефекти перевищують ліміт пам’яті стану попереднього прослуховування у 128 MiB</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Електронна музика</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Параметри поліпшення звуку поза підтримуваними діапазонами</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Перелічити аудіопристрої</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Перелічити пристрої</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Еквалайзер</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Сторінки еквалайзера та налаштувань</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Конфлікт між еквалайзерами</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Крива еквалайзера. Виберіть точку або перетягніть її, щоб змінити частоту й підсилення.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Еквалайзер вимкнено. Windows вибрала фізичний вихід безпосередньо.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Еквалайзер вимкнено. Аудіо використовує звичайний вихід.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Еквалайзер досі працює. Скористайтеся значком у системному треї, щоб відкрити його знову або завершити роботу.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Еквалайзер вимкнено</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Еквалайзер увімкнено</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Увімкнення або вимкнення еквалайзера</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Бренд обладнання</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Серія обладнання</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Вид обладнання має бути акустична система, мікрофон або підсилювач.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Профіль обладнання (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Редактор профілів обладнання</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Профілі обладнання (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Профілі обладнання за брендом, серією та моделлю</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Профілі обладнання — бренд / серія / модель</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Ресурс обладнання відсутній.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Підтип обладнання</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Тип обладнання</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Еспресо</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Оцінити профіль</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Оцінений вихідний рівень поблизу смуги %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Оцінений вихід поблизу %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Оцінений вихідний пік і ризик кліпінгу</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Оцінений загальний вихідний рівень</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Оцінений загальний вихідний пік: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Оцінений пік %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Оцінений пік: EQ вимкнено</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Оцінений пік: очікування аудіо</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Оцінений рівень після EQ поблизу цієї частоти</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Оцінений вихідний пік після EQ, з урахуванням вихідного підсилення та балансу</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Оцінений профіль</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Схема 4 потребує статусу оціненого профілю.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Оцінені профілі потребують метаданих виведення.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Оцінені профілі потребують методу й обмежень.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Оцінена характеристика виходить за підтримуваний діапазон.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Забагато блоків RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Завершити роботу SoundCurrent Studio і відновити звичайне аудіо</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Розширена тестова мова</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Експандування / компресія</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Очікується профіль обладнання у форматі JSON. Імпортуйте текст частотної характеристики кнопкою імпорту характеристики.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>У кожному рядку даних очікуються частота в Hz і відносна виміряна характеристика в dB.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Експортувати</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Експортувати JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Експортувати профіль</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Експортувати вибраний профіль у файл JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Розмір FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Кроки в іграх FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Серія</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Зворотний зв’язок</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Файл</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Ім'я файлу:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Файли</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Тип файлів:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Добротність фільтра Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Тип фільтра</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Значення фільтра мають бути числами.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Фільтри перевищують межі частоти, підсилення або Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Пошук теки</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Рівна характеристика</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Підлогова акустична система</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Тека</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Як у системі</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Ліс</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Вперед</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Кадри: %1 · FFT: %2 ms · Роздільність: %3 · Вікно: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Зупинити зображення</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Частота</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Частота в Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Частотна шкала</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Ефекти передніх каналів L/R (підтримується моно); інші канали зберігають власні ефекти Studio. Нульові значення обходять кожен ефект.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Передній лівий</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Передній правий</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Підсилення</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Підсилення / полярність</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Підсилення в dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Ігри</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Йти назад</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Йти вперед</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Перейти до батьківської теки</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Золотий</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Графітова</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Сірий</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Зелений</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Сітка</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Гітара</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Навушники</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Верес</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Довідка</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Приховати розширене керування</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Висока контрастність</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Фільтр високих частот</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Поличковий фільтр високих частот</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Високочастотний поличковий фільтр</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Хіп-хоп</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Тривалість історії</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Скільки децибел графік показує нижче свого верхнього краю. Збільште значення, щоб побачити рівень шуму. Ctrl+коліщатко миші на графіку теж змінює його.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Я розумію, що невідомі впливи кімнати, мікрофона, одягу та розташування залишаються в цій оцінці.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Лід</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ігнорувати</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Імпортувати</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Імпортувати JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Імпорт, створення та редагування профілів обладнання</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Імпортувати профіль обладнання</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Імпортувати виміряну корекцію підсилювача</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Імпортувати виміряний профіль</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Імпортувати профіль?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Імпортувати відносну виміряну характеристику</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Імпортувати текст характеристики</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Імпортовано %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Акустична система для вбудовування в стіну</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Включати попередні версії</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Неповні вихідні дані WAVE</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Ініціалізувати захоплення аудіо</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Ініціалізувати запис мікрофона</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Ініціалізувати вихід динаміків</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Ініціалізувати тестове відтворення</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Вхідний файл WAVE</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Вхідний канал</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Вхідне підсилення</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Вхід має більше каналів, ніж конфігурація Studio; виберіть відповідну або більшу конфігурацію</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Вхідний файл закороткий для RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Вхід: PCM16/24/32 або float32 RIFF/WAVE. Вихід: float32 у розширюваному форматі WAVE.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Установіть SoundCurrent Audio через налаштування аудіодрайвера, а потім знову відкрийте застосунок, щоб увімкнути маршрут мікрофона.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Установити VB-CABLE, якщо він відсутній (дозвіл адміністратора)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Установлюйте нові пакунки поверх цієї версії — видалення не потрібне. Пресети й профілі зберігаються. Збережіть свою роботу, завершіть роботу програми (закриття вікна залишає її запущеною), установіть оновлення та відкрийте знову.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Установіть або оновіть %1. Видаляти попередню версію не потрібно. Ваші налаштування, пресети та профілі обладнання буде збережено.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Установити або оновити спільний драйвер SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Установити оновлення</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Установлена версія: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Інструмент</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Мова інтерфейсу</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Некоректна смуга еквалайзера</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Неприпустимий розмір RIFF</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Некоректна кількість каналів Studio</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Некоректна назва каналу Studio або список фільтрів</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Некоректна кількість каналів у профілі Studio</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Некоректне аудіоз’єднання Studio</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Некоректна матриця маршрутизації Studio</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Неприпустимі налаштування Studio</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Неприпустиме вирівнювання кадрів або байтова швидкість WAVE</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Неприпустимий буфер читання WAVE</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Некоректні налаштування аналізу. Вікно FFT не має перевищувати 250 ms, а частоти мають бути в межах захопленої звукової смуги.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Неприпустимий аудіомаршрут: захоплення відтворення потребує окремого джерела</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Недійсний процес, що запитує налаштування аудіо.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Неприпустимий калібрувальний аудіосигнал</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Некоректне підсилення каналу або забагато смуг еквалайзера</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Некоректна кількість параметрів поліпшення звуку</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Некоректний тип даних параметра поліпшення звуку</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Некоректні налаштування покращення звуку</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Неприпустимі налаштування еквалайзера</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Неприпустимий підтип обладнання або тип живлення</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Некоректний тип оцінюваного обладнання.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Некоректний статус оціненого профілю.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Некоректний тип фільтра</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Неприпустимий фільтр.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Неприпустимий скінченний числовий аргумент</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Неприпустимий формат WAVE з рухомою комою</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Неприпустиме вхідне підсилення</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Неприпустимий виміряний профіль підсилювача. Потрібні модель, джерело вимірювання через HTTPS, умови та 1–16 фільтрів PK/LS/HS у допустимих межах. Формат профілю дивіться в README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Неприпустиме налаштування мікрофона</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Неприпустима або невпорядкована виміряна характеристика.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Неприпустимі або невпорядковані дані характеристики.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Неприпустимий вихідний формат WAVE</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Неприпустима вихідна маска каналів динаміків</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Неприпустимий буфер обробки</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Неприпустима бібліотека профілів.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Неприпустима відповідь pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Неприпустима точка характеристики.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Некоректні індекси каналів або коефіцієнт змішування</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Некоректне числове значення аудіоз’єднання</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Неприпустимий буфер маршрутизації</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Неприпустима матриця маршрутизації</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Неприпустима кількість фільтрів корекції акустичної системи</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Неприпустимий тип фільтра акустичної системи</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Неприпустимі ідентифікаційні дані акустичної системи</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Неприпустимий формат мікшування динаміків</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Неприпустима кількість значущих бітів</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Джаз</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Зберегти поточні налаштування EQ</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Збережено попереднє джерело відтворення.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Відомі характеристики компонентів</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Мова та регіональні налаштування</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Велика зала</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Лаванда</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Конфігурація каналів</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Лівий</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Баланс ліворуч/праворуч</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Інтервал оновлення індикаторів рівня</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Оновлення рівнів</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Бібліотека перевищує 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Світла</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Лімітер</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Лінійна</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Лінійне підсилення аудіотракту (від’ємне = інверсія полярності)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Отримати список аудіопристроїв</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Список місць та закладок</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Списком</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Пресет прослуховування</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Наживо</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Активна схема відрізняється від підготовленої</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Лоу-фай</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Завантажити пресет</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Заблокувати EQ</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Заблокувати налаштування еквалайзера</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Логарифмічна</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Перегляд в:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Тонкомпенсація</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Фільтр низьких частот</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Поличковий фільтр низьких частот</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Низькочастотний поличковий фільтр</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Компенсувальне підсилення</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Керування профілями</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Мандоліна</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Виробник</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Максимальна частота</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Досягнуто максимальної кількості профілів підсилювачів: 32.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Максимальна ширина стерео</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Виміряти</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Виміряйте мікрофоном, як колонки та приміщення змінюють звук, і перегляньте запропоновані поправки еквалайзера відтворення.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Виміряти характеристику акустичних систем, приміщення та мікрофона</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Виміряний тракт</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Виміряне місце прослуховування</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Виміряна корекція моделі додається до вашого EQ для прослуховування. Ви все ще можете додати баси або налаштувати будь-яку смугу. Використовуються обережні межі підсилення; вплив приміщення й підсилювача потребує вимірювання всієї системи.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Виміряна характеристика</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Виміряна характеристика, якщо є. Вертикальна шкала — у відносних дБ.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Виміряні характеристики мають перекриватися щонайменше на дві октави.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Умови вимірювання обов’язкові.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Умови вимірювання: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Дані вимірювання були неповними.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Вимірювання не вдалося. Спробуйте вищий тестовий рівень або перемістіть мікрофон ближче.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Помилка вимірювання: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Вимірювання зупинено.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Вимірювання: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Метал</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Індикатори показують поточне відтворення</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Підсилення мікрофона</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Мікрофон</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Налаштування мікрофона %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Мікрофонний EQ вимкнено.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Доступ до мікрофона вимкнено.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Аудіоміст мікрофона не запустився</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Запис із мікрофона зупинився під час відтворення</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Запис із мікрофона зупинився під час тесту</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Помилка мікрофона: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Мікрофонний фільтр не з’явився</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Мікрофонний фільтр зник</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Налаштування підсилення мікрофона</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Вхідний пристрій мікрофона</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Обробка запису мікрофона зависла</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Запис із мікрофона має кліпінг. Зменште підсилення мікрофона або додаткове підсилення та повторіть вимірювання.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>АЧХ мікрофона</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Аудіотракт мікрофона</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Перевищено час очікування запуску мікрофона</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Північ</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Мінімальна частота</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>М'ята</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Відсутній байт заповнення RIFF</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Відсутнє значення параметра</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Аудіодані WAVE відсутні або неповні</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Метадані формату WAVE відсутні, дублюються або завеликі</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Суміш</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Мікшер</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>Модель</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>Моно</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>Мох</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Перемістіть праворуч, щоб розширити регулювання.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Рухайте до L або R, щоб послабити протилежний канал; у центрі обидва зберігають повний рівень</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Фільми</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Кілька блоків даних WAVE не підтримуються</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Музичний режим</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Вимкнути звук</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Моє обладнання</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Назва</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>EQ природного голосу</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>EQ природного голосу ввімкнено · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Увімкнення або вимкнення мікрофонного еквалайзера природного голосу</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Темно-синій</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Нова тека</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Новий профіль</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Новий відрендерений файл WAVE</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Нічне прослуховування</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Ні</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Немає активних аудіопотоків програм.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Аудіомаршрут не знайдено</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Імпортовану корекцію обладнання не вибрано.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Виміряну корекцію підсилювача не вибрано. Маркетингових характеристик частотного діапазону недостатньо для побудови кривої корекції.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Мікрофон не під’єднано.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Корекцію моделі не вибрано. Ваш EQ для прослуховування працює як звичайно.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Новішої опублікованої версії не знайдено. Завантажені інсталятори також перевіряються.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Немає доступного вихідного пристрою.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Вихідний пристрій не під’єднано.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Джерело відтворення не було вибрано, тому використовується %1. Змінити його можна в полі «Джерело відтворення».</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Ні для всіх</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Без корекції — використовувати власний EQ</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Недостатньо широкосмугових еталонних даних.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Нотна сітка</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Зараз грає: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Формат чисел і дати</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Кількість смуг еквалайзера</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Океан</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Октавна</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Офлайн</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Офлайн-рендеринг WAVE</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Офлайн-редагування — не змінювати поточне відтворення</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Автономне редагування. Поточне відтворення зберігає останню конфігурацію Studio для обробки в реальному часі.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Офлайн-рендеринг і беззвучні тести індикаторів підтримують усі канали.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Всеспрямована акустична система</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Увімкнено · Відтворення через %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Підтримується лише WAVE PCM16/24/32 або float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Підтримується лише RIFF/WAVE з порядком байтів little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Під час входу запускається лише одна програма SoundCurrent. Увімкнення цієї опції замінює налаштування автозапуску іншої програми. Якщо доступний значок у системному треї, програма запускається у фоні.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Відкрити</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Відкрити налаштування Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Відкрити панель керування VB-Audio для налаштування затримки кабелю та внутрішньої частоти дискретизації. Зміни під час роботи аудіо можуть перервати відтворення.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Відкрити панель керування VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Відкрити збережене повне налаштування (.scall) для Studio і EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Відкрити все</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Відкрити аудіопотік</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Відкрити потік захоплення кабелю</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Відкрити пристрій запису кабелю</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Відкрити пристрій</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Відкрити керування гучністю пристрою</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Відкрити інтерфейс читання мікрофона</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Відкрити завантаження версій</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Відкрити пристрій динаміків</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Відкрити вихідний потік динаміків</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Відкрити інтерфейс запису тестового відтворення</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Відкрити оцінену характеристику та корекцію в редакторі. Нічого ще не збережено й не застосовано.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Відкрити папку оновлень</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Відкриття інсталятора %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Помаранчевий</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Акустична система для вулиці</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Вихідний файл уже існує; виберіть нове ім’я файлу</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Вихідний пристрій</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Вихідний пристрій більше недоступний</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Вихідні дані перевищують обмеження RIFF/WAVE у 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Вихідне підсилення</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Вихід не має каналів керування гучністю</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Виведення, буферизація, вигляд, мова, запуск і оновлення</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Загальний вихід</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Блідо-блакитний</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Блідо-зелений</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Палітра</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Панельна акустична система</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Папір</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Батьківська тека</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Вставити</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Пік</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Пік до кліпінгу: %1; обрізані відліки: %2; неприпустимі відліки: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Пікова стеля</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Утримання піків</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Позначки піків</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Дзвоновий фільтр</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Дзвоновий фільтр</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Фосфор</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Фортепіано</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Рожевий</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Рожевий шум</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Потоки PipeWire у реальному часі підтримують щонайбільше 64 канали; для більших конфігурацій використовуйте автономний рендеринг</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Збій потоку PipeWire</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Відтворити тихий тестовий звук і переглянути запропоновані зміни EQ для відтворення</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Відтворення</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Монітор відтворення</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Джерело відтворення</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Пристрій джерела відтворення</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Відтворення логарифмічного свіпу від 20 Hz до 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Відтворення коричневого шуму приблизно %1 с</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Відтворення рожевого шуму приблизно %1 с</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Відтворюється тихий тестовий звук. Зупиніть його, якщо він неприємний.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Відтворення білого шуму приблизно %1 с</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Під’єднайте мікрофон, щоб вибрати його профіль</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Сливовий</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>Подкаст</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>Поп</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>Портативна акустична система для озвучення</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Вихідне підсилення</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Вихідне підсилення після еквалізації</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Вихідне підсилення має бути скінченним і в межах від -84 до +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Значення вихідного підсилення в децибелах</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Присутність</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Частота присутності</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Назва пресету:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Запобігати змінам пресетів, смуг EQ, вихідного підсилення та балансу</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Прослухати</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Попереднє прослуховування тимчасове. Закриття редактора відновлює попередню корекцію.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Профіль</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Відомості про профіль</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Профіль перевищує межу 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Бібліотека профілів перевищує 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Метадані профілю надто довгі.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Профіль має бути читабельним і меншим за 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Профілі застосовуються одразу після вибору.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Профілі потребують 1–32 фільтрів корекції.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Опубліковані джерела вимірювань: &lt;a href="https://www.spinorama.org/"&gt;Вимірювання акустичних систем / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Калібрування Dayton за серійним номером&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Калібрування miniDSP за серійним номером&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Графіки мікрофонів Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Графік характеристики AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Вимірювання підсилювачів&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Опубліковані профілі потребують джерела вимірювання через HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Не вдалося перевірити опубліковані версії. Скористайтеся командою «Відкрити завантаження версій»; завантажені інсталятори й далі виявляються локально.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Опублікована характеристика та редаговані криві корекції</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Доступне опубліковане оновлення %1. Відкрийте завантаження версій, установіть поверх цієї версії та відкрийте програму знову.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Доступне опубліковане оновлення %1. Скористайтеся «Установити оновлення», щоб завантажити, перевірити й установити його.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Ударні баси</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Фіолетовий</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Тихий логарифмічний частотний свіп</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Вийти</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Вийдіть із %1 перед видаленням програми.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Вийдіть із %1 перед оновленням. Закриття вікна залишає програму запущеною. Видаляти її не потрібно.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Вийти із SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Закрийте всі запущені програми SoundCurrent перед зміною спільного драйвера. Після видалення однієї програми драйвер залишиться, якщо інша все ще його використовує.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Перед установленням драйвера закрийте всі запущені еквалайзери. Під час видалення останньої програми SoundCurrent її деінсталятор пропонує видалити VB-CABLE. Іншим програмам також може бути потрібен цей кабель. Додаткові кабелі A/B не входять до комплекту.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Вийти з програми</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Закрийте запущені застосунки SoundCurrent і дочекайтеся завершення відновлення аудіо перед зміною спільного аудіодрайвера.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Перед зміною VB-CABLE закрийте такі компоненти: %1.</translation>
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
      <translation>Прочитати аудіопристрій</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Прочитати ідентифікатор аудіопристрою</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Прочитати назву аудіопристрою</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Прочитати властивості аудіопристрою</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Прочитати аудіо кабелю</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Прочитати інтерфейс захоплення кабелю</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Прочитати конфігурацію каналів кабелю</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Прочитати розмір пакета кабелю</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Прочитати маску динаміків кабелю</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Прочитати ідентифікатор стандартного виходу</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Прочитати стандартний вихідний пристрій</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Прочитати формат мікшування мікрофона</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Прочитати розмір пакета мікрофона</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Прочитати відліки мікрофона</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Прочитати розмір наступного пакета кабелю</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Прочитати наступний пакет мікрофона</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Прочитати рівень заповнення вихідного буфера</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Прочитати рівень виходу</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Прочитати стан вимкнення звуку виходу</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Прочитати рівень динаміків</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Прочитати формат мікшування динаміків</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Прочитати стан вимкнення звуку динаміків</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Прочитати вихідний інтерфейс динаміків</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Прочитати гучність динаміків</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Прочитати рівень заповнення буфера тестового відтворення</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Прочитати формат мікшування віртуального виходу</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Задній лівий</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Задній правий</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Нещодавні місця</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Червоний</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Повторити</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Повторити останню скасовану зміну еквалайзера</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Повторити останню скасовану зміну на вибраній сторінці (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Порівняння з еталоном охоплює джерело звуку, кімнату та еталонний мікрофон. Це не ізольоване чи сертифіковане вимірювання мікрофона.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Оновити програми</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Оновити список пристроїв</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Відносні вимірювання включають характеристики акустичних систем, приміщення та мікрофона. Запропоновані зміни обмежені 3 dB для кожної виміряної частоти.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Звільнити аудіо кабелю</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Звільнити пакет мікрофона</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Звільнити буфер динаміків</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Звільнити буфер тестового відтворення</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Нагадувати про доступні оновлення або потребу перезапуску</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Видалити VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Видалити точку</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Видалити вибране</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Видалити вибраний аудіотракт</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Видалити також спільний драйвер VB-CABLE? Іншим користувачам, застосункам запису або голосовим інструментам він може бути потрібен. Підтвердьте, щоб відкрити офіційну програму видалення, а потім натисніть Remove Driver. Відмовтеся, щоб зберегти кабель і видалити лише SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Перейменувати</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Відрендерити аудіофайл…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Рендеринг скасовано; кінцевий вихідний файл не створено</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Рендеринг: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Рендеринг: канали %1 -&gt; %2, кадри %3, частота %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Відрендерені канали: %1. Відліки з кліпінгом: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Рендеринг…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Відновити неповну інсталяцію VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Скинути</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Скинути колір акценту</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Скинути все</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Скинути всі налаштування програми й вийти? Користувацькі профілі обладнання та збережені файли залишаться. Цю дію неможливо скасувати.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Скинути всю маршрутизацію</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Скинути звукові ефекти</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Скинути тембр мікрофона</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Скинути до рівної характеристики</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Дані характеристики (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Характеристика перевищує 4096 точок.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Частоти характеристики мають зростати, а значення мають бути скінченними та в допустимих межах.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Характеристика не має придатного звукового діапазону.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Імпорт характеристики</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Характеристика потребує 2–4096 виміряних точок.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Перезапустіть Windows перед використанням VB-CABLE. Налаштування аудіо завершено, але драйвер і його параметри потребують перезапуску системи.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Перезапустіть Windows перед використанням еквалайзера або налаштувань VB-CABLE. Зміни аудіодрайвера потребують перезапуску системи.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Перезапустити зараз із вибраною мовою та форматами. Під час перезапуску застосунку звук ненадовго переривається.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Відновити типові налаштування</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Відновити скасовані налаштування EQ (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Відновити попередні налаштування EQ (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Спробувати знову</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Реверберація</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Демпфування реверберації</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Згасання реверберації</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Налаштування реверберації виходять за підтримуваний діапазон</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Частка ефекту реверберації</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Частка ефекту реверберації у відсотках</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Частка ефекту реверберації · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Переглянути оцінений профіль</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Ритмічне ехо</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Правий</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Тестова мова справа наліво</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Рок</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Реверберація приміщення</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Троянда</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Підсилення маршруту має бути від -120 до +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Аудіотракти до вибраного вихідного каналу</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Шавлія</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Пісочний</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Зберегти</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Зберегти все</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Зберегти пресет EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Зберегти налаштування Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Зберегти все як…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Зберегти як</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Зберегти копію</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Зберегти зображення</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Зберегти змінений профіль?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Зберегти пресет</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Зберегти профіль</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Зберегти профіль характеристики системи</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Збережіть свою роботу та вийдіть із запущеної програми, перш ніж продовжувати. Закриття її вікна залишає програму працювати у фоновому режимі.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Пресет «%1» збережено.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Швидкість прокручування</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Шукати бренд, серію, модель або умови вимірювання</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Другий віртуальний кабель для мікрофонного EQ</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Виберіть фільтр для оновлення або видаліть фільтри перед додаванням нових</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Вибрати все</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Вибрати смугу %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Виберіть від однієї до восьми відомих характеристик компонентів.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Виберіть цю смугу для редагування частоти, підсилення та Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Вибраний аудіопристрій недоступний</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Вибрана смуга</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Добротність Q вибраної смуги</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Частота вибраної смуги</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Підсилення вибраної смуги</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Вибраний канал</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Фільтри EQ вибраного каналу</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Вибраний вихідний пристрій більше недоступний</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Вибраний вихід від’єднано. Перемкнуто на автоматичний вихід.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Вибрані динаміки від’єднано</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Окремі тихі тони</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Установити повний рівень динаміків для EQ</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Установити рівень виходу</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Установити вимкнення звуку виходу</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Задати аудіотракт</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Налаштуйте %1 для %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Налаштування спільного драйвера %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Налаштування</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Налаштування &amp;&amp; калібрування</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Налаштування скинуто.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Не вдалося прочитати налаштування або вони перевищують 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Інсталятор не зміг перевірити драйвер. Спробуйте ще раз за допомогою %1 у програмі або меню «Пуск».</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Інсталятор відкриє підписану програму встановлення VB-Audio. Натисніть Install Driver, а потім перезавантажте Windows, перш ніж користуватися еквалайзером або налаштуваннями VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Спільний EQ та EQ каналу перевищують 96 фільтри; видаліть частину фільтрів каналу</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Видалення спільного аудіодрайвера не завершено. Цю програму збережено, щоб ви могли повторити спробу. Вийдіть з усіх запущених програм SoundCurrent і знову спробуйте видалення.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Ярлик</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Коротші інтервали частіше оновлюють рівні й більше навантажують CPU; надходження аудіо може обмежувати фактичну частоту оновлення</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Показати криву АЧХ EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Показувати лінію утримання піка, що спадає, для кожного частотного рівня</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Показати розширене керування</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Показувати акорди</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Показати дату зміни</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Показати попередні команди</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Показувати приховані файли</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Показати інші команди</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Показувати, що грає</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Показувати позначки піків на частотних рівнях</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Показувати тихі ноти</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Показати лише збережені власні профілі.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Показати розмір</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Показати тип</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Бічний лівий</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Бічний правий</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Бічна панель</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Розмір</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Визначити розмір буфера захоплення</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Визначити розмір вихідного буфера</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Визначити розмір буфера тестового відтворення</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Небо</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Коротке ехо slapback</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Сланцевий</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Малі акустичні системи</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Мале приміщення</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Менші буфери зменшують затримку, але можуть спричиняти потріскування. Автоматично зберігає типові налаштування Linux і запитує 40 мс у Windows. Пристрої можуть змінити запит. Застосувати ненадовго перезапускає активний звук.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>М’які високі частоти</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Соло</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Звукові ефекти</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio уже присутній. Якщо налаштування драйвера залишиться ввімкненим, інсталятор зареєструє цю програму й залишить спільний драйвер доступним для іншої програми SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio готовий. Відкрийте застосунок і виберіть динаміки або навушники.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio після встановлення надає власний мікрофонний аудіотракт. Із VB-CABLE одночасний мікрофонний і акустичний EQ потребує окремо встановленого другого кабелю (A або B). Виберіть цей кабель у програмах запису. Автоматичний вибір надає перевагу аудіотракту SoundCurrent, якщо він доступний.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio спрямовує відтворення через програму. Виберіть у програмі свої фізичні динаміки або навушники. Їхні апаратні драйвери зберігаються.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ уже обробляє відтворення. Завершіть його роботу перед увімкненням SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Офлайн-рендерер SoundCurrent Studio (аудіопристрій не потрібен)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Повна конфігурація SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent потрібна віртуальна аудіоточка для перенаправлення відтворення, і він її не встановлює. Установіть віртуальний аудіодрайвер із сайту його виробника, а потім перезавантажте Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Вимірювання SoundCurrent частотним розгортанням або тонами; відносно медіани; еквалайзер мікрофона обійдено. Може включати еквалайзер відтворення.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Саундбар</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Джерело</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Джерело: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Акустична система</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Калібрування акустичних систем &amp;&amp; приміщення</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Перевірка акустичних систем і приміщення</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Вимірювання акустичних систем і приміщення</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Фільтр акустичної системи поза обережно встановленими межами</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Виробник акустичної системи</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Маска каналів динаміків не відповідає кількості каналів</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Профіль моделі акустичної системи</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Відомості про профіль акустичної системи</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Ресурс профілю акустичної системи відсутній</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Тип акустичної системи</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Корекція моделі колонок/підсилювача</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Спектрограма</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Спектр</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: підсилення корекції обмежене до %1, а Q — до %2. Підсилення нижче %3 пропускаються. Вашу слухацьку передустановку додано окремо.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Запустити захоплення кабелю</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Запустити запис мікрофона</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Починайте тихо. Підвищуйте рівень лише тоді, коли мікрофон не чує тонів.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Запустити вихід динаміків</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Запустити тестове відтворення</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Запускати під час входу</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Автозапуск</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Сталь</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Зменшити значення</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Збільшити значення</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Стерео</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Ширина стерео</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Камінь</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Зупиніть калібрування мікрофона перед зміною аудіодрайвера.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Зупинити тони</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Кількість каналів Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Вихідні рівні каналів Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Канали &amp;&amp; ефекти Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Пресет ефектів Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Профіль Studio містить некоректне логічне поле</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Профіль Studio містить некоректне числове поле</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Вибраний канал Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Налаштування Studio готові. Увімкніть відтворення на вкладці Еквалайзер.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Налаштування Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Налаштування Studio завантажено для офлайн-перегляду. Вимкніть офлайн-редагування для живої роботи.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Налаштування Studio збережено.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Відняти відомі виміряні характеристики від характеристики тракту та переглянути оцінену корекцію.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Запропоновані налаштування EQ застосовано. Скористайтеся командою «Зберегти пресет», щоб зберегти їх.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Запропоновані зміни EQ для відтворення</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Акустична система об’ємного звучання</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Колір акценту системи</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Редактор профілю характеристики системи відкрито. Збережені профілі доступні в бібліотеці обладнання.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Системна гучність</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Телевізійні діалоги</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Тривалість затухання ефектів має бути від 0 до 30 секунд</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Бірюзовий</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Перевірити індикатори каналів беззвучним згенерованим сигналом</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Тестовий рівень</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Тестовий рівень поза допустимим діапазоном</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Тестовий режим</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Це місце надто близько до наявної смуги. Натомість перетягніть ту смугу.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Пакет VB-CABLE відсутній. Відновіть інсталяцію SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Аудіопроцесор несподівано зупинився.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Помічник перевірки готовності аудіо відсутній. Відновіть інсталяцію SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Власна бібліотека вміщує до 256 профілів.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Завантажений інсталятор змінився після перевірки. Нічого не встановлено.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Завантажений інсталятор не збігається з опублікованою контрольною сумою випуску й був видалений. Нічого не встановлено.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Завантажений інсталятор має недійсний цифровий підпис і був видалений. Нічого не встановлено.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Диспетчер драйверів не підписаний. Установіть підписаний випуск SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Пакет драйвера неповний або Windows не може перевірити його підпис.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>В еквалайзері вже максимальна кількість смуг (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Неповну інсталяцію VB-CABLE видалено. Перезапустіть Windows, знову відкрийте %1, натисніть Install Driver, а потім перезапустіть систему ще раз.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Не вдалося запустити інсталятор. Відкрийте папку оновлень і запустіть його після виходу.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Відсутній допоміжний засіб налаштування, що зберігає маршрути аудіо.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Спільний диспетчер драйверів відсутній. Відновіть інсталяцію застосунку.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Не вдалося зберегти оновлення в папці оновлень. Нічого не встановлено.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Не вдалося перевірити оновлення: відсутня опублікована контрольна сума. Нічого не встановлено.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Завантаження оновлення не завершилося. Нічого не встановлено.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Відповідь служби оновлень була неприпустимою. Інсталятор не відкривався.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Підпис випуску оновлення відсутній або недійсний. Нічого не встановлено.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Тема</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Типовий для теми</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Ця конфігурація Studio має більше каналів, ніж вихідний пристрій. Скористайтеся офлайн-редагуванням або виберіть сумісний пристрій.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Імпортується виміряна ХАРАКТЕРИСТИКА, а не вже інвертовані значення підсилення EQ. Підтвердьте тип обладнання. Абсолютний SPL потребує нормалізації перед імпортом.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Це оцінена залишкова характеристика, а не сертифіковане вимірювання обладнання. Невідомі впливи кімнати, мікрофона, одягу, розташування чи інтерфейсу залишаються врахованими. Опубліковані криві можуть не відповідати вашій системі. Не коригуйте глибокі провали чи невиміряні частоти.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Цей профіль змінено. Зберегти власну копію перед виходом?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Час очікування виходу еквалайзера вичерпано: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>До мікрофона дійшло замало тестового звуку. Перемістіть його ближче або трохи підвищте тестовий рівень.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Забагато фільтрів у каналі Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Забагато аудіоз’єднань Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Акустична система для гастрольного озвучення</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Позначки перехідних процесів</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Покриття перекладу: %1 із %2 повідомлень. Відсутні переклади використовують англійську. Мовні пакунки неперевірені й очікують перевірки носієм мови.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Деталі високих частот</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Підстроювання</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Підстроювання · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Усічений файл WAVE</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Усічений заголовок блока</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Усічена структура розширюваного формату WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Тюнер</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Вимкнути еквалайзер</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Увімкнути еквалайзер</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Перетворити виміряну характеристику на криву корекції.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Перед прослуховуванням увімкніть еквалайзер або корекцію мікрофона.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Вимкніть відтворення перед застосуванням нової конфігурації каналів для обробки в реальному часі</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Тип</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Укулеле</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Некласифіковане обладнання</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Скасувати дію</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Скасувати останню зміну еквалайзера</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Скасувати останню зміну на вибраній сторінці (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Видалити</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Невідомо</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Невідома програма</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Невідома опція: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Розблокувати EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Розблокуйте елементи керування та завершіть вимірювання перед редагуванням профілів.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Увімкнути звук динаміків для EQ</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Непідтримуваний формат профілю Studio</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Непідтримувана частота дискретизації або кількість каналів WAVE</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Непідтримувана кількість каналів кабелю</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Непідтримувана схема профілю обладнання (очікується 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Непідтримувана схема профілю обладнання (очікується 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Непідтримуваний підтип розширюваного формату WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Непідтримуваний тип фільтра.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Непідтримувана конфігурація каналів мікрофона</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Непідтримуваний формат запису</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Непідтримувана конфігурація каналів динаміків або частота дискретизації</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Непідтримуваний формат відліків мікшування динаміків</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Непідтримувана схема профілю акустичної системи</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Оновити</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Оновлення %1 завантажено й перевірено: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Оновлення %1 завантажено: %2. Завершіть роботу, установіть поверх наявної програми та відкрийте знову.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Оновлення %1 підписано ключем випусків SoundCurrent, і воно збігається з опублікованими контрольними сумами.

%2 закриється, і відкриється інсталятор. Установити зараз?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Папка завантаження оновлень</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Оновити вибране</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Використання: %1 [параметри]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Використовуйте тихе приміщення. Акустичні системи, приміщення та мікрофон вимірюються разом; результати включають характеристику мікрофона.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Використайте імпортоване вимірювання всього тракту. Виберіть лише виміряні характеристики компонентів цього тракту. Коригувальні фільтри ніколи не віднімаються.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Використовувати мову системи</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Використовувати регіональні налаштування системи</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Використати вибраний профіль для цього обладнання.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Використання без драйвера віртуального аудіо: виберіть вільний вихід, до якого нічого не під’єднано, з частотою 48 кГц. Усе, що під’єднано до нього, також відтворюватиме необроблений звук.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Відносна частотна характеристика, імпортована користувачем; перед використанням зазначте орієнтацію / серійний номер мікрофона або умови вимірювання гучномовця.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Профіль, створений користувачем</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE зареєстровано як драйвер, але придатні аудіокінцеві точки відсутні. Інсталятор пропонує відновлення: видаліть драйвер, перезавантажте комп’ютер, установіть драйвер знову та ще раз перезавантажте комп’ютер.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE уже встановлено. Якщо його щойно встановлено або оновлено, перезапустіть Windows перед використанням еквалайзера або параметрів VB-CABLE. Інакше виберіть динаміки в SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE уже присутній і буде використаний повторно. SoundCurrent відновлює звичайний вихід після вимкнення або використання %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE не встановлено. Відкрийте "%1", а потім перезапустіть Windows перед відкриттям параметрів кабелю.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE відсутній. Перезапустіть Windows, якщо це було запропоновано, і повторіть налаштування аудіо.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE досі присутній. Якщо видалення вимагало перезапуску, перезапустіть Windows і повторіть видалення SoundCurrent; інакше завершіть Remove Driver в офіційній програмі встановлення.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Контрольна сума пакета VB-CABLE не збігається. Відновіть інсталяцію.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Видалення VB-CABLE не завершено. Цю програму збережено, щоб ви могли повторити спробу.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE спрямовує відтворення через програму. Виберіть колонки в SoundCurrent. VB-CABLE — програмне забезпечення VB-Audio, підтримуване пожертвами: https://vb-cable.com — пожертви вітаються.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Налаштування VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Не вдалося відкрити параметри VB-CABLE. Перезапустіть Windows, якщо драйвер щойно встановлено або оновлено, і повторіть спробу.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Налаштування VB-CABLE завершено. Перезапустіть Windows зараз перед використанням еквалайзера або параметрів VB-CABLE. Попередні типові аудіопристрої збережено, якщо вони залишалися доступними.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Налаштування VB-CABLE вимагає перезапуску Windows. Перезапустіть систему перед використанням еквалайзера або відкриттям налаштувань VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Налаштування VB-CABLE скасовано або не завершено (код %1). SoundCurrent залишається встановленим для повторної спроби.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE досі не має придатних пристроїв відтворення або запису. Завершіть Remove Driver в офіційному інсталяторі, перезапустіть Windows, а потім знову відкрийте %1 для перевстановлення драйвера. CABLE Input і CABLE Output мають бути ввімкнені в параметрах звуку Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Налаштування гучності VB-CABLE не завершено (код %1). SoundCurrent залишається встановленим. Відкрийте налаштування аудіодрайвера з дозволу адміністратора та перезапустіть Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE збережено, оскільки інший застосунок SoundCurrent установлено. Видаліть його разом з останнім застосунком, якщо інше програмне забезпечення його не потребує.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Вектороскоп</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Вигляд</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Альт</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Скрипка</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Віртуальний вихід потребує підтримуваної конфігурації каналів 48 kHz у форматі з рухомою комою</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Акцент на вокалі</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Голос</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Аудіо WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>Вихідні дані WAVE перевищують заявлену довжину</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Очікування мікрофона.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Теплий</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Тепла зала</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Теплота</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Форма хвилі</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Куди Windows надсилає звук для обробки: SoundCurrent Audio або інший віртуальний аудіодрайвер. Він має працювати на 48 kHz і приховується зі списку виходів, поки вибраний.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Білий шум</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Уся система прослуховування</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Ширина</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM для аудіо Windows недоступний</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows не вдалося перевірити підпис виконуваного файлу VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>У Windows є запис драйвера VB-CABLE, але немає придатних кінцевих точок кабелю. Спочатку перевірте, чи ввімкнено CABLE Input і CABLE Output у налаштуваннях звуку Windows. Для повторного встановлення: натисніть Remove Driver в офіційному інсталяторі, який відкриється далі, перезавантажте Windows, потім знову відкрийте %1 у програмі та натисніть Install Driver. Ще раз перезавантажте комп’ютер, перш ніж відтворювати звук через SoundCurrent. Видалення цього спільного кабелю впливає на інші програми, які його використовують.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows має запис драйвера VB-CABLE, але його кінцева точка відтворення або запису недоступна. Якщо ви вже перезапустили систему, відкрийте %1 для відновлення. Увімкніть CABLE Input і CABLE Output у параметрах звуку Windows, якщо їх вимкнено.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows попросить дозвіл адміністратора для підписаного менеджера драйверів. Інсталятор повідомить, чи потрібен перезапуск.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Вино</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Записати буфер динаміків</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Записати тестове відтворення</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Неправильна кількість полів, розділених двокрапками</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Так</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Так для всіх</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Нуль вимикає кожен ефект. Ці ефекти прослуховування застосовуються до відтворення через акустичні системи, а не до корекції мікрофона.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>додати 0-30 секунд для рендерингу затухання ефектів</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>обійти EQ, ефекти, підсилення та вимкнення звуку</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>вимкнути автоматичний запас рівня EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>явне підсилення матриці; будь-який маршрут видаляє типові маршрути</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>мова інтерфейсу; для непідтримуваних кодів використовується англійська</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>необов’язковий фільтр високих частот каналу</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>необов’язковий фільтр низьких частот каналу (напр., LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>корекція рівня вихідного каналу, від -60 до +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>загальне підсилення після обробки, від -84 до +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>дзвонова EQ для одного вихідного каналу; повторюйте за потреби</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>частка обробленого сигналу 0-1 (вмикає затримку)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>частка обробленого сигналу 0-1 (вмикає реверберацію)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>