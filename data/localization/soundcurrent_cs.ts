<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="cs" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (aktuálně vybráno)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (původní model; nikoli SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (obnovený výběr)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [vlastní]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> a </translation>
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
      <translation> · nebyl zjištěn žádný mikrofon USB</translation>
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

Technické podrobnosti:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Adresář se nepodařilo nalézt.
Ověřte, prosím, že byl zadán správný název adresáře.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Soubor se nepodařilo nalézt.
Ověřte, prosím, že byl zadán správný název souboru.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Aplikace zůstává otevřená; vaše nastavení byla zachována.</translation>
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
Importovat do vaší knihovny?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: naměřeno %2%3 dB; doporučeno %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: signál %2, pozadí %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: příliš tiché pro měření</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>Soubor %1 již existuje.
Chcete jej nahradit?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 odpojeno. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Operace selhala: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 již běží nebo není dostupný zámek instance</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 je spuštěn. Před použitím SoundCurrent jej ukončete.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Instalace %1 nebyla dokončena. Samotná aplikace %2 je nainstalována. Pro další pokus použijte %3 v nabídce Start; důvod najdete v podrobnostech instalace.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Instalace %1 nebyla dokončena. Zkuste to znovu pomocí zástupce v nabídce Start.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' je chráněn proti zápisu.
Přesto chcete soubor smazat?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 sekund (výchozí: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (výchozí: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (výchozí: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (výchozí: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 výstupních kanálů (výchozí: počet vstupních kanálů)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 kanálů</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Součást nelze odečíst dvakrát ani od sebe samé.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Je nutná změřená charakteristika řetězce; korekční filtry nelze odečítat.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Je nutná změřená charakteristika součásti; korekční filtry nelze odečítat.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Je vyžadován soukromý běhový adresář uživatele</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Přerušit</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Barva zvýraznění</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akustický</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Aktivní / pasivní / neznámý</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Přidat profil JSON do uložené knihovny.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Přidat filtr</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Přidat bod</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Upravte výstup za ekvalizérem v rozsahu −60 až +12 dB. Vyšší zesílení může způsobit přebuzení.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Upravte toto frekvenční pásmo vůči profilu přirozeného hlasu</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Nastavitelný ekvalizér pro celý systém s PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Pokročilé</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Pokročilé ovládání zvukových efektů</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Vzdušnost</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Všechny značky</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Všechna zařízení</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Všechny řady</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Všechny soubory (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Všichni výrobci</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Všechny typy reproduktorů</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Všechny podtypy</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Povolit skutečný výstup jako zdroj přehrávání</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Odebrat také VB-CABLE (použije oficiální odinstalátor; je nutný restart)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Jantarový</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Podrobnosti zesilovače</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Zesilovač</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Zesilovač / receiver</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profil modelu zesilovače</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Podrobnosti profilu zesilovače</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Profily zesilovačů vyžadují elektrická měření se známou zátěží reproduktorů, vstupem a nastavením tónových korekcí. Importujte soubor s naměřenou korekcí; křivky zesilovačů se neodvozují z marketingových specifikací.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplituda</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Byla nainstalována aktualizace aplikace. Použijte Ukončit a aplikaci znovu otevřete, aby se aktualizace načetla; zavřením tohoto okna zůstane stará verze spuštěná.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analýza &amp;&amp; kalibrace</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Vzorkovací frekvence analýzy</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Jiný výstup SoundCurrent Studio je již spuštěn</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Je spuštěna jiná aplikace SoundCurrent nebo instalace zvukového ovladače. Před otevřením této aplikace ji ukončete.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Je spuštěn jiný ekvalizér SoundCurrent. Před otevřením druhé aplikace ukončete EQ nebo Studio.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Je spuštěn jiný mikrofonní filtr SoundCurrent</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Je přítomna signálová cesta jiného ekvalizéru: %1. Před použitím SoundCurrent jej ukončete.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Vzhled</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Směšovač aplikací</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Proudy aplikací nejsou dostupné. Je vyžadována služba kompatibility PulseAudio systému PipeWire a pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Proudy aplikací na aktuálním výstupním zařízení. Tyto ovládací prvky mění hlasitost jednotlivých aplikací v operačním systému.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Aktualizace aplikace</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Aktualizace aplikace</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Použito</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Použít</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Použít korekci zesilovače?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Použít změny</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Použijte pouze tehdy, pokud tyto podmínky odpovídají vašemu systému.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Použít profil</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Použít nastavení</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Použít doporučené nastavení EQ</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Jste si jistý, že %1 chcete smazat?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Šipky upravují vybraný bod; Delete jej odstraní.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Zvukový most se nespustil</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Vyrovnávací paměť zvuku</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Instalace zvukového ovladače</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Nastavení zvukového ovladače je dokončeno. Před použitím SoundCurrent restartujte systém Windows.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Nastavení zvukového ovladače nebylo dokončeno: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Chyba zvuku: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Pomocník obnovy zvuku</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Pomocný program pro obnovení zvukové trasy se nepodařilo spustit. Opravte nebo přeinstalujte SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Nastavení zvuku</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Nastavení zvuku se nepodařilo dokončit</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Nastavení zvuku selhalo. Pokud byl právě nainstalován VB-CABLE, restartujte Windows a zkuste to znovu.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Chybí nástroj pro nastavení zvuku. Opravte instalaci SoundCurrent nebo jej znovu nainstalujte.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Probíhá nastavení zvuku. Zpracování je pozastaveno; aplikace zůstává otevřená.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Automatická rezerva %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automaticky</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automaticky (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automaticky (podle připojených zařízení)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automaticky (podle připojených mikrofonů)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Automatická rezerva EQ</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Automatické směrování zvuku není dostupné</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Automatický rozsah</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Automaticky upravit zvuk připojeného mikrofonu; kliknutím obejdete mikrofonní EQ</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Průměr</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Průměrované spektrum</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Zpět</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Barva pozadí</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Vyvážení</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Poloha vyvážení</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Vyvážený</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Zesílení pásma %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Pásma</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Ukazatele vedle posuvníků zobrazují odhadované úrovně za EQ. Červený text špiček upozorňuje na možné přebuzení.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Zvýraznění basů</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Potlačení basů</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Zesílení basů</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Zesílení basů dodává váhu nízkým frekvencím; prezence přidává detail vysokým frekvencím; šířka sterea rozšiřuje stereofonní obraz; dozvuk místnosti přidává odrazy místnosti; komprese vyrovnává úrovně a zvedá tišší pasáže pod špičkovým stropem. Mohou zvýšit výstupní úroveň.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Frekvence basů</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Baskytara</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Černý</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Modrá</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Regálový reproduktor</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Krabicový zvuk</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Značka</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Značka, řada a model jsou povinné (každý údaj může mít nejvýše 120 znaků).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Jasný</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Hnědá</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Hnědý šum</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Procházet všechny profily zařízení / editor</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Bordó</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Obejít zpracování Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Paket kabelu překračuje kapacitu zachytávacího bufferu</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Nahrávací koncový bod virtuálního kabelu nepodporuje stereofonní zvuk 48 kHz ve formátu s plovoucí řádovou čárkou ve sdíleném režimu</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Kalibrační testovací signál</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Úroveň kalibračního tónu</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Kalibrace funguje se zobrazeními grafu. Zvolte jiné zobrazení než Ladička.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Zrušit</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Zrušit renderování</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Nelze získat zámek sdílené relace SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Nelze připojit streamy PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Nelze vytvořit smyčku PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Nelze vytvořit streamy PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Nelze vytvořit složku profilů zesilovače.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Nelze vytvořit výstupní soubor WAVE</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Nelze vytvořit pracovní složku výstupu</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Nelze vytvořit složku profilů.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Nelze vytvořit zámek sdílené relace SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Nelze vytvořit adresář uživatelského nastavení</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Nelze dokončit kontrolu spuštěných ekvalizérů; SoundCurrent zpracování nezapne.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Nelze dokončit uložení profilu zesilovače.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Nelze dokončit uložení knihovny profilů.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Nelze dokončit uložení nastavení.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Nelze zkontrolovat spuštěné ekvalizéry; SoundCurrent zpracování nezapne.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Nelze otevřít vstupní soubor WAVE</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Nelze zabezpečit dočasný výstupní adresář</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Nelze zveřejnit výstup: %1; zvolte nový název v souborovém systému podporujícím pevné odkazy</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Nelze přečíst knihovnu profilů.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Nelze přečíst profil nebo soubor přesahuje 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Nelze přečíst frekvenční odezvu nebo soubor přesahuje 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Nelze uložit profil zesilovače.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Nelze uložit knihovnu profilů.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Nelze uložit profil.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Nelze uložit nastavení</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Nelze přejít na pozici zvukových dat WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Nelze spustit měření: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Zachycené bajty: %1, bajty šumu: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Zachytit referenci</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Violoncello</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Střed</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Středový</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Centrální reproduktor</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Změnit výchozí zvukové zařízení</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Změnit na režim s podrobným pohledem</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Změnit na režim pohledu se seznamem</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Změny se projeví okamžitě</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Změny se projeví ihned. Tmavý je původní vzhled SoundCurrent. Podle systému přepíná mezi Tmavým a Světlým podle nastavení systému a při zapnutí použije Vysoký kontrast. Ke každému motivu lze použít libovolnou barvu zvýraznění; podle potřeby se upraví, aby text zůstal čitelný.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Kanál</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>Kanál %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>Počet konfigurací kanálů neodpovídá enginu</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Zesílení kanálu v krocích po půl dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Indexy kanálů začínají od 1 a musí označovat existující kanály</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Indexy kanálů začínají od 1. Existující výstupní soubory se nikdy nepřepisují.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Měřiče kanálů</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Směšovač kanálů</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanály</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Kanály a směrování</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Zkontrolovat aktualizace</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Kontrola %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Kontrola vydaných aktualizací…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Kontroluje vydané verze a stažené instalátory. Žádná aktualizace se neinstaluje automaticky.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Vybrat</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Zvolte název, který nepatří vestavěné předvolbě.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Vyberte zdroj přehrávání</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Vyberte právě jednu akci nastavení zvuku.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Vybrat složku aktualizací…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Chromatická</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Datový blok přesahuje hranice RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Kinový reproduktor</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Zřetelnost</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Klasická hudba</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Čistý hlas</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Vymazat importované korekce zařízení</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Kliknutím zapnete nebo vypnete ekvalizér</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Riziko přebuzení · odhadovaná špička %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Zavřít</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Zavřít dialog a zachovat použitou korekci.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Sloupový reproduktor pro ozvučení</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Společná odezva reproduktorů/zesilovače/mikrofonu/místnosti; nejde o samostatné měření zařízení. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Komprese</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Náběh kompresoru</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Poměr kompresoru</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Uvolnění kompresoru</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Práh kompresoru</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Podmínky</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Před měřením připojte výstup a mikrofon.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Připojení zvuku</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Reproduktor s konstantní šířkou vyzařovacího svazku</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Kopírovat</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Korekční ekvalizér</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Korekční filtry:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Profil korekce (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Nelze přidělit paměť pro stav efektů</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Nepodařilo se zavřít výstupní soubor WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Nepodařilo se vytvořit soukromou testovací složku</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Nepodařilo se vytvořit složku konfigurace mikrofonu</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Nepodařilo se vytvořit složku předvoleb.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Nepodařilo se vytvořit tichý signál s plynulou změnou frekvence</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Nepodařilo se vytvořit testovací tón</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Nelze vytvořit místní aktivační socket pro %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Adresář se nepodařilo smazat.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Nepodařilo se dokončit uložení předvolby.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Nepodařilo se vyprázdnit výstupní vyrovnávací paměť WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Nelze inicializovat COM pro zvuk Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Nepodařilo se otevřít testovací zvukový soubor</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Nepodařilo se přehrát tichý testovací zvuk</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Nepodařilo se přehrát testovací zvuk přes vybraný výstup</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Nepodařilo se přečíst výstupní hlasitost</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Nepodařilo se spustit %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Nepodařilo se uložit předvolbu.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Nepodařilo se spustit nastavení zvuku: %1. Aplikace zůstává otevřená.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Nepodařilo se spustit záznam z mikrofonu</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Nepodařilo se spustit mikrofonní filtr</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Nepodařilo se spustit bezpečnostní kontrolu výstupní hlasitosti</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Nelze spustit monitorování přehrávání</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Nepodařilo se spustit měření.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Nepodařilo se aktualizovat nastavení spouštění.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Nepodařilo se zapsat zvuková data WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Nepodařilo se zapsat hlavičku WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Nepodařilo se zapsat signál s plynulou změnou frekvence</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Nepodařilo se zapsat konfiguraci mikrofonu</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Nepodařilo se zapsat testovací tón</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Spočítat zvuková zařízení</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Vytvořit novou složku</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Vytvořit nový korekční profil.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Vytvořit profil mikrofonu</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Vytvořit novou složku</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Vytvořit profil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Současné nastavení EQ zachováno.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Vlastní</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Vlastní barva zvýraznění ve tvaru #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Vlastní pozadí</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Vlastní barva pozadí ve tvaru #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Vlastní barva</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Vlastní kopie %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Vyjmout</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Tlumení</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Taneční hudba</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Tmavý</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Datum změny</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Doba doznívání</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Hluboké basy</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Zpoždění / echo</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Nastavení zpoždění je mimo podporovaný rozsah</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Doba zpoždění</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Podíl efektu zpoždění</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Podíl efektu zpoždění v procentech</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Podíl efektu zpoždění · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Odstranit</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Smazat tento uložený vlastní profil.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Džínový</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Metadata odvození přesahují 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Metadata odvození vyžadují odhadovaný profil.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Podrobný pohled</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Adresáře</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Adresář:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Zakázat přístup k mikrofonu</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Zahodit</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Horní mez zobrazení</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Citlivost zobrazení</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Přispět</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Poklepáním na prázdné místo v grafu tam přidáte pásmo.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Stahování aktualizace %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Stahování aktualizace %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Stáhne instalační program z vydání této aplikace na GitHubu, ověří podpis vydání a kontrolní součty SHA-256 a před instalací se zeptá.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Přetahujte body křivky nebo dolaďte vybrané pásmo níže.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Tažením bodů tvarujte korekci. Dvojklikem přidáte bod.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Vyprázdnit buffer testovacího přehrávání</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Nakreslené korekce jsou poslechové úpravy, nikoli měření zařízení.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Jednotka</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Nastavení ovladače selhalo (kód %1). Žádná nastavení zabezpečení systému Windows nebyla změněna.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Bez efektu</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Duplicitní zvukové propojení Studio</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Soumrak</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Echo a prostor</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Upravit / uložit kopii</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Upravit kopii a ponechat originál beze změny.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Předvolba efektů</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Doznívání efektu</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Efekty</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Efekty překračují limit 128 MiB paměti stavu náhledu</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektronická hudba</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Vylepšení zvuku mimo podporované rozsahy</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Vyjmenovat zvuková zařízení</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Vyjmenovat zařízení</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Ekvalizér</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Stránky ekvalizéru a nastavení</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Konflikt mezi ekvalizéry</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Křivka ekvalizéru. Vyberte bod nebo jej přetáhněte a upravte frekvenci a zesílení.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Ekvalizér je vypnutý. Windows vybral přímo fyzický výstup.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Ekvalizér je vypnutý. Zvuk používá běžný výstup.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Ekvalizér stále běží. Pomocí ikony v oznamovací oblasti jej znovu otevřete nebo ukončete.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Ekvalizér vypnutý</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Ekvalizér zapnutý</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Zapnutí nebo vypnutí ekvalizéru</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Značka zařízení</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Řada zařízení</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Druh zařízení musí být reproduktor, mikrofon nebo zesilovač.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Profil zařízení (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Editor profilů zařízení</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Profily zařízení (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Profily zařízení podle značky, řady a modelu</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Profily zařízení — značka / řada / model</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Chybí zdrojový soubor zařízení.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Podtyp zařízení</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Typ zařízení</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Odhadnout profil</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Odhadovaná výstupní úroveň v okolí pásma %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Odhadovaný výstup v okolí %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Odhadovaná výstupní špička a riziko přebuzení</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Odhadovaná celková výstupní úroveň</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Odhadovaná celková výstupní špička: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Odhadovaná špička %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Odhadovaná špička: EQ vypnutý</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Odhadovaná špička: čekání na zvuk</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Odhadovaná úroveň za EQ v okolí této frekvence</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Odhadovaná výstupní špička za EQ včetně výstupního zesílení a vyvážení</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Odhadovaný profil</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Schéma 4 vyžaduje stav odhadovaného profilu.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Odhadované profily vyžadují metadata odvození.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Odhadované profily vyžadují metodu a omezení.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Odhadovaná charakteristika překračuje podporovaný rozsah.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Příliš mnoho datových bloků RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Ukončit SoundCurrent Studio a obnovit běžný zvuk</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Rozšířený testovací jazyk</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Expanze / komprese</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Očekáván profil zařízení ve formátu JSON. Text frekvenční odezvy importujte tlačítkem pro import odezvy.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Na každém datovém řádku se očekává frekvence v Hz a relativní naměřená odezva v dB.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Exportovat</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Exportovat JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Exportovat profil</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Exportovat vybraný profil do souboru JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Velikost FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Kroky ve hrách FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Řada</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Zpětná vazba</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Soubor</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Název souboru:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Soubory</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Soubory typu:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Činitel jakosti filtru Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Typ filtru</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Hodnoty filtru musí být čísla.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Filtry překračují povolené rozsahy frekvence, zesílení nebo Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Najít adresář</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Rovná charakteristika</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Sloupový reproduktor</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Složka</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Podle systému</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Lesní</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Dopředu</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Snímky: %1 · FFT: %2 ms · Rozlišení: %3 · Okno: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Zmrazit zobrazení</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frekvence</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frekvence v Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Frekvenční stupnice</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Efekty předních kanálů L/R (podporováno i mono); ostatní kanály si zachovají vlastní efekty Studio. Nulové hodnoty obcházejí jednotlivé efekty.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Přední levý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Přední pravý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Zesílení</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Zesílení / polarita</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Zesílení v dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Hry</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Jít zpět</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Jít dopředu</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Jít do rodičovského adresáře</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Zlatá</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafitový</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Šedá</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Zelená</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Mřížka</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Kytara</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Sluchátka</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Vřesový</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Nápověda</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Skrýt pokročilé ovládání</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Vysoký kontrast</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Horní propust</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Výškový shelvingový filtr</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Horní policový filtr</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Délka historie</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Kolik decibelů graf zobrazuje pod svým horním okrajem. Zvyšte hodnotu, abyste viděli šumové pozadí. Mění ji také Ctrl+kolečko myši nad grafem.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Rozumím, že neznámé vlivy místnosti, mikrofonu, oblečení a umístění zůstávají součástí odhadu.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Led</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ignorovat</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importovat</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Importovat JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Importovat, vytvářet a upravovat profily zařízení</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importovat profil zařízení</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importovat naměřenou korekci zesilovače</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importovat naměřený profil</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Importovat profil?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importovat relativní naměřenou odezvu</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importovat text odezvy</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Importováno %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Reproduktor vestavěný do stěny</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Zahrnout předběžné verze</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Neúplný výstup WAVE</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Inicializovat zachytávání zvuku</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Inicializovat záznam mikrofonu</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Inicializovat výstup reproduktorů</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Inicializovat testovací přehrávání</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Vstupní soubor WAVE</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Vstupní kanál</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Vstupní zesílení</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Vstup má více kanálů než rozložení Studio; zvolte odpovídající nebo větší rozložení</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Vstupní soubor je pro RIFF/WAVE příliš krátký</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Vstup: PCM16/24/32 nebo float32 RIFF/WAVE. Výstup: float32 v rozšiřitelném formátu WAVE.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Nainstalujte SoundCurrent Audio pomocí nastavení zvukového ovladače a poté aplikaci znovu otevřete, aby se aktivovala mikrofonní cesta.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Nainstalovat VB-CABLE, pokud chybí (schválení správce)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Nové balíčky nainstalujte přes tuto verzi — odinstalace není potřeba. Předvolby a profily se zachovají. Uložte svou práci, použijte Ukončit (zavřením okna aplikace zůstane spuštěná), nainstalujte aktualizaci a znovu ji otevřete.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Nainstalujte nebo aktualizujte %1. Starší verzi není nutné odinstalovat. Vaše nastavení, předvolby a profily zařízení budou zachovány.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Nainstalovat nebo aktualizovat sdílený ovladač SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Nainstalovat aktualizaci</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Nainstalovaná verze: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Nástroj</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Jazyk rozhraní</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Neplatné pásmo EQ</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Neplatná velikost RIFF</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Neplatný počet kanálů Studio</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Neplatný název kanálu Studio nebo seznam filtrů</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Neplatný počet kanálů v profilu Studio</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Neplatné zvukové propojení Studio</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Neplatná směrovací matice Studio</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Neplatné nastavení Studia</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Neplatné zarovnání rámců nebo bajtová rychlost WAVE</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Neplatná vyrovnávací paměť pro čtení WAVE</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Neplatné nastavení analýzy. Okno FFT smí mít nejvýše 250 ms a frekvence musí zůstat v zachyceném zvukovém pásmu.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Neplatné směrování zvuku: zpětné snímání vyžaduje samostatný zdroj přehrávání</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Neplatný proces požadující nastavení zvuku.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Neplatný kalibrační zvuk</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Neplatné zesílení kanálu nebo příliš mnoho pásem EQ</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Neplatný počet parametrů vylepšení zvuku</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Neplatný datový typ parametru vylepšení zvuku</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Neplatné nastavení vylepšení zvuku</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Neplatné nastavení ekvalizéru</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Neplatný podtyp zařízení nebo typ napájení</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Neplatný typ odhadovaného zařízení.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Neplatný stav odhadovaného profilu.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Neplatný typ filtru</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Neplatný filtr.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Neplatný konečný číselný argument</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Neplatný formát WAVE s plovoucí řádovou čárkou</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Neplatné vstupní zesílení</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Neplatný naměřený profil zesilovače. Vyžaduje model, zdroj měření přes HTTPS, podmínky a 1–16 filtrů PK/LS/HS v povolených rozsazích. Formát profilu je uveden v README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Neplatné nastavení mikrofonu</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Neplatná nebo neseřazená naměřená odezva.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Neplatná nebo neseřazená data odezvy.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Neplatný výstupní formát WAVE</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Neplatná výstupní maska kanálů reproduktorů</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Neplatný buffer zpracování</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Neplatná knihovna profilů.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Neplatná odpověď nástroje pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Neplatný bod odezvy.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Neplatné indexy kanálů nebo směšovací koeficient</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Neplatná číselná hodnota zvukového propojení</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Neplatný směrovací buffer</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Neplatná směrovací matice</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Neplatný počet filtrů korekce reproduktoru</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Neplatný typ filtru reproduktoru</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Neplatné identifikační údaje reproduktoru</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Neplatný směšovací formát reproduktorů</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Neplatný počet platných bitů</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Zachovat současné nastavení EQ</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Byl ponechán předchozí zdroj přehrávání.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Známé charakteristiky součástí</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Jazyk a místní nastavení</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Velký sál</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Levandulový</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Rozložení</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Levý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Vyvážení vlevo a vpravo</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Interval obnovování ukazatelů úrovně</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Obnovování úrovní</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Knihovna přesahuje 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Světlý</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limiter</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Lineární</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Lineární zesílení signálové cesty (záporné = obrácení polarity)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Vypsat zvuková zařízení</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Seznam míst a záložek</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Pohled se seznamem</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Poslechová předvolba</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Živě</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Aktivní rozložení se liší od připraveného rozložení</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Načíst předvolbu</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Zamknout EQ</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Zamknout nastavení ekvalizéru</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritmická</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Hledat v:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Kompenzace loudness</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Dolní propust</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Basový shelvingový filtr</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Dolní policový filtr</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Vyrovnávací zesílení</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Spravovat profily</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolína</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Výrobce</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Maximální frekvence</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Bylo dosaženo nejvyššího počtu 32 profilů zesilovačů.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Maximální šířka sterea</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Změřit</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Pomocí mikrofonu změřte, jak reproduktory a místnost mění zvuk, a zobrazte náhled navržených korekcí ekvalizéru přehrávání.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Změřit odezvu reproduktorů, místnosti a mikrofonu</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Změřený řetězec</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Změřená poslechová pozice</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Naměřená korekce modelu se přidá k vašemu poslechovému EQ. Stále můžete přidat basy nebo upravit libovolné pásmo. Používá opatrné limity zesílení; vliv místnosti a zesilovače vyžaduje měření celého systému.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Změřená odezva</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Naměřená odezva, pokud je k dispozici. Svislá stupnice je v relativních dB.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Změřené charakteristiky se musí překrývat alespoň o dvě oktávy.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Podmínky měření jsou povinné.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Podmínky měření: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Data měření byla neúplná.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Měření selhalo. Zkuste vyšší testovací úroveň nebo přesuňte mikrofon blíže.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Měření selhalo: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Měření zastaveno.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Měření: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Měřiče zobrazují aktuální přehrávání</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Zesílení mikrofonu</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Mikrofon</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Úprava mikrofonu %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Mikrofonní EQ je vypnutý.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Přístup k mikrofonu je zakázán.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Zvukový most mikrofonu se nespustil</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Záznam z mikrofonu se během přehrávání zastavil</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Záznam z mikrofonu se během testu zastavil</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Chyba mikrofonu: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Mikrofonní filtr se neobjevil</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Mikrofonní filtr zmizel</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Úprava zesílení mikrofonu</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Vstupní zařízení mikrofonu</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Zpracování záznamu mikrofonu se zablokovalo</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Záznam z mikrofonu je přebuzený. Snižte zesílení mikrofonu nebo jeho dodatečné zesílení a opakujte měření.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Odezva mikrofonu</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Signálová cesta mikrofonu</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Vypršel časový limit spuštění mikrofonu</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Půlnoční</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Minimální frekvence</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Mátový</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Chybí výplňový bajt RIFF</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Chybí hodnota volby</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Chybějící nebo neúplná zvuková data WAVE</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Chybějící, duplicitní nebo příliš velká metadata formátu WAVE</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Mix</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mixážní pult</translation>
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
      <translation>Mechový</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Posunutím doprava rozšíříte úpravu.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Posunem k L nebo R snížíte protější kanál; ve středu zůstávají oba na plné úrovni</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Filmy</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Více datových bloků WAVE není podporováno</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Hudební režim</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Ztlumit</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Moje vybavení</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Název</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>EQ pro přirozený hlas</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>EQ pro přirozený hlas zapnutý · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Zapnutí nebo vypnutí mikrofonního ekvalizéru pro přirozený hlas</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Námořnická modř</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Nová složka</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Nový profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Nový renderovaný soubor WAVE</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Noční poslech</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Ne</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Žádné aktivní zvukové proudy aplikací.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Nebyla nalezena žádná zvuková cesta</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Není vybrána žádná importovaná korekce zařízení.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Není vybrána žádná naměřená korekce zesilovače. Marketingové údaje o frekvenčním rozsahu nestačí k odvození korekční křivky.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Není připojen žádný mikrofon.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Není vybrána žádná korekce modelu. Vaše poslechové EQ funguje běžným způsobem.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Nebyla nalezena novější vydaná verze. Kontrolují se také stažené instalátory.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Není k dispozici žádné výstupní zařízení.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Není připojeno žádné výstupní zařízení.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Nebyl vybrán zdroj přehrávání, proto se používá %1. Změnit jej můžete v položce Zdroj přehrávání.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Ne pro vše</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Žádná — použít vlastní EQ</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Nedostatek širokopásmových referenčních dat.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Notová mřížka</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Právě hraje: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Formát čísel a data</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Počet pásem ekvalizéru</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Oceánový</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Oktávová</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Offline</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Offline renderování WAVE</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Offline úpravy — zachovat současné přehrávání beze změny</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Offline úpravy. Aktuální přehrávání si ponechá poslední konfiguraci Studio pro živé zpracování.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Offline renderování a tiché testy ukazatelů podporují všechny kanály.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Všesměrový reproduktor</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Zapnuto · Přehrávání přes %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Podporováno je pouze WAVE PCM16/24/32 nebo float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Podporováno je pouze RIFF/WAVE s pořadím bajtů little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Při přihlášení se spouští pouze jedna aplikace SoundCurrent. Zapnutím této volby nahradíte nastavení spouštění druhé aplikace. Pokud je k dispozici ikona v oznamovací oblasti, spustí se na pozadí.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Otevřít</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Otevřít nastavení Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Otevřít ovládací panel VB-Audio pro latenci kabelu a interní vzorkovací frekvenci. Změny za běhu zvuku mohou přerušit přehrávání.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Otevřít ovládací panel VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Otevřít uloženou úplnou sestavu (.scall) pro Studio a EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Otevřít vše</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Otevřít zvukový stream</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Otevřít zachytávací stream kabelu</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Otevřít záznamové zařízení kabelu</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Otevřít zařízení</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Otevřít ovládání hlasitosti zařízení</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Otevřít čtecí rozhraní mikrofonu</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Otevřít stahování vydaných verzí</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Otevřít zařízení reproduktorů</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Otevřít výstupní stream reproduktorů</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Otevřít zapisovací rozhraní testovacího přehrávání</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Otevřít odhadovanou charakteristiku a korekci v editoru. Zatím se nic neukládá ani nepoužívá.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Otevřít složku aktualizací</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Otevírání instalace %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Oranžová</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Venkovní reproduktor</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Výstup již existuje; zvolte nový název souboru</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Výstupní zařízení</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Výstupní zařízení již není k dispozici</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Výstup překračuje limit RIFF/WAVE 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Výstupní zesílení</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Výstup nemá kanály ovládání hlasitosti</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Výstup, vyrovnávací paměť, vzhled, jazyk, spouštění a aktualizace</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Celkový výstup</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Světle modrá</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Světle zelená</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Paleta</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Panelový reproduktor</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Papírový</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Nadřazený adresář</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Vložit</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Špička</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Špička před ořezáním: %1; oříznuté vzorky: %2; neplatné vzorky: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Špičkový strop</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Podržení špiček</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Značky špiček</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Zvonový filtr</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Zvonový filtr</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Fosforový</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Klavír</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Růžová</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Růžový šum</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Živé streamy PipeWire podporují nejvýše 64 kanálů; pro větší rozložení použijte offline renderování</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Selhal stream PipeWire</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Přehrát tichý testovací zvuk a zobrazit náhled doporučených změn poslechového EQ</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Přehrávání</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Monitor přehrávání</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Zdroj přehrávání</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Zařízení zdroje přehrávání</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Přehrávání logaritmického přelaďování od 20 Hz do 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Přehrává se hnědý šum po dobu asi %1 s</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Přehrává se růžový šum po dobu asi %1 s</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Přehrává se tichý testovací zvuk. Pokud je nepříjemný, zastavte jej.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Přehrává se bílý šum po dobu asi %1 s</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Připojte mikrofon, abyste mohli vybrat jeho profil</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Švestková</translation>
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
      <translation>Přenosný reproduktor pro ozvučení</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Výstupní zesílení</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Výstupní zesílení za ekvalizérem</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Výstupní zesílení musí být konečné a v rozsahu -84 až +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Hodnota výstupního zesílení v decibelech</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Prezence</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Frekvence prezence</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Název předvolby:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Zabránit změnám předvoleb, pásem EQ, výstupního zesílení a vyvážení</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Náhled</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Náhled je dočasný. Zavřením editoru se obnoví předchozí korekce.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Podrobnosti profilu</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Profil přesahuje limit 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Knihovna profilů přesahuje 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Metadata profilu jsou příliš dlouhá.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profil musí být čitelný a menší než 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profily se použijí ihned po výběru.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profily potřebují 1–32 korekčních filtrů.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Publikované zdroje měření: &lt;a href="https://www.spinorama.org/"&gt;Měření reproduktorů / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Sériová kalibrace Dayton&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Sériová kalibrace miniDSP&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Grafy mikrofonů Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Graf odezvy AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Měření zesilovačů&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Publikované profily potřebují zdroj měření přes HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Vydané verze se nepodařilo zkontrolovat. Použijte Otevřít stahování vydaných verzí; stažené instalátory se stále vyhledávají místně.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Publikovaná odezva a upravitelné korekční křivky</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Je k dispozici vydaná aktualizace %1. Otevřete stahování vydaných verzí, nainstalujte ji přes tuto verzi a aplikaci znovu otevřete.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Je k dispozici zveřejněná aktualizace %1. Pomocí Nainstalovat aktualizaci ji stáhnete, ověříte a nainstalujete.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Úderné basy</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Fialová</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Tichý logaritmický průběh frekvence</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Ukončit</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Před odinstalací ukončete %1.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Před aktualizací ukončete %1. Zavření okna ponechá aplikaci spuštěnou. Odinstalace není nutná.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Ukončit SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Před změnou sdíleného ovladače ukončete všechny spuštěné aplikace SoundCurrent. Odinstalování jedné aplikace zachová ovladač, pokud jej druhá stále používá.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Před instalací ovladače ukončete všechny spuštěné ekvalizéry. Při odstraňování poslední aplikace SoundCurrent její odinstalační program nabídne odstranění VB-CABLE. Kabel mohou potřebovat i jiné programy. Další kabely A/B nejsou součástí balíčku.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Ukončit aplikaci</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Ukončete spuštěné aplikace SoundCurrent a před změnou sdíleného zvukového ovladače počkejte na dokončení obnovy zvuku.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Před změnou VB-CABLE ukončete následující: %1.</translation>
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
      <translation>Přečíst zvukové zařízení</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Přečíst ID zvukového zařízení</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Přečíst název zvukového zařízení</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Přečíst vlastnosti zvukového zařízení</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Přečíst zvuk kabelu</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Přečíst zachytávací rozhraní kabelu</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Přečíst rozložení kanálů kabelu</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Přečíst velikost paketu kabelu</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Přečíst masku reproduktorů kabelu</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Přečíst ID výchozího výstupu</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Přečíst výchozí výstupní zařízení</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Přečíst směšovací formát mikrofonu</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Přečíst velikost paketu mikrofonu</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Přečíst vzorky mikrofonu</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Přečíst velikost dalšího paketu kabelu</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Přečíst další paket mikrofonu</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Přečíst zaplnění výstupního bufferu</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Přečíst úroveň výstupu</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Přečíst stav ztlumení výstupu</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Přečíst úroveň reproduktorů</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Přečíst směšovací formát reproduktorů</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Přečíst stav ztlumení reproduktorů</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Přečíst výstupní rozhraní reproduktorů</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Přečíst hlasitost reproduktorů</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Přečíst zaplnění bufferu testovacího přehrávání</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Přečíst směšovací formát virtuálního výstupu</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Zadní levý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Zadní pravý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Naposledy navštívené</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Červená</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Znovu</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Znovu provést poslední vrácenou změnu ekvalizéru</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Znovu provést poslední vrácenou změnu na vybrané stránce (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Referenční porovnání zahrnuje zdroj zvuku, místnost a referenční mikrofon. Nejde o izolované ani certifikované měření mikrofonu.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Obnovit aplikace</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Obnovit seznam zařízení</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Relativní měření zahrnují odezvu reproduktorů, místnosti a mikrofonu. Navržené změny jsou omezeny na 3 dB pro každou měřenou frekvenci.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Uvolnit zvuk kabelu</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Uvolnit paket mikrofonu</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Uvolnit buffer reproduktorů</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Uvolnit buffer testovacího přehrávání</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Upozornit na dostupné aktualizace nebo potřebu restartu</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Odstranit VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Odebrat bod</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Odstranit vybrané</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Odstranit vybranou signálovou cestu</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Odstranit také sdílený ovladač VB-CABLE? Ostatní uživatelé, nahrávací aplikace nebo hlasové nástroje jej mohou potřebovat. Potvrďte otevření oficiálního odinstalačního programu a klikněte na Remove Driver. Odmítněte, pokud chcete kabel zachovat a odinstalovat pouze SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Přejmenovat</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Renderovat zvukový soubor…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Renderování zrušeno; nebyl vytvořen žádný konečný výstupní soubor</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Renderování: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Vyrenderováno: kanály %1 -&gt; %2, snímky %3 při %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Renderované kanály: %1. Přebuzené vzorky: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Renderování…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Opravit neúplnou instalaci VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Obnovit výchozí</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Obnovit barvu zvýraznění</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Obnovit vše</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Obnovit všechna nastavení aplikace a ukončit ji? Vlastní profily zařízení a uložené soubory zůstanou zachovány. Tuto akci nelze vrátit zpět.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Obnovit výchozí směrování</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Obnovit výchozí zvukové efekty</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Obnovit výchozí tón mikrofonu</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Obnovit rovnou charakteristiku</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Data odezvy (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Odezva přesahuje 4096 bodů.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Frekvence odezvy musí růst a hodnoty musí být konečné a v povolených mezích.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Odezva neobsahuje použitelný zvukový rozsah.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Import odezvy</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Odezva potřebuje 2–4096 naměřených bodů.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Před použitím VB-CABLE restartujte systém Windows. Nastavení zvuku je dokončeno, ale ovladač a jeho nastavení vyžadují restart systému.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Před použitím ekvalizéru nebo nastavení VB-CABLE restartujte Windows. Změny zvukového ovladače vyžadují restart systému.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Restartovat nyní ve vybraném jazyce a formátech. Během restartu aplikace se zvuk na chvíli přeruší.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Obnovit výchozí nastavení</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Obnovit nastavení EQ, které jste vrátili (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Obnovit předchozí nastavení EQ (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Zkusit znovu</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Dozvuk</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Tlumení dozvuku</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Doznívání dozvuku</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Nastavení dozvuku je mimo podporovaný rozsah</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Podíl efektu dozvuku</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Podíl efektu dozvuku v procentech</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Podíl efektu dozvuku · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Zkontrolovat odhadovaný profil</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Rytmické echo</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Pravý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Testovací jazyk zprava doleva</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Dozvuk místnosti</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Růžový</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Zesílení trasy musí být mezi -120 a +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Signálové cesty do vybraného výstupního kanálu</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Šalvějový</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Písková</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Uložit</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Uložit vše</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Uložit předvolbu EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Uložit nastavení Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Uložit vše jako…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Uložit jako</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Uložit kopii</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Uložit obrázek</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Uložit upravený profil?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Uložit předvolbu</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Uložit profil</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Uložit profil odezvy systému</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Před pokračováním uložte svou práci a ukončete spuštěnou aplikaci. Zavření jejího okna ponechá aplikaci spuštěnou na pozadí.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Předvolba „%1“ uložena.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Rychlost posouvání</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Hledat značku, řadu, model nebo podmínky měření</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Druhý virtuální kabel pro mikrofonní EQ</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Vyberte filtr k aktualizaci nebo před přidáním dalších některé filtry odstraňte</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Vybrat vše</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Vybrat pásmo %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Vyberte jednu až osm známých charakteristik součástí.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Vyberte toto pásmo pro úpravu frekvence, zesílení a Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Vybrané zvukové zařízení není dostupné</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Vybrané pásmo</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Činitel jakosti Q vybraného pásma</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frekvence vybraného pásma</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Zesílení vybraného pásma</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Vybraný kanál</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Filtry EQ vybraného kanálu</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Vybrané výstupní zařízení již není k dispozici</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Vybraný výstup byl odpojen. Přepnuto na automatický výstup.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Vybrané reproduktory jsou odpojené</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Samostatné tiché tóny</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Nastavit plnou úroveň reproduktorů pro EQ</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Nastavit úroveň výstupu</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Nastavit ztlumení výstupu</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Nastavit signálovou cestu</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Nastavte %1 pro %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Nastavování sdíleného ovladače %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Nastavení</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Nastavení &amp;&amp; kalibrace</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Nastavení byla obnovena.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Nastavení nelze přečíst nebo přesahuje 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Instalační program nemohl zkontrolovat ovladač. Můžete to zkusit znovu pomocí %1 v aplikaci nebo v nabídce Start.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Instalátor otevře podepsaný instalační program VB-Audio. Klikněte na Install Driver a před použitím ekvalizéru nebo nastavení VB-CABLE restartujte Windows.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Společný EQ a EQ kanálu překračují 96 filtrů; odeberte některé filtry kanálu</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Odstranění sdíleného zvukového ovladače nebylo dokončeno. Tato aplikace byla zachována, abyste mohli pokus opakovat. Ukončete všechny spuštěné aplikace SoundCurrent a zkuste odinstalaci znovu.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Zástupce</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Kratší intervaly obnovují úrovně častěji a více zatěžují CPU; skutečnou rychlost může omezovat dodávání zvuku</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Zobrazit křivku odezvy EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Zobrazit postupně klesající čáru podržené špičky u každé frekvenční úrovně</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Zobrazit pokročilé ovládání</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Zobrazit akordy</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Zobrazit datum změny</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Zobrazit předchozí příkazy</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Ukázat skryté soubory</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Zobrazit další příkazy</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Zobrazit, co hraje</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Zobrazit značky špiček frekvenčních úrovní</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Zobrazit tiché tóny</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Zobrazit pouze uložené vlastní profily.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Zobrazit velikost</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Zobrazit typ</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Boční levý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Boční pravý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Postranní panel</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Velikost</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Zjistit velikost zachytávacího bufferu</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Zjistit velikost výstupního bufferu</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Zjistit velikost bufferu testovacího přehrávání</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Nebeský</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Krátké echo slapback</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Břidlicová</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Malé reproduktory</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Malá místnost</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Menší paměti snižují zpoždění, ale mohou způsobit praskání. Automaticky zachová výchozí nastavení Linuxu a požádá o 40 ms ve Windows. Zařízení mohou požadavek upravit. Použít krátce restartuje aktivní zvuk.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Jemné výšky</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Sólo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Zvukové efekty</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio je již přítomno. Pokud zůstane nastavení ovladače povoleno, instalační program zaregistruje tuto aplikaci a ponechá sdílený ovladač dostupný pro druhou aplikaci SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio je připraven. Otevřete aplikaci a vyberte reproduktory nebo sluchátka.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio po instalaci poskytuje vlastní mikrofonní signálovou cestu. S VB-CABLE vyžaduje současné mikrofonní a reproduktorové EQ samostatně nainstalovaný druhý kabel (A nebo B). Tento kabel vyberte v aplikacích pro záznam. Automatická volba upřednostňuje signálovou cestu SoundCurrent, pokud je dostupná.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio směruje přehrávání přes aplikaci. V aplikaci vyberte své fyzické reproduktory nebo sluchátka. Jejich hardwarové ovladače zůstanou zachovány.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ již zpracovává přehrávání. Před zapnutím SoundCurrent Studio jej ukončete.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Offline renderer SoundCurrent Studio (není potřeba zvukové zařízení)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Úplná konfigurace SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent potřebuje k přesměrování přehrávání virtuální zvukový koncový bod a žádný neinstaluje. Nainstalujte virtuální zvukový ovladač z webu jeho výrobce a poté restartujte Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Měření SoundCurrent frekvenčním přeběhem nebo tóny; vzhledem k mediánu; mikrofonní EQ vynechán. Může zahrnovat EQ přehrávání.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Soundbar</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Zdroj</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Zdroj: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Reproduktor</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Kalibrace reproduktorů &amp;&amp; místnosti</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Kontrola reproduktorů a místnosti</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Měření reproduktorů a místnosti</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Filtr reproduktoru je mimo opatrně stanovené meze</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Výrobce reproduktoru</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Maska kanálů reproduktorů neodpovídá počtu kanálů</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profil modelu reproduktoru</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Podrobnosti profilu reproduktoru</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Chybí zdrojový soubor profilů reproduktorů</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Typ reproduktoru</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Korekce modelu reproduktoru/zesilovače</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Spektrogram</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Spektrum</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: zisk korekce je omezen na %1 a Q na %2. Zesílení pod %3 se vynechává. Vaše poslechová předvolba se přidává samostatně.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Spustit zachytávání kabelu</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Spustit záznam mikrofonu</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Začněte potichu. Zvyšujte úroveň jen tehdy, když mikrofon tóny nezachytí.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Spustit výstup reproduktorů</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Spustit testovací přehrávání</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Spustit při přihlášení</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Spouštění</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Ocelový</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Snížit hodnotu</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Zvýšit hodnotu</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Šířka sterea</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Kamenný</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Před změnou zvukového ovladače zastavte kalibraci mikrofonu.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Zastavit tóny</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Počet kanálů Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Výstupní úrovně kanálů Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Kanály &amp;&amp; efekty Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Předvolba efektů Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Profil Studio obsahuje neplatné logické pole</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Profil Studio obsahuje neplatné číselné pole</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Vybraný kanál Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Nastavení Studio je připraveno. Zapněte přehrávání na kartě Ekvalizér.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Nastavení Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Nastavení Studio načteno pro offline prohlížení. Pro živé použití vypněte offline úpravy.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Nastavení Studio uloženo.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Odečíst známé změřené charakteristiky od charakteristiky řetězce a zkontrolovat odhadovanou korekci.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Doporučené EQ použito. Chcete-li je zachovat, použijte Uložit předvolbu.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Doporučené změny poslechového EQ</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Prostorový reproduktor</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Systémová barva zvýraznění</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Editor profilu odezvy systému otevřen. Uložené profily jsou dostupné v knihovně zařízení.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Systémová hlasitost</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Televizní dialogy</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Doba doznívání efektů musí být mezi 0 a 30 sekundami</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Modrozelená</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Testovat ukazatele kanálů pomocí tichého generovaného signálu</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Testovací úroveň</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Testovací úroveň je mimo povolený rozsah</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Testovací režim</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Toto místo je příliš blízko existujícímu pásmu. Přetáhněte raději toto pásmo.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Balíček VB-CABLE chybí. Opravte instalaci SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Zvukový procesor se neočekávaně zastavil.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Pomocník kontroly připravenosti zvuku chybí. Opravte instalaci SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Vlastní knihovna pojme nejvýše 256 profilů.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Stažený instalační program se po ověření změnil. Nic nebylo nainstalováno.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Stažený instalační program neodpovídá kontrolnímu součtu zveřejněnému u vydání a byl odstraněn. Nic nebylo nainstalováno.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Stažený instalační program má neplatný digitální podpis a byl odstraněn. Nic nebylo nainstalováno.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Správce ovladačů není podepsán. Nainstalujte podepsané vydání SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Balíček ovladače je neúplný nebo systém Windows nemůže ověřit jeho podpis.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Ekvalizér už má nejvyšší počet pásem (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Neúplná instalace VB-CABLE byla odstraněna. Restartujte systém Windows, znovu otevřete %1, klikněte na Install Driver a pak znovu restartujte.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Instalační program nelze spustit. Otevřete složku aktualizací a spusťte jej po ukončení aplikace.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Chybí pomocný program nastavení zachovávající směrování zvuku.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Sdílený správce ovladačů chybí. Opravte instalaci aplikace.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Aktualizaci nelze uložit do složky aktualizací. Nic nebylo nainstalováno.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Aktualizaci nelze ověřit, protože chybí zveřejněný kontrolní součet. Nic nebylo nainstalováno.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Stahování aktualizace nebylo dokončeno. Nic nebylo nainstalováno.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Odpověď aktualizační služby byla neplatná. Žádný instalátor nebyl otevřen.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Podpis vydání aktualizace chybí nebo je neplatný. Nic nebylo nainstalováno.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Motiv</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Výchozí podle motivu</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Toto rozložení Studio má více kanálů než výstupní zařízení. Použijte offline úpravy nebo vyberte kompatibilní zařízení.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Importuje se naměřená ODEZVA, nikoli již invertované zesílení EQ. Potvrďte typ zařízení. Absolutní SPL vyžaduje před importem normalizaci.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Jde o odhadovanou zbytkovou charakteristiku, nikoli certifikované měření zařízení. Neznámé vlivy místnosti, mikrofonu, oblečení, umístění nebo rozhraní zůstávají zahrnuty. Publikované křivky nemusí odpovídat sestavě. Nekorigujte hluboké propady ani nezměřené frekvence.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Tento profil byl změněn. Uložit před odchodem vlastní kopii?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Vypršel čas čekání na výstup ekvalizéru: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>K mikrofonu dorazilo příliš málo testovacího zvuku. Přesuňte jej blíže nebo mírně zvyšte testovací úroveň.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Příliš mnoho filtrů v kanálu Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Příliš mnoho zvukových propojení Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Reproduktor pro koncertní ozvučení</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Značky přechodových jevů</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Pokrytí překladu: %1 z %2 zpráv. Chybějící překlady používají angličtinu. Jazykové balíčky jsou neověřené a čekají na kontrolu rodilým mluvčím.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Detaily výšek</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Dorovnání</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Dorovnání · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Neúplný soubor WAVE</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Neúplná hlavička datového bloku</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Neúplná struktura rozšiřitelného formátu WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Ladička</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Vypnout ekvalizér</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Zapnout ekvalizér</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Převést naměřenou odezvu na korekční křivku.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Před náhledem zapněte ekvalizér nebo mikrofonní EQ.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Před použitím nového rozložení kanálů pro živé zpracování vypněte přehrávání</translation>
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
      <translation>Nezařazené zařízení</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Zpět</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Vrátit poslední změnu ekvalizéru</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Vrátit poslední změnu na vybrané stránce (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Odinstalovat</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Neznámé</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Neznámá aplikace</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Neznámá volba: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Odemknout EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Před úpravou profilů odemkněte ovládání a dokončete měření.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Zrušit ztlumení reproduktorů pro EQ</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Nepodporovaný formát profilu Studio</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Nepodporovaná vzorkovací frekvence nebo počet kanálů WAVE</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Nepodporovaný počet kanálů kabelu</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Nepodporované schéma profilu zařízení (očekáváno 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Nepodporované schéma profilu zařízení (očekáváno 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Nepodporovaný podtyp rozšiřitelného formátu WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Nepodporovaný typ filtru.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Nepodporované rozložení kanálů mikrofonu</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Nepodporovaný formát záznamu</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Nepodporované rozložení kanálů reproduktorů nebo vzorkovací frekvence</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Nepodporovaný formát vzorků směšování reproduktorů</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Nepodporované schéma profilu reproduktoru</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Aktualizovat</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Aktualizace %1 je stažena a ověřena: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Aktualizace %1 je stažena: %2. Ukončete aplikaci, nainstalujte ji přes stávající aplikaci a znovu ji otevřete.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Aktualizace %1 je podepsána klíčem vydání SoundCurrent a odpovídá zveřejněným kontrolním součtům.

%2 se ukončí a otevře se instalační program. Nainstalovat nyní?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Složka pro stažené aktualizace</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Aktualizovat vybrané</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Použití: %1 [volby]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Použijte tichou místnost. Měří společně reproduktory, místnost a mikrofon; výsledky zahrnují odezvu mikrofonu.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Použijte importované měření celého řetězce. Vyberte pouze změřené charakteristiky součástí tohoto řetězce. Korekční filtry se nikdy neodečítají.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Použít jazyk systému</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Použít místní nastavení systému</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Použít vybraný profil pro toto zařízení.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Použití bez virtuálního zvukového ovladače: vyberte volný výstup, ke kterému není nic připojeno, nastavený na 48 kHz. Vše, co k němu připojíte, bude přehrávat i nezpracovaný zvuk.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Relativní frekvenční odezva importovaná uživatelem; před použitím uveďte orientaci / sériové číslo mikrofonu nebo podmínky měření reproduktoru.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Profil vytvořený uživatelem</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE je zaregistrován jako ovladač, ale nemá použitelné zvukové koncové body. Instalátor nabízí opravu: odeberte ovladač, restartujte počítač, znovu ovladač nainstalujte a opět restartujte počítač.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE je již nainstalován. Pokud byl právě nainstalován nebo aktualizován, restartujte systém Windows před použitím ekvalizéru nebo nastavení VB-CABLE. Jinak vyberte reproduktory v SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE je již přítomno a bude znovu použito. SoundCurrent obnoví váš běžný výstup po vypnutí nebo použití %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE není nainstalován. Otevřete "%1" a před otevřením nastavení kabelu restartujte systém Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE není přítomen. Pokud byl požadován restart, restartujte systém Windows a zkuste nastavení zvuku znovu.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE je stále přítomen. Pokud odstranění vyžadovalo restart, restartujte systém Windows a zkuste znovu odinstalovat SoundCurrent; jinak dokončete Remove Driver v oficiálním instalačním programu.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Kontrolní součet balíčku VB-CABLE nesouhlasí. Opravte instalaci.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Odstranění VB-CABLE nebylo dokončeno. Tato aplikace byla zachována, abyste mohli pokus opakovat.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE směruje přehrávání přes aplikaci. Vyberte reproduktory v SoundCurrent. VB-CABLE je software od VB-Audio podporovaný dary: https://vb-cable.com — dary jsou vítány.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Nastavení VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Nastavení VB-CABLE se nepodařilo otevřít. Pokud byl ovladač právě nainstalován nebo aktualizován, restartujte systém Windows a zkuste to znovu.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Nastavení VB-CABLE je dokončeno. Před použitím ekvalizéru nebo nastavení VB-CABLE nyní restartujte systém Windows. Předchozí výchozí zvuková zařízení byla zachována, pokud byla stále dostupná.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Nastavení VB-CABLE vyžaduje restart Windows. Restartujte před použitím ekvalizéru nebo otevřením nastavení VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Nastavení VB-CABLE bylo zrušeno nebo nebylo dokončeno (kód %1). SoundCurrent zůstává nainstalován pro další pokus.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE stále nemá použitelné zařízení pro přehrávání nebo záznam. Dokončete Remove Driver v oficiálním instalačním programu, restartujte Windows a znovu otevřete %1 pro přeinstalování ovladače. CABLE Input a CABLE Output musí být povoleny v nastavení zvuku Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Nastavení hlasitosti VB-CABLE není dokončeno (kód %1). SoundCurrent zůstává nainstalován. Otevřete nastavení zvukového ovladače se souhlasem správce a restartujte Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE byl zachován, protože je nainstalována druhá aplikace SoundCurrent. Odstraňte jej s poslední aplikací, pokud jej nepotřebuje žádný jiný software.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vektorskop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Zobrazení</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Viola</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Housle</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Virtuální výstup vyžaduje podporované rozložení kanálů 48 kHz v plovoucí řádové čárce</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Zaměření na zpěv</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Hlas</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Zvuk WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>Výstup WAVE překračuje deklarovanou délku</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Čekání na mikrofon.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Teplý</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Teplý sál</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Teplý tón</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Průběh vlny</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Kam Windows posílá zvuk ke zpracování: SoundCurrent Audio nebo jiný virtuální zvukový ovladač. Musí používat 48 kHz a během výběru je skryt ze seznamu výstupů.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Bílý šum</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Celá poslechová soustava</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Šířka</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM pro zvuk Windows není dostupné</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows nemohl ověřit podpis spustitelného souboru VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows obsahuje záznam ovladače VB-CABLE, ale nemá použitelné koncové body kabelu. Nejprve zkontrolujte, zda jsou CABLE Input a CABLE Output povoleny v nastavení zvuku Windows. Pro novou instalaci: klikněte na Remove Driver v oficiálním instalačním programu, který se otevře jako další, restartujte Windows, poté v aplikaci znovu otevřete %1 a klikněte na Install Driver. Před přehráváním zvuku přes SoundCurrent ještě jednou restartujte počítač. Odstranění tohoto sdíleného kabelu ovlivní další aplikace, které jej používají.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows má záznam ovladače VB-CABLE, ale jeho koncový bod přehrávání nebo nahrávání není dostupný. Pokud jste již restartovali, otevřete %1 pro opravu. Povolte CABLE Input a CABLE Output v nastavení zvuku systému Windows, pokud jsou zakázány.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows požádá o schválení správcem pro digitálně podepsaný program pro správu ovladačů. Instalační program oznámí, zda je nutný restart.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Vínový</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Zapsat buffer reproduktorů</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Zapsat testovací přehrávání</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Nesprávný počet polí oddělených dvojtečkami</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Ano</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Ano pro vše</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Nula vypíná každý efekt. Tyto poslechové efekty se vztahují na přehrávání přes reproduktory, nikoli na korekci mikrofonu.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>přidat 0-30 sekund pro vyrenderování doznívání efektů</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>obejít EQ, efekty, zesílení a ztlumení</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>vypnout automatickou úrovňovou rezervu EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>explicitní zesílení matice; každá trasa odstraní výchozí trasy</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>jazyk rozhraní; nepodporované kódy používají angličtinu</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>volitelná horní propust kanálu</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>volitelná dolní propust kanálu (např. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>korekce úrovně výstupního kanálu, -60 až +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>celkové zesílení po zpracování, -84 až +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ typu peak pro jeden výstupní kanál; podle potřeby opakujte</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>podíl zpracovaného signálu 0-1 (zapne delay)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>podíl zpracovaného signálu 0-1 (zapne dozvuk)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>