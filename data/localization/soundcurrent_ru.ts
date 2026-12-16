<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="ru" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (сейчас выбрано)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (исходная модель; не SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (восстановленный выбор)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [собственный]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> и </translation>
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
      <translation> · USB-микрофон не обнаружен</translation>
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

Технические подробности:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Каталог не найден.
Проверьте правильность указанного имени каталога.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Файл не найден.
Проверьте правильность указанного имени файла.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Приложение остаётся открытым; ваши настройки сохранены.</translation>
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
Импортировать в вашу библиотеку?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: измерено %2%3 dB; предложено %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: сигнал %2, фон %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: слишком тихо для измерения</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 уже существует.
Заменить его?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 отключено. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Ошибка операции: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 уже запущен или блокировка его экземпляра недоступна</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 запущен. Закройте его перед использованием SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Настройка %1 не завершена. Само приложение %2 установлено. Используйте %3 в меню «Пуск», чтобы повторить попытку; причина указана в подробностях установки.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Настройка %1 не завершена. Повторите попытку через ярлык в меню «Пуск».</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>«%1» защищён от записи.
Действительно удалить?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 секунд (по умолчанию: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (по умолчанию: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (по умолчанию: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (по умолчанию: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 выходных каналов (по умолчанию: число входных каналов)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 каналов</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Компонент нельзя вычесть дважды или из него самого.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Нужна измеренная характеристика тракта; корректирующие фильтры вычитать нельзя.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Нужна измеренная характеристика компонента; корректирующие фильтры вычитать нельзя.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Требуется закрытый каталог среды выполнения пользователя</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Прервать</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Цвет акцента</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Акустика</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Активный / пассивный / неизвестный</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Добавить профиль JSON в сохранённую библиотеку.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Добавить фильтр</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Добавить точку</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Настройте выход после эквалайзера в диапазоне от −60 до +12 dB. Большее усиление может вызвать клиппинг.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Настройте эту частотную полосу относительно профиля естественного голоса</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Настраиваемый общесистемный эквалайзер для PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Дополнительно</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Расширенные элементы управления звуковыми эффектами</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Воздушность</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Все бренды</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Всё оборудование</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Все серии</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Все файлы (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Все производители</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Все типы акустических систем</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Все подтипы</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Разрешить реальный выход в качестве источника воспроизведения</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Также удалить VB-CABLE (используется официальное средство удаления; потребуется перезагрузка)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Янтарь</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Сведения об усилителе</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Усилитель</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Усилитель / ресивер</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Профиль модели усилителя</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Сведения о профиле усилителя</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Профили усилителей требуют электрических измерений с известной нагрузкой акустических систем, входом и настройками тембра. Импортируйте файл измеренной коррекции; кривые усилителей не выводятся из маркетинговых характеристик.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Амплитуда</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Установлено обновление приложения. Воспользуйтесь командой выхода и откройте приложение снова, чтобы загрузить его; закрытие этого окна оставляет прежнюю версию запущенной.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Анализ &amp;&amp; калибровка</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Частота дискретизации анализа</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Другой выход SoundCurrent Studio уже работает</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Уже работает другое приложение SoundCurrent или средство установки аудиодрайвера. Завершите его работу перед открытием этого приложения.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Уже работает другой эквалайзер SoundCurrent. Завершите работу EQ или Studio перед открытием другого приложения.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Уже работает другой микрофонный фильтр SoundCurrent</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Обнаружен аудиотракт другого эквалайзера: %1. Завершите его работу перед использованием SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Оформление</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Микшер приложений</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Потоки приложений недоступны. Требуются служба совместимости PulseAudio в PipeWire и pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Потоки приложений на текущем устройстве вывода. Эти регуляторы изменяют громкость отдельных приложений в операционной системе.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Обновление приложения</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Обновления приложения</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Применено</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Применить</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Применить коррекцию усилителя?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Применить изменения</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Применяйте только если эти условия соответствуют вашей системе.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Применить профиль</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Применить настройки</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Применить предложенные настройки EQ</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Действительно удалить «%1»?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Стрелки изменяют выбранную точку; Delete удаляет её.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Аудиомост не запустился</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Буферизация звука</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Установка аудиодрайвера</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Настройка аудиодрайвера завершена. Перезапустите Windows перед использованием SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Настройка аудиодрайвера не завершена: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Ошибка аудио: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Помощник восстановления аудио</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Не удалось запустить вспомогательную программу восстановления аудиомаршрута. Восстановите или переустановите SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Настройка аудио</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Не удалось завершить настройку аудио</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Ошибка настройки аудио. Если VB-CABLE только что установлен, перезапустите Windows и попробуйте снова.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Средство настройки аудио отсутствует. Восстановите или повторно установите SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Выполняется настройка аудио. Обработка приостановлена; приложение остаётся открытым.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Автоматический запас %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Автоматически</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Автоматически (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Автоматически (по подключённым устройствам)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Автоматически (по подключённым микрофонам)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Автоматический запас уровня EQ</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Автоматическая маршрутизация звука недоступна</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Автоматический диапазон</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Автоматически корректировать звук подключённого микрофона; нажмите, чтобы обойти микрофонный EQ</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Среднее</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Усреднённый спектр</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Назад</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Цвет фона</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Баланс</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Положение баланса</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Сбалансированный</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Усиление полосы %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Полосы</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Индикаторы рядом с ползунками показывают оценочные уровни после EQ. Красный текст пиков предупреждает о возможном клиппинге.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Усиление басов</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Ослабление басов</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Усиление басов</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Усиление басов добавляет веса низким частотам; присутствие добавляет детальности высоким частотам; ширина стерео расширяет стереообраз; реверберация помещения добавляет отражения комнаты; компрессия выравнивает уровни и поднимает тихие фрагменты под пиковым потолком. Это может повысить выходной уровень.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Частота басов</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Бас-гитара</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Чёрная</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Синий</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Полочная акустическая система</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Коробочная окраска</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Бренд</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Бренд, серия и модель обязательны (не более 120 символов в каждом поле).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Яркий</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Коричневый</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Коричневый шум</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Просмотр всех профилей оборудования / редактор</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Бордовый</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Обойти обработку Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Пакет кабеля превышает ёмкость буфера захвата</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Устройство записи виртуального кабеля не поддерживает стереозвук 48 kHz в формате с плавающей запятой в общем режиме</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Калибровочный тестовый сигнал</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Уровень калибровочного тона</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Калибровка работает с графическими видами. Выберите вид, отличный от тюнера.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Отмена</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Отменить рендеринг</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Не удалось получить блокировку общего сеанса SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Не удалось подключить потоки PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Не удалось создать цикл PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Не удалось создать потоки PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Не удалось создать папку профилей усилителя.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Не удалось создать выходной файл WAVE</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Не удалось создать временный выходной каталог</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Не удалось создать папку профилей.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Не удалось создать блокировку общего сеанса SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Не удалось создать каталог настроек пользователя</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Не удалось завершить проверку запущенных эквалайзеров; SoundCurrent не включит обработку.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Не удалось завершить сохранение профиля усилителя.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Не удалось завершить сохранение библиотеки профилей.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Не удалось завершить сохранение настроек.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Не удалось проверить запущенные эквалайзеры; SoundCurrent не включит обработку.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Не удалось открыть входной файл WAVE</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Не удалось защитить временный каталог вывода</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Не удалось опубликовать выходной файл: %1; выберите новое имя в файловой системе с поддержкой жёстких ссылок</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Не удалось прочитать библиотеку профилей.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Не удалось прочитать профиль или файл превышает 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Не удалось прочитать частотную характеристику или файл превышает 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Не удалось сохранить профиль усилителя.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Не удалось сохранить библиотеку профилей.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Не удалось сохранить профиль.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Не удалось сохранить настройки</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Не удалось перейти к позиции аудиоданных WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Не удалось начать измерение: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Записано байтов: %1, байтов шума: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Записать эталон</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Виолончель</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Центр</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Центральный</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Центральная акустическая система</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Изменение звукового устройства по умолчанию</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Переключить в подробный режим</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Переключить в режим списка</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Изменения применяются сразу</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Изменения применяются сразу. Тёмная — исходный вид SoundCurrent. «Как в системе» переключает Тёмную и Светлую по настройке системы и использует Высокую контрастность, когда она включена. Любой цвет акцента подходит к любой теме и при необходимости корректируется, чтобы текст оставался читаемым.</translation>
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
      <translation>Количество конфигураций каналов не соответствует движку</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Усиление канала с шагом в полдецибела</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Индексы каналов начинаются с 1 и должны указывать на существующие каналы</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Индексы каналов начинаются с 1. Существующие выходные файлы никогда не перезаписываются.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Индикаторы каналов</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Микшер каналов</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Каналы</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Каналы и маршрутизация</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Проверить обновления</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Проверка %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Проверка опубликованных обновлений…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Проверяет опубликованные версии и загруженные установщики. Ни одно обновление не устанавливается автоматически.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Выбрать</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Выберите название, которое не принадлежит встроенному пресету.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Выберите источник воспроизведения</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Выберите только одно действие настройки аудио.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Выбрать папку обновлений…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Хроматический</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Блок данных выходит за границы RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Акустическая система для кинотеатра</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Чёткость</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Классическая музыка</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Чистый голос</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Очистить импортированные коррекции оборудования</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Нажмите, чтобы включить или выключить эквалайзер</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Риск клиппинга · оценочный пик %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Закрыть</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Закрыть диалог, сохранив применённую коррекцию.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Колонная акустическая система для озвучивания</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Суммарная характеристика динамиков/усилителя/микрофона/комнаты; это не отдельное измерение оборудования. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Компрессия</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Атака компрессора</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Коэффициент компрессора</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Восстановление компрессора</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Порог компрессора</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Условия</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Перед измерением подключите выход и микрофон.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Подключение звука</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Акустическая система с постоянной шириной луча</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Копировать</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Корректирующий эквалайзер</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Фильтры коррекции:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Профиль коррекции (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Не удалось выделить память для состояния эффектов</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Не удалось закрыть выходной файл WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Не удалось создать личную тестовую папку</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Не удалось создать папку настроек микрофона</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Не удалось создать папку пресетов.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Не удалось создать тихий сигнал с плавным изменением частоты</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Не удалось создать тестовый тон</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Не удалось создать локальный сокет активации для %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Не удалось удалить каталог.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Не удалось завершить сохранение пресета.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Не удалось сбросить буфер вывода WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Не удалось инициализировать COM для аудио Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Не удалось открыть тестовый звуковой файл</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Не удалось воспроизвести тихий тестовый звук</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Не удалось воспроизвести тестовый звук через выбранный выход</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Не удалось прочитать выходную громкость</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Не удалось запустить %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Не удалось сохранить пресет.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Не удалось начать настройку аудио: %1. Приложение остаётся открытым.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Не удалось начать запись с микрофона</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Не удалось запустить микрофонный фильтр</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Не удалось запустить защиту выходной громкости</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Не удалось запустить мониторинг воспроизведения</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Не удалось начать измерение.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Не удалось обновить настройки автозапуска.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Не удалось записать аудиоданные WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Не удалось записать заголовок WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Не удалось записать сигнал с плавным изменением частоты</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Не удалось записать настройки микрофона</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Не удалось записать тестовый тон</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Подсчёт звуковых устройств</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Создать новую папку</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Создать новый профиль коррекции.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Создать профиль микрофона</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Создать папку</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Создать профиль</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Текущие настройки EQ сохранены.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Собственный</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Свой цвет акцента в формате #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Свой фон</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Свой цвет фона в виде #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Свой цвет</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Пользовательская копия %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Вырезать</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Затухание</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Танцевальная музыка</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Тёмная</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Дата изменения</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Длительность затухания</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Глубокие басы</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Задержка / эхо</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Настройки задержки выходят за поддерживаемый диапазон</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Время задержки</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Доля эффекта задержки</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Доля эффекта задержки в процентах</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Доля эффекта задержки · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Удалить</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Удалить этот сохранённый пользовательский профиль.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Деним</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Метаданные вывода превышают 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Метаданные вывода требуют оценочного профиля.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Подробный вид</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Каталоги</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Каталог:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Отключить доступ к микрофону</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Отбросить</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Верхняя граница отображения</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Чувствительность отображения</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Пожертвовать</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Дважды щёлкните пустое место на графике, чтобы добавить туда полосу.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Загрузка обновления %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Загрузка обновления %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Загружает установщик из выпуска этого приложения на GitHub, проверяет подпись выпуска и контрольные суммы SHA-256 и спрашивает перед установкой.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Перетаскивайте точки кривой или настраивайте выбранную полосу ниже.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Перетаскивайте точки, чтобы настроить коррекцию. Двойной щелчок добавляет точку.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Завершение воспроизведения тестового сигнала</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Нарисованная коррекция — настройка прослушивания, а не измерение оборудования.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Диск</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Настройка драйвера не удалась (код %1). Параметры безопасности Windows не изменялись.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Без эффекта</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Повторяющееся аудиосоединение Studio</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Сумерки</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Эхо и пространство</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Редактировать / сохранить копию</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Редактировать копию, не изменяя оригинал.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Пресет эффектов</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Хвост эффекта</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Эффекты</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Эффекты превышают лимит памяти состояния предварительного прослушивания в 128 MiB</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Электронная музыка</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Параметры улучшения звука вне поддерживаемых диапазонов</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Перечисление аудиоустройств</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Перечисление конечных устройств</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Эквалайзер</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Страницы эквалайзера и настроек</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Конфликт между эквалайзерами</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Кривая эквалайзера. Выберите точку или перетащите её, чтобы изменить частоту и усиление.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Эквалайзер выключен. Windows выбрала физический выход напрямую.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Эквалайзер выключен. Аудио использует обычный выход.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Эквалайзер всё ещё работает. Воспользуйтесь значком в системном трее, чтобы открыть его снова или завершить работу.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Эквалайзер выключен</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Эквалайзер включён</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Включение или выключение эквалайзера</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Бренд оборудования</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Серия оборудования</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Вид оборудования должен быть акустическая система, микрофон или усилитель.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Профиль оборудования (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Редактор профилей оборудования</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Профили оборудования (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Профили оборудования по бренду, серии и модели</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Профили оборудования — бренд / серия / модель</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Ресурс оборудования отсутствует.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Подтип оборудования</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Тип оборудования</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Эспрессо</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Оценить профиль</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Оценочный выходной уровень вблизи полосы %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Оценочный выход вблизи %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Оценочный выходной пик и риск клиппинга</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Оценочный общий выходной уровень</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Оценочный общий выходной пик: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Оценочный пик %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Оценочный пик: EQ выключен</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Оценочный пик: ожидание аудио</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Оценочный уровень после EQ вблизи этой частоты</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Оценочный выходной пик после EQ, с учётом выходного усиления и баланса</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Оценочный профиль</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Схема 4 требует статуса оценочного профиля.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Оценочные профили требуют метаданных вывода.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Оценочные профили требуют метода и ограничений.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Оценочная характеристика выходит за поддерживаемый диапазон.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Слишком много блоков RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Завершить работу SoundCurrent Studio и восстановить обычное аудио</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Расширенный тестовый язык</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Экспандирование / компрессия</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Ожидается профиль оборудования в формате JSON. Импортируйте текст частотной характеристики кнопкой импорта характеристики.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>В каждой строке данных ожидаются частота в Hz и относительная измеренная характеристика в dB.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Экспортировать</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Экспортировать JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Экспортировать профиль</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Экспортировать выбранный профиль в файл JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Размер FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Шаги в играх FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Серия</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Обратная связь</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Файл</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Имя файла:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Файлы</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Типы файлов:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Добротность фильтра Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Тип фильтра</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Значения фильтра должны быть числами.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Фильтры превышают пределы частоты, усиления или Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Найти каталог</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Ровная характеристика</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Напольная акустическая система</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Папка</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Как в системе</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Лес</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Вперёд</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Кадры: %1 · FFT: %2 ms · Разрешение: %3 · Окно: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Остановить изображение</translation>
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
      <translation>Частотная шкала</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Эффекты передних каналов L/R (поддерживается моно); другие каналы сохраняют собственные эффекты Studio. Нулевые значения обходят каждый эффект.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Передний левый</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Передний правый</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Усиление</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Усиление / полярность</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Усиление в dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Игры</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Назад</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Вперёд</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Перейти в родительский каталог</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Золотой</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Графитовая</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Серый</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Зелёный</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Сетка</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Гитара</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Наушники</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Вереск</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Справка</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Скрыть расширенное управление</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Высокая контрастность</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Фильтр высоких частот</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Полочный фильтр высоких частот</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Высокочастотный полочный фильтр</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Хип-хоп</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Длительность истории</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Сколько децибел график показывает ниже своего верхнего края. Увеличьте значение, чтобы увидеть уровень шума. Ctrl+колесо мыши на графике тоже меняет его.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Я понимаю, что неизвестные влияния комнаты, микрофона, одежды и расположения остаются в этой оценке.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Лёд</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Игнорировать</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Импортировать</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Импортировать JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Импорт, создание и редактирование профилей оборудования</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Импортировать профиль оборудования</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Импортировать измеренную коррекцию усилителя</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Импортировать измеренный профиль</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Импортировать профиль?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Импортировать относительную измеренную характеристику</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Импортировать текст характеристики</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Импортировано %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Акустическая система для встраивания в стену</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Включать предварительные версии</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Неполные выходные данные WAVE</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Инициализация захвата звука</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Инициализация записи с микрофона</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Инициализация вывода на динамики</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Инициализация воспроизведения тестового сигнала</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Входной файл WAVE</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Входной канал</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Входное усиление</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Вход имеет больше каналов, чем конфигурация Studio; выберите соответствующую или большую конфигурацию</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Входной файл слишком короткий для RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Вход: PCM16/24/32 или float32 RIFF/WAVE. Выход: float32 в расширяемом формате WAVE.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Установите SoundCurrent Audio через настройку аудиодрайвера, затем снова откройте приложение, чтобы включить маршрут микрофона.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Установить VB-CABLE, если он отсутствует (разрешение администратора)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Устанавливайте новые пакеты поверх этой версии — удаление не требуется. Пресеты и профили сохраняются. Сохраните свою работу, завершите работу приложения (закрытие окна оставляет его запущенным), установите обновление и откройте снова.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Установите или обновите %1. Удалять предыдущую версию не требуется. Ваши настройки, пресеты и профили оборудования будут сохранены.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Установить или обновить общий драйвер SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Установить обновление</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Установленная версия: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Инструмент</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Язык интерфейса</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Некорректная полоса эквалайзера</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Недопустимый размер RIFF</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Некорректное количество каналов Studio</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Некорректное имя канала Studio или список фильтров</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Некорректное количество каналов в профиле Studio</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Некорректное аудиосоединение Studio</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Некорректная матрица маршрутизации Studio</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Недопустимые настройки Studio</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Недопустимое выравнивание кадров или байтовая скорость WAVE</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Недопустимый буфер чтения WAVE</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Некорректные настройки анализа. Окно FFT не должно превышать 250 ms, а частоты должны находиться в пределах захваченной звуковой полосы.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Недопустимый аудиомаршрут: захват воспроизведения требует отдельного источника</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Недопустимый процесс, запрашивающий настройку аудио.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Недопустимый калибровочный аудиосигнал</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Некорректное усиление канала или слишком много полос эквалайзера</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Некорректное количество параметров улучшения звука</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Некорректный тип данных параметра улучшения звука</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Некорректные настройки улучшения звука</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Недопустимые настройки эквалайзера</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Недопустимый подтип оборудования или тип питания</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Некорректный тип оцениваемого оборудования.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Некорректный статус оценочного профиля.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Некорректный тип фильтра</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Недопустимый фильтр.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Недопустимый конечный числовой аргумент</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Недопустимый формат WAVE с плавающей точкой</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Недопустимое входное усиление</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Недопустимый измеренный профиль усилителя. Требуются модель, источник измерения через HTTPS, условия и 1–16 фильтров PK/LS/HS в допустимых пределах. Формат профиля смотрите в README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Недопустимая настройка микрофона</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Недопустимая или неупорядоченная измеренная характеристика.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Недопустимые или неупорядоченные данные характеристики.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Недопустимый выходной формат WAVE</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Недопустимая выходная маска каналов динамиков</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Недопустимый буфер обработки</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Недопустимая библиотека профилей.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Недопустимый ответ pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Недопустимая точка характеристики.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Некорректные индексы каналов или коэффициент смешивания</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Некорректное числовое значение аудиосоединения</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Недопустимый буфер маршрутизации</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Недопустимая матрица маршрутизации</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Недопустимое количество фильтров коррекции акустической системы</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Недопустимый тип фильтра акустической системы</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Недопустимые идентификационные данные акустической системы</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Недопустимый формат микширования динамиков</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Недопустимое число значащих битов</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Джаз</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Сохранить текущие настройки EQ</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Сохранён предыдущий источник воспроизведения.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Известные характеристики компонентов</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Язык и региональные настройки</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Большой зал</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Лаванда</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Конфигурация каналов</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Левый</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Баланс слева/справа</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Интервал обновления индикаторов уровня</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Обновление уровней</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Библиотека превышает 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Светлая</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Лимитер</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Линейная</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Линейное усиление аудиотракта (отрицательное = инверсия полярности)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Получение списка звуковых устройств</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Места и закладки</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Список</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Пресет прослушивания</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>В реальном времени</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Активная схема отличается от подготовленной</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Лоу-фай</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Загрузить пресет</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Заблокировать EQ</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Заблокировать настройки эквалайзера</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Логарифмическая</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Перейти к:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Тонкомпенсация</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Фильтр низких частот</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Полочный фильтр низких частот</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Низкочастотный полочный фильтр</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Компенсирующее усиление</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Управление профилями</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Мандолина</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Производитель</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Максимальная частота</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Достигнуто максимальное количество профилей усилителей: 32.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Максимальная ширина стерео</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Измерить</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Измерьте с помощью микрофона, как колонки и помещение изменяют звук, и просмотрите предлагаемые поправки эквалайзера воспроизведения.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Измерить характеристику акустических систем, помещения и микрофона</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Измеренный тракт</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Измеренное место прослушивания</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Измеренная коррекция модели добавляется к вашему EQ для прослушивания. Вы по-прежнему можете добавить басы или настроить любую полосу. Используются осторожные пределы усиления; влияние помещения и усилителя требует измерения всей системы.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Измеренная характеристика</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Измеренная характеристика, если она есть. Вертикальная шкала — в относительных дБ.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Измеренные характеристики должны перекрываться минимум на две октавы.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Условия измерения обязательны.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Условия измерения: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Данные измерения были неполными.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Измерение не удалось. Попробуйте более высокий тестовый уровень или переместите микрофон ближе.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Ошибка измерения: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Измерение остановлено.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Измерение: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Метал</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Индикаторы показывают текущее воспроизведение</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Усиление микрофона</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Микрофон</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Настройка микрофона %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Микрофонный EQ выключен.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Доступ к микрофону отключён.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Аудиомост микрофона не запустился</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Запись с микрофона остановилась во время воспроизведения</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Запись с микрофона остановилась во время теста</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Ошибка микрофона: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Микрофонный фильтр не появился</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Микрофонный фильтр исчез</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Настройка усиления микрофона</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Входное устройство микрофона</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Обработка записи микрофона зависла</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Запись с микрофона имеет клиппинг. Уменьшите усиление микрофона или дополнительное усиление и повторите измерение.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>АЧХ микрофона</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Аудиотракт микрофона</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Превышено время ожидания запуска микрофона</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Полночь</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Минимальная частота</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Мята</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Отсутствует байт заполнения RIFF</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Отсутствует значение параметра</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Аудиоданные WAVE отсутствуют или неполны</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Метаданные формата WAVE отсутствуют, дублируются или слишком велики</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Смесь</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Микшер</translation>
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
      <translation>Переместите вправо, чтобы расширить регулировку.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Сдвигайте к L или R, чтобы ослабить противоположный канал; в центре оба сохраняют полный уровень</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Фильмы</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Несколько блоков данных WAVE не поддерживаются</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Музыкальный режим</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Выключить звук</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Моё оборудование</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Название</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>EQ естественного голоса</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>EQ естественного голоса включён · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Включение или выключение микрофонного эквалайзера естественного голоса</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Тёмно-синий</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Новая папка</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Новый профиль</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Новый отрендеренный файл WAVE</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Ночное прослушивание</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Нет</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Нет активных аудиопотоков приложений.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Аудиомаршрут не найден</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Импортированная коррекция оборудования не выбрана.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Измеренная коррекция усилителя не выбрана. Маркетинговых характеристик частотного диапазона недостаточно для построения кривой коррекции.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Микрофон не подключён.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Коррекция модели не выбрана. Ваш EQ для прослушивания работает как обычно.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Более новая опубликованная версия не найдена. Загруженные установщики также проверяются.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Нет доступного выходного устройства.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Выходное устройство не подключено.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Источник воспроизведения не был выбран, поэтому используется %1. Изменить его можно в поле «Источник воспроизведения».</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Нет для всех</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Без коррекции — использовать собственный EQ</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Недостаточно широкополосных эталонных данных.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Нотная сетка</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Сейчас играет: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Формат чисел и даты</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Количество полос эквалайзера</translation>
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
      <translation>Октавная</translation>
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
      <translation>Офлайн-редактирование — не изменять текущее воспроизведение</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Автономное редактирование. Текущее воспроизведение сохраняет последнюю конфигурацию Studio для обработки в реальном времени.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Офлайн-рендеринг и беззвучные тесты индикаторов поддерживают все каналы.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Всенаправленная акустическая система</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Включено · Воспроизведение через %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Поддерживается только WAVE PCM16/24/32 или float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Поддерживается только RIFF/WAVE с порядком байтов little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>При входе запускается только одно приложение SoundCurrent. Включение этой опции заменяет настройки автозапуска другого приложения. Если доступен значок в системном трее, приложение запускается в фоне.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Открыть</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Открыть настройки Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Открыть панель управления VB-Audio для настройки задержки кабеля и внутренней частоты дискретизации. Изменения во время работы аудио могут прервать воспроизведение.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Открыть панель управления VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Открыть сохранённую полную настройку (.scall) для Studio и EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Открыть всё</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Открытие аудиопотока</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Открытие потока захвата виртуального кабеля</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Открытие устройства записи виртуального кабеля</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Открытие конечного устройства</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Открытие интерфейса громкости конечного устройства</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Открытие интерфейса чтения микрофона</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Открыть загрузки версий</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Открытие устройства динамиков</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Открытие потока воспроизведения динамиков</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Открытие интерфейса записи тестового сигнала</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Открыть оценочную характеристику и коррекцию в редакторе. Ничего ещё не сохранено и не применено.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Открыть папку обновлений</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Открытие установки %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Оранжевый</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Акустическая система для улицы</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Выходной файл уже существует; выберите новое имя файла</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Выходное устройство</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Выходное устройство больше недоступно</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Выходные данные превышают предел RIFF/WAVE в 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Выходное усиление</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Выход не имеет каналов управления громкостью</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Вывод, буферизация, оформление, язык, запуск и обновления</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Общий выход</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Бледно-голубой</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Бледно-зелёный</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Палитра</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Панельная акустическая система</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Бумага</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Родительский каталог</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Вставить</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Пик</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Пик до клиппинга: %1; обрезанные отсчёты: %2; недопустимые отсчёты: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Пиковый потолок</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Удержание пиков</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Метки пиков</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Колоколообразный фильтр</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Колокольный фильтр</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Фосфор</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Фортепиано</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Розовый</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Розовый шум</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Потоки PipeWire в реальном времени поддерживают не более 64 каналов; для больших конфигураций используйте автономный рендеринг</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Сбой потока PipeWire</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Воспроизвести тихий тестовый звук и просмотреть предложенные изменения EQ для воспроизведения</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Воспроизведение</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Монитор воспроизведения</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Источник воспроизведения</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Устройство источника воспроизведения</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Воспроизведение логарифмического свипа от 20 Hz до 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Воспроизведение коричневого шума около %1 с</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Воспроизведение розового шума около %1 с</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Воспроизводится тихий тестовый звук. Остановите его, если он неприятен.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Воспроизведение белого шума около %1 с</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Подключите микрофон, чтобы выбрать его профиль</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Сливовый</translation>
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
      <translation>Портативная акустическая система для озвучивания</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Выходное усиление</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Выходное усиление после эквализации</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Выходное усиление должно быть конечным и в пределах от -84 до +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Значение выходного усиления в децибелах</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Присутствие</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Частота присутствия</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Название пресета:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Предотвращать изменения пресетов, полос EQ, выходного усиления и баланса</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Прослушать</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Предварительное прослушивание временное. Закрытие редактора восстанавливает предыдущую коррекцию.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Профиль</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Сведения о профиле</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Профиль превышает предел 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Библиотека профилей превышает 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Метаданные профиля слишком длинные.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Профиль должен быть читаемым и меньше 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Профили применяются сразу после выбора.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Профили требуют 1–32 фильтров коррекции.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Опубликованные источники измерений: &lt;a href="https://www.spinorama.org/"&gt;Измерения акустических систем / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Калибровка Dayton по серийному номеру&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Калибровка miniDSP по серийному номеру&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Графики микрофонов Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;График характеристики AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Измерения усилителей&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Опубликованные профили требуют источника измерения через HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Не удалось проверить опубликованные версии. Воспользуйтесь командой «Открыть загрузки версий»; загруженные установщики по-прежнему обнаруживаются локально.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Опубликованная характеристика и редактируемые кривые коррекции</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Доступно опубликованное обновление %1. Откройте загрузки версий, установите поверх этой версии и откройте приложение снова.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Доступно опубликованное обновление %1. Используйте «Установить обновление», чтобы загрузить, проверить и установить его.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Ударные басы</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Фиолетовый</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Тихий логарифмический частотный свип</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Выйти</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Выйдите из %1 перед удалением приложения.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Выйдите из %1 перед обновлением. При закрытии окна приложение продолжает работать. Удаление не требуется.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Выйти из SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Закройте все запущенные приложения SoundCurrent перед изменением общего драйвера. При удалении одного приложения драйвер сохраняется, если другое всё ещё его использует.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Перед установкой драйвера закройте все работающие эквалайзеры. При удалении последнего приложения SoundCurrent его деинсталлятор предлагает удалить VB-CABLE. Другим программам тоже может понадобиться этот кабель. Дополнительные кабели A/B не входят в комплект.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Выйти из приложения</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Закройте запущенные приложения SoundCurrent и дождитесь завершения восстановления аудио перед изменением общего аудиодрайвера.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Перед изменением VB-CABLE закройте следующие компоненты: %1.</translation>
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
      <translation>Чтение звукового устройства</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Чтение идентификатора звукового устройства</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Чтение имени звукового устройства</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Чтение свойств звукового устройства</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Чтение звука виртуального кабеля</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Получение интерфейса захвата виртуального кабеля</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Чтение конфигурации каналов виртуального кабеля</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Чтение размера пакета виртуального кабеля</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Чтение маски динамиков виртуального кабеля</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Чтение идентификатора устройства вывода по умолчанию</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Чтение устройства вывода по умолчанию</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Чтение формата микширования микрофона</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Чтение размера пакета микрофона</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Чтение отсчётов микрофона</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Чтение размера следующего пакета виртуального кабеля</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Чтение следующего пакета микрофона</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Чтение уровня заполнения выходного буфера</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Чтение уровня вывода</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Чтение состояния отключения звука на выходе</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Чтение уровня динамиков</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Чтение формата микширования динамиков</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Чтение состояния отключения звука динамиков</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Получение интерфейса воспроизведения динамиков</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Чтение громкости динамиков</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Чтение числа буферизованных кадров тестового сигнала</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Чтение формата микширования виртуального выхода</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Задний левый</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Задний правый</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Недавние документы</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Красный</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Повторить</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Повторить последнее отменённое изменение эквалайзера</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Повторить последнее отменённое изменение на выбранной странице (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Сравнение с эталоном включает источник звука, комнату и эталонный микрофон. Это не изолированное или сертифицированное измерение микрофона.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Обновить приложения</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Обновить список устройств</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Относительные измерения включают характеристики акустических систем, помещения и микрофона. Предложенные изменения ограничены 3 dB для каждой измеренной частоты.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Освобождение аудиопакета виртуального кабеля</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Освобождение пакета микрофона</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Освобождение буфера динамиков</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Освобождение буфера тестового воспроизведения</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Напоминать о доступных обновлениях или необходимости перезапуска</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Удалить VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Удалить точку</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Удалить выбранное</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Удалить выбранный аудиотракт</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Удалить также общий драйвер VB-CABLE? Другим пользователям, приложениям записи или голосовым инструментам он может быть нужен. Подтвердите, чтобы открыть официальную программу удаления, затем нажмите Remove Driver. Откажитесь, чтобы сохранить кабель и удалить только SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Переименовать</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Отрендерить аудиофайл…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Рендеринг отменён; конечный выходной файл не создан</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Рендеринг: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Рендеринг: каналы %1 -&gt; %2, кадры %3, частота %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Отрендеренные каналы: %1. Отсчёты с клиппингом: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Рендеринг…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Восстановить неполную установку VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Сбросить</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Сбросить цвет акцента</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Сбросить всё</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Сбросить все настройки приложения и выйти? Пользовательские профили оборудования и сохранённые файлы останутся. Это действие нельзя отменить.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Сбросить всю маршрутизацию</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Сбросить звуковые эффекты</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Сбросить тембр микрофона</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Сбросить до ровной характеристики</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Данные характеристики (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Характеристика превышает 4096 точек.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Частоты характеристики должны возрастать, а значения должны быть конечными и в допустимых пределах.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Характеристика не имеет пригодного звукового диапазона.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Импорт характеристики</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Характеристика требует 2–4096 измеренных точек.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Перезапустите Windows перед использованием VB-CABLE. Настройка аудио завершена, но драйвер и его параметры требуют перезапуска системы.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Перезапустите Windows перед использованием эквалайзера или настроек VB-CABLE. Изменения аудиодрайвера требуют перезапуска системы.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Перезапустить сейчас с выбранным языком и форматами. Во время перезапуска приложения звук ненадолго прерывается.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Восстановить настройки по умолчанию</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Восстановить отменённые настройки EQ (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Восстановить предыдущие настройки EQ (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Повторить</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Реверберация</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Демпфирование реверберации</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Затухание реверберации</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Настройки реверберации выходят за поддерживаемый диапазон</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Доля эффекта реверберации</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Доля эффекта реверберации в процентах</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Доля эффекта реверберации · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Просмотреть оценочный профиль</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Ритмическое эхо</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Правый</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Тестовый язык справа налево</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Рок</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Реверберация помещения</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Роза</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Усиление маршрута должно быть от -120 до +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Аудиотракты к выбранному выходному каналу</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Шалфей</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Песочный</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Сохранить</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Сохранить всё</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Сохранить пресет EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Сохранить настройки Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Сохранить всё как…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Сохранить как</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Сохранить копию</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Сохранить изображение</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Сохранить изменённый профиль?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Сохранить пресет</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Сохранить профиль</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Сохранить профиль характеристики системы</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Сохраните свою работу и выйдите из работающего приложения перед продолжением. При закрытии его окна приложение продолжает работать в фоновом режиме.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Пресет «%1» сохранён.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Скорость прокрутки</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Искать бренд, серию, модель или условия измерения</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Второй виртуальный кабель для микрофонного EQ</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Выберите фильтр для обновления или удалите фильтры перед добавлением новых</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Выделить всё</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Выбрать полосу %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Выберите от одной до восьми известных характеристик компонентов.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Выберите эту полосу для редактирования частоты, усиления и Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Выбранное аудиоустройство недоступно</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Выбранная полоса</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Добротность Q выбранной полосы</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Частота выбранной полосы</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Усиление выбранной полосы</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Выбранный канал</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Фильтры EQ выбранного канала</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Выбранное выходное устройство больше недоступно</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Выбранный выход отключён. Выполнено переключение на автоматический выход.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Выбранные динамики отключены</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Отдельные тихие тоны</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Установка полного уровня динамиков для эквалайзера</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Установка уровня вывода</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Установка состояния отключения звука на выходе</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Задать аудиотракт</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Настройте %1 для %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Настройка общего драйвера %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Настройки</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Настройки &amp;&amp; калибровка</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Настройки сброшены.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Не удалось прочитать настройки или они превышают 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Установщик не смог проверить драйвер. Повторите попытку с помощью %1 в приложении или меню «Пуск».</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Установщик откроет подписанную программу установки VB-Audio. Нажмите Install Driver, затем перезагрузите Windows перед использованием эквалайзера или настроек VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Общий EQ и EQ канала превышают 96 фильтра; удалите часть фильтров канала</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Удаление общего аудиодрайвера не завершено. Это приложение сохранено, чтобы вы могли повторить попытку. Выйдите из всех работающих приложений SoundCurrent и повторите удаление.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Ярлык</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Более короткие интервалы чаще обновляют уровни и сильнее нагружают CPU; поступление аудио может ограничивать фактическую частоту обновления</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Показать кривую АЧХ EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Показывать спадающую линию удержания пика для каждого частотного уровня</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Показать расширенное управление</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Показывать аккорды</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Показать дату изменения</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Показать предыдущие команды</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Показать скрытые файлы</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Показать другие команды</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Показывать, что играет</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Показывать метки пиков на частотных уровнях</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Показывать тихие ноты</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Показать только сохранённые пользовательские профили.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Показать размер</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Показать тип</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Боковой левый</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Боковой правый</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Боковая панель</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Размер</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Определение размера буфера захвата</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Определение размера выходного буфера</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Определение размера буфера тестового воспроизведения</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Небо</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Короткое эхо slapback</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Сланцевый</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Малые акустические системы</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Малое помещение</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Меньшие буферы уменьшают задержку, но могут вызывать потрескивание. Автоматически сохраняет настройки Linux и запрашивает 40 мс в Windows. Устройства могут скорректировать запрос. Применить ненадолго перезапускает активный звук.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Мягкие высокие частоты</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Соло</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Звуковые эффекты</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio уже присутствует. Если настройка драйвера останется включённой, установщик зарегистрирует это приложение и сохранит общий драйвер доступным для другого приложения SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio готов. Откройте приложение и выберите динамики или наушники.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio после установки предоставляет собственный микрофонный аудиотракт. С VB-CABLE одновременный микрофонный и акустический EQ требует отдельно установленного второго кабеля (A или B). Выберите этот кабель в программах записи. Автоматический выбор предпочитает аудиотракт SoundCurrent, если он доступен.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio направляет воспроизведение через приложение. Выберите в приложении физические колонки или наушники. Их аппаратные драйверы сохраняются.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ уже обрабатывает воспроизведение. Завершите его работу перед включением SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Офлайн-рендерер SoundCurrent Studio (аудиоустройство не требуется)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Полная конфигурация SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>Для перенаправления воспроизведения SoundCurrent нужна виртуальная аудиоточка, и он её не устанавливает. Установите виртуальный аудиодрайвер с сайта его производителя, затем перезагрузите Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Измерение SoundCurrent частотной развёрткой или тонами; относительно медианы; эквалайзер микрофона обойдён. Может включать эквалайзер воспроизведения.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Саундбар</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Источник</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Источник: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Акустическая система</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Калибровка акустических систем &amp;&amp; помещения</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Проверка акустических систем и помещения</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Измерение акустических систем и помещения</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Фильтр акустической системы вне осторожно установленных пределов</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Производитель акустической системы</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Маска каналов динамиков не соответствует числу каналов</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Профиль модели акустической системы</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Сведения о профиле акустической системы</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Ресурс профиля акустической системы отсутствует</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Тип акустической системы</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Коррекция модели колонок/усилителя</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Спектрограмма</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Спектр</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: усиление коррекции ограничено до %1, а Q — до %2. Подъёмы ниже %3 исключены. Ваша настройка прослушивания добавляется отдельно.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Запуск захвата виртуального кабеля</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Запуск записи с микрофона</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Начинайте тихо. Повышайте уровень только тогда, когда микрофон не слышит тонов.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Запуск вывода на динамики</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Запуск воспроизведения тестового сигнала</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Запускать при входе</translation>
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
      <translation>Уменьшить значение</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Увеличить значение</translation>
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
      <translation>Камень</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Остановите калибровку микрофона перед изменением аудиодрайвера.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Остановить тоны</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Количество каналов Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Выходные уровни каналов Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Каналы &amp;&amp; эффекты Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Пресет эффектов Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Профиль Studio содержит некорректное логическое поле</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Профиль Studio содержит некорректное числовое поле</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Выбранный канал Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Настройки Studio готовы. Включите воспроизведение на вкладке Эквалайзер.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Настройки Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Настройки Studio загружены для офлайн-просмотра. Выключите офлайн-редактирование для работы в реальном времени.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Настройки Studio сохранены.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Вычесть известные измеренные характеристики из характеристики тракта и просмотреть оценочную коррекцию.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Предложенные настройки EQ применены. Воспользуйтесь командой «Сохранить пресет», чтобы сохранить их.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Предложенные изменения EQ для воспроизведения</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Акустическая система объёмного звучания</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Цвет акцента системы</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Редактор профиля характеристики системы открыт. Сохранённые профили доступны в библиотеке оборудования.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Системная громкость</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Телевизионные диалоги</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Длительность затухания эффектов должна быть от 0 до 30 секунд</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Бирюзовый</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Проверить индикаторы каналов беззвучным сгенерированным сигналом</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Тестовый уровень</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Тестовый уровень вне допустимого диапазона</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Тестовый режим</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Это место слишком близко к существующей полосе. Вместо этого перетащите ту полосу.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Пакет VB-CABLE отсутствует. Восстановите установку SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Аудиопроцессор неожиданно остановился.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Помощник проверки готовности аудио отсутствует. Восстановите установку SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Собственная библиотека вмещает до 256 профилей.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Загруженный установщик изменился после проверки. Ничего не установлено.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Загруженный установщик не совпадает с опубликованной контрольной суммой выпуска и был удалён. Ничего не установлено.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>У загруженного установщика недействительная цифровая подпись, и он был удалён. Ничего не установлено.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Диспетчер драйверов не подписан. Установите подписанную версию SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Пакет драйвера неполный или Windows не может проверить его подпись.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>В эквалайзере уже максимальное число полос (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Неполная установка VB-CABLE удалена. Перезапустите Windows, снова откройте %1, нажмите Install Driver, затем перезапустите систему ещё раз.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Не удалось запустить установщик. Откройте папку обновлений и запустите его после выхода.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Отсутствует вспомогательная программа настройки, сохраняющая маршрутизацию аудио.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Общий диспетчер драйверов отсутствует. Восстановите установку приложения.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Не удалось сохранить обновление в папке обновлений. Ничего не установлено.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Не удалось проверить обновление: отсутствует опубликованная контрольная сумма. Ничего не установлено.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Загрузка обновления не завершилась. Ничего не установлено.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Ответ службы обновлений был недопустимым. Установщик не открывался.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Подпись выпуска обновления отсутствует или недействительна. Ничего не установлено.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Тема</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>По умолчанию для темы</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Эта конфигурация Studio имеет больше каналов, чем выходное устройство. Воспользуйтесь офлайн-редактированием или выберите совместимое устройство.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Импортируется измеренная ХАРАКТЕРИСТИКА, а не уже инвертированные значения усиления EQ. Подтвердите тип оборудования. Абсолютный SPL требует нормализации перед импортом.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Это оценочная остаточная характеристика, а не сертифицированное измерение оборудования. Неизвестные влияния комнаты, микрофона, одежды, расположения или интерфейса остаются включёнными. Опубликованные кривые могут не соответствовать вашей системе. Не корректируйте глубокие провалы и неизмеренные частоты.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Этот профиль изменён. Сохранить собственную копию перед выходом?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Время ожидания выхода эквалайзера истекло: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>До микрофона дошло слишком мало тестового звука. Переместите его ближе или немного повысьте тестовый уровень.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Слишком много фильтров в канале Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Слишком много аудиосоединений Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Акустическая система для гастрольного озвучивания</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Маркеры переходных процессов</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Покрытие перевода: %1 из %2 сообщений. Отсутствующие переводы используют английский. Языковые пакеты не проверены и ожидают проверки носителем языка.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Детали высоких частот</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Подстройка</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Подстройка · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Усечённый файл WAVE</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Усечённый заголовок блока</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Усечённая структура расширяемого формата WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Тюнер</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Выключить эквалайзер</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Включить эквалайзер</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Преобразовать измеренную характеристику в кривую коррекции.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Перед прослушиванием включите эквалайзер или коррекцию микрофона.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Выключите воспроизведение перед применением новой конфигурации каналов для обработки в реальном времени</translation>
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
      <translation>Неклассифицированное оборудование</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Отменить действие</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Отменить последнее изменение эквалайзера</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Отменить последнее изменение на выбранной странице (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Удалить</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Неизвестно</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Неизвестное приложение</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Неизвестный параметр: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Разблокировать EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Разблокируйте элементы управления и завершите измерение перед редактированием профилей.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Включение звука динамиков для эквалайзера</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Неподдерживаемый формат профиля Studio</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Неподдерживаемая частота дискретизации или число каналов WAVE</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Неподдерживаемое количество каналов кабеля</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Неподдерживаемая схема профиля оборудования (ожидается 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Неподдерживаемая схема профиля оборудования (ожидается 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Неподдерживаемый подтип расширяемого формата WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Неподдерживаемый тип фильтра.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Неподдерживаемая конфигурация каналов микрофона</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Неподдерживаемый формат записи</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Неподдерживаемая конфигурация каналов динамиков или частота дискретизации</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Неподдерживаемый формат отсчётов микширования динамиков</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Неподдерживаемая схема профиля акустической системы</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Обновить</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Обновление %1 загружено и проверено: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Обновление %1 загружено: %2. Завершите работу, установите поверх имеющегося приложения и откройте снова.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Обновление %1 подписано ключом выпусков SoundCurrent и совпадает с опубликованными контрольными суммами.

%2 закроется, и откроется установщик. Установить сейчас?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Папка загрузки обновлений</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Обновить выбранное</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Использование: %1 [параметры]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Используйте тихое помещение. Акустические системы, помещение и микрофон измеряются вместе; результаты включают характеристику микрофона.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Используйте импортированное измерение всего тракта. Выбирайте только измеренные характеристики его компонентов. Корректирующие фильтры никогда не вычитаются.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Использовать язык системы</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Использовать региональные настройки системы</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Использовать выбранный профиль для этого оборудования.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Для работы без драйвера виртуального аудио: выберите свободный выход, к которому ничего не подключено, с частотой 48 кГц. Всё, что подключено к нему, тоже будет воспроизводить необработанный звук.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Относительная частотная характеристика, импортированная пользователем; перед использованием укажите ориентацию / серийный номер микрофона или условия измерения громкоговорителя.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Профиль, созданный пользователем</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE зарегистрирован как драйвер, но доступных аудиоконечных точек нет. Установщик предлагает восстановление: удалите драйвер, перезагрузите компьютер, установите драйвер заново и ещё раз перезагрузите компьютер.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE уже установлен. Если он только что установлен или обновлён, перезапустите Windows перед использованием эквалайзера или настроек VB-CABLE. Иначе выберите динамики в SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE уже присутствует и будет использован повторно. SoundCurrent восстанавливает обычный выход после отключения или использования %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE не установлен. Откройте "%1", затем перезапустите Windows перед открытием настроек кабеля.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE отсутствует. Перезапустите Windows, если это было предложено, и повторите настройку аудио.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE всё ещё присутствует. Если удаление потребовало перезапуска, перезапустите Windows и повторите удаление SoundCurrent; иначе завершите Remove Driver в официальной программе установки.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Контрольная сумма пакета VB-CABLE не совпадает. Восстановите установку.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Удаление VB-CABLE не завершено. Это приложение сохранено, чтобы вы могли повторить попытку.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE направляет воспроизведение через приложение. Выберите колонки в SoundCurrent. VB-CABLE — программное обеспечение VB-Audio, поддерживаемое пожертвованиями: https://vb-cable.com — пожертвования приветствуются.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Настройки VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Не удалось открыть настройки VB-CABLE. Перезапустите Windows, если драйвер только что установлен или обновлён, и повторите попытку.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Настройка VB-CABLE завершена. Перезапустите Windows сейчас перед использованием эквалайзера или настроек VB-CABLE. Прежние устройства аудио по умолчанию сохранены, если они оставались доступными.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Настройка VB-CABLE требует перезапуска Windows. Перезапустите систему перед использованием эквалайзера или открытием настроек VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Настройка VB-CABLE отменена или не завершена (код %1). SoundCurrent остаётся установленным для повторной попытки.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>У VB-CABLE по-прежнему нет пригодных устройств воспроизведения или записи. Завершите Remove Driver в официальном установщике, перезапустите Windows, затем снова откройте %1 для переустановки драйвера. CABLE Input и CABLE Output должны быть включены в параметрах звука Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Настройка громкости VB-CABLE не завершена (код %1). SoundCurrent остаётся установленным. Откройте настройку аудиодрайвера с разрешения администратора и перезапустите Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE сохранён, поскольку другое приложение SoundCurrent установлено. Удалите его вместе с последним приложением, если другому ПО он не нужен.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Вектороскоп</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Вид</translation>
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
      <translation>Виртуальный выход требует поддерживаемой конфигурации каналов 48 kHz в формате с плавающей точкой</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Акцент на вокале</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Голос</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Аудио WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>Выходные данные WAVE превышают заявленную длину</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Ожидание микрофона.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Тёплый</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Тёплый зал</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Теплота</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Форма волны</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Куда Windows отправляет звук для обработки: SoundCurrent Audio или другой виртуальный аудиодрайвер. Он должен работать на 48 kHz и скрывается из списка выходов, пока выбран.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Белый шум</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Вся система прослушивания</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Ширина</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM для аудио Windows недоступен</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows не удалось проверить подпись исполняемого файла VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>В Windows есть запись драйвера VB-CABLE, но нет доступных конечных точек кабеля. Сначала проверьте, включены ли CABLE Input и CABLE Output в настройках звука Windows. Для переустановки: нажмите Remove Driver в официальном установщике, который откроется далее, перезагрузите Windows, затем снова откройте %1 в приложении и нажмите Install Driver. Ещё раз перезагрузите компьютер перед воспроизведением звука через SoundCurrent. Удаление этого общего кабеля затронет другие приложения, которые его используют.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>В Windows есть запись драйвера VB-CABLE, но его конечная точка воспроизведения или записи недоступна. Если вы уже перезапустили систему, откройте %1 для восстановления. Включите CABLE Input и CABLE Output в настройках звука Windows, если они отключены.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows запросит разрешение администратора для подписанного менеджера драйверов. Установщик сообщит, требуется ли перезапуск.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Вино</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Запись в буфер динамиков</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Запись тестового сигнала для воспроизведения</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Неверное количество полей, разделённых двоеточиями</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Да</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Да для всех</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Ноль выключает каждый эффект. Эти эффекты прослушивания применяются к воспроизведению через акустические системы, а не к коррекции микрофона.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>добавить 0-30 секунд для рендеринга затухания эффектов</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>обойти EQ, эффекты, усиления и отключение звука</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>отключить автоматический запас уровня EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>явное усиление матрицы; любой маршрут удаляет маршруты по умолчанию</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>язык интерфейса; для неподдерживаемых кодов используется английский</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>необязательный фильтр высоких частот канала</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>необязательный фильтр низких частот канала (например, LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>коррекция уровня выходного канала, от -60 до +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>общее усиление после обработки, от -84 до +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>колоколообразный EQ для одного выходного канала; повторяйте при необходимости</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>доля обработанного сигнала 0-1 (включает задержку)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>доля обработанного сигнала 0-1 (включает реверберацию)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>