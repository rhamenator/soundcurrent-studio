<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="sk" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (aktuálne vybrané)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (pôvodný model; nie SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (obnovený výber)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [vlastné]</translation>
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
      <translation> · nebol zistený žiadny mikrofón USB</translation>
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
Priečinok nenájdený.
Prosím overte správnosť zadaného mena priečinku.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Súbor nenájdený.
Prosím overte správnosť zadaného mena súboru.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Aplikácia zostáva otvorená; vaše nastavenia boli zachované.</translation>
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
Importovať do vašej knižnice?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: namerané %2%3 dB; odporúčané %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: signál %2, pozadie %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: príliš tiché na meranie</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 už existuje.
Chcete ho nahradiť?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 odpojené. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Operácia zlyhala: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 už beží alebo zámok inštancie nie je dostupný</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 je spustený. Pred použitím SoundCurrent ho ukončite.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Inštalácia %1 nebola dokončená. Samotná aplikácia %2 je nainštalovaná. Na ďalší pokus použite %3 v ponuke Štart; dôvod nájdete v podrobnostiach inštalácie.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Inštalácia %1 nebola dokončená. Skúste to znova pomocou zástupcu v ponuke Štart.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' je chránený proti zápisu.
Chcete ho aj tak zmazať?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 sekúnd (predvolene: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (predvolene: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (predvolene: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (predvolene: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 výstupných kanálov (predvolene: počet vstupných kanálov)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 kanálov</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Súčasť nemožno odčítať dvakrát ani od seba samej.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Je potrebná zmeraná charakteristika reťazca; korekčné filtre nemožno odčítať.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Je potrebná zmeraná charakteristika súčasti; korekčné filtre nemožno odčítať.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Vyžaduje sa súkromný runtime adresár používateľa</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Prerušiť</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Farba zvýraznenia</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akustický</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Aktívny / pasívny / neznámy</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Pridať profil JSON do uloženej knižnice.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Pridať filter</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Pridať bod</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Upravte výstup za ekvalizérom v rozsahu −60 až +12 dB. Vyššie zosilnenie môže spôsobiť prebudenie.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Upravte toto frekvenčné pásmo voči profilu prirodzeného hlasu</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Nastaviteľný ekvalizér pre celý systém s PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Pokročilé</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Pokročilé ovládanie zvukových efektov</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Vzdušnosť</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Všetky značky</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Všetky zariadenia</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Všetky rady</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Všetky súbory (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Všetci výrobcovia</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Všetky typy reproduktorov</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Všetky podtypy</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Povoliť skutočný výstup ako zdroj prehrávania</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Odstrániť aj VB-CABLE (použije oficiálny odinštalátor; je potrebný reštart)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Jantárový</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Podrobnosti zosilňovača</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Zosilňovač</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Zosilňovač / receiver</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profil modelu zosilňovača</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Podrobnosti profilu zosilňovača</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Profily zosilňovačov vyžadujú elektrické merania so známou záťažou reproduktorov, vstupom a nastavením tónových korekcií. Importujte súbor s nameranou korekciou; krivky zosilňovačov sa neodvodzujú z marketingových špecifikácií.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitúda</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Bola nainštalovaná aktualizácia aplikácie. Použite Ukončiť a aplikáciu znovu otvorte, aby sa aktualizácia načítala; zatvorením tohto okna zostane stará verzia spustená.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analýza &amp;&amp; kalibrácia</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Vzorkovacia frekvencia analýzy</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Iný výstup SoundCurrent Studio je už spustený</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Je spustená iná aplikácia SoundCurrent alebo inštalácia zvukového ovládača. Pred otvorením tejto aplikácie ju ukončite.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Je spustený iný ekvalizér SoundCurrent. Pred otvorením druhej aplikácie ukončite EQ alebo Studio.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Je spustený iný mikrofónový filter SoundCurrent</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Je prítomná signálová cesta iného ekvalizéra: %1. Pred použitím SoundCurrent ho ukončite.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Vzhľad</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Zmiešavač aplikácií</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Prúdy aplikácií nie sú dostupné. Vyžaduje sa služba kompatibility PulseAudio systému PipeWire a pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Prúdy aplikácií na aktuálnom výstupnom zariadení. Tieto ovládacie prvky menia hlasitosť jednotlivých aplikácií v operačnom systéme.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Aktualizácia aplikácie</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Aktualizácie aplikácie</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Použité</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Použiť</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Použiť korekciu zosilňovača?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Použiť zmeny</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Použite iba vtedy, ak tieto podmienky zodpovedajú vášmu systému.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Použiť profil</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Použiť nastavenia</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Použiť odporúčané nastavenie EQ</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Naozaj chcete zmazať '%1'?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Šípky upravujú vybraný bod; Delete ho odstráni.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Zvukový most sa nespustil</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Vyrovnávacia pamäť zvuku</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Inštalácia zvukového ovládača</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Nastavenie zvukového ovládača je dokončené. Pred použitím SoundCurrent reštartujte systém Windows.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Nastavenie zvukového ovládača nebolo dokončené: %1</translation>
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
      <translation>Pomocný program na obnovenie zvukovej trasy sa nepodarilo spustiť. Opravte alebo preinštalujte SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Nastavenie zvuku</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Nastavenie zvuku sa nepodarilo dokončiť</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Nastavenie zvuku zlyhalo. Ak bol práve nainštalovaný VB-CABLE, reštartujte Windows a skúste to znovu.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Chýba nástroj na nastavenie zvuku. Opravte inštaláciu SoundCurrent alebo ho znovu nainštalujte.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Prebieha nastavenie zvuku. Spracovanie je pozastavené; aplikácia zostáva otvorená.</translation>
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
      <translation>Automaticky (podľa pripojených zariadení)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automaticky (podľa pripojených mikrofónov)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Automatická rezerva EQ</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Automatické smerovanie zvuku nie je dostupné</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Automatický rozsah</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Automaticky upraviť zvuk pripojeného mikrofónu; kliknutím obídete mikrofónový EQ</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Priemer</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Priemerované spektrum</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Späť</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Farba pozadia</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Vyváženie</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Poloha vyváženia</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Vyvážený</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Zosilnenie pásma %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Pásma</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Ukazovatele vedľa posuvníkov zobrazujú odhadované úrovne za EQ. Červený text špičiek upozorňuje na možné prebudenie.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Zvýraznenie basov</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Potlačenie basov</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Zosilnenie basov</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Zosilnenie basov dodáva váhu nízkym frekvenciám; prezencia pridáva detail vysokým frekvenciám; šírka sterea rozširuje stereofónny obraz; dozvuk miestnosti pridáva odrazy miestnosti; kompresia vyrovnáva úrovne a zdvíha tichšie pasáže pod špičkovým stropom. Môžu zvýšiť výstupnú úroveň.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Frekvencia basov</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Basgitara</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Čierny</translation>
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
      <translation>Značka, rad a model sú povinné (každý údaj môže mať najviac 120 znakov).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Jasný</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Hnedá</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Hnedý šum</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Prehliadať všetky profily zariadení / editor</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Bordová</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Obísť spracovanie Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Paket kábla prekračuje kapacitu zachytávacieho buffera</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Nahrávací koncový bod virtuálneho kábla nepodporuje stereofónny zvuk 48 kHz vo formáte s pohyblivou rádovou čiarkou v zdieľanom režime</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Kalibračný testovací signál</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Úroveň kalibračného tónu</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Kalibrácia funguje so zobrazeniami grafu. Vyberte iné zobrazenie ako Ladička.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Zrušiť</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Zrušiť renderovanie</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Nemožno získať zámok zdieľanej relácie SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Nemožno pripojiť streamy PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Nemožno vytvoriť slučku PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Nemožno vytvoriť streamy PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Nemožno vytvoriť priečinok profilov zosilňovača.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Nemožno vytvoriť výstupný súbor WAVE</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Nemožno vytvoriť pracovný priečinok výstupu</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Nemožno vytvoriť priečinok profilov.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Nemožno vytvoriť zámok zdieľanej relácie SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Nemožno vytvoriť adresár používateľských nastavení</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Nemožno dokončiť kontrolu spustených ekvalizérov; SoundCurrent spracovanie nezapne.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Nemožno dokončiť uloženie profilu zosilňovača.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Nemožno dokončiť uloženie knižnice profilov.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Nemožno dokončiť uloženie nastavenia.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Nemožno skontrolovať spustené ekvalizéry; SoundCurrent spracovanie nezapne.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Nemožno otvoriť vstupný súbor WAVE</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Nemožno zabezpečiť dočasný výstupný adresár</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Nemožno zverejniť výstup: %1; zvoľte nový názov v súborovom systéme podporujúcom pevné odkazy</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Nemožno prečítať knižnicu profilov.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Nemožno prečítať profil alebo súbor presahuje 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Nemožno prečítať frekvenčnú odozvu alebo súbor presahuje 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Nemožno uložiť profil zosilňovača.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Nemožno uložiť knižnicu profilov.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Nemožno uložiť profil.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Nemožno uložiť nastavenie</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Nemožno prejsť na pozíciu zvukových údajov WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Nemožno spustiť meranie: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Zachytené bajty: %1, bajty šumu: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Zachytiť referenciu</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Violončelo</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Stred</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Stredový</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Centrálny reproduktor</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Zmeniť predvolené zvukové zariadenie</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Zmeniť do režimu zobrazenia detailov</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Zmeniť do režimu zobrazenia zoznamu</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Zmeny sa prejavia okamžite</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Zmeny sa prejavia hneď. Tmavý je pôvodný vzhľad SoundCurrent. Podľa systému prepína medzi Tmavým a Svetlým podľa nastavenia systému a pri zapnutí použije Vysoký kontrast. Ku každému motívu možno použiť ľubovoľnú farbu zvýraznenia; podľa potreby sa upraví, aby text zostal čitateľný.</translation>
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
      <translation>Počet konfigurácií kanálov nezodpovedá enginu</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Zosilnenie kanála v krokoch po pol dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Indexy kanálov začínajú od 1 a musia označovať existujúce kanály</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Indexy kanálov začínajú od 1. Existujúce výstupné súbory sa nikdy neprepisujú.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Merače kanálov</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Zmiešavač kanálov</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanály</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Kanály a smerovanie</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Skontrolovať aktualizácie</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Kontrola %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Kontrola vydaných aktualizácií…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Kontroluje vydané verzie a stiahnuté inštalátory. Žiadna aktualizácia sa neinštaluje automaticky.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Vybrať</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Zvoľte názov, ktorý nepatrí vstavanej predvoľbe.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Vyberte zdroj prehrávania</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Vyberte práve jednu akciu nastavenia zvuku.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Vybrať priečinok aktualizácií…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Chromatická</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Dátový blok presahuje hranice RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Kinový reproduktor</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Zreteľnosť</translation>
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
      <translation>Vymazať importované korekcie zariadení</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Kliknutím zapnete alebo vypnete ekvalizér</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Riziko prebudenia · odhadovaná špička %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Zavrieť</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Zavrieť dialóg a zachovať použitú korekciu.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Stĺpový reproduktor na ozvučenie</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Spoločná odozva reproduktorov/zosilňovača/mikrofónu/miestnosti; nejde o samostatné meranie zariadenia. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Kompresia</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Nábeh kompresora</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Pomer kompresora</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Uvoľnenie kompresora</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Prah kompresora</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Podmienky</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Pred meraním pripojte výstup a mikrofón.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Pripojenie zvuku</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Reproduktor s konštantnou šírkou vyžarovacieho zväzku</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Kopírovať</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Korekčný ekvalizér</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Korekčné filtre:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Profil korekcie (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Nemožno prideliť pamäť pre stav efektov</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Nepodarilo sa zavrieť výstupný súbor WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Nepodarilo sa vytvoriť súkromný testovací priečinok</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Nepodarilo sa vytvoriť priečinok konfigurácie mikrofónu</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Nepodarilo sa vytvoriť priečinok predvolieb.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Nepodarilo sa vytvoriť tichý signál s plynulou zmenou frekvencie</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Nepodarilo sa vytvoriť testovací tón</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Nemožno vytvoriť miestny aktivačný socket pre %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Priečinok sa nedá zmazať.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Nepodarilo sa dokončiť uloženie predvoľby.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Nepodarilo sa vyprázdniť výstupnú vyrovnávaciu pamäť WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Nie je možné inicializovať COM pre zvuk Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Nepodarilo sa otvoriť testovací zvukový súbor</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Nepodarilo sa prehrať tichý testovací zvuk</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Nepodarilo sa prehrať testovací zvuk cez vybraný výstup</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Nepodarilo sa prečítať výstupnú hlasitosť</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Nepodarilo sa spustiť %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Nepodarilo sa uložiť predvoľbu.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Nepodarilo sa spustiť nastavenie zvuku: %1. Aplikácia zostáva otvorená.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Nepodarilo sa spustiť záznam z mikrofónu</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Nepodarilo sa spustiť mikrofónový filter</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Nepodarilo sa spustiť bezpečnostnú kontrolu výstupnej hlasitosti</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Nemožno spustiť monitorovanie prehrávania</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Nepodarilo sa spustiť meranie.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Nepodarilo sa aktualizovať nastavenia spúšťania.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Nepodarilo sa zapísať zvukové údaje WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Nepodarilo sa zapísať hlavičku WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Nepodarilo sa zapísať signál s plynulou zmenou frekvencie</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Nepodarilo sa zapísať konfiguráciu mikrofónu</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Nepodarilo sa zapísať testovací tón</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Spočítať zvukové zariadenia</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Vytvoriť nová priečinok</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Vytvoriť nový korekčný profil.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Vytvoriť profil mikrofónu</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Vytvoriť nový priečinok</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Vytvoriť profil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Súčasné nastavenie EQ zachované.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Vlastné</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Vlastná farba zvýraznenia v tvare #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Vlastné pozadie</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Vlastná farba pozadia v tvare #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Vlastná farba</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Vlastná kópia %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Vystrihnúť</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Tlmenie</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Tanečná hudba</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Tmavý</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Dátum úpravy</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Doba doznievania</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Hlboké basy</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Oneskorenie / echo</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Nastavenia oneskorenia sú mimo podporovaného rozsahu</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Doba oneskorenia</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Podiel efektu oneskorenia</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Podiel efektu oneskorenia v percentách</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Podiel efektu oneskorenia · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Odstrániť</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Odstrániť tento uložený vlastný profil.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Džínsový</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Metadáta odvodenia presahujú 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Metadáta odvodenia vyžadujú odhadovaný profil.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Detaily</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Priečinky</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Priečinok:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Zakázať prístup k mikrofónu</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Zahodiť</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Horná hranica zobrazenia</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Citlivosť zobrazenia</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Prispieť</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Dvojitým kliknutím na prázdne miesto v grafe tam pridáte pásmo.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Sťahuje sa aktualizácia %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Sťahuje sa aktualizácia %1… %2 %</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Stiahne inštalačný program z vydania tejto aplikácie na GitHube, overí podpis vydania a kontrolné súčty SHA-256 a pred inštaláciou sa opýta.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Presúvajte body krivky alebo dolaďte vybrané pásmo nižšie.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Ťahaním bodov tvarujte korekciu. Dvojklikom pridáte bod.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Vyprázdniť buffer testovacieho prehrávania</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Nakreslené korekcie sú posluchové úpravy, nie merania zariadenia.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Jednotka</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Nastavenie ovládača zlyhalo (kód %1). Žiadne nastavenia zabezpečenia systému Windows neboli zmenené.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Bez efektu</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Duplicitné zvukové prepojenie Studio</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Súmrak</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Echo a priestor</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Upraviť / uložiť kópiu</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Upraviť kópiu a ponechať originál bez zmeny.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Predvoľba efektov</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Doznievanie efektu</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Efekty</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Efekty prekračujú limit 128 MiB pamäte stavu náhľadu</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektronická hudba</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Vylepšenia zvuku mimo podporovaných rozsahov</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Vymenovať zvukové zariadenia</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Vymenovať zariadenia</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Ekvalizér</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Stránky ekvalizéra a nastavenia</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Konflikt medzi ekvalizérmi</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Krivka ekvalizéra. Vyberte bod alebo ho presuňte a upravte frekvenciu a zosilnenie.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Ekvalizér je vypnutý. Windows vybral priamo fyzický výstup.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Ekvalizér je vypnutý. Zvuk používa bežný výstup.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Ekvalizér stále beží. Pomocou ikony v oblasti oznámení ho znovu otvorte alebo ukončite.</translation>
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
      <translation>Zapnutie alebo vypnutie ekvalizéra</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Značka zariadenia</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Rad zariadenia</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Druh zariadenia musí byť reproduktor, mikrofón alebo zosilňovač.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Profil zariadenia (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Editor profilov zariadení</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Profily zariadení (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Profily zariadení podľa značky, radu a modelu</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Profily zariadení — značka / rad / model</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Chýba zdrojový súbor zariadení.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Podtyp zariadenia</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Typ zariadenia</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Odhadnúť profil</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Odhadovaná výstupná úroveň v okolí pásma %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Odhadovaný výstup v okolí %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Odhadovaná výstupná špička a riziko prebudenia</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Odhadovaná celková výstupná úroveň</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Odhadovaná celková výstupná špička: %1 dBFS</translation>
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
      <translation>Odhadovaná špička: čakanie na zvuk</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Odhadovaná úroveň za EQ v okolí tejto frekvencie</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Odhadovaná výstupná špička za EQ vrátane výstupného zosilnenia a vyváženia</translation>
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
      <translation>Odhadované profily vyžadujú metadáta odvodenia.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Odhadované profily vyžadujú metódu a obmedzenia.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Odhadovaná charakteristika prekračuje podporovaný rozsah.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Príliš veľa dátových blokov RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Ukončiť SoundCurrent Studio a obnoviť bežný zvuk</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Rozšírený testovací jazyk</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Expanzia / kompresia</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Očakáva sa profil zariadenia vo formáte JSON. Text frekvenčnej odozvy importujte tlačidlom na import odozvy.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Na každom dátovom riadku sa očakáva frekvencia v Hz a relatívna nameraná odozva v dB.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Exportovať</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Exportovať JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Exportovať profil</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Exportovať vybraný profil do súboru JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Veľkosť FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Kroky v hrách FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Rad</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Spätná väzba</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Súbor</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Názov súboru:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Súbory</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Súbory typu:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Činiteľ akosti filtra Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Typ filtra</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Hodnoty filtra musia byť čísla.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Filtre prekračujú povolené rozsahy frekvencie, zosilnenia alebo Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Nájsť priečinok</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Rovná charakteristika</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Stĺpový reproduktor</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Priečinok</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Podľa systému</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Lesný</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Vpred</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Snímky: %1 · FFT: %2 ms · Rozlíšenie: %3 · Okno: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Zmraziť zobrazenie</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frekvencia</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frekvencia v Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Frekvenčná stupnica</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Efekty predných kanálov L/R (podporované aj mono); ostatné kanály si zachovajú vlastné efekty Studio. Nulové hodnoty obchádzajú jednotlivé efekty.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Predný ľavý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Predný pravý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Zosilnenie</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Zosilnenie / polarita</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Zosilnenie v dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Hry</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Ísť späť</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Ísť vpred</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Ísť do nadradeného priečinka</translation>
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
      <translation>Sivá</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Zelená</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Mriežka</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Gitara</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Slúchadlá</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Vresový</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Pomocník</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Skryť pokročilé ovládanie</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Vysoký kontrast</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Horný priepust</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Výškový shelvingový filter</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Horný policový filter</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Dĺžka histórie</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Koľko decibelov graf zobrazuje pod svojím horným okrajom. Zvýšte hodnotu, aby ste videli šumové pozadie. Mení ju aj Ctrl+koliesko myši nad grafom.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Rozumiem, že neznáme vplyvy miestnosti, mikrofónu, oblečenia a umiestnenia zostávajú súčasťou odhadu.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Ľad</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ignorovať</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importovať</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Importovať JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Importovať, vytvárať a upravovať profily zariadení</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importovať profil zariadenia</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importovať nameranú korekciu zosilňovača</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importovať nameraný profil</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Importovať profil?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importovať relatívnu nameranú odozvu</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importovať text odozvy</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Importované %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Reproduktor zabudovaný do steny</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Zahrnúť predbežné verzie</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Neúplný výstup WAVE</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Inicializovať zachytávanie zvuku</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Inicializovať záznam mikrofónu</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Inicializovať výstup reproduktorov</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Inicializovať testovacie prehrávanie</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Vstupný súbor WAVE</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Vstupný kanál</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Vstupné zosilnenie</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Vstup má viac kanálov než rozloženie Studio; zvoľte zodpovedajúce alebo väčšie rozloženie</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Vstupný súbor je pre RIFF/WAVE príliš krátky</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Vstup: PCM16/24/32 alebo float32 RIFF/WAVE. Výstup: float32 v rozšíriteľnom formáte WAVE.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Nainštalujte SoundCurrent Audio pomocou nastavenia zvukového ovládača a potom aplikáciu znovu otvorte, aby sa aktivovala mikrofónová cesta.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Nainštalovať VB-CABLE, ak chýba (schválenie správcu)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Nové balíky nainštalujte cez túto verziu — odinštalovanie nie je potrebné. Predvoľby a profily sa zachovajú. Uložte svoju prácu, použite Ukončiť (zatvorením okna aplikácia zostane spustená), nainštalujte aktualizáciu a znovu ju otvorte.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Nainštalujte alebo aktualizujte %1. Staršiu verziu nie je potrebné odinštalovať. Vaše nastavenia, predvoľby a profily zariadení budú zachované.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Nainštalovať alebo aktualizovať zdieľaný ovládač SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Nainštalovať aktualizáciu</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Nainštalovaná verzia: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Nástroj</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Jazyk rozhrania</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Neplatné pásmo EQ</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Neplatná veľkosť RIFF</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Neplatný počet kanálov Studio</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Neplatný názov kanála Studio alebo zoznam filtrov</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Neplatný počet kanálov v profile Studio</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Neplatné zvukové prepojenie Studio</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Neplatná smerovacia matica Studio</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Neplatné nastavenia Studia</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Neplatné zarovnanie rámcov alebo bajtová rýchlosť WAVE</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Neplatná vyrovnávacia pamäť na čítanie WAVE</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Neplatné nastavenia analýzy. Okno FFT smie mať najviac 250 ms a frekvencie musia zostať v zachytenom zvukovom pásme.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Neplatné smerovanie zvuku: spätné snímanie vyžaduje samostatný zdroj prehrávania</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Neplatný proces požadujúci nastavenie zvuku.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Neplatný kalibračný zvuk</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Neplatné zosilnenie kanála alebo príliš veľa pásiem EQ</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Neplatný počet parametrov vylepšenia zvuku</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Neplatný dátový typ parametra vylepšenia zvuku</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Neplatné nastavenia vylepšenia zvuku</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Neplatné nastavenia ekvalizéra</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Neplatný podtyp zariadenia alebo typ napájania</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Neplatný typ odhadovaného zariadenia.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Neplatný stav odhadovaného profilu.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Neplatný typ filtra</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Neplatný filter.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Neplatný konečný číselný argument</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Neplatný formát WAVE s pohyblivou rádovou čiarkou</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Neplatné vstupné zosilnenie</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Neplatný nameraný profil zosilňovača. Vyžaduje model, zdroj merania cez HTTPS, podmienky a 1–16 filtrov PK/LS/HS v povolených rozsahoch. Formát profilu je uvedený v README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Neplatné nastavenie mikrofónu</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Neplatná alebo nezoradená nameraná odozva.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Neplatné alebo nezoradené dáta odozvy.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Neplatný výstupný formát WAVE</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Neplatná výstupná maska kanálov reproduktorov</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Neplatný buffer spracovania</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Neplatná knižnica profilov.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Neplatná odpoveď nástroja pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Neplatný bod odozvy.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Neplatné indexy kanálov alebo zmiešavací koeficient</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Neplatná číselná hodnota zvukového prepojenia</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Neplatný smerovací buffer</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Neplatná smerovacia matica</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Neplatný počet filtrov korekcie reproduktora</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Neplatný typ filtra reproduktora</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Neplatné identifikačné údaje reproduktora</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Neplatný zmiešavací formát reproduktorov</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Neplatný počet platných bitov</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Zachovať súčasné nastavenie EQ</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Ponechal sa predchádzajúci zdroj prehrávania.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Známe charakteristiky súčastí</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Jazyk a miestne nastavenia</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Veľká sála</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Levanduľový</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Rozloženie</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Ľavý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Vyváženie vľavo a vpravo</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Interval obnovovania ukazovateľov úrovne</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Obnovovanie úrovní</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Knižnica presahuje 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Svetlý</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limitér</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Lineárna</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Lineárne zosilnenie signálovej cesty (záporné = obrátenie polarity)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Vypísať zvukové zariadenia</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Zoznam miest a záložiek</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Zoznam</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Posluchová predvoľba</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Naživo</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Aktívne rozloženie sa líši od pripraveného rozloženia</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Načítať predvoľbu</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Zamknúť EQ</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Zamknúť nastavenia ekvalizéra</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritmická</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Hľadať v:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Kompenzácia loudness</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Dolný priepust</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Basový shelvingový filter</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Dolný policový filter</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Vyrovnávacie zosilnenie</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Spravovať profily</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolína</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Výrobca</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Maximálna frekvencia</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Bol dosiahnutý najvyšší počet 32 profilov zosilňovačov.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Maximálna šírka sterea</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Zmerať</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Pomocou mikrofónu zmerajte, ako reproduktory a miestnosť menia zvuk, a zobrazte ukážku navrhovaných korekcií ekvalizéra prehrávania.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Zmerať odozvu reproduktorov, miestnosti a mikrofónu</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Zmeraný reťazec</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Zmeraná posluchová pozícia</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Nameraná korekcia modelu sa pridá k vášmu posluchovému EQ. Stále môžete pridať basy alebo upraviť ľubovoľné pásmo. Používa opatrné limity zosilnenia; vplyv miestnosti a zosilňovača vyžaduje meranie celého systému.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Nameraná odozva</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Nameraná odozva, ak je k dispozícii. Zvislá stupnica je v relatívnych dB.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Zmerané charakteristiky sa musia prekrývať aspoň o dve oktávy.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Podmienky merania sú povinné.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Podmienky merania: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Dáta merania boli neúplné.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Meranie zlyhalo. Skúste vyššiu testovaciu úroveň alebo presuňte mikrofón bližšie.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Meranie zlyhalo: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Meranie zastavené.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Meranie: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Merače zobrazujú aktuálne prehrávanie</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Zosilnenie mikrofónu</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Mikrofón</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Úprava mikrofónu %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Mikrofónový EQ je vypnutý.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Prístup k mikrofónu je zakázaný.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Zvukový most mikrofónu sa nespustil</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Záznam z mikrofónu sa počas prehrávania zastavil</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Záznam z mikrofónu sa počas testu zastavil</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Chyba mikrofónu: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Mikrofónový filter sa neobjavil</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Mikrofónový filter zmizol</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Úprava zosilnenia mikrofónu</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Vstupné zariadenie mikrofónu</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Spracovanie záznamu mikrofónu sa zablokovalo</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Záznam z mikrofónu je prebudený. Znížte zosilnenie mikrofónu alebo jeho dodatočné zosilnenie a zopakujte meranie.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Odozva mikrofónu</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Signálová cesta mikrofónu</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Vypršal časový limit spustenia mikrofónu</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Polnočný</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Minimálna frekvencia</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Mätový</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Chýba výplňový bajt RIFF</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Chýba hodnota voľby</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Chýbajúce alebo neúplné zvukové údaje WAVE</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Chýbajúce, duplicitné alebo príliš veľké metadáta formátu WAVE</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Mix</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mixážny pult</translation>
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
      <translation>Machový</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Posunutím doprava rozšírite úpravu.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Posunom k L alebo R znížite opačný kanál; v strede zostávajú oba na plnej úrovni</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Filmy</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Viac dátových blokov WAVE nie je podporovaných</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Hudobný režim</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Stlmiť</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Moje vybavenie</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Názov</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>EQ pre prirodzený hlas</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>EQ pre prirodzený hlas zapnutý · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Zapnutie alebo vypnutie mikrofónového ekvalizéra pre prirodzený hlas</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Námornícka modrá</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Nový priečinok</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Nový profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Nový renderovaný súbor WAVE</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Nočný posluch</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Nie</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Žiadne aktívne zvukové prúdy aplikácií.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Nenašla sa žiadna zvuková cesta</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Nie je vybraná žiadna importovaná korekcia zariadenia.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Nie je vybraná žiadna nameraná korekcia zosilňovača. Marketingové údaje o frekvenčnom rozsahu nestačia na odvodenie korekčnej krivky.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Nie je pripojený žiadny mikrofón.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Nie je vybraná žiadna korekcia modelu. Vaše posluchové EQ funguje bežným spôsobom.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Nebola nájdená novšia vydaná verzia. Kontrolujú sa aj stiahnuté inštalátory.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Nie je k dispozícii žiadne výstupné zariadenie.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Nie je pripojené žiadne výstupné zariadenie.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Nebol vybratý zdroj prehrávania, preto sa používa %1. Zmeniť ho môžete v položke Zdroj prehrávania.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Nie pre všetko</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Žiadna — použiť vlastné EQ</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Nedostatok širokopásmových referenčných údajov.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Notová mriežka</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Teraz hrá: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Formát čísel a dátumu</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Počet pásiem ekvalizéra</translation>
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
      <translation>Offline renderovanie WAVE</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Offline úpravy — zachovať súčasné prehrávanie bez zmeny</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Offline úpravy. Aktuálne prehrávanie si ponechá poslednú konfiguráciu Studio pre živé spracovanie.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Offline renderovanie a tiché testy ukazovateľov podporujú všetky kanály.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Všesmerový reproduktor</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Zapnuté · Prehrávanie cez %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Podporované je iba WAVE PCM16/24/32 alebo float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Podporované je iba RIFF/WAVE s poradím bajtov little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Pri prihlásení sa spúšťa iba jedna aplikácia SoundCurrent. Zapnutím tejto voľby nahradíte nastavenie spúšťania druhej aplikácie. Ak je k dispozícii ikona v oblasti oznámení, spustí sa na pozadí.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Otvoriť</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Otvoriť nastavenie Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Otvoriť ovládací panel VB-Audio pre latenciu kábla a internú vzorkovaciu frekvenciu. Zmeny počas prehrávania zvuku môžu prerušiť prehrávanie.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Otvoriť ovládací panel VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Otvoriť uloženú úplnú konfiguráciu (.scall) pre Studio a EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Otvoriť všetko</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Otvoriť zvukový stream</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Otvoriť zachytávací stream kábla</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Otvoriť záznamové zariadenie kábla</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Otvoriť zariadenie</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Otvoriť ovládanie hlasitosti zariadenia</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Otvoriť čítacie rozhranie mikrofónu</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Otvoriť sťahovanie vydaných verzií</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Otvoriť zariadenie reproduktorov</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Otvoriť výstupný stream reproduktorov</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Otvoriť zapisovacie rozhranie testovacieho prehrávania</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Otvoriť odhadovanú charakteristiku a korekciu v editore. Zatiaľ sa nič neukladá ani nepoužíva.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Otvoriť priečinok aktualizácií</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Otváranie inštalácie %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Oranžová</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Vonkajší reproduktor</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Výstup už existuje; zvoľte nový názov súboru</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Výstupné zariadenie</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Výstupné zariadenie už nie je k dispozícii</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Výstup prekračuje limit RIFF/WAVE 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Výstupné zosilnenie</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Výstup nemá kanály ovládania hlasitosti</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Výstup, vyrovnávacia pamäť, vzhľad, jazyk, spúšťanie a aktualizácie</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Celkový výstup</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Svetlomodrá</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Svetlozelená</translation>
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
      <translation>Papierový</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Nadradený priečinok</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Prilepiť</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Špička</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Špička pred orezaním: %1; orezané vzorky: %2; neplatné vzorky: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Špičkový strop</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Podržanie špičiek</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Značky špičiek</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Zvonový filter</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Zvonový filter</translation>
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
      <translation>Ružová</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Ružový šum</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Živé streamy PipeWire podporujú najviac 64 kanálov; pre väčšie rozloženia použite offline renderovanie</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Zlyhal stream PipeWire</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Prehrať tichý testovací zvuk a zobraziť náhľad odporúčaných zmien posluchového EQ</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Prehrávanie</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Monitor prehrávania</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Zdroj prehrávania</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Zariadenie zdroja prehrávania</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Prehrávanie logaritmického prelaďovania od 20 Hz do 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Prehráva sa hnedý šum približne %1 s</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Prehráva sa ružový šum približne %1 s</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Prehráva sa tichý testovací zvuk. Ak je nepríjemný, zastavte ho.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Prehráva sa biely šum približne %1 s</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Pripojte mikrofón, aby ste mohli vybrať jeho profil</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Slivková</translation>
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
      <translation>Prenosný reproduktor na ozvučenie</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Výstupné zosilnenie</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Výstupné zosilnenie za ekvalizérom</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Výstupné zosilnenie musí byť konečné a v rozsahu -84 až +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Hodnota výstupného zosilnenia v decibeloch</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Prezencia</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Frekvencia prezencie</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Názov predvoľby:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Zabrániť zmenám predvolieb, pásiem EQ, výstupného zosilnenia a vyváženia</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Náhľad</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Náhľad je dočasný. Zatvorením editora sa obnoví predchádzajúca korekcia.</translation>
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
      <translation>Profil presahuje limit 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Knižnica profilov presahuje 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Metadáta profilu sú príliš dlhé.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profil musí byť čitateľný a menší než 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profily sa použijú ihneď po výbere.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profily potrebujú 1–32 korekčných filtrov.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Publikované zdroje meraní: &lt;a href="https://www.spinorama.org/"&gt;Merania reproduktorov / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Sériová kalibrácia Dayton&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Sériová kalibrácia miniDSP&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Grafy mikrofónov Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Graf odozvy AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Merania zosilňovačov&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Publikované profily potrebujú zdroj merania cez HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Vydané verzie sa nepodarilo skontrolovať. Použite Otvoriť sťahovanie vydaných verzií; stiahnuté inštalátory sa stále vyhľadávajú lokálne.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Publikovaná odozva a upraviteľné korekčné krivky</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Je k dispozícii vydaná aktualizácia %1. Otvorte sťahovanie vydaných verzií, nainštalujte ju cez túto verziu a aplikáciu znovu otvorte.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Je k dispozícii zverejnená aktualizácia %1. Pomocou Nainštalovať aktualizáciu ju stiahnete, overíte a nainštalujete.</translation>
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
      <translation>Tichý logaritmický priebeh frekvencie</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Ukončiť</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Pred odinštalovaním ukončite %1.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Pred aktualizáciou ukončite %1. Zatvorenie okna ponechá aplikáciu spustenú. Odinštalovanie nie je potrebné.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Ukončiť SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Pred zmenou zdieľaného ovládača ukončite všetky spustené aplikácie SoundCurrent. Odinštalovanie jednej aplikácie zachová ovládač, ak ho druhá stále používa.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Pred inštaláciou ovládača ukončite všetky spustené ekvalizéry. Pri odstraňovaní poslednej aplikácie SoundCurrent jej odinštalačný program ponúkne odstránenie VB-CABLE. Kábel môžu potrebovať aj iné programy. Ďalšie káble A/B nie sú súčasťou balíka.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Ukončiť aplikáciu</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Ukončite spustené aplikácie SoundCurrent a pred zmenou zdieľaného zvukového ovládača počkajte na dokončenie obnovy zvuku.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Pred zmenou VB-CABLE ukončite nasledujúce: %1.</translation>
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
      <translation>Prečítať zvukové zariadenie</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Prečítať ID zvukového zariadenia</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Prečítať názov zvukového zariadenia</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Prečítať vlastnosti zvukového zariadenia</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Prečítať zvuk kábla</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Prečítať zachytávacie rozhranie kábla</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Prečítať rozloženie kanálov kábla</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Prečítať veľkosť paketu kábla</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Prečítať masku reproduktorov kábla</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Prečítať ID predvoleného výstupu</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Prečítať predvolené výstupné zariadenie</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Prečítať zmiešavací formát mikrofónu</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Prečítať veľkosť paketu mikrofónu</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Prečítať vzorky mikrofónu</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Prečítať veľkosť ďalšieho paketu kábla</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Prečítať ďalší paket mikrofónu</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Prečítať zaplnenie výstupného buffera</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Prečítať úroveň výstupu</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Prečítať stav stlmenia výstupu</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Prečítať úroveň reproduktorov</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Prečítať zmiešavací formát reproduktorov</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Prečítať stav stlmenia reproduktorov</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Prečítať výstupné rozhranie reproduktorov</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Prečítať hlasitosť reproduktorov</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Prečítať zaplnenie buffera testovacieho prehrávania</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Prečítať zmiešavací formát virtuálneho výstupu</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Zadný ľavý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Zadný pravý</translation>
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
      <translation>Znova</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Znova vykonať poslednú vrátenú zmenu ekvalizéra</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Znova vykonať poslednú vrátenú zmenu na vybratej stránke (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Referenčné porovnania zahŕňajú zdroj zvuku, miestnosť a referenčný mikrofón. Nejde o izolované ani certifikované meranie mikrofónu.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Obnoviť aplikácie</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Obnoviť zoznam zariadení</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Relatívne merania zahŕňajú odozvu reproduktorov, miestnosti a mikrofónu. Navrhnuté zmeny sú obmedzené na 3 dB pre každú meranú frekvenciu.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Uvoľniť zvuk kábla</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Uvoľniť paket mikrofónu</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Uvoľniť buffer reproduktorov</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Uvoľniť buffer testovacieho prehrávania</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Upozorniť na dostupné aktualizácie alebo potrebu reštartu</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Odstrániť VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Odstrániť bod</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Odstrániť vybrané</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Odstrániť vybranú signálovú cestu</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Odstrániť aj zdieľaný ovládač VB-CABLE? Ostatní používatelia, nahrávacie aplikácie alebo hlasové nástroje ho môžu potrebovať. Potvrďte otvorenie oficiálneho odinštalačného programu a kliknite na Remove Driver. Odmietnite, ak chcete kábel zachovať a odinštalovať iba SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Premenovať</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Renderovať zvukový súbor…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Renderovanie zrušené; nebol vytvorený žiadny konečný výstupný súbor</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Renderovanie: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Vyrenderované: kanály %1 -&gt; %2, snímky %3 pri %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Renderované kanály: %1. Prebudené vzorky: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Renderovanie…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Opraviť neúplnú inštaláciu VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Obnoviť predvolené</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Obnoviť farbu zvýraznenia</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Obnoviť všetko</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Obnoviť všetky nastavenia aplikácie a ukončiť ju? Vlastné profily zariadení a uložené súbory zostanú zachované. Túto akciu nemožno vrátiť späť.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Obnoviť predvolené smerovanie</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Obnoviť predvolené zvukové efekty</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Obnoviť predvolený tón mikrofónu</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Obnoviť rovnú charakteristiku</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Dáta odozvy (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Odozva presahuje 4096 bodov.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Frekvencie odozvy musia rásť a hodnoty musia byť konečné a v povolených medziach.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Odozva neobsahuje použiteľný zvukový rozsah.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Import odozvy</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Odozva potrebuje 2–4096 nameraných bodov.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Pred použitím VB-CABLE reštartujte systém Windows. Nastavenie zvuku je dokončené, ale ovládač a jeho nastavenia vyžadujú reštart systému.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Pred použitím ekvalizéra alebo nastavení VB-CABLE reštartujte Windows. Zmeny zvukového ovládača vyžadujú reštart systému.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Reštartovať teraz vo vybranom jazyku a formátoch. Počas reštartu aplikácie sa zvuk na chvíľu preruší.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Obnoviť predvolené nastavenia</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Obnoviť nastavenie EQ, ktoré ste vrátili (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Obnoviť predchádzajúce nastavenie EQ (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Skúsiť znovu</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Dozvuk</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Tlmenie dozvuku</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Doznievanie dozvuku</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Nastavenia dozvuku sú mimo podporovaného rozsahu</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Podiel efektu dozvuku</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Podiel efektu dozvuku v percentách</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Podiel efektu dozvuku · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Skontrolovať odhadovaný profil</translation>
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
      <translation>Testovací jazyk sprava doľava</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Dozvuk miestnosti</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Ružový</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Zosilnenie trasy musí byť medzi -120 a +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Signálové cesty do vybraného výstupného kanála</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Šalviový</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Piesková</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Uložiť</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Uložiť všetko</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Uložiť predvoľbu EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Uložiť nastavenie Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Uložiť všetko ako…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Uložiť ako</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Uložiť kópiu</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Uložiť obrázok</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Uložiť upravený profil?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Uložiť predvoľbu</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Uložiť profil</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Uložiť profil odozvy systému</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Pred pokračovaním uložte svoju prácu a ukončite spustenú aplikáciu. Zatvorenie jej okna ponechá aplikáciu spustenú na pozadí.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Predvoľba „%1“ uložená.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Rýchlosť posúvania</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Hľadať značku, rad, model alebo podmienky merania</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Druhý virtuálny kábel pre mikrofónový EQ</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Vyberte filter na aktualizáciu alebo pred pridaním ďalších niektoré filtre odstráňte</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Vybrať všetko</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Vybrať pásmo %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Vyberte jednu až osem známych charakteristík súčastí.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Vyberte toto pásmo na úpravu frekvencie, zosilnenia a Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Vybrané zvukové zariadenie nie je dostupné</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Vybrané pásmo</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Činiteľ akosti Q vybraného pásma</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frekvencia vybraného pásma</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Zosilnenie vybraného pásma</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Vybraný kanál</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Filtre EQ vybraného kanála</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Vybrané výstupné zariadenie už nie je k dispozícii</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Vybraný výstup bol odpojený. Prepnuté na automatický výstup.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Vybrané reproduktory sú odpojené</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Samostatné tiché tóny</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Nastaviť plnú úroveň reproduktorov pre EQ</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Nastaviť úroveň výstupu</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Nastaviť stlmenie výstupu</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Nastaviť signálovú cestu</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Nastavte %1 pre %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Nastavovanie zdieľaného ovládača %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Nastavenia</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Nastavenia &amp;&amp; kalibrácia</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Nastavenia boli obnovené.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Nastavenie nemožno prečítať alebo presahuje 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Inštalačný program nemohol skontrolovať ovládač. Môžete to skúsiť znova pomocou %1 v aplikácii alebo v ponuke Štart.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Inštalátor otvorí podpísaný inštalačný program VB-Audio. Kliknite na Install Driver a pred použitím ekvalizéra alebo nastavení VB-CABLE reštartujte Windows.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Spoločný EQ a EQ kanála prekračujú 96 filtrov; odstráňte niektoré filtre kanála</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Odstránenie zdieľaného zvukového ovládača nebolo dokončené. Táto aplikácia bola ponechaná, aby ste mohli pokus zopakovať. Ukončite všetky spustené aplikácie SoundCurrent a skúste odinštalovanie znova.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Odkaz</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Kratšie intervaly obnovujú úrovne častejšie a viac zaťažujú CPU; skutočnú rýchlosť môže obmedzovať dodávanie zvuku</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Zobraziť krivku odozvy EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Zobraziť postupne klesajúcu čiaru podržanej špičky pri každej frekvenčnej úrovni</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Zobraziť pokročilé ovládanie</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Zobraziť akordy</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Zobraziť dátum zmeny</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Zobraziť predchádzajúce príkazy</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Zobraziť skryté súbory</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Zobraziť ďalšie príkazy</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Zobraziť, čo hrá</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Zobraziť značky špičiek frekvenčných úrovní</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Zobraziť tiché tóny</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Zobraziť iba uložené vlastné profily.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Zobraziť veľkosť</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Zobraziť typ</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Bočný ľavý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Bočný pravý</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Bočný panel</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Veľkosť</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Zistiť veľkosť zachytávacieho buffera</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Zistiť veľkosť výstupného buffera</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Zistiť veľkosť buffera testovacieho prehrávania</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Nebeský</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Krátke echo slapback</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Bridlicová</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Malé reproduktory</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Malá miestnosť</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Menšie pamäte znižujú oneskorenie, ale môžu spôsobiť praskanie. Automaticky zachová predvolené nastavenia Linuxu a požiada o 40 ms vo Windows. Zariadenia môžu požiadavku upraviť. Použiť krátko reštartuje aktívny zvuk.</translation>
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
      <translation>SoundCurrent Audio je už prítomné. Ak zostane nastavenie ovládača povolené, inštalačný program zaregistruje túto aplikáciu a ponechá zdieľaný ovládač dostupný pre druhú aplikáciu SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio je pripravený. Otvorte aplikáciu a vyberte reproduktory alebo slúchadlá.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio po inštalácii poskytuje vlastnú mikrofónovú signálovú cestu. S VB-CABLE vyžaduje súčasné mikrofónové a reproduktorové EQ samostatne nainštalovaný druhý kábel (A alebo B). Tento kábel vyberte v aplikáciách na záznam. Automatická voľba uprednostňuje signálovú cestu SoundCurrent, ak je dostupná.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio smeruje prehrávanie cez aplikáciu. V aplikácii vyberte svoje fyzické reproduktory alebo slúchadlá. Ich hardvérové ovládače zostanú zachované.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ už spracúva prehrávanie. Pred zapnutím SoundCurrent Studio ho ukončite.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Offline renderer SoundCurrent Studio (zvukové zariadenie nie je potrebné)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Úplná konfigurácia SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent potrebuje na presmerovanie prehrávania virtuálny zvukový koncový bod a žiadny neinštaluje. Nainštalujte virtuálny zvukový ovládač z webu jeho výrobcu a potom reštartujte Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Meranie SoundCurrent frekvenčným prebehom alebo tónmi; vzhľadom na medián; mikrofónový EQ vynechaný. Môže zahŕňať EQ prehrávania.</translation>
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
      <translation>Kalibrácia reproduktorov &amp;&amp; miestnosti</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Kontrola reproduktorov a miestnosti</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Meranie reproduktorov a miestnosti</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Filter reproduktora je mimo opatrne stanovených medzí</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Výrobca reproduktora</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Maska kanálov reproduktorov nezodpovedá počtu kanálov</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profil modelu reproduktora</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Podrobnosti profilu reproduktora</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Chýba zdrojový súbor profilov reproduktorov</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Typ reproduktora</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Korekcia modelu reproduktora/zosilňovača</translation>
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
      <translation>Spinorama AutoEQ: zisk korekcie je obmedzený na %1 a Q na %2. Zosilnenia pod %3 sa vynechávajú. Vaša predvoľba počúvania sa pridáva samostatne.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Spustiť zachytávanie kábla</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Spustiť záznam mikrofónu</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Začnite potichu. Zvyšujte úroveň iba vtedy, keď mikrofón tóny nezachytí.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Spustiť výstup reproduktorov</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Spustiť testovacie prehrávanie</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Spustiť pri prihlásení</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Spúšťanie</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Oceľový</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Znížiť hodnotu</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Zvýšiť hodnotu</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Šírka sterea</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Kamenný</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Pred zmenou zvukového ovládača zastavte kalibráciu mikrofónu.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Zastaviť tóny</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Počet kanálov Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Výstupné úrovne kanálov Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Kanály &amp;&amp; efekty Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Predvoľba efektov Studio</translation>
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
      <translation>Nastavenia Studio sú pripravené. Zapnite prehrávanie na karte Ekvalizér.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Nastavenie Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Nastavenie Studio načítané na offline prezeranie. Na živé použitie vypnite offline úpravy.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Nastavenie Studio uložené.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Odčítať známe zmerané charakteristiky od charakteristiky reťazca a skontrolovať odhadovanú korekciu.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Odporúčané EQ použité. Ak ho chcete zachovať, použite Uložiť predvoľbu.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Odporúčané zmeny posluchového EQ</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Priestorový reproduktor</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Systémová farba zvýraznenia</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Editor profilu odozvy systému otvorený. Uložené profily sú dostupné v knižnici zariadení.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Systémová hlasitosť</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Televízne dialógy</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Doba doznievania efektov musí byť medzi 0 a 30 sekundami</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Modrozelená</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Testovať ukazovatele kanálov pomocou tichého generovaného signálu</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Testovacia úroveň</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Testovacia úroveň je mimo povoleného rozsahu</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Testovací režim</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Toto miesto je príliš blízko existujúceho pásma. Radšej presuňte to pásmo.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Balík VB-CABLE chýba. Opravte inštaláciu SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Zvukový procesor sa neočakávane zastavil.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Pomocník kontroly pripravenosti zvuku chýba. Opravte inštaláciu SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Vlastná knižnica pojme najviac 256 profilov.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Stiahnutý inštalačný program sa po overení zmenil. Nič nebolo nainštalované.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Stiahnutý inštalačný program nezodpovedá kontrolnému súčtu zverejnenému s vydaním a bol odstránený. Nič nebolo nainštalované.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Stiahnutý inštalačný program má neplatný digitálny podpis a bol odstránený. Nič nebolo nainštalované.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Správca ovládačov nie je podpísaný. Nainštalujte podpísané vydanie SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Balík ovládača je neúplný alebo systém Windows nemôže overiť jeho podpis.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Ekvalizér už má najvyšší počet pásiem (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Neúplná inštalácia VB-CABLE bola odstránená. Reštartujte systém Windows, znova otvorte %1, kliknite na Install Driver a potom znova reštartujte.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Inštalačný program nebolo možné spustiť. Otvorte priečinok aktualizácií a spustite ho po ukončení aplikácie.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Chýba pomocný program nastavenia zachovávajúci smerovanie zvuku.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Zdieľaný správca ovládačov chýba. Opravte inštaláciu aplikácie.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Aktualizáciu nebolo možné uložiť do priečinka aktualizácií. Nič nebolo nainštalované.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Aktualizáciu nebolo možné overiť, pretože chýba zverejnený kontrolný súčet. Nič nebolo nainštalované.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Sťahovanie aktualizácie sa nedokončilo. Nič nebolo nainštalované.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Odpoveď aktualizačnej služby bola neplatná. Žiadny inštalátor nebol otvorený.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Podpis vydania aktualizácie chýba alebo je neplatný. Nič nebolo nainštalované.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Motív</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Predvolené pre motív</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Toto rozloženie Studio má viac kanálov než výstupné zariadenie. Použite offline úpravy alebo vyberte kompatibilné zariadenie.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Importuje sa nameraná ODOZVA, nie už invertované zosilnenie EQ. Potvrďte typ zariadenia. Absolútne SPL vyžaduje pred importom normalizáciu.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Ide o odhadovanú zvyškovú charakteristiku, nie certifikované meranie zariadenia. Neznáme vplyvy miestnosti, mikrofónu, oblečenia, umiestnenia alebo rozhrania zostávajú zahrnuté. Publikované krivky nemusia zodpovedať zostave. Nekorigujte hlboké prepady ani nezmerané frekvencie.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Tento profil bol zmenený. Uložiť pred odchodom vlastnú kópiu?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Vypršal čas čakania na výstup ekvalizéra: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>K mikrofónu dorazilo príliš málo testovacieho zvuku. Presuňte ho bližšie alebo mierne zvýšte testovaciu úroveň.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Príliš veľa filtrov v kanáli Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Príliš veľa zvukových prepojení Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Reproduktor na koncertné ozvučenie</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Značky prechodových javov</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Pokrytie prekladu: %1 z %2 správ. Chýbajúce preklady používajú angličtinu. Jazykové balíky sú neoverené a čakajú na kontrolu rodeným hovoriacim.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Detaily výšok</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Dorovnanie</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Dorovnanie · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Neúplný súbor WAVE</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Neúplná hlavička dátového bloku</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Neúplná štruktúra rozšíriteľného formátu WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Ladička</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Vypnúť ekvalizér</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Zapnúť ekvalizér</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Previesť nameranú odozvu na korekčnú krivku.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Pred náhľadom zapnite ekvalizér alebo mikrofónny EQ.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Pred použitím nového rozloženia kanálov pre živé spracovanie vypnite prehrávanie</translation>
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
      <translation>Nezaradené zariadenie</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Späť</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Vrátiť poslednú zmenu ekvalizéra</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Vrátiť poslednú zmenu na vybratej stránke (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Odinštalovať</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Neznáme</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Neznáma aplikácia</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Neznáma voľba: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Odomknúť EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Pred úpravou profilov odomknite ovládanie a dokončite meranie.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Zrušiť stlmenie reproduktorov pre EQ</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Nepodporovaný formát profilu Studio</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Nepodporovaná vzorkovacia frekvencia alebo počet kanálov WAVE</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Nepodporovaný počet kanálov kábla</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Nepodporovaná schéma profilu zariadenia (očakávané 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Nepodporovaná schéma profilu zariadenia (očakávané 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Nepodporovaný podtyp rozšíriteľného formátu WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Nepodporovaný typ filtra.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Nepodporované rozloženie kanálov mikrofónu</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Nepodporovaný formát záznamu</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Nepodporované rozloženie kanálov reproduktorov alebo vzorkovacia frekvencia</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Nepodporovaný formát vzoriek zmiešavania reproduktorov</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Nepodporovaná schéma profilu reproduktora</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Aktualizovať</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Aktualizácia %1 je stiahnutá a overená: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Aktualizácia %1 je stiahnutá: %2. Ukončite aplikáciu, nainštalujte ju cez existujúcu aplikáciu a znovu ju otvorte.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Aktualizácia %1 je podpísaná kľúčom vydaní SoundCurrent a zodpovedá zverejneným kontrolným súčtom.

%2 sa ukončí a otvorí sa inštalačný program. Nainštalovať teraz?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Priečinok pre stiahnuté aktualizácie</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Aktualizovať vybrané</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Použitie: %1 [voľby]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Použite tichú miestnosť. Meria spoločne reproduktory, miestnosť a mikrofón; výsledky zahŕňajú odozvu mikrofónu.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Použite importované meranie celého reťazca. Vyberte iba zmerané charakteristiky súčastí tohto reťazca. Korekčné filtre sa nikdy neodčítavajú.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Použiť jazyk systému</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Použiť miestne nastavenia systému</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Použiť vybraný profil pre toto zariadenie.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Použitie bez virtuálneho zvukového ovládača: vyberte voľný výstup, ku ktorému nie je nič pripojené, nastavený na 48 kHz. Všetko, čo k nemu pripojíte, bude prehrávať aj nespracovaný zvuk.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Relatívna frekvenčná odozva importovaná používateľom; pred použitím uveďte orientáciu / sériové číslo mikrofónu alebo podmienky merania reproduktora.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Profil vytvorený používateľom</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE je zaregistrovaný ako ovládač, ale nemá použiteľné zvukové koncové body. Inštalátor ponúka opravu: odstráňte ovládač, reštartujte počítač, znova ovládač nainštalujte a opäť reštartujte počítač.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE je už nainštalovaný. Ak bol práve nainštalovaný alebo aktualizovaný, reštartujte systém Windows pred použitím ekvalizéra alebo nastavení VB-CABLE. Inak vyberte reproduktory v SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE je už prítomné a bude znova použité. SoundCurrent obnoví váš bežný výstup po vypnutí alebo použití %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE nie je nainštalovaný. Otvorte "%1" a pred otvorením nastavení kábla reštartujte systém Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE nie je prítomný. Ak bol požadovaný reštart, reštartujte systém Windows a skúste nastavenie zvuku znova.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE je stále prítomný. Ak odstránenie vyžadovalo reštart, reštartujte systém Windows a skúste znova odinštalovať SoundCurrent; inak dokončite Remove Driver v oficiálnom inštalačnom programe.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Kontrolný súčet balíka VB-CABLE nesúhlasí. Opravte inštaláciu.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Odstránenie VB-CABLE nebolo dokončené. Táto aplikácia bola ponechaná, aby ste mohli pokus zopakovať.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE smeruje prehrávanie cez aplikáciu. Vyberte reproduktory v SoundCurrent. VB-CABLE je softvér od VB-Audio podporovaný darmi: https://vb-cable.com — dary sú vítané.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Nastavenia VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Nastavenia VB-CABLE sa nepodarilo otvoriť. Ak bol ovládač práve nainštalovaný alebo aktualizovaný, reštartujte systém Windows a skúste to znova.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Nastavenie VB-CABLE je dokončené. Pred použitím ekvalizéra alebo nastavení VB-CABLE teraz reštartujte systém Windows. Predchádzajúce predvolené zvukové zariadenia boli zachované, ak boli stále dostupné.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Nastavenie VB-CABLE vyžaduje reštart Windows. Reštartujte pred použitím ekvalizéra alebo otvorením nastavení VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Nastavenie VB-CABLE bolo zrušené alebo nebolo dokončené (kód %1). SoundCurrent zostáva nainštalovaný pre ďalší pokus.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE stále nemá použiteľné zariadenia na prehrávanie alebo nahrávanie. Dokončite Remove Driver v oficiálnom inštalačnom programe, reštartujte Windows a znova otvorte %1 na preinštalovanie ovládača. CABLE Input a CABLE Output musia byť povolené v nastaveniach zvuku Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Nastavenie hlasitosti VB-CABLE nie je dokončené (kód %1). SoundCurrent zostáva nainštalovaný. Otvorte nastavenie zvukového ovládača so súhlasom správcu a reštartujte Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE bol zachovaný, pretože je nainštalovaná druhá aplikácia SoundCurrent. Odstráňte ho s poslednou aplikáciou, ak ho nepotrebuje žiadny iný softvér.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vektorskop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Zobrazenie</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Viola</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Husle</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Virtuálny výstup vyžaduje podporované rozloženie kanálov 48 kHz v pohyblivej rádovej čiarke</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Zameranie na spev</translation>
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
      <translation>Výstup WAVE prekračuje deklarovanú dĺžku</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Čakanie na mikrofón.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Teplý</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Teplá sála</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Teplý tón</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Priebeh vlny</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Kam Windows posiela zvuk na spracovanie: SoundCurrent Audio alebo iný virtuálny zvukový ovládač. Musí používať 48 kHz a počas výberu je skrytý zo zoznamu výstupov.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Biely šum</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Celá posluchová sústava</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Šírka</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM pre zvuk Windows nie je dostupné</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows nedokázal overiť podpis spustiteľného súboru VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows obsahuje záznam ovládača VB-CABLE, ale nemá použiteľné koncové body kábla. Najprv skontrolujte, či sú CABLE Input a CABLE Output povolené v nastaveniach zvuku Windows. Na opätovnú inštaláciu: kliknite na Remove Driver v oficiálnom inštalačnom programe, ktorý sa otvorí ako ďalší, reštartujte Windows, potom v aplikácii znova otvorte %1 a kliknite na Install Driver. Pred prehrávaním zvuku cez SoundCurrent ešte raz reštartujte počítač. Odstránenie tohto zdieľaného kábla ovplyvní ďalšie aplikácie, ktoré ho používajú.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows má záznam ovládača VB-CABLE, ale jeho koncový bod prehrávania alebo nahrávania nie je dostupný. Ak ste už reštartovali, otvorte %1 na opravu. Povoľte CABLE Input a CABLE Output v nastaveniach zvuku systému Windows, ak sú zakázané.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows požiada o schválenie správcom pre digitálne podpísaný program na správu ovládačov. Inštalačný program oznámi, či je potrebný reštart.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Vínový</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Zapísať buffer reproduktorov</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Zapísať testovacie prehrávanie</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Nesprávny počet polí oddelených dvojbodkami</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Áno</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Áno pre všetko</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Nula vypína každý efekt. Tieto posluchové efekty sa vzťahujú na prehrávanie cez reproduktory, nie na korekciu mikrofónu.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>pridať 0-30 sekúnd na vyrenderovanie doznievania efektov</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>obísť EQ, efekty, zosilnenia a stlmenie</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>vypnúť automatickú úrovňovú rezervu EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>explicitné zosilnenie matice; každá trasa odstráni predvolené trasy</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>jazyk rozhrania; nepodporované kódy používajú angličtinu</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>voliteľný hornopriepustný filter kanála</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>voliteľný dolnopriepustný filter kanála (napr. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>korekcia úrovne výstupného kanála, -60 až +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>celkové zosilnenie po spracovaní, -84 až +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ typu peak pre jeden výstupný kanál; opakujte podľa potreby</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>podiel spracovaného signálu 0-1 (zapne delay)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>podiel spracovaného signálu 0-1 (zapne dozvuk)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>