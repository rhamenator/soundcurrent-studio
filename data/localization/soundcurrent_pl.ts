<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="pl" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (obecnie wybrane)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (model oryginalny; nie SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (przywrócony wybór)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [niestandardowe]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> i </translation>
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
      <translation> · mono</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · nie wykryto mikrofonu USB</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · stereo</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

Szczegóły techniczne:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Brak katalogu.
Sprawdź podaną nazwę katalogu.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Brak pliku.
Sprawdź podaną nazwę pliku.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Aplikacja pozostaje otwarta; ustawienia zostały zachowane.</translation>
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
Zaimportować do biblioteki?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: pomiar %2%3 dB; zalecenie %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: sygnał %2, tło %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: poziom zbyt niski do pomiaru</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 już istnieje.
Czy chcesz go zastąpić?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>Odłączono %1. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Operacja nie powiodła się: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 już działa lub blokada instancji jest niedostępna</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 jest uruchomiony. Zamknij go przed użyciem SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Konfiguracja %1 nie została ukończona. Sama aplikacja %2 jest zainstalowana. Użyj %3 w menu Start, aby spróbować ponownie; przyczynę znajdziesz w szczegółach instalacji.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Konfiguracja %1 nie została ukończona. Spróbuj ponownie za pomocą skrótu w menu Start.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' jest zabezpieczony przed zapisem.
Czy na pewno chcesz go usunąć?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 sekund (domyślnie: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (domyślnie: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (domyślnie: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (domyślnie: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 kanałów wyjściowych (domyślnie: liczba kanałów wejściowych)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 kanałów</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Nie można odjąć elementu dwukrotnie ani od niego samego.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Wymagana jest zmierzona charakterystyka toru; filtrów korekcyjnych nie można odejmować.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Wymagana jest zmierzona charakterystyka elementu; filtrów korekcyjnych nie można odejmować.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Wymagany jest prywatny katalog uruchomieniowy użytkownika</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Przerwij</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Kolor akcentu</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akustyczny</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Aktywny / pasywny / nieznany</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Dodaj profil JSON do zapisanej biblioteki.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Dodaj filtr</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Dodaj punkt</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Ustaw poziom wyjściowy po korektorze od -60 do +12 dB. Większe wzmocnienie może powodować przesterowanie.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Dostosuj to pasmo tonalne względem naturalnego profilu głosu</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Regulowany korektor dźwięku dla całego systemu z PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Zaawansowane</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Zaawansowane ustawienia efektów</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Powietrze</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Wszystkie marki</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Cały sprzęt</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Wszystkie serie</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Wszystkie pliki (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Wszyscy producenci</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Wszystkie typy głośników</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Wszystkie podtypy</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Zezwalaj na rzeczywiste wyjście jako źródło odtwarzania</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Usuń także VB-CABLE (używa oficjalnego narzędzia usuwania; wymagane ponowne uruchomienie)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Bursztynowy</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Szczegóły wzmacniacza</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Wzmacniacz</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Wzmacniacz / amplituner</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profil modelu wzmacniacza</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Szczegóły profilu wzmacniacza</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Profile wzmacniaczy wymagają pomiarów elektrycznych przy znanym obciążeniu głośnikowym, wejściu i ustawieniach barwy. Zaimportuj plik zmierzonej korekcji; krzywe wzmacniacza nie są wyznaczane na podstawie specyfikacji marketingowych.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplituda</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Zainstalowano aktualizację aplikacji. Wybierz Zakończ i otwórz aplikację ponownie, aby ją wczytać; zamknięcie tego okna pozostawia starą wersję uruchomioną.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analiza &amp;&amp; kalibracja</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Częstotliwość próbkowania analizy</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Inne urządzenie wyjściowe SoundCurrent Studio już działa</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Działa inna aplikacja SoundCurrent lub konfigurator sterownika audio. Zamknij go przed otwarciem tej aplikacji.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Działa inny korektor SoundCurrent. Zakończ EQ lub Studio przed otwarciem drugiej aplikacji.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Działa inny filtr mikrofonu SoundCurrent</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Istnieje inny tor korektora: %1. Zakończ jego działanie przed użyciem SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Wygląd</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Mikser aplikacji</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Strumienie aplikacji są niedostępne. Wymagane są usługa zgodności PulseAudio systemu PipeWire oraz pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Strumienie aplikacji na bieżącym urządzeniu wyjściowym. Te elementy sterują głośnością poszczególnych aplikacji w systemie operacyjnym.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Aktualizacja aplikacji</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Aktualizacje aplikacji</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Zastosowano</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Zastosuj</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Zastosować korekcję wzmacniacza?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Zastosuj zmiany</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Zastosuj tylko wtedy, gdy te warunki odpowiadają Twojemu systemowi.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Zastosuj profil</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Zastosuj ustawienia</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Zastosuj zalecaną korekcję</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Czy na pewno chcesz usunąć "%1"?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Strzałki zmieniają wybrany punkt; Delete go usuwa.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Most audio nie został uruchomiony</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Buforowanie dźwięku</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Konfiguracja sterownika audio</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Konfiguracja sterownika audio została ukończona. Uruchom ponownie system Windows przed użyciem SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Konfiguracja sterownika audio nie została ukończona: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Błąd audio: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Pomocnik przywracania dźwięku</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Nie można uruchomić pomocnika przywracania trasy audio. Napraw lub ponownie zainstaluj SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Konfiguracja audio</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Nie udało się zakończyć konfiguracji audio</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Konfiguracja audio nie powiodła się. Jeśli właśnie zainstalowano VB-CABLE, uruchom ponownie Windows i spróbuj jeszcze raz.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Brakuje programu konfiguracji audio. Napraw lub zainstaluj ponownie SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Trwa konfiguracja audio. Przetwarzanie jest wstrzymane; aplikacja pozostaje otwarta.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Automatyczny zapas %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automatycznie</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automatycznie (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automatycznie (śledź podłączone urządzenia)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automatycznie (śledź podłączone mikrofony)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Automatyczny zapas poziomu korektora</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Automatyczne kierowanie dźwięku niedostępne</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Zakres automatyczny</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Automatycznie kształtuj brzmienie podłączonego mikrofonu; kliknij, aby pominąć korekcję mikrofonu</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Średnia</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Uśrednione widmo</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Powrót</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Kolor tła</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Balans</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Pozycja balansu</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Zrównoważony</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Wzmocnienie pasma %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Pasma</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Słupki obok suwaków pokazują szacowane poziomy po korekcji. Czerwone wartości szczytowe ostrzegają przed możliwym przesterowaniem.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Podbicie basu</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Tłumienie basu</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Wzmocnienie basu</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Wzmocnienie basu dodaje wagi niskim częstotliwościom; prezencja dodaje szczegółów wysokim częstotliwościom; szerokość stereo poszerza obraz stereo; pogłos pomieszczenia dodaje odbicia od ścian; kompresja wyrównuje poziomy i podnosi cichsze fragmenty poniżej pułapu szczytowego. Mogą one podnieść poziom wyjściowy.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Częstotliwość basu</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Gitara basowa</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Czarny</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Niebieski</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Głośnik podstawkowy</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Pudełkowe brzmienie</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Marka</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Marka, seria i model są wymagane (maksymalnie po 120 znaków).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Jasne brzmienie</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Brązowy</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Szum brązowy</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Przeglądaj wszystkie profile sprzętu / edytor</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Bordowy</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Pomiń przetwarzanie Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Pakiet kabla przekracza pojemność bufora przechwytywania</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Punkt końcowy nagrywania kabla wirtualnego nie obsługuje dźwięku stereo 48 kHz w formacie zmiennoprzecinkowym w trybie współdzielonym</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Sygnał testowy kalibracji</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Poziom tonu kalibracji</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Kalibracja działa z widokami wykresów. Wybierz widok inny niż Stroik.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Anuluj</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Anuluj renderowanie</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Nie można uzyskać współdzielonej blokady sesji SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Nie można połączyć strumieni PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Nie można utworzyć pętli PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Nie można utworzyć strumieni PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Nie można utworzyć folderu profili wzmacniacza.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Nie można utworzyć wyjściowego pliku WAVE</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Nie można utworzyć tymczasowego katalogu wyjściowego</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Nie można utworzyć folderu profili.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Nie można utworzyć współdzielonej blokady sesji SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Nie można utworzyć katalogu ustawień użytkownika</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Nie można zakończyć sprawdzania działających korektorów; SoundCurrent nie włączy przetwarzania.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Nie można zakończyć zapisywania profilu wzmacniacza.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Nie można zakończyć zapisywania biblioteki profili.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Nie można zakończyć zapisywania konfiguracji.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Nie można sprawdzić działających korektorów; SoundCurrent nie włączy przetwarzania.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Nie można otworzyć wejściowego pliku WAVE</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Nie można zabezpieczyć tymczasowego katalogu wyjściowego</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Nie można opublikować pliku wyjściowego: %1; wybierz nową nazwę w systemie plików obsługującym dowiązania twarde</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Nie można odczytać biblioteki profili.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Nie można odczytać profilu lub plik przekracza 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Nie można odczytać odpowiedzi lub plik przekracza 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Nie można zapisać profilu wzmacniacza.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Nie można zapisać biblioteki profili.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Nie można zapisać profilu.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Nie można zapisać konfiguracji</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Nie można przejść do pozycji danych audio WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Nie można rozpocząć pomiaru: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Zarejestrowane bajty: %1, bajty szumu: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Zarejestruj odniesienie</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Wiolonczela</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Środek</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Centralny</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Głośnik centralny</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Zmienić domyślne urządzenie audio</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Pokaż szczegóły</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Pokaż listę</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Zmiany są stosowane natychmiast</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Zmiany działają od razu. Ciemny to pierwotny wygląd SoundCurrent. Zgodnie z systemem przełącza między Ciemnym a Jasnym według ustawień systemu i używa Wysokiego kontrastu, gdy jest włączony. Dowolny kolor akcentu pasuje do dowolnego motywu i w razie potrzeby jest dostosowywany, by tekst pozostał czytelny.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Kanał</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>Kanał %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>Liczba konfiguracji kanałów nie odpowiada silnikowi</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Wzmocnienie kanału w krokach co pół dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Indeksy kanałów zaczynają się od 1 i muszą wskazywać istniejące kanały</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Indeksy kanałów zaczynają się od 1. Istniejące pliki wyjściowe nigdy nie są nadpisywane.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Mierniki kanałów</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Mikser kanałów</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanały</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Kanały i routing</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Sprawdź aktualizacje</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Sprawdzanie %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Sprawdzanie opublikowanych aktualizacji…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Sprawdza opublikowane wersje i pobrane instalatory. Żadna aktualizacja nie jest instalowana automatycznie.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Wybierz</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Wybierz nazwę inną niż nazwa wbudowanego ustawienia.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Wybierz źródło odtwarzania</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Wybierz dokładnie jedną czynność konfiguracji audio.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Wybierz folder aktualizacji…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Chromatyczny</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Blok danych wykracza poza granice RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Głośnik kinowy</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Klarowność</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Klasyczna</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Wyraźny głos</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Usuń zaimportowane korekcje sprzętu</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Kliknij, aby włączyć lub wyłączyć korektor</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Ryzyko przesterowania · szacowany szczyt %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Zamknij</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Zamknij okno, zachowując zastosowaną korekcję.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Głośnik kolumnowy do nagłośnienia</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Łączna charakterystyka głośników/wzmacniacza/mikrofonu/pomieszczenia; nie jest to oddzielny pomiar urządzenia. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Kompresja</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Atak kompresora</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Współczynnik kompresora</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Zwolnienie kompresora</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Próg kompresora</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Warunki</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Podłącz wyjście i mikrofon przed pomiarem.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Podłącz dźwięk</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Głośnik o stałej szerokości wiązki</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Kopiuj</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Korekcyjny korektor</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Filtry korekcyjne:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Profil korekcji (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Nie można przydzielić pamięci stanu efektów</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Nie udało się zamknąć wyjściowego pliku WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Nie udało się utworzyć prywatnego folderu testowego</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Nie udało się utworzyć folderu konfiguracji mikrofonu</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Nie udało się utworzyć folderu ustawień.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Nie udało się utworzyć cichego przemiatania częstotliwości</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Nie udało się utworzyć tonu testowego</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Nie można utworzyć lokalnego gniazda aktywacji dla %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Nie można usunąć katalogu.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Nie udało się zakończyć zapisywania ustawienia.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Nie udało się opróżnić bufora wyjściowego WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Nie udało się zainicjować COM dla dźwięku systemu Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Nie udało się otworzyć przebiegu testowego</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Nie udało się odtworzyć cichego dźwięku testowego</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Nie udało się odtworzyć dźwięku testowego przez wybrane wyjście</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Nie udało się odczytać głośności wyjściowej</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Nie udało się uruchomić %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Nie udało się zapisać ustawienia.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Nie udało się uruchomić konfiguracji audio: %1. Aplikacja pozostaje otwarta.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Nie udało się rozpocząć przechwytywania z mikrofonu</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Nie udało się uruchomić filtra mikrofonu</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Nie udało się uruchomić zabezpieczenia głośności wyjściowej</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Nie można uruchomić monitorowania odtwarzania</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Nie udało się rozpocząć pomiaru.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Nie udało się zaktualizować ustawień uruchamiania.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Nie udało się zapisać danych audio WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Nie udało się zapisać nagłówka WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Nie udało się zapisać przemiatania częstotliwości</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Nie udało się zapisać konfiguracji mikrofonu</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Nie udało się zapisać tonu testowego</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Policzyć urządzenia audio</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Utwórz nowy katalog</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Utwórz nowy profil korekcji.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Utwórz profil mikrofonu</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Utwórz nowy katalog</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Utwórz profil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Zachowano bieżącą korekcję.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Niestandardowe</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Własny kolor akcentu w formacie #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Własne tło</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Własny kolor tła w postaci #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Własny kolor</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Własna kopia %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Wytnij</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Tłumienie</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Taneczna</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Ciemny</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Data modyfikacji</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Czas zanikania</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Głęboki bas</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Opóźnienie / echo</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Ustawienia opóźnienia wykraczają poza obsługiwany zakres</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Czas opóźnienia</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Miks sygnału opóźnionego</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Procent sygnału opóźnionego</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Sygnał opóźniony · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Usuń</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Usuń ten zapisany profil własny.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Dżinsowy</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Metadane wyznaczenia przekraczają 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Metadane wyznaczenia wymagają profilu szacowanego.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Szczegóły</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Katalogi</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Katalog:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Wyłącz dostęp do mikrofonu</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Odrzuć</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Górna granica wykresu</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Czułość wyświetlania</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Wesprzyj</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Kliknij dwukrotnie puste miejsce na wykresie, aby dodać tam pasmo.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Pobieranie aktualizacji %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Pobieranie aktualizacji %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Pobiera instalator z wydania tej aplikacji w serwisie GitHub, sprawdza podpis wydania i sumy SHA-256, a następnie pyta przed instalacją.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Przeciągnij punkty krzywej lub dostosuj wybrane pasmo poniżej.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Przeciągaj punkty, aby kształtować korekcję. Kliknij dwukrotnie, aby dodać punkt.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Opróżnić bufor odtwarzania testowego</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Narysowane korekcje to ustawienia odsłuchu, a nie pomiary sprzętu.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Dysk</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Konfiguracja sterownika nie powiodła się (kod %1). Nie zmieniono żadnych ustawień zabezpieczeń systemu Windows.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Bez efektu</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Powielone połączenie audio Studio</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Zmierzch</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Echo i przestrzeń</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Edytuj / zapisz kopię</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Edytuj kopię, zachowując oryginał bez zmian.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Ustawienie efektów</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Ogon efektu</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Efekty</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Efekty przekraczają limit 128 MiB pamięci stanu podglądu</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektroniczna</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Parametry poprawy dźwięku poza obsługiwanymi zakresami</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Wyliczyć urządzenia audio</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Wyliczyć urządzenia</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Korektor</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Strony korektora i konfiguracji</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Konflikt między korektorami</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Krzywa korektora. Wybierz punkt lub przeciągnij go, aby dostosować częstotliwość i wzmocnienie.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Korektor jest wyłączony. Windows wybrał bezpośrednio wyjście fizyczne.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Korektor jest wyłączony. Dźwięk korzysta z normalnego wyjścia.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Korektor nadal działa. Użyj ikony w zasobniku systemowym, aby otworzyć go ponownie lub zakończyć.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Korektor wyłączony</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Korektor włączony</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Włącz lub wyłącz korektor</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Marka sprzętu</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Seria sprzętu</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Typ sprzętu musi być głośnikiem, mikrofonem lub wzmacniaczem.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Profil sprzętu (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Edytor profili sprzętu</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Profile sprzętu (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Profile sprzętu według marki, serii i modelu</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Profile sprzętu — marka / seria / model</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Brakuje zasobu sprzętu.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Podtyp sprzętu</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Typ sprzętu</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Oszacuj profil</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Szacowany poziom wyjściowy w pobliżu pasma %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Szacowane wyjście w pobliżu %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Szacowany szczyt wyjściowy i ryzyko przesterowania</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Szacowany ogólny poziom wyjściowy</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Szacowany ogólny szczyt wyjściowy: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Szacowany szczyt %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Szacowany szczyt: korektor wyłączony</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Szacowany szczyt: oczekiwanie na dźwięk</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Szacowany poziom po korekcji w pobliżu tej częstotliwości</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Szacowany szczyt wyjściowy po korekcji, z uwzględnieniem wzmocnienia końcowego i balansu</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Profil szacowany</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Schemat 4 wymaga statusu profilu szacowanego.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Profile szacowane wymagają metadanych wyznaczenia.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Profile szacowane wymagają metody i ograniczeń.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Szacowana charakterystyka przekracza obsługiwany zakres.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Zbyt wiele bloków RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Zakończ SoundCurrent Studio i przywróć normalny dźwięk</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Język testowy z wydłużonym tekstem</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Ekspansja / kompresja</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Oczekiwano profilu sprzętu JSON. Zaimportuj tekst odpowiedzi przyciskiem importowania odpowiedzi.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>W każdym wierszu danych oczekiwano częstotliwości w Hz i względnej zmierzonej odpowiedzi w dB.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Eksportuj</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Eksportuj JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Eksportuj profil</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Eksportuj wybrany profil do pliku JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Rozmiar FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Kroki w grach FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Seria</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Sprzężenie zwrotne</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Plik</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Nazwa pliku:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Pliki</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Pliki rodzaju:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Dobroć filtra Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Typ filtra</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Wartości filtrów muszą być liczbami.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Filtry przekraczają limity częstotliwości, wzmocnienia lub Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Znajdź katalog</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Płaska charakterystyka</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Głośnik podłogowy</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Folder</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Zgodnie z systemem</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Leśny</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Do przodu</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Ramki: %1 · FFT: %2 ms · Rozdzielczość: %3 · Okno: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Zamroź obraz</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Częstotliwość</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Częstotliwość Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Skala częstotliwości</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Efekty dla przednich kanałów L/P (obsługa mono); pozostałe kanały zachowują własne efekty Studio. Wartość zero pomija każdy efekt.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Przedni lewy</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Przedni prawy</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Wzmocnienie</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Wzmocnienie / polaryzacja</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Wzmocnienie dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Gry</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Wróć</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Przejdź dalej</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Przejdź do katalogu wyżej</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Złoty</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafitowy</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Szary</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Zielony</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Siatka</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Gitara</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Słuchawki</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Wrzosowy</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Pomoc</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Ukryj zaawansowane ustawienia</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Wysoki kontrast</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Górnoprzepustowy</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Półkowy dla wysokich tonów</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Filtr półkowy wysokich częstotliwości</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Długość historii</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Ile decybeli wykres pokazuje poniżej swojej górnej krawędzi. Zwiększ wartość, aby zobaczyć poziom szumów. Ctrl+kółko myszy na wykresie również ją zmienia.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Rozumiem, że nieznane wpływy pomieszczenia, mikrofonu, odzieży i ustawienia pozostają w tym oszacowaniu.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Lód</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ignoruj</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importuj</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Importuj JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Importuj, twórz i edytuj profile sprzętu</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importuj profil sprzętu</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importuj zmierzoną korekcję wzmacniacza</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importuj zmierzony profil</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Zaimportować profil?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importuj względną zmierzoną odpowiedź</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importuj tekst odpowiedzi</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Zaimportowano %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Głośnik do zabudowy w ścianie</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Uwzględniaj wersje przedpremierowe</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Niekompletne dane wyjściowe WAVE</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Zainicjować przechwytywanie dźwięku</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Zainicjować nagrywanie mikrofonu</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Zainicjować wyjście głośników</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Zainicjować odtwarzanie testowe</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Wejściowy plik WAVE</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Kanał wejściowy</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Wzmocnienie wejściowe</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Wejście ma więcej kanałów niż układ Studio; wybierz taki sam lub większy układ</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Plik wejściowy jest zbyt krótki dla RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Wejście: PCM16/24/32 lub float32 RIFF/WAVE. Wyjście: float32 w rozszerzalnym formacie WAVE.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Zainstaluj SoundCurrent Audio za pomocą konfiguracji sterownika audio, a następnie ponownie otwórz aplikację, aby włączyć tor mikrofonu.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Zainstaluj VB-CABLE, jeśli go brakuje (zgoda administratora)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Zainstaluj nowe pakiety na tej wersji — odinstalowanie nie jest potrzebne. Ustawienia i profile są zachowane. Zapisz pracę, wybierz Zakończ (zamknięcie okna pozostawia aplikację uruchomioną), zainstaluj aktualizację i otwórz ponownie.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Zainstaluj lub zaktualizuj %1. Nie trzeba odinstalowywać starszej wersji. Ustawienia, presety i profile sprzętu zostaną zachowane.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Zainstaluj lub zaktualizuj współdzielony sterownik SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Zainstaluj aktualizację</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Zainstalowana wersja: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrument</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Język interfejsu</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Nieprawidłowe pasmo EQ</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Nieprawidłowy rozmiar RIFF</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Nieprawidłowa liczba kanałów Studio</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Nieprawidłowa nazwa kanału Studio lub lista filtrów</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Nieprawidłowa liczba kanałów w profilu Studio</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Nieprawidłowe połączenie audio Studio</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Nieprawidłowa macierz routingu Studio</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Nieprawidłowe ustawienia Studio</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Nieprawidłowe wyrównanie ramek lub szybkość bajtowa WAVE</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Nieprawidłowy bufor odczytu WAVE</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Nieprawidłowe ustawienia analizy. Okno FFT nie może przekraczać 250 ms, a częstotliwości muszą mieścić się w przechwyconym paśmie audio.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Nieprawidłowa trasa audio: przechwytywanie zwrotne wymaga oddzielnego źródła odtwarzania</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Nieprawidłowy proces żądający konfiguracji audio.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Nieprawidłowy dźwięk kalibracji</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Nieprawidłowe wzmocnienie kanału lub zbyt wiele pasm EQ</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Nieprawidłowa liczba parametrów poprawy dźwięku</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Nieprawidłowy typ danych parametru poprawy dźwięku</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Nieprawidłowe ustawienia ulepszania dźwięku</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Nieprawidłowe ustawienia korektora</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Nieprawidłowy podtyp sprzętu lub typ zasilania</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Nieprawidłowy typ szacowanego sprzętu.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Nieprawidłowy status profilu szacowanego.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Nieprawidłowy typ filtra</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Nieprawidłowy filtr.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Nieprawidłowy skończony argument liczbowy</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Nieprawidłowy zmiennoprzecinkowy format WAVE</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Nieprawidłowe wzmocnienie wejściowe</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Nieprawidłowy zmierzony profil wzmacniacza. Wymaga modelu, źródła pomiaru HTTPS, warunków oraz 1–16 filtrów PK/LS/HS w dozwolonych granicach. Zobacz format profilu w README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Nieprawidłowe dostrojenie mikrofonu</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Nieprawidłowa lub nieuporządkowana zmierzona odpowiedź.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Nieprawidłowe lub nieuporządkowane dane odpowiedzi.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Nieprawidłowy wyjściowy format WAVE</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Nieprawidłowa wyjściowa maska kanałów głośników</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Nieprawidłowy bufor przetwarzania</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Nieprawidłowa biblioteka profili.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Nieprawidłowa odpowiedź z pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Nieprawidłowy punkt odpowiedzi.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Nieprawidłowe indeksy kanałów lub współczynnik miksowania</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Nieprawidłowa wartość liczbowa połączenia audio</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Nieprawidłowy bufor routingu</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Nieprawidłowa macierz routingu</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Nieprawidłowa liczba filtrów korekcji głośnika</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Nieprawidłowy typ filtra głośnika</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Nieprawidłowa identyfikacja głośnika</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Nieprawidłowy format miksowania głośników</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Nieprawidłowa liczba ważnych bitów</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Zachowaj bieżącą korekcję</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Zachowano poprzednie źródło odtwarzania.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Znane charakterystyki elementów</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Język i ustawienia regionalne</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Duża sala</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lawendowy</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Układ kanałów</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Lewy</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Balans lewy-prawy</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Interwał odświeżania wskaźnika poziomu</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Odświeżanie poziomów</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Biblioteka przekracza 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Jasny</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limiter</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Liniowa</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Liniowe wzmocnienie toru (ujemne = odwrócenie)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Wyświetlić listę urządzeń audio</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Lista miejsc i zakładek</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Lista</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Ustawienie odsłuchu</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Na żywo</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Aktywny układ różni się od przygotowanego układu</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Wczytaj ustawienie</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Zablokuj korektor</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Zablokuj ustawienia korektora</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logarytmiczna</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Szukaj w:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Kompensacja loudness</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Dolnoprzepustowy</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Półkowy dla niskich tonów</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Filtr półkowy niskich częstotliwości</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Wzmocnienie wyrównawcze</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Zarządzaj profilami</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolina</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Producent</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Maksymalna częstotliwość</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Osiągnięto maksymalną liczbę 32 profili wzmacniaczy.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Maksymalna szerokość stereo</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Zmierz</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Zmierz mikrofonem, jak głośniki i pomieszczenie zmieniają dźwięk, a następnie wyświetl podgląd sugerowanych korekt EQ odtwarzania.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Zmierz odpowiedź głośników, pomieszczenia i mikrofonu</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Zmierzony tor</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Zmierzona pozycja odsłuchowa</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Zmierzona korekcja modelu jest dodawana do korekcji odsłuchu. Nadal możesz podbić bas lub dostosować dowolne pasmo. Obowiązują zachowawcze limity wzmocnienia; wpływ pomieszczenia i wzmacniacza wymaga pomiaru systemu.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Zmierzona charakterystyka</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Zmierzona charakterystyka, jeśli jest dostępna. Skala pionowa jest w względnych dB.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Zmierzone charakterystyki muszą pokrywać się na co najmniej dwóch oktawach.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Warunki pomiaru są wymagane.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Warunki pomiaru: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Dane pomiarowe były niekompletne.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Pomiar nie powiódł się. Spróbuj zwiększyć poziom testu lub przysunąć mikrofon.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Pomiar nie powiódł się: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Pomiar zatrzymany.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Pomiar: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Mierniki pokazują bieżące odtwarzanie</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Wzmocnienie mikrofonu</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Mikrofon</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Regulacja mikrofonu: %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Korekcja mikrofonu jest wyłączona.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Dostęp do mikrofonu jest wyłączony.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Most audio mikrofonu nie został uruchomiony</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Przechwytywanie z mikrofonu zatrzymało się podczas odtwarzania</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Przechwytywanie z mikrofonu zatrzymało się podczas testu</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Błąd mikrofonu: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Filtr mikrofonu nie pojawił się</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Filtr mikrofonu zniknął</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Regulacja wzmocnienia mikrofonu</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Urządzenie wejściowe mikrofonu</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Przetwarzanie nagrania mikrofonu zablokowało się</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Nagranie z mikrofonu jest przesterowane. Zmniejsz wzmocnienie lub podbicie mikrofonu i powtórz pomiar.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Charakterystyka mikrofonu</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Tor mikrofonu</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Przekroczono czas oczekiwania na uruchomienie mikrofonu</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Północ</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Minimalna częstotliwość</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Miętowy</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Brak bajtu dopełniającego RIFF</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Brak wartości opcji</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Brakujące lub niekompletne dane audio WAVE</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Brakujące, zduplikowane lub zbyt duże metadane formatu WAVE</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Miks</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mikser</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>Model</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>Mono</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>Mchowy</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Przesuń w prawo, aby poszerzyć regulację.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Przesuń w stronę L lub P, aby osłabić przeciwny kanał; środek zachowuje pełny poziom obu kanałów</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Filmy</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Wiele bloków danych WAVE nie jest obsługiwanych</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Tryb muzyczny</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Wycisz</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Mój sprzęt</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Nazwa</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>Naturalna korekcja mikrofonu</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Naturalna korekcja mikrofonu włączona · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Włącz lub wyłącz naturalną korekcję mikrofonu</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Granatowy</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Nowy katalog</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Nowy profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Nowy wyrenderowany plik WAVE</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Nocny odsłuch</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Nie</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Brak aktywnych strumieni dźwięku aplikacji.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Nie znaleziono trasy audio</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Nie wybrano zaimportowanej korekcji sprzętu.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Nie wybrano zmierzonej korekcji wzmacniacza. Marketingowe specyfikacje zakresu częstotliwości nie wystarczają do wyznaczenia krzywej korekcji.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Nie podłączono mikrofonu.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Nie wybrano korekcji modelu. Korekcja odsłuchu działa normalnie.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Nie znaleziono nowszej opublikowanej wersji. Sprawdzane są również pobrane instalatory.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Brak dostępnego urządzenia wyjściowego.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Nie podłączono urządzenia wyjściowego.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Nie wybrano źródła odtwarzania, więc używane jest %1. Można to zmienić w polu Źródło odtwarzania.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Nie na wszystko</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Brak — użyj własnej korekcji</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Za mało szerokopasmowych danych odniesienia.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Siatka nut</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Odtwarzanie: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Format liczb i dat</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Liczba pasm korektora</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Oceaniczny</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Oktawowa</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Offline</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Renderowanie WAVE offline</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Edycja offline — pozostaw bieżące odtwarzanie bez zmian</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Edycja offline. Bieżące odtwarzanie zachowuje ostatnią konfigurację Studio na żywo.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Renderowanie offline i ciche testy mierników obsługują wszystkie kanały.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Głośnik dookólny</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Włączone · Odtwarzanie przez %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Obsługiwany jest tylko WAVE PCM16/24/32 lub float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Obsługiwany jest tylko RIFF/WAVE z kolejnością bajtów little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Przy logowaniu uruchamia się tylko jedna aplikacja SoundCurrent. Włączenie tej opcji zastępuje ustawienie uruchamiania drugiej aplikacji. Aplikacja uruchamia się w tle, gdy dostępna jest ikona w zasobniku systemowym.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Otwórz</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Otwórz konfigurację Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Otwórz panel sterowania VB-Audio, aby ustawić opóźnienie kabla i wewnętrzną częstotliwość próbkowania. Zmiana tych wartości podczas odtwarzania może je przerwać.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Otwórz panel sterowania VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Otwórz zapisaną pełną konfigurację (.scall) dla Studio i EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Otwórz wszystko</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Otworzyć strumień audio</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Otworzyć strumień przechwytywania kabla</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Otworzyć urządzenie nagrywające kabla</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Otworzyć urządzenie</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Otworzyć regulację głośności urządzenia</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Otworzyć interfejs odczytu mikrofonu</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Otwórz pliki wersji do pobrania</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Otworzyć urządzenie głośników</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Otworzyć strumień wyjściowy głośników</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Otworzyć interfejs zapisu odtwarzania testowego</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Otwórz oszacowaną charakterystykę i korekcję w edytorze. Nic nie jest jeszcze zapisywane ani stosowane.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Otwórz folder aktualizacji</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Otwieranie instalatora %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Pomarańczowy</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Głośnik zewnętrzny</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Plik wyjściowy już istnieje; wybierz nową nazwę pliku</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Urządzenie wyjściowe</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Urządzenie wyjściowe nie jest już dostępne</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Dane wyjściowe przekraczają limit RIFF/WAVE wynoszący 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Wzmocnienie wyjściowe</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Wyjście nie ma kanałów głośności</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Wyjście, buforowanie, wygląd, język, uruchamianie i aktualizacje</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Ogólny poziom wyjściowy</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Bladoniebieski</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Bladozielony</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Paleta</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Głośnik panelowy</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Papierowy</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Katalog wyżej</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Wklej</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Szczyt</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Szczyt przed przesterowaniem: %1; przesterowane próbki: %2; nieprawidłowe próbki: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Pułap szczytowy</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Podtrzymanie szczytów</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Znaczniki szczytów</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Dzwonowy</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Filtr dzwonowy</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Fosforowy</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Fortepian</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Różowy</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Szum różowy</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Strumienie PipeWire na żywo obsługują najwyżej 64 kanały; dla większych układów użyj renderowania offline</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Błąd strumienia PipeWire</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Odtwórz cichy dźwięk testowy i przejrzyj proponowane zmiany korekcji odtwarzania</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Odtwarzanie</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Monitor odtwarzania</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Źródło odtwarzania</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Urządzenie źródła odtwarzania</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Odtwarzanie przemiatania logarytmicznego od 20 Hz do 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Odtwarzanie szumu brązowego przez około %1 s</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Odtwarzanie szumu różowego przez około %1 s</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Odtwarzanie cichego dźwięku testowego. Zatrzymaj, jeśli jest nieprzyjemny.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Odtwarzanie szumu białego przez około %1 s</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Podłącz mikrofon, aby wybrać profil mikrofonu</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Śliwkowy</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>Podcast</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>Pop</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>Przenośny głośnik nagłośnieniowy</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Wzmocnienie końcowe</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Wzmocnienie po korekcji</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Wzmocnienie wyjściowe musi być skończone i mieścić się między -84 a +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Wartość wzmocnienia końcowego w decybelach</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Prezencja</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Częstotliwość prezencji</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Nazwa ustawienia:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Zapobiegaj zmianom ustawień, pasm korektora, wzmocnienia końcowego i balansu</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Podgląd</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Podgląd jest tymczasowy. Zamknięcie edytora przywraca poprzednią korekcję.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Szczegóły profilu</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Profil przekracza limit 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Biblioteka profili przekracza 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Metadane profilu są zbyt długie.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profil musi być czytelny i mniejszy niż 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profile są stosowane natychmiast po wybraniu.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profile wymagają 1–32 filtrów korekcji.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Źródła opublikowanych pomiarów: &lt;a href="https://www.spinorama.org/"&gt;Pomiary głośników / korekcja&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Kalibracja Dayton według numeru seryjnego&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Kalibracja miniDSP według numeru seryjnego&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Wykresy mikrofonów Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Wykres odpowiedzi AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Pomiary wzmacniaczy&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Opublikowane profile wymagają źródła pomiaru HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Nie udało się sprawdzić opublikowanych wersji. Użyj opcji Otwórz pliki wersji do pobrania; pobrane instalatory nadal są wykrywane lokalnie.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Opublikowana odpowiedź i edytowalne krzywe korekcji</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Dostępna jest opublikowana aktualizacja %1. Otwórz pliki wersji do pobrania, zainstaluj na tej wersji i otwórz ponownie.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Dostępna jest opublikowana aktualizacja %1. Użyj opcji Zainstaluj aktualizację, aby ją pobrać, zweryfikować i zainstalować.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Mocny bas</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Fioletowy</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Ciche przemiatanie logarytmiczne</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Zakończ</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Zakończ działanie %1 przed odinstalowaniem aplikacji.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Zakończ działanie %1 przed aktualizacją. Zamknięcie okna pozostawia aplikację uruchomioną. Odinstalowanie nie jest potrzebne.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Zakończ SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Zamknij wszystkie uruchomione aplikacje SoundCurrent przed zmianą współdzielonego sterownika. Odinstalowanie jednej aplikacji pozostawia sterownik, jeśli druga nadal go używa.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Przed instalacją sterownika zamknij wszystkie działające korektory. Podczas usuwania ostatniej aplikacji SoundCurrent jej deinstalator proponuje usunięcie VB-CABLE. Inne programy również mogą potrzebować kabla. Dodatkowe kable A/B nie są dołączone.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Zakończ aplikację</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Zamknij uruchomione aplikacje SoundCurrent i poczekaj na zakończenie przywracania dźwięku przed zmianą współdzielonego sterownika audio.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Przed zmianą VB-CABLE zamknij następujące elementy: %1.</translation>
    </message>
    <message>
      <source>R</source>
      <translation>P</translation>
    </message>
    <message>
      <source>R&amp;B</source>
      <translation>R&amp;B</translation>
    </message>
    <message>
      <source>Read audio endpoint</source>
      <translation>Odczytać urządzenie audio</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Odczytać identyfikator urządzenia audio</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Odczytać nazwę urządzenia audio</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Odczytać właściwości urządzenia audio</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Odczytać dźwięk kabla</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Odczytać interfejs przechwytywania kabla</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Odczytać układ kanałów kabla</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Odczytać rozmiar pakietu kabla</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Odczytać maskę głośników kabla</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Odczytać identyfikator domyślnego wyjścia</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Odczytać domyślne urządzenie wyjściowe</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Odczytać format miksowania mikrofonu</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Odczytać rozmiar pakietu mikrofonu</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Odczytać próbki mikrofonu</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Odczytać rozmiar następnego pakietu kabla</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Odczytać następny pakiet mikrofonu</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Odczytać poziom zapełnienia bufora wyjściowego</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Odczytać poziom wyjścia</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Odczytać stan wyciszenia wyjścia</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Odczytać poziom głośników</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Odczytać format miksowania głośników</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Odczytać stan wyciszenia głośników</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Odczytać interfejs wyjściowy głośników</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Odczytać głośność głośników</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Odczytać poziom zapełnienia bufora odtwarzania testowego</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Odczytać format miksowania wirtualnego wyjścia</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Tylny lewy</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Tylny prawy</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Ostatnie miejsca</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Czerwony</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Ponów</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Ponów ostatnią cofniętą zmianę korektora</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Ponów ostatnią cofniętą zmianę na wybranej stronie (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Porównania z odniesieniem obejmują źródło dźwięku, pomieszczenie i mikrofon referencyjny. Nie są izolowanym ani certyfikowanym pomiarem mikrofonu.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Odśwież aplikacje</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Odśwież urządzenia</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Pomiary względne obejmują odpowiedź głośników, pomieszczenia i mikrofonu. Proponowane zmiany są ograniczone do 3 dB na zmierzoną częstotliwość.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Zwolnić dźwięk kabla</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Zwolnić pakiet mikrofonu</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Zwolnić bufor głośników</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Zwolnić bufor odtwarzania testowego</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Powiadamiaj o dostępnych aktualizacjach lub konieczności ponownego uruchomienia</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Usunąć VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Usuń punkt</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Usuń zaznaczone</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Usuń wybrany tor</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Usunąć także współdzielony sterownik VB-CABLE? Inni użytkownicy, aplikacje nagrywające lub narzędzia głosowe mogą go potrzebować. Potwierdź, aby otworzyć oficjalny program usuwający, a następnie kliknij Remove Driver. Odmów, aby zachować kabel i odinstalować tylko SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Zmień nazwę</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Renderuj plik audio…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Renderowanie anulowane; nie opublikowano pliku wyjściowego</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Renderowanie: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Renderowanie: kanały %1 -&gt; %2, ramki %3, częstotliwość %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Wyrenderowane kanały: %1. Przesterowane próbki: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Renderowanie…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Napraw niekompletną instalację VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Resetuj</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Resetuj kolor akcentu</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Resetuj wszystko</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Zresetować wszystkie ustawienia aplikacji i zakończyć? Niestandardowe profile sprzętu i zapisane pliki zostaną zachowane. Tej czynności nie można cofnąć.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Resetuj cały routing</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Resetuj efekty</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Resetuj barwę mikrofonu</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Przywróć płaską charakterystykę</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Dane odpowiedzi (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Odpowiedź przekracza 4096 punktów.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Częstotliwości odpowiedzi muszą rosnąć, a wartości muszą być skończone i mieścić się w granicach.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Odpowiedź nie ma użytecznego zakresu audio.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Import odpowiedzi</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Odpowiedź wymaga 2–4096 zmierzonych punktów.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Uruchom ponownie system Windows przed użyciem VB-CABLE. Konfiguracja audio jest ukończona, ale sterownik i jego ustawienia wymagają ponownego uruchomienia systemu.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Uruchom ponownie Windows przed użyciem korektora lub ustawień VB-CABLE. Zmiany sterownika audio wymagają ponownego uruchomienia systemu.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Uruchom ponownie teraz z wybranym językiem i formatami. Podczas ponownego uruchamiania aplikacji dźwięk na chwilę się przerywa.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Przywróć domyślne</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Przywróć cofnięte ustawienie korektora (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Przywróć poprzednie ustawienie korektora (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Ponów próbę</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Pogłos</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Tłumienie pogłosu</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Zanikanie pogłosu</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Ustawienia pogłosu wykraczają poza obsługiwany zakres</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Miks sygnału z pogłosem</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Procent sygnału z pogłosem</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Sygnał z pogłosem · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Przejrzyj szacowany profil</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Rytmiczne echo</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Prawy</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Język testowy od prawej do lewej</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Pogłos pomieszczenia</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Różany</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Wzmocnienie trasy musi wynosić od -120 do +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Tory do wybranego kanału wyjściowego</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Szałwiowy</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Piaskowy</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Zapisz</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Zapisz wszystko</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Zapisz ustawienie korektora</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Zapisz konfigurację Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Zapisz wszystko jako…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Zachowaj jako</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Zapisz kopię</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Zapisz obraz</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Zapisać zmodyfikowany profil?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Zapisz ustawienie</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Zapisz profil</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Zapisz profil odpowiedzi systemu</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Zapisz swoją pracę i zakończ działanie uruchomionej aplikacji przed kontynuowaniem. Zamknięcie jej okna pozostawia ją działającą w tle.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Zapisano ustawienie „%1”.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Prędkość przewijania</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Szukaj marki, serii, modelu lub warunków pomiaru</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Drugi kabel wirtualny do korekcji mikrofonu</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Wybierz filtr do aktualizacji lub usuń filtry przed dodaniem kolejnych</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Zaznacz wszystko</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Wybierz pasmo %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Wybierz od jednej do ośmiu znanych charakterystyk elementów.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Wybierz to pasmo, aby edytować częstotliwość, wzmocnienie i Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Wybrane urządzenie audio jest niedostępne</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Wybrane pasmo</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Dobroć filtra Q wybranego pasma</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Częstotliwość wybranego pasma</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Wzmocnienie wybranego pasma</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Wybrany kanał</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Filtry korektora wybranego kanału</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Wybrane urządzenie wyjściowe nie jest już dostępne</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Wybrane wyjście zostało odłączone. Przełączono na wyjście automatyczne.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Wybrane głośniki są odłączone</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Oddzielne ciche tony</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Ustawić maksymalny poziom głośników dla EQ</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Ustawić poziom wyjścia</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Ustawić stan wyciszenia wyjścia</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Ustaw tor</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Skonfiguruj %1 dla %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Konfigurowanie współdzielonego sterownika %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Ustawienia</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Ustawienia &amp;&amp; kalibracja</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Ustawienia zostały zresetowane.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Nie można odczytać konfiguracji lub przekracza ona 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Instalator nie mógł sprawdzić sterownika. Możesz spróbować ponownie za pomocą %1 w aplikacji lub menu Start.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Instalator otwiera podpisany program instalacyjny VB-Audio. Kliknij Install Driver, a następnie uruchom ponownie Windows przed użyciem korektora lub ustawień VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Wspólny EQ i EQ kanału przekraczają 96 filtry; usuń część filtrów kanału</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Usunięcie współdzielonego sterownika audio nie zostało ukończone. Ta aplikacja została zachowana, aby umożliwić ponowną próbę. Zakończ działanie wszystkich uruchomionych aplikacji SoundCurrent, a następnie ponów odinstalowanie.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Skrót</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Krótsze interwały częściej aktualizują poziomy i zużywają więcej CPU; dostarczanie audio może ograniczać rzeczywistą częstotliwość</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Pokaż charakterystykę EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Pokaż opadającą linię podtrzymania szczytu dla każdego poziomu częstotliwości</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Pokaż zaawansowane ustawienia</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Pokaż akordy</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Pokaż datę modyfikacji</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Pokaż wcześniejsze polecenia</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Pokaż ukryte pliki</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Pokaż więcej poleceń</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Pokaż, co jest odtwarzane</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Pokaż znaczniki szczytów na poziomach częstotliwości</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Pokaż ciche nuty</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Pokaż tylko zapisane profile własne.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Pokaż rozmiar</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Pokaż typ</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Boczny lewy</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Boczny prawy</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Pasek boczny</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Rozmiar</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Ustalić rozmiar bufora przechwytywania</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Ustalić rozmiar bufora wyjściowego</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Ustalić rozmiar bufora odtwarzania testowego</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Niebieski</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Krótkie echo</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Łupkowy</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Małe głośniki</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Mały pokój</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Mniejsze bufory zmniejszają opóźnienie, ale mogą powodować trzaski. Automatycznie zachowuje ustawienia Linuksa i żąda 40 ms w Windows. Urządzenia mogą dostosować żądanie. Zastosuj na krótko uruchamia ponownie aktywny dźwięk.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Łagodne wysokie tony</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Efekty dźwiękowe</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio jest już obecny. Jeśli konfiguracja sterownika pozostanie włączona, instalator zarejestruje tę aplikację i zachowa dostępność współdzielonego sterownika dla drugiej aplikacji SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio jest gotowy. Otwórz aplikację i wybierz głośniki lub słuchawki.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio po instalacji udostępnia własny tor mikrofonu. Z VB-CABLE jednoczesna korekcja mikrofonu i głośników wymaga osobno zainstalowanego drugiego kabla (A lub B). Wybierz ten kabel w aplikacjach nagrywających. Tryb automatyczny preferuje tor SoundCurrent, gdy jest dostępny.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio kieruje odtwarzany dźwięk przez aplikację. Wybierz fizyczne głośniki lub słuchawki w aplikacji. Ich sterowniki sprzętowe zostają zachowane.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ już przetwarza odtwarzanie. Zakończ jego działanie przed włączeniem SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Renderer offline SoundCurrent Studio (urządzenie audio nie jest wymagane)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Pełna konfiguracja SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent potrzebuje wirtualnego punktu końcowego audio do kierowania odtwarzania i żadnego nie instaluje. Zainstaluj wirtualny sterownik audio ze strony jego producenta, a następnie uruchom ponownie system Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Pomiar SoundCurrent z przemiataniem częstotliwości lub tonami; względem mediany; korekcja mikrofonu pominięta. Może obejmować korekcję odtwarzania.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Soundbar</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Źródło</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Źródło: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Głośnik</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Kalibracja głośników &amp;&amp; pomieszczenia</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Test głośników + pomieszczenia</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Pomiar głośników i pomieszczenia</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Filtr głośnika przekracza zachowawcze granice</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Producent głośnika</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Maska kanałów głośników nie odpowiada liczbie kanałów</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profil modelu głośnika</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Szczegóły profilu głośnika</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Brakuje zasobu profilu głośnika</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Typ głośnika</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Korekcja modelu głośnika/wzmacniacza</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Spektrogram</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Widmo</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: wzmocnienie korekcji jest ograniczone do %1, a Q do %2. Podbicia poniżej %3 są pomijane. Ustawienie odsłuchu jest dodawane osobno.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Uruchomić przechwytywanie kabla</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Uruchomić nagrywanie mikrofonu</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Zacznij cicho. Zwiększ poziom tylko wtedy, gdy mikrofon nie odbiera tonów.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Uruchomić wyjście głośników</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Uruchomić odtwarzanie testowe</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Uruchamiaj po zalogowaniu</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Uruchamianie</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Stalowy</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Zmniejsz wartość</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Zwiększ wartość</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Szerokość stereo</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Kamienny</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Zatrzymaj kalibrację mikrofonu przed zmianą sterownika audio.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Zatrzymaj tony</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Liczba kanałów Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Poziomy wyjściowe kanałów Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Kanały &amp;&amp; efekty Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Ustawienie efektów Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Profil Studio zawiera nieprawidłowe pole logiczne</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Profil Studio zawiera nieprawidłowe pole liczbowe</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Wybrany kanał Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Ustawienia Studio są gotowe. Włącz odtwarzanie na karcie Korektor.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Konfiguracja Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Konfiguracja Studio wczytana do przeglądu offline. Wyłącz edycję offline, aby użyć jej na żywo.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Konfiguracja Studio zapisana.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Odejmij znane zmierzone charakterystyki od charakterystyki toru, a następnie przejrzyj oszacowaną korekcję.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Zastosowano zalecaną korekcję. Użyj opcji Zapisz ustawienie, aby ją zachować.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Proponowane zmiany korekcji odtwarzania</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Głośnik surround</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Systemowy kolor akcentu</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Otwarto edytor profilu odpowiedzi systemu. Zapisane profile są dostępne w bibliotece sprzętu.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Głośność systemowa</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Dialogi telewizyjne</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Czas wybrzmiewania efektów musi wynosić od 0 do 30 sekund</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Morski</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Testuj mierniki kanałów cichym generowanym sygnałem</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Poziom testu</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Poziom testu jest poza dozwolonym zakresem</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Tryb testowy</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>To miejsce jest zbyt blisko istniejącego pasma. Zamiast tego przeciągnij to pasmo.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Brak pakietu VB-CABLE. Napraw instalację SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Procesor audio zatrzymał się nieoczekiwanie.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Brakuje pomocnika sprawdzania gotowości dźwięku. Napraw instalację SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Biblioteka niestandardowa mieści do 256 profili.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Pobrany instalator zmienił się po weryfikacji. Nic nie zostało zainstalowane.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Pobrany instalator nie zgadza się z opublikowaną sumą kontrolną wydania i został usunięty. Nic nie zostało zainstalowane.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Pobrany instalator ma nieprawidłowy podpis cyfrowy i został usunięty. Nic nie zostało zainstalowane.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Menedżer sterowników nie jest podpisany. Zainstaluj podpisaną wersję SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Pakiet sterownika jest niekompletny lub system Windows nie może zweryfikować jego podpisu.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Korektor ma już maksymalną liczbę pasm (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Niekompletna instalacja VB-CABLE została usunięta. Uruchom ponownie system Windows, otwórz ponownie %1, kliknij Install Driver i jeszcze raz uruchom system ponownie.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Nie można uruchomić instalatora. Otwórz folder aktualizacji i uruchom go po zamknięciu aplikacji.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Brak pomocnika konfiguracji zachowującego routing audio.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Brakuje współdzielonego menedżera sterowników. Napraw instalację aplikacji.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Nie można zapisać aktualizacji w folderze aktualizacji. Nic nie zostało zainstalowane.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Nie można zweryfikować aktualizacji, ponieważ brakuje opublikowanej sumy kontrolnej. Nic nie zostało zainstalowane.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Pobieranie aktualizacji nie zostało ukończone. Nic nie zostało zainstalowane.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Odpowiedź aktualizacji była nieprawidłowa. Nie otwarto żadnego instalatora.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Brak podpisu wydania aktualizacji lub jest on nieprawidłowy. Nic nie zostało zainstalowane.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Motyw</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Domyślny dla motywu</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Ten układ Studio ma więcej kanałów niż urządzenie wyjściowe. Użyj edycji offline lub wybierz zgodne urządzenie.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Importowana jest zmierzona ODPOWIEDŹ, a nie już odwrócone wzmocnienia korektora. Potwierdź typ sprzętu. Bezwzględny poziom ciśnienia akustycznego wymaga normalizacji przed importem.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>To szacowana charakterystyka resztkowa, a nie certyfikowany pomiar sprzętu. Zawiera nieznane wpływy pomieszczenia, mikrofonu, odzieży, ustawienia i interfejsu. Opublikowane krzywe mogą nie pasować do konfiguracji. Nie koryguj głębokich wygaszeń ani niezmierzonych częstotliwości.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Ten profil został zmieniony. Zapisać niestandardową kopię przed wyjściem?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Upłynął czas oczekiwania na urządzenie wyjściowe korektora: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Do mikrofonu dotarło zbyt mało dźwięku testowego. Przysuń go lub nieznacznie zwiększ poziom testu.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Zbyt wiele filtrów w kanale Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Zbyt wiele połączeń audio Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Głośnik nagłośnieniowy do tras koncertowych</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Znaczniki transjentów</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Kompletność tłumaczenia: %1 z %2 komunikatów. Brakujące tłumaczenia są wyświetlane po angielsku. Pakiety językowe są niezweryfikowane i oczekują na przegląd przez rodzimych użytkowników języka.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Szczegółowe wysokie tony</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Regulacja poziomu</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Regulacja poziomu · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Ucięty plik WAVE</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Ucięty nagłówek bloku</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Ucięta struktura rozszerzalnego formatu WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Stroik</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Wyłącz korektor</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Włącz korektor</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Przekształć zmierzoną charakterystykę w krzywą korekcji.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Przed podglądem włącz korektor lub korekcję mikrofonu.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Wyłącz odtwarzanie przed zastosowaniem nowego układu kanałów na żywo</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Typ</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukulele</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Sprzęt niesklasyfikowany</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Cofnij</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Cofnij ostatnią zmianę korektora</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Cofnij ostatnią zmianę na wybranej stronie (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Odinstaluj</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Nieznany</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Nieznana aplikacja</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Nieznana opcja: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Odblokuj korektor</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Odblokuj ustawienia i zakończ pomiar przed edycją profili.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Wyłączyć wyciszenie głośników dla EQ</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Nieobsługiwany format profilu Studio</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Nieobsługiwana częstotliwość próbkowania lub liczba kanałów WAVE</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Nieobsługiwana liczba kanałów kabla</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Nieobsługiwany schemat profilu sprzętu (oczekiwano 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Nieobsługiwany schemat profilu sprzętu (oczekiwano 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Nieobsługiwany podtyp rozszerzalnego formatu WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Nieobsługiwany typ filtra.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Nieobsługiwany układ kanałów mikrofonu</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Nieobsługiwany format nagrywania</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Nieobsługiwany układ kanałów głośników lub częstotliwość próbkowania</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Nieobsługiwany format próbek miksu głośników</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Nieobsługiwany schemat profilu głośnika</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Aktualizuj</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Aktualizacja %1 została pobrana i zweryfikowana: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Pobrano aktualizację %1: %2. Zakończ aplikację, zainstaluj na istniejącej wersji i otwórz ponownie.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Aktualizacja %1 jest podpisana kluczem wydań SoundCurrent i zgadza się z opublikowanymi sumami kontrolnymi.

%2 zostanie zamknięty i otworzy się instalator. Zainstalować teraz?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Folder pobierania aktualizacji</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Aktualizuj zaznaczone</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Użycie: %1 [opcje]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Użyj cichego pomieszczenia. Mierzy łącznie głośniki, pomieszczenie i mikrofon; wyniki obejmują odpowiedź mikrofonu.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Użyj zaimportowanego pomiaru całego toru. Wybierz tylko zmierzone charakterystyki jego elementów. Filtry korekcyjne nigdy nie są odejmowane.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Użyj języka systemowego</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Użyj ustawień regionalnych systemu</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Użyj wybranego profilu dla tego urządzenia.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Do użycia bez wirtualnego sterownika audio: wybierz wolne wyjście bez podłączonych urządzeń, ustawione na 48 kHz. Wszystko, co zostanie do niego podłączone, będzie też odtwarzać nieprzetworzony dźwięk.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Względna charakterystyka częstotliwościowa zaimportowana przez użytkownika; przed użyciem podaj orientację / numer seryjny mikrofonu albo warunki pomiaru głośnika.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Profil utworzony przez użytkownika</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE jest zarejestrowany jako sterownik, ale nie ma dostępnych punktów końcowych audio. Instalator oferuje naprawę: usuń sterownik, uruchom komputer ponownie, zainstaluj sterownik ponownie i jeszcze raz uruchom komputer ponownie.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE jest już zainstalowany. Jeśli został właśnie zainstalowany lub zaktualizowany, uruchom ponownie system Windows przed użyciem korektora lub ustawień VB-CABLE. W przeciwnym razie wybierz głośniki w SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE jest już obecny i zostanie ponownie użyty. SoundCurrent przywraca zwykłe wyjście po wyłączeniu lub użyciu %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE nie jest zainstalowany. Otwórz "%1", a następnie uruchom ponownie system Windows przed otwarciem ustawień kabla.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE nie jest obecny. Uruchom ponownie system Windows, jeśli pojawiła się taka prośba, i ponów konfigurację audio.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE nadal jest obecny. Jeśli usuwanie wymagało ponownego uruchomienia, uruchom ponownie system Windows i ponów odinstalowanie SoundCurrent; w przeciwnym razie dokończ Remove Driver w oficjalnym instalatorze.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Suma kontrolna pakietu VB-CABLE nie jest zgodna. Napraw instalację.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Usunięcie VB-CABLE nie zostało ukończone. Ta aplikacja została zachowana, aby umożliwić ponowną próbę.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE kieruje odtwarzany dźwięk przez aplikację. Wybierz głośniki w SoundCurrent. VB-CABLE to oprogramowanie VB-Audio wspierane darowiznami: https://vb-cable.com — darowizny są mile widziane.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Ustawienia VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Nie można otworzyć ustawień VB-CABLE. Uruchom ponownie system Windows, jeśli sterownik został właśnie zainstalowany lub zaktualizowany, i spróbuj ponownie.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Konfiguracja VB-CABLE została ukończona. Uruchom teraz ponownie system Windows przed użyciem korektora lub ustawień VB-CABLE. Zachowano poprzednie domyślne urządzenia audio, o ile były nadal dostępne.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Konfiguracja VB-CABLE wymaga ponownego uruchomienia Windows. Uruchom system ponownie przed użyciem korektora lub otwarciem ustawień VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Konfiguracja VB-CABLE została anulowana lub nie została ukończona (kod %1). SoundCurrent pozostaje zainstalowany, aby można było ponowić próbę.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE nadal nie ma działających urządzeń odtwarzania lub nagrywania. Dokończ Remove Driver w oficjalnym instalatorze, uruchom ponownie Windows, a następnie ponownie otwórz %1, aby zainstalować sterownik. CABLE Input i CABLE Output muszą być włączone w ustawieniach dźwięku Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Konfiguracja głośności VB-CABLE jest niekompletna (kod %1). SoundCurrent pozostaje zainstalowany. Otwórz konfigurację sterownika audio za zgodą administratora, a następnie uruchom ponownie Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>Zachowano VB-CABLE, ponieważ druga aplikacja SoundCurrent jest zainstalowana. Usuń go wraz z ostatnią aplikacją, jeśli żadne inne oprogramowanie go nie potrzebuje.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Wektorskop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Widok</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Altówka</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Skrzypce</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Wirtualne wyjście wymaga obsługiwanego układu kanałów 48 kHz w formacie zmiennoprzecinkowym</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Wyeksponowany wokal</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Głos</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Dźwięk WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>Dane wyjściowe WAVE przekraczają zadeklarowaną długość</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Oczekiwanie na mikrofon.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Ciepłe brzmienie</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Ciepła sala</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Ciepło</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Przebieg fali</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Miejsce, do którego Windows wysyła dźwięk do przetworzenia: SoundCurrent Audio lub inny wirtualny sterownik audio. Musi używać 48 kHz i jest ukryty na liście wyjść, dopóki jest wybrany.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Szum biały</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Cały system odsłuchowy</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Szerokość</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM dla dźwięku systemu Windows jest niedostępne</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows nie mógł zweryfikować podpisu pliku wykonywalnego VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows ma wpis sterownika VB-CABLE, ale nie ma dostępnych punktów końcowych kabla. Najpierw sprawdź, czy CABLE Input i CABLE Output są włączone w ustawieniach dźwięku Windows. Aby zainstalować ponownie: kliknij Remove Driver w oficjalnym instalatorze, który zaraz się otworzy, uruchom ponownie Windows, następnie ponownie otwórz %1 w aplikacji i kliknij Install Driver. Jeszcze raz uruchom komputer ponownie przed odtwarzaniem dźwięku przez SoundCurrent. Usunięcie tego współdzielonego kabla wpływa na inne aplikacje, które go używają.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows ma wpis sterownika VB-CABLE, ale jego punkt końcowy odtwarzania lub nagrywania jest niedostępny. Jeśli system został już uruchomiony ponownie, otwórz %1, aby go naprawić. Włącz CABLE Input i CABLE Output w ustawieniach dźwięku systemu Windows, jeśli są wyłączone.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows poprosi o zgodę administratora dla podpisanego menedżera sterowników. Instalator poinformuje, czy wymagane jest ponowne uruchomienie.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Winny</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Zapisać bufor głośników</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Zapisać odtwarzanie testowe</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Nieprawidłowa liczba pól oddzielonych dwukropkami</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Tak</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Tak na wszystko</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Zero wyłącza każdy efekt. Te efekty odsłuchu dotyczą odtwarzania przez głośniki, a nie korekcji mikrofonu.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>dodać 0-30 sekund na wyrenderowanie wybrzmiewania efektów</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>ominąć EQ, efekty, wzmocnienia i wyciszenie</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>wyłączyć automatyczny zapas poziomu EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>jawne wzmocnienie macierzy; każda trasa usuwa trasy domyślne</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>język interfejsu; nieobsługiwane kody używają angielskiego</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>opcjonalny filtr górnoprzepustowy kanału</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>opcjonalny filtr dolnoprzepustowy kanału (np. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>korekta poziomu kanału wyjściowego, od -60 do +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>ogólne wzmocnienie po przetwarzaniu, od -84 do +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>korekcja EQ typu peak dla jednego kanału wyjściowego; powtarzaj w razie potrzeby</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>udział sygnału przetworzonego 0-1 (włącza delay)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>udział sygnału przetworzonego 0-1 (włącza pogłos)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>