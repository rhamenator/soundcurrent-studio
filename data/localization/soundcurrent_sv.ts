<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="sv" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (valt nu)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (ursprunglig modell; inte SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (återställt val)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [egen]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> och </translation>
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
      <translation> · ingen USB-mikrofon upptäckt</translation>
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

Tekniska detaljer:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Katalogen hittades inte.
Kontrollera att det korrekta katalognamnet angavs.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Filen hittades inte.
Kontrollera att det korrekta filnamnet angavs.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Appen förblir öppen; dina inställningar har behållits.</translation>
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
Importera till ditt bibliotek?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: uppmätt %2%3 dB; föreslaget %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: signal %2, bakgrund %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: för låg nivå för att mäta</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 finns redan.
Vill du ersätta den?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 frånkopplad. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Åtgärden misslyckades: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 körs redan eller dess instanslås är inte tillgängligt</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 körs. Avsluta det innan du använder SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Installationen av %1 slutfördes inte. Själva %2 är installerat. Använd %3 i Start-menyn för att försöka igen; se installationsinformationen för orsaken.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Installationen av %1 slutfördes inte. Försök igen via genvägen i Start-menyn.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>\"%1\" är skrivskyddad.
Vill du ta bort den ändå?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 sekunder (standard: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (standard: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (standard: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (standard: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 utkanaler (standard: antal inkanaler)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 kanaler</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>En komponent kan inte subtraheras två gånger eller från sig själv.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>En uppmätt kedjerespons krävs; korrigeringsfilter kan inte subtraheras.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>En uppmätt komponentrespons krävs; korrigeringsfilter kan inte subtraheras.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>En privat körningskatalog för användaren krävs</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Avbryt</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Accentfärg</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akustiskt</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Aktiv / passiv / okänd</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Lägg till en JSON-profil i det sparade biblioteket.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Lägg till filter</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Lägg till punkt</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Justera utgången från −60 till +12 dB efter EQ:n. Högre förstärkning kan orsaka klippning.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Justera detta frekvensband i förhållande till profilen för naturlig röst</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Justerbar systemomfattande equalizer för PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Avancerat</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Avancerade kontroller för ljudeffekter</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Luftighet</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Alla märken</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>All utrustning</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Alla serier</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Alla filer (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Alla tillverkare</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Alla högtalartyper</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Alla undertyper</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Tillåt en verklig utgång som uppspelningskälla</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Ta även bort VB-CABLE (använder dess officiella borttagningsverktyg; omstart krävs)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Bärnsten</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Förstärkardetaljer</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Förstärkare</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Förstärkare / receiver</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profil för förstärkarmodell</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Detaljer om förstärkarprofil</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Förstärkarprofiler kräver elektriska mätningar med känd högtalarlast, ingång och toninställningar. Importera en uppmätt korrigeringsfil; förstärkarkurvor härleds inte från marknadsföringsspecifikationer.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitud</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>En appuppdatering har installerats. Använd Avsluta och öppna appen igen för att läsa in den; om du stänger detta fönster fortsätter den gamla versionen att köras.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analys &amp;&amp; kalibrering</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Samplingsfrekvens för analys</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>En annan SoundCurrent Studio-utgång körs redan</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>En annan SoundCurrent-app eller installation av ljuddrivrutin körs. Avsluta den innan du öppnar denna app.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>En annan SoundCurrent-equalizer körs. Avsluta EQ eller Studio innan du öppnar den andra appen.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Ett annat SoundCurrent-mikrofonfilter körs</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>En annan equalizers signalväg finns: %1. Avsluta den innan du använder SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Utseende</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Programmixare</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Programströmmar är inte tillgängliga. PipeWires PulseAudio-kompatibilitetstjänst och pactl krävs.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Programströmmar på den aktuella utdataenheten. Dessa reglage ändrar operativsystemets volym per program.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Appuppdatering</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Appuppdateringar</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Tillämpat</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Tillämpa</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Tillämpa förstärkarkorrigering?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Tillämpa ändringar</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Tillämpa endast om dessa förhållanden stämmer med ditt system.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Tillämpa profil</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Tillämpa inställningar</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Tillämpa föreslagen EQ</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Är du säker på att du vill ta bort \"%1\"?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Piltangenterna ändrar vald punkt; Delete tar bort den.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Ljudbryggan startade inte</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Ljudbuffring</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Installation av ljuddrivrutin</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Ljuddrivrutinsinstallationen är klar. Starta om Windows innan du använder SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Ljuddrivrutinsinstallationen slutfördes inte: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Ljudfel: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Ljudåterställningshjälp</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Hjälpprogrammet för återställning av ljudroutningen kunde inte starta. Reparera eller installera om SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Ljudinställning</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Ljudinställningen kunde inte slutföras</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Ljudinställningen misslyckades. Starta om Windows om VB-CABLE nyss installerades och försök sedan igen.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Verktyget för ljudinställning saknas. Reparera eller installera om SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Ljudinställning pågår. Bearbetningen är pausad; appen förblir öppen.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Automatisk nivåmarginal %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automatiskt</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automatiskt (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automatiskt (följ anslutna enheter)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automatiskt (följ anslutna mikrofoner)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Automatisk EQ-nivåmarginal</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Automatisk ljudroutning är inte tillgänglig</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Automatiskt omfång</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Forma en ansluten mikrofons ljud automatiskt; klicka för att förbigå mikrofonens EQ</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Medelvärde</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Medelvärdesbildat spektrum</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Bakåt</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Bakgrundsfärg</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Balans</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Balansläge</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Balanserat</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Förstärkning för band %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Band</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Indikatorerna bredvid reglagen visar uppskattade nivåer efter EQ:n. Röd text för toppvärden varnar för möjlig klippning.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Basförstärkning</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Bassänkning</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Basförstärkning</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Basförstärkning ger tyngd i basen; närvaro ger detaljer i diskanten; stereobredd breddar stereobilden; rumsklang lägger till reflexer från rummet; kompression jämnar ut nivåer och lyfter tystare partier under ett topptak. De kan höja utnivån.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Basfrekvens</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Basgitarr</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Svart</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Blå</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Bokhyllehögtalare</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Lådklang</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Märke</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Märke, serie och modell krävs (högst 120 tecken vardera).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Ljust</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Brun</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Brunt brus</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Bläddra bland alla utrustningsprofiler / redigera</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Vinröd</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Förbigå Studio-bearbetning</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Kabelpaketet överskrider inspelningsbuffertens kapacitet</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Den virtuella kabelns inspelningsslutpunkt stöder inte 48 kHz stereoljud i flyttalsformat i delat läge</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Testsignal för kalibrering</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Kalibreringstonens nivå</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Kalibrering fungerar med diagramvyerna. Välj en annan vy än Stämapparat.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Avbryt</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Avbryt rendering</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Kan inte låsa den gemensamma SoundCurrent-sessionen.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Kan inte ansluta PipeWire-strömmar</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Kan inte skapa PipeWire-loop</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Kan inte skapa PipeWire-strömmar</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Kan inte skapa mapp för förstärkarprofiler.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Kan inte skapa WAVE-utdatafilen</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Kan inte skapa tillfällig utmatningskatalog</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Kan inte skapa profilmapp.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Kan inte skapa låset för den gemensamma SoundCurrent-sessionen.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Kan inte skapa katalogen för användarinställningar</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Kan inte slutföra kontrollen av aktiva equalizers; SoundCurrent aktiverar inte bearbetningen.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Kan inte slutföra sparandet av förstärkarprofilen.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Kan inte slutföra sparandet av profilbiblioteket.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Kan inte slutföra sparandet av inställningarna.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Kan inte kontrollera aktiva equalizers; SoundCurrent aktiverar inte bearbetningen.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Kan inte öppna WAVE-indatafilen</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Den tillfälliga utdatakatalogen kan inte skyddas</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Utdata kan inte publiceras: %1; välj ett nytt namn på ett filsystem som stöder hårda länkar</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Kan inte läsa profilbiblioteket.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Kan inte läsa profilen eller filen överstiger 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Kan inte läsa frekvensgången eller filen överstiger 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Kan inte spara förstärkarprofilen.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Kan inte spara profilbiblioteket.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Kan inte spara profilen.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Kan inte spara inställningarna</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Kan inte gå till positionen för WAVE-ljuddata</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Kan inte starta mätningen: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Inspelade byte: %1, brusbyte: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Fånga referens</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Cello</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Mitten</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Center</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Centerhögtalare</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Ändra standardljudslutpunkt</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Byt till detaljerat vyläge</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Byt till listvyläget</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Ändringar tillämpas direkt</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Ändringar gäller direkt. Mörkt är SoundCurrents ursprungliga utseende. Följ systemet växlar mellan Mörkt och Ljust efter systeminställningen och använder Hög kontrast när det är aktiverat. Vilken accentfärg som helst passar med vilket tema som helst och justeras vid behov så att texten förblir läsbar.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Kanal</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>Kanal %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>Antalet kanalkonfigurationer stämmer inte överens med motorn</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Kanalförstärkning i steg om en halv dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Kanalindex börjar på 1 och måste ange befintliga kanaler</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Kanalindex börjar på 1. Befintliga utdatafiler skrivs aldrig över.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Kanalmätare</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Kanalmixare</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanaler</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Kanaler och routning</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Sök efter uppdateringar</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Kontrollerar %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Söker efter publicerade uppdateringar…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Kontrollerar publicerade versioner och hämtade installationsprogram. Ingen uppdatering installeras automatiskt.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Välj</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Välj ett namn som inte tillhör en inbyggd förinställning.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Välj en uppspelningskälla</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Välj exakt en åtgärd för ljudinställning.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Välj uppdateringsmapp…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Kromatisk</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Datablocket sträcker sig utanför RIFF-gränserna</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Biohögtalare</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Klarhet</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Klassisk musik</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Tydlig röst</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Rensa importerade utrustningskorrigeringar</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Klicka för att slå på eller av equalizern</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Klippningsrisk · uppskattad topp %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Stäng</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Stäng dialogrutan och behåll den tillämpade korrigeringen.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Kolumnhögtalare</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Samlad respons från högtalare/förstärkare/mikrofon/rum; ingen separat mätning av en enhet. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Kompression</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Kompressorattack</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Kompressorratio</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Kompressorrelease</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Kompressortröskel</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Förhållanden</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Anslut en utgång och en mikrofon före mätningen.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Anslut ljudet</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Högtalare med konstant strålbredd</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Kopiera</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Korrigerings-EQ</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Korrigeringsfilter:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Korrigeringsprofil (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Kunde inte allokera minne för effekttillståndet</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Kunde inte stänga WAVE-utdatafilen</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Kunde inte skapa en privat testmapp</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Kunde inte skapa mapp för mikrofonkonfiguration</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Kunde inte skapa mapp för förinställningar.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Kunde inte skapa ett svagt frekvenssvep</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Kunde inte skapa testton</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Kunde inte skapa den lokala aktiveringssocketen för %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Kunde inte ta bort katalogen.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Kunde inte slutföra sparandet av förinställningen.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Kunde inte tömma WAVE-utdatabufferten</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Det gick inte att initiera COM för Windows-ljud</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Kunde inte öppna testljudfilen</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Kunde inte spela svagt testljud</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Kunde inte spela testljud genom den valda utgången</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Kunde inte läsa utgångsvolymen</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Kunde inte köra %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Kunde inte spara förinställningen.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Kunde inte starta ljudinställningen: %1. Appen förblir öppen.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Kunde inte starta mikrofoninspelningen</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Kunde inte starta mikrofonfiltret</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Kunde inte starta utgångsvolymens säkerhetsskydd</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Kunde inte starta uppspelningsövervakningen</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Kunde inte starta mätningen.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Kunde inte uppdatera startinställningarna.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Kunde inte skriva WAVE-ljuddata</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Kunde inte skriva WAVE-filhuvudet</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Kunde inte skriva frekvenssvepet</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Kunde inte skriva mikrofonkonfigurationen</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Kunde inte skriva testtonen</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Räkna ljudslutpunkter</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Skapa en ny mapp</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Skapa en ny korrigeringsprofil.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Skapa mikrofonprofil</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Skapa ny mapp</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Skapa profil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Aktuell EQ behålls.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Egen</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Anpassad accentfärg som #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Egen bakgrund</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Egen bakgrundsfärg, som #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Anpassad färg</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Anpassad kopia av %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Klipp ut</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Dämpning</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dansmusik</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Mörkt</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Datum ändrad</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Avklingningstid</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Djup bas</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Fördröjning / eko</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Fördröjningsinställningarna ligger utanför det stödda intervallet</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Fördröjningstid</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Fördröjningens effektandel</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Fördröjningens effektandel i procent</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Fördröjningens effektandel · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Ta bort</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Ta bort den här sparade anpassade profilen.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Denim</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Härledningsmetadata överstiger 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Härledningsmetadata kräver en uppskattad profil.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Detaljerad vy</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Kataloger</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Katalog:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Inaktivera mikrofonåtkomst</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Kasta ändringar</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Övre visningsgräns</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Visningskänslighet</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Donera</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Dubbelklicka på en tom plats i diagrammet för att lägga till ett band där.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Hämtar uppdatering %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Hämtar uppdatering %1… %2 %</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Hämtar installationsprogrammet från appens GitHub-version, kontrollerar versionens signatur och SHA-256-kontrollsummor och frågar före installationen.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Dra kurvans punkter eller justera det valda bandet nedan.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Dra punkter för att forma korrigeringen. Dubbelklicka för att lägga till en punkt.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Slutföra uppspelning av testljud</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Ritade korrigeringar är lyssningsinställningar, inte utrustningsmätningar.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Enhet</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Drivrutinsinstallationen misslyckades (kod %1). Inga säkerhetsinställningar i Windows ändrades.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Utan effekt</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Duplicerad Studio-ljudanslutning</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Skymning</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Eko och rymd</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Redigera / spara kopia</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Redigera en kopia och lämna originalet oförändrat.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Effektförinställning</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Effektsvans</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Effekter</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Effekterna överskrider förhandslyssningens tillståndsminnesbudget på 128 MiB</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektronisk musik</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Ljudförbättringar utanför de intervall som stöds</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Lista ljudenheter</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Lista slutpunkter</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Equalizer</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Sidor för equalizer och inställningar</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Konflikt mellan equalizrar</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Equalizerkurva. Välj en punkt eller dra den för att justera frekvens och förstärkning.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Equalizern är av. Windows valde den fysiska utgången direkt.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Equalizern är av. Ljudet använder sin vanliga utgång.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Equalizern körs fortfarande. Använd ikonen i meddelandefältet för att öppna igen eller avsluta.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Equalizer av</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Equalizer på</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Equalizer på eller av</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Utrustningens märke</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Utrustningens serie</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Utrustningsslag måste vara högtalare, mikrofon eller förstärkare.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Utrustningsprofil (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Utrustningsprofilredigerare</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Utrustningsprofiler (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Utrustningsprofiler efter märke, serie och modell</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Utrustningsprofiler — märke / serie / modell</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Utrustningsresurs saknas.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Utrustningens undertyp</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Utrustningstyp</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Uppskatta profil</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Uppskattad utgångsnivå nära band %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Uppskattad utgång nära %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Uppskattad utgångstopp och klippningsrisk</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Uppskattad total utgångsnivå</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Uppskattad total utgångstopp: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Uppskattad topp %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Uppskattad topp: EQ av</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Uppskattad topp: väntar på ljud</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Uppskattad nivå efter EQ nära denna frekvens</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Uppskattad utgångstopp efter EQ, inklusive utgångsförstärkning och balans</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Uppskattad profil</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Schema 4 kräver status som uppskattad profil.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Uppskattade profiler kräver härledningsmetadata.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Uppskattade profiler kräver metod och begränsningar.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Uppskattad respons överskrider det stödda området.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>För många RIFF-datablock</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Avsluta SoundCurrent Studio och återställ normalt ljud</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Utökad testspråkvariant</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Expansion / kompression</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>En JSON-utrustningsprofil förväntas. Importera frekvensgångstext med knappen för import av frekvensgång.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Varje datarad ska innehålla frekvens i Hz och relativ uppmätt frekvensgång i dB.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Exportera</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Exportera JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Exportera profil</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Exportera den valda profilen till en JSON-fil.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>FFT-storlek</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Fotsteg i FPS-spel</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Serie</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Återkoppling</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Fil</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Filnamn:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Filer</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Filer av typen:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Filtrets kvalitetsfaktor Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Filtertyp</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Filtervärden måste vara tal.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Filtren överskrider gränserna för frekvens, förstärkning eller Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Hitta katalog</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Rak frekvensgång</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Golvhögtalare</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Mapp</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Följ systemet</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Skog</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Framåt</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Ramar: %1 · FFT: %2 ms · Upplösning: %3 · Fönster: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Frys visningen</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frekvens</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frekvens i Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Frekvensskala</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Effekter för främre L/R-kanaler (mono stöds); andra kanaler behåller sina egna Studio-effekter. Nollvärden förbigår varje effekt.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Främre vänster</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Främre höger</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Förstärkning</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Förstärkning / polaritet</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Förstärkning i dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Spel</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Gå bakåt</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Gå framåt</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Gå till överliggande katalog</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Guld</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafit</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Grå</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Grön</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Rutnät</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Gitarr</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Hörlurar</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Ljung</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Hjälp</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Dölj avancerade kontroller</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Hög kontrast</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Högpassfilter</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Högfrekvent hyllfilter</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Shelvingfilter för diskant</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Historiklängd</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Hur många decibel diagrammet visar under sin överkant. Öka värdet för att se brusgolvet. Ctrl+mushjul på diagrammet ändrar det också.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Jag förstår att okända effekter av rum, mikrofon, kläder och placering finns kvar i uppskattningen.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Is</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ignorera</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importera</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Importera JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Importera, skapa och redigera utrustningsprofiler</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importera utrustningsprofil</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importera uppmätt förstärkarkorrigering</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importera uppmätt profil</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Importera profil?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importera relativ uppmätt frekvensgång</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importera frekvensgångstext</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Importerade %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Vägginbyggd högtalare</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Inkludera förhandsversioner</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Ofullständiga WAVE-utdata</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Initiera ljudinsamling</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Initiera mikrofoninspelning</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Initiera högtalarutgång</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Initiera uppspelning av testljud</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>WAVE-indatafil</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Ingångskanal</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Ingångsförstärkning</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Indata har fler kanaler än Studio-layouten; välj en motsvarande eller större layout</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Indatafilen är för kort för RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Indata: PCM16/24/32 eller float32 RIFF/WAVE. Utdata: float32 i utökningsbart WAVE-format.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Installera SoundCurrent Audio via inställningen av ljuddrivrutinen och öppna sedan appen igen för att aktivera mikrofonens ljudväg.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Installera VB-CABLE om det saknas (administratörens godkännande)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Installera nya paket över denna version — ingen avinstallation behövs. Förinställningar och profiler behålls. Spara ditt arbete, använd Avsluta (om du stänger fönstret fortsätter appen att köras), installera uppdateringen och öppna igen.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Installera eller uppdatera %1. Du behöver inte avinstallera en äldre version. Dina inställningar, förinställningar och utrustningsprofiler behålls.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Installera eller uppdatera den delade SoundCurrent Audio-drivrutinen</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Installera uppdatering</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Installerad version: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrument</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Gränssnittsspråk</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Ogiltigt EQ-band</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Ogiltig RIFF-storlek</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Ogiltigt antal Studio-kanaler</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Ogiltigt Studio-kanalnamn eller filterlista</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Ogiltigt antal kanaler i Studio-profilen</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Ogiltig Studio-ljudanslutning</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Ogiltig Studio-routningsmatris</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Ogiltiga Studio-inställningar</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Ogiltig WAVE-ramjustering eller bytehastighet</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Ogiltig WAVE-läsbuffert</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Ogiltiga analysinställningar. FFT-fönstret får vara högst 250 ms och frekvenserna måste ligga inom det insamlade ljudbandet.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Ogiltig ljudroutning: loopback kräver en separat uppspelningskälla</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Ogiltig process som begär ljudinställning.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Ogiltigt kalibreringsljud</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Ogiltig kanalförstärkning eller för många EQ-band</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Ogiltigt antal parametrar för ljudförbättring</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Ogiltig datatyp för en ljudförbättringsparameter</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Ogiltiga inställningar för ljudförbättring</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Ogiltiga equalizerinställningar</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Ogiltig utrustningsundertyp eller strömförsörjningstyp</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Ogiltig uppskattad utrustningstyp.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Ogiltig status för uppskattad profil.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Ogiltig filtertyp</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Ogiltigt filter.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Ogiltigt ändligt numeriskt argument</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Ogiltigt WAVE-flyttalsformat</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Ogiltig ingångsförstärkning</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Ogiltig uppmätt förstärkarprofil. Modell, HTTPS-mätkälla, förhållanden och 1–16 PK/LS/HS-filter inom gränserna krävs. Se profilformatet i README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Ogiltig mikrofonjustering</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Ogiltig eller osorterad uppmätt frekvensgång.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Ogiltiga eller osorterade frekvensgångsdata.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Ogiltigt WAVE-utdataformat</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Ogiltig högtalarkanalmask för utdata</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Ogiltig bearbetningsbuffert</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Ogiltigt profilbibliotek.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Ogiltigt svar från pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Ogiltig frekvensgångspunkt.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Ogiltiga kanalindex eller mixningskoefficient</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Ogiltigt numeriskt värde för ljudanslutningen</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Ogiltig routningsbuffert</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Ogiltig routningsmatris</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Ogiltigt antal högtalarkorrigeringsfilter</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Ogiltig högtalarfiltertyp</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Ogiltiga högtalaruppgifter</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Ogiltigt mixformat för högtalare</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Ogiltigt antal giltiga bitar</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Behåll aktuell EQ</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Den tidigare uppspelningskällan behölls.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Kända komponentresponser</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Språk och regionala inställningar</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Stor sal</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lavendel</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Layout</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Vänster</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Vänster/höger-balans</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Uppdateringsintervall för nivåindikatorer</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Nivåuppdatering</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Biblioteket överstiger 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Ljust</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limiter</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Linjär</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Linjär förstärkning för signalväg (negativ = invertera polaritet)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Hämta lista över ljudslutpunkter</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Lista över platser och bokmärken</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Listvy</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Lyssningsförinställning</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Live</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Den aktiva layouten skiljer sig från den förberedda</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Läs in förinställning</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Lås EQ</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Lås equalizerinställningar</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritmisk</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Leta i:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Loudnesskompensation</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Lågpassfilter</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Lågfrekvent hyllfilter</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Shelvingfilter för bas</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Makeup-förstärkning</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Hantera profiler</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolin</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Tillverkare</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Högsta frekvens</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Gränsen på 32 förstärkarprofiler har nåtts.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Maximal stereobredd</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Mät</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Mät med en mikrofon hur högtalarna och rummet förändrar ljudet och förhandsgranska föreslagna EQ-korrigeringar för uppspelning.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Mät högtalarnas, rummets och mikrofonens frekvensgång</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Uppmätt kedja</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Uppmätt lyssningsposition</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Uppmätt modellkorrigering läggs till din lyssnings-EQ. Du kan fortfarande lägga till bas eller justera valfritt band. Försiktiga förstärkningsgränser används; rummets och förstärkarens påverkan kräver en systemmätning.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Uppmätt respons</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Uppmätt respons, när den finns. Den lodräta skalan är relativa dB.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Uppmätta responser måste överlappa minst två oktaver.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Mätförhållanden krävs.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Mätförhållanden: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Mätdata var ofullständiga.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Mätningen misslyckades. Prova en högre testnivå eller flytta mikrofonen närmare.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Mätningen misslyckades: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Mätningen stoppades.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Mätning: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Mätarna visar aktuell uppspelning</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Mikrofonförstärkning</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Mikrofon</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Mikrofonjustering %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Mikrofonens EQ är av.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Mikrofonåtkomst är inaktiverad.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Mikrofonens ljudbrygga startade inte</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Mikrofoninspelningen stoppades under uppspelningen</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Mikrofoninspelningen stoppades under testet</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Mikrofonfel: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Mikrofonfiltret dök inte upp</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Mikrofonfiltret försvann</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Justering av mikrofonförstärkning</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Mikrofonens inmatningsenhet</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Bearbetningen av mikrofoninspelningen har fastnat</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Mikrofoninspelningen klipper. Sänk mikrofonförstärkningen eller extra förstärkning och upprepa mätningen.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Mikrofonrespons</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Mikrofonens signalväg</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Tidsgränsen för mikrofonstart överskreds</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Midnatt</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Lägsta frekvens</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Mint</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>RIFF-utfyllnadsbyte saknas</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Alternativvärde saknas</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>WAVE-ljuddata saknas eller är ofullständiga</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>WAVE-formatmetadata saknas, är duplicerade eller för stora</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Mix</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mixer</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>Modell</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>Mono</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>Mossa</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Flytta åt höger för en bredare justering.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Flytta mot L eller R för att sänka motsatt kanal; mitten behåller båda på full nivå</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Filmer</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Flera WAVE-datablock stöds inte</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Musikläge</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Tysta</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Min utrustning</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Namn</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>EQ för naturlig röst</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>EQ för naturlig röst på · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Equalizer för naturlig mikrofonröst på eller av</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Marinblå</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Ny mapp</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Ny profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Ny renderad WAVE-fil</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Nattlyssning</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Nej</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Inga aktiva ljudströmmar från program.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Ingen ljudrutt hittades</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Ingen importerad utrustningskorrigering vald.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Ingen uppmätt förstärkarkorrigering är vald. Marknadsförda frekvensomfång räcker inte för att härleda en korrigeringskurva.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Ingen mikrofon ansluten.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Ingen modellkorrigering vald. Din lyssnings-EQ fungerar normalt.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Ingen nyare publicerad version hittades. Hämtade installationsprogram kontrolleras också.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Ingen utmatningsenhet är tillgänglig.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Ingen utmatningsenhet är ansluten.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Ingen uppspelningskälla var vald, så %1 används. Du kan ändra den under Uppspelningskälla.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Nej till alla</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Ingen — använd min egen EQ</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Otillräckliga bredbandiga referensdata.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Notrutnät</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Spelas nu: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Tal- och datumformat</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Antal equalizerband</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Hav</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Oktav</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Offline</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Offline-rendering av WAVE</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Offline-redigering — behåll aktuell uppspelning oförändrad</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Offlineredigering. Den aktuella uppspelningen behåller den senaste Studio-konfigurationen för realtid.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Offline-rendering och tysta indikatortester stöder alla kanaler.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Rundstrålande högtalare</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>På · Spelar genom %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Endast PCM16/24/32 eller float32 WAVE stöds</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Endast RIFF/WAVE med little-endian-byteordning stöds</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Endast en SoundCurrent-app startar vid inloggning. Om du aktiverar detta ersätts den andra appens startinställning. Den startar i bakgrunden när en ikon i meddelandefältet är tillgänglig.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Öppna</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Öppna Studio-inställningar</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Öppna VB-Audios kontrollpanel för kabelfördröjning och intern samplingsfrekvens. Ändringar medan ljudet körs kan avbryta uppspelningen.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Öppna VB-CABLE-kontrollpanelen</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Öppna en sparad fullständig inställning (.scall) för Studio och EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Öppna alla</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Öppna ljudström</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Öppna den virtuella kabelns insamlingsström</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Öppna den virtuella kabelns inspelningsslutpunkt</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Öppna slutpunkt</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Öppna slutpunktens volymgränssnitt</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Öppna mikrofonens läsgränssnitt</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Öppna versionshämtningar</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Öppna högtalarslutpunkt</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Öppna högtalarnas uppspelningsström</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Öppna testljudets skrivgränssnitt</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Öppna den uppskattade responsen och korrigeringen i redigeraren. Inget sparas eller tillämpas ännu.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Öppna uppdateringsmapp</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Öppnar installationen av %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Orange</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Utomhushögtalare</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Utdata finns redan; välj ett nytt filnamn</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Utmatningsenhet</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Utmatningsenheten är inte längre tillgänglig</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Utdata överskrider RIFF/WAVE-gränsen på 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Utgångsförstärkning</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Utgången har inga volymkanaler</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Utdata, buffring, utseende, språk, start och uppdateringar</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Total utgång</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Ljusblå</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Ljusgrön</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Palett</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Panelhögtalare</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Papper</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Föräldrakatalog</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Klistra in</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Topp</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Topp före klippning: %1; klippta sampel: %2; ogiltiga sampel: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Topptak</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Håll toppvärde</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Toppmarkörer</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Klockfilter</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Klockfilter</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Fosfor</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Piano</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Rosa</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Rosa brus</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>PipeWire-strömmar i realtid stöder högst 64 kanaler; använd offlinerendering för större kanallayouter</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>PipeWire-strömmen misslyckades</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Spela svagt testljud och förhandsgranska föreslagna ändringar i uppspelnings-EQ</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Uppspelning</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Uppspelningsmonitor</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Uppspelningskälla</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Enhet för uppspelningskälla</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Spelar en logaritmisk svepning från 20 Hz till 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Spelar brunt brus i cirka %1 sekunder</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Spelar rosa brus i cirka %1 sekunder</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Spelar svagt testljud. Stoppa om det är obehagligt.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Spelar vitt brus i cirka %1 sekunder</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Anslut din mikrofon för att välja en mikrofonprofil</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Plommon</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>Podd</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>Pop</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>Portabel PA-högtalare</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Utgångsförstärkning</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Utgångsförstärkning efter equalizern</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Utgångsförstärkningen måste vara ändlig och ligga mellan -84 och +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Utgångsförstärkningens värde i decibel</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Närvaro</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Närvarofrekvens</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Förinställningens namn:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Förhindra ändringar av förinställningar, EQ-band, utgångsförstärkning och balans</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Förhandslyssna</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Förhandslyssning är tillfällig. När redigeraren stängs återställs föregående korrigering.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Profildetaljer</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Profilen överskrider gränsen på 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Profilbiblioteket överstiger 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Profilens metadata är för långa.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profilen måste vara läsbar och mindre än 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profiler tillämpas direkt när de väljs.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profiler behöver 1–32 korrigeringsfilter.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Publicerade mätkällor: &lt;a href="https://www.spinorama.org/"&gt;Högtalarmätningar / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton-kalibrering efter serienummer&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP-kalibrering efter serienummer&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann-mikrofongrafer&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020-frekvensgång&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Förstärkarmätningar&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Publicerade profiler behöver en HTTPS-mätkälla.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Publicerade versioner kunde inte kontrolleras. Använd Öppna versionshämtningar; hämtade installationsprogram hittas fortfarande lokalt.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Publicerad frekvensgång och redigerbara korrigeringskurvor</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Publicerad uppdatering %1 är tillgänglig. Öppna versionshämtningar, installera över denna version och öppna igen.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Den publicerade uppdateringen %1 är tillgänglig. Använd Installera uppdatering för att hämta, kontrollera och installera den.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Slagkraftig bas</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Lila</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Svagt logaritmiskt frekvenssvep</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Avsluta</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Avsluta %1 innan du avinstallerar appen.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Avsluta %1 före uppdateringen. Appen fortsätter att köras när fönstret stängs. Ingen avinstallation behövs.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Avsluta SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Avsluta alla SoundCurrent-appar som körs innan du ändrar den delade drivrutinen. När en app avinstalleras behålls drivrutinen om den andra appen fortfarande använder den.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Avsluta alla equalizerprogram som körs före drivrutinsinstallationen. När den sista SoundCurrent-appen tas bort erbjuder dess avinstallationsprogram att ta bort VB-CABLE. Annan programvara kan också behöva kabeln. Extra A/B-kablar ingår inte.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Avsluta appen</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Avsluta SoundCurrent-appar som körs och vänta tills ljudåterställningen är klar innan du ändrar den delade ljuddrivrutinen.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Avsluta följande innan du ändrar VB-CABLE: %1.</translation>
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
      <translation>Läsa ljudslutpunkt</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Läsa ljudslutpunktens ID</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Läsa ljudslutpunktens namn</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Läsa ljudslutpunktens egenskaper</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Läsa den virtuella kabelns ljud</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Hämta den virtuella kabelns insamlingsgränssnitt</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Läsa den virtuella kabelns kanallayout</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Läsa den virtuella kabelns paketstorlek</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Läsa den virtuella kabelns högtalarmask</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Läsa standardutgångens ID</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Läsa standardutgångens slutpunkt</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Läsa mikrofonens mixformat</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Läsa mikrofonens paketstorlek</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Läsa mikrofonens sampel</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Läsa storleken på den virtuella kabelns nästa paket</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Läsa nästa mikrofonpaket</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Läsa utgångsbuffertens fyllnadsnivå</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Läsa utgångsnivå</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Läsa utgångens tystningsstatus</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Läsa högtalarnivå</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Läsa högtalarnas mixformat</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Läsa högtalarnas tystningsstatus</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Hämta högtalarnas uppspelningsgränssnitt</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Läsa högtalarvolym</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Läsa antalet buffrade ljudramar för testuppspelning</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Läsa den virtuella utgångens mixformat</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Bakre vänster</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Bakre höger</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Tidigare platser</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Röd</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Gör om</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Gör om senast ångrade equalizerändringen</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Gör om den senast ångrade ändringen på den valda sidan (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Referensjämförelser omfattar ljudkällan, rummet och referensmikrofonen. De är inte en isolerad eller certifierad mikrofonmätning.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Uppdatera program</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Uppdatera enheter</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Relativa mätningar omfattar högtalarnas, rummets och mikrofonens frekvensgång. Föreslagna ändringar begränsas till 3 dB per uppmätt frekvens.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Frigöra den virtuella kabelns ljudpaket</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Frigöra mikrofonpaket</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Frigöra högtalarbuffert</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Frigöra buffert för testuppspelning</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Påminn mig när uppdateringar finns eller en omstart behövs</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Ta bort VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Ta bort punkt</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Ta bort valda</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Ta bort vald signalväg</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Ta även bort den delade VB-CABLE-drivrutinen? Andra användare, inspelningsappar eller röstverktyg kan behöva den. Bekräfta för att öppna det officiella avinstallationsprogrammet och klicka sedan på Remove Driver. Avböj för att behålla kabeln och bara avinstallera SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Byt namn</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Rendera ljudfil…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Rendering avbruten; ingen slutlig utdatafil skapades</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Rendering: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Renderat: kanaler %1 -&gt; %2, ramar %3 vid %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Renderade kanaler: %1. Klippta sampel: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Renderar…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Reparera ofullständig VB-CABLE-installation</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Återställ</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Återställ accentfärg</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Återställ alla</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Återställa alla programinställningar och avsluta? Anpassade utrustningsprofiler och sparade filer behålls. Detta kan inte ångras.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Återställ all routning</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Återställ ljudeffekter</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Återställ mikrofonton</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Återställ till rak frekvensgång</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Frekvensgångsdata (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Frekvensgången innehåller fler än 4096 punkter.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Frekvenserna måste vara stigande, med ändliga värden inom tillåtna gränser.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Frekvensgången saknar ett användbart ljudfrekvensområde.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Importera frekvensgång</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Frekvensgången måste innehålla 2–4096 uppmätta punkter.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Starta om Windows innan du använder VB-CABLE. Ljudinstallationen är klar, men drivrutinen och dess inställningar kräver en systemomstart.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Starta om Windows innan du använder equalizern eller VB-CABLE-inställningarna. Ändringar av ljuddrivrutiner kräver en systemomstart.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Starta om nu med valt språk och valda format. Ljudet avbryts kort medan appen startar om.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Återställ standardinställningar</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Återställ EQ-inställningen du ångrade (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Återställ föregående EQ-inställning (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Försök igen</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Efterklang</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Efterklangsdämpning</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Efterklangstid</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Efterklangsinställningarna ligger utanför det stödda intervallet</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Efterklangens effektandel</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Efterklangens effektandel i procent</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Efterklangens effektandel · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Granska uppskattad profil</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Rytmiskt eko</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Höger</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Testspråk med höger-till-vänster-riktning</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Rumsklang</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Ros</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Ruttens förstärkning måste vara mellan -120 och +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Routningar till vald utgångskanal</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Salvia</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Sand</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Spara</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Spara alla</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Spara EQ-förinställning</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Spara Studio-konfiguration</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Spara alla som…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Spara som</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Spara kopia</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Spara bild</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Spara ändrad profil?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Spara förinställning</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Spara profil</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Spara profil för systemets frekvensgång</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Spara ditt arbete och avsluta appen som körs innan du fortsätter. Appen fortsätter att köras i bakgrunden när dess fönster stängs.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Förinställningen ”%1” sparades.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Rullningshastighet</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Sök efter tillverkare, familj, modell eller mätförhållanden</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Andra virtuella kabeln för mikrofon-EQ</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Välj ett filter att uppdatera eller ta bort filter innan du lägger till fler</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Markera allt</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Välj band %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Välj en till åtta kända komponentresponser.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Välj detta band för att redigera frekvens, förstärkning och Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Den valda ljudenheten är inte tillgänglig</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Valt band</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Filter-Q för valt band</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frekvens för valt band</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Förstärkning för valt band</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Vald kanal</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>EQ-filter för vald kanal</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Den valda utgångsenheten är inte längre tillgänglig</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Den valda utgången kopplades ur. Växlade till automatisk utgång.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>De valda högtalarna är frånkopplade</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Separata tysta toner</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Ställa in full högtalarnivå för equalizern</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Ställa in utgångsnivå</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Ställa in utgångens tystningsstatus</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Ställ in routning</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Konfigurera %1 för %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Konfigurerar den delade %1-drivrutinen...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Inställningar</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Inställningar &amp;&amp; kalibrering</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Inställningarna återställdes.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Konfigurationen kan inte läsas eller är större än 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Installationsprogrammet kunde inte kontrollera drivrutinen. Du kan försöka igen med %1 i appen eller Start-menyn.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Installationsprogrammet öppnar VB-Audios signerade installationsprogram. Klicka på Install Driver och starta sedan om Windows innan du använder equalizern eller VB-CABLE-inställningarna.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Gemensam EQ och kanal-EQ överskrider 96 filter; ta bort några kanalfilter</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Borttagningen av den delade ljuddrivrutinen slutfördes inte. Den här appen behölls så att du kan försöka igen. Avsluta alla SoundCurrent-appar som körs och försök sedan avinstallera igen.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Genväg</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Kortare intervall uppdaterar nivåerna oftare och använder mer CPU; ljudleveransen kan begränsa den faktiska uppdateringstakten</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Visa EQ-responskurva</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Visa en fallande linje som håller kvar toppnivån för varje frekvensnivå</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Visa avancerade reglage</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Visa ackord</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Visa ändringsdatum</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Visa tidigare kommandon</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Visa dolda filer</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Visa fler kommandon</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Visa vad som spelas</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Visa toppmarkörer på frekvensnivåerna</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Visa svaga toner</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Visa endast sparade anpassade profiler.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Visa storlek</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Visa typ</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Vänster sida</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Höger sida</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Sidorad</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Storlek</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Bestämma insamlingsbuffertens storlek</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Bestämma utgångsbuffertens storlek</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Bestämma testuppspelningsbuffertens storlek</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Himmel</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Slapback-eko</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Skiffer</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Små högtalare</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Litet rum</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Mindre buffertar minskar fördröjningen men kan orsaka knaster. Automatiskt behåller Linux standardvärden och begär 40 ms i Windows. Enheter kan justera begäran. Tillämpa startar kort om aktivt ljud.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Mjuk diskant</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Ljudförbättringar</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio finns redan. Om drivrutinsinstallationen förblir aktiverad registrerar installationsprogrammet denna app och håller den delade drivrutinen tillgänglig för den andra SoundCurrent-appen.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio är redo. Öppna appen och välj dina högtalare eller hörlurar.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio tillhandahåller en egen mikrofonroutning när det är installerat. Med VB-CABLE kräver samtidig mikrofon- och högtalar-EQ en separat installerad andra kabel (A eller B). Välj den kabeln i inspelningsappar. Automatiskt läge föredrar SoundCurrent-routningen när den är tillgänglig.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio leder uppspelningen genom appen. Välj dina fysiska högtalare eller hörlurar i appen. Deras hårdvarudrivrutiner bevaras.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ bearbetar redan uppspelningen. Avsluta det innan du aktiverar SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>SoundCurrent Studio offlinerenderare (ingen ljudenhet krävs)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Fullständig SoundCurrent-konfiguration (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent behöver en virtuell ljudslutpunkt för att styra din uppspelning och installerar ingen själv. Installera en virtuell ljuddrivrutin från tillverkarens webbplats och starta sedan om Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>SoundCurrent-mätning med svep eller toner; relativt medianen; mikrofon-EQ förbikopplad. Uppspelnings-EQ kan ingå.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Ljudlimpa</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Källa</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Källa: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Högtalare</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Högtalar- &amp;&amp; rumskalibrering</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Kontroll av högtalare + rum</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Högtalar- och rumsmätning</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Högtalarfiltret ligger utanför de försiktigt satta gränserna</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Högtalartillverkare</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Högtalarkanalmasken stämmer inte med antalet kanaler</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profil för högtalarmodell</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Högtalarprofilens detaljer</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Högtalarprofilens resurs saknas</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Högtalartyp</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Modellkorrigering för högtalare/förstärkare</translation>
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
      <translation>Spinorama AutoEQ: korrigeringsförstärkningen begränsas till %1 och Q till %2. Förstärkningar under %3 utelämnas. Din lyssningsförinställning läggs till separat.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Starta den virtuella kabelns ljudinsamling</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Starta mikrofoninspelning</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Börja tyst. Höj bara om mikrofonen inte kan uppfatta tonerna.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Starta högtalarutgång</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Starta uppspelning av testljud</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Starta när jag loggar in</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Autostart</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Stål</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Minska värdet</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Öka värdet</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Stereobredd</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Sten</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Stoppa mikrofonkalibreringen innan du byter ljuddrivrutin.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Stoppa toner</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Antal Studio-kanaler</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Utgångsnivåer för Studio-kanaler</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Studio-kanaler &amp;&amp; effekter</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Studio-effektförinställning</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Studio-profilen innehåller ett ogiltigt booleskt fält</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Studio-profilen innehåller ett ogiltigt numeriskt fält</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Vald Studio-kanal</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Studio-inställningarna är klara. Aktivera uppspelningen på fliken Equalizer.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Studio-konfiguration (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Studio-konfigurationen har lästs in för offlinegranskning. Avmarkera offlineredigering för att använda den i realtid.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Studio-konfigurationen sparades.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Subtrahera kända uppmätta responser från kedjans respons och granska den uppskattade korrigeringen.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Föreslagen EQ har tillämpats. Använd Spara förinställning för att behålla den.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Föreslagna ändringar av uppspelnings-EQ</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Surroundhögtalare</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Systemets accentfärg</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Profilredigeraren för systemets frekvensgång har öppnats. Sparade profiler finns i utrustningsbiblioteket.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Systemvolym</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>TV-dialog</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Effekternas utklingningstid måste vara mellan 0 och 30 sekunder</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Blågrön</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Testa kanalmätarna med en tyst genererad signal</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Testnivå</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Testnivån ligger utanför det tillåtna området</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Testläge</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Platsen ligger för nära ett befintligt band. Dra det bandet i stället.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>VB-CABLE-paketet saknas. Reparera SoundCurrent-installationen.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Ljudprocessorn stoppades oväntat.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Hjälpen för kontroll av ljudberedskap saknas. Reparera SoundCurrent-installationen.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Det anpassade biblioteket rymmer upp till 256 profiler.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Det hämtade installationsprogrammet ändrades efter att det kontrollerats. Ingenting installerades.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Det hämtade installationsprogrammet stämmer inte med versionens publicerade kontrollsumma och togs bort. Ingenting installerades.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Det hämtade installationsprogrammet har en ogiltig digital signatur och togs bort. Ingenting installerades.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Drivrutinshanteraren är inte signerad. Installera en signerad version av SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Drivrutinspaketet är ofullständigt eller Windows kan inte verifiera dess signatur.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Equalizern har redan flest möjliga band (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Den ofullständiga VB-CABLE-installationen togs bort. Starta om Windows, öppna %1 igen, klicka på Install Driver och starta sedan om ännu en gång.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Installationsprogrammet kunde inte startas. Öppna uppdateringsmappen och kör det när du har avslutat.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Installationshjälpen som bevarar ljudroutningen saknas.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Den delade drivrutinshanteraren saknas. Reparera appinstallationen.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Uppdateringen kunde inte sparas i uppdateringsmappen. Ingenting installerades.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Uppdateringen kunde inte kontrolleras eftersom den publicerade kontrollsumman saknas. Ingenting installerades.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Hämtningen av uppdateringen slutfördes inte. Ingenting installerades.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Uppdateringssvaret var ogiltigt. Inget installationsprogram öppnades.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Versionssignaturen för uppdateringen saknas eller är ogiltig. Ingenting installerades.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Tema</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Temats standard</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Denna Studio-konfiguration har fler kanaler än utgångsenheten. Använd offlineredigering eller välj en kompatibel enhet.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Detta importerar uppmätt FREKVENSGÅNG, inte redan inverterade EQ-förstärkningar. Bekräfta utrustningstypen. Absolut ljudtrycksnivå behöver normaliseras före import.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Detta är en uppskattad restrespons, inte en certifierad utrustningsmätning. Okända effekter av rum, mikrofon, kläder, placering eller gränssnitt finns kvar. Publicerade kurvor kanske inte motsvarar din uppställning. Korrigera inte djupa utsläckningar eller omätta frekvenser.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Denna profil har ändrats. Spara en anpassad kopia innan du lämnar den?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Tidsgränsen överskreds under väntan på equalizerns sink: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>För lite testljud nådde mikrofonen. Flytta den närmare eller höj testnivån något.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>För många filter på en Studio-kanal</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>För många Studio-ljudanslutningar</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>PA-högtalare för turnéer</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Transientmarkörer</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Översättningstäckning: %1 av %2 meddelanden. Saknade översättningar visas på engelska. Språkpaketen är overifierade och väntar på granskning av modersmålstalare.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Diskantdetaljer</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Nivåjustering</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Nivåjustering · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Avkortad WAVE-fil</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Avkortat datablockhuvud</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Avkortad utökningsbar WAVE-formatstruktur</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Stämapparat</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Stäng av equalizern</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Slå på equalizern</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Omvandla uppmätt frekvensgång till en korrigeringskurva.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Slå på equalizern eller mikrofonens EQ före förhandslyssning.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Stäng av uppspelningen innan du tillämpar en ny kanallayout för realtidsbearbetning</translation>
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
      <translation>Oklassificerad utrustning</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Ångra</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Ångra senaste equalizerändringen</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Ångra den senaste ändringen på den valda sidan (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Avinstallera</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Okänd</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Okänt program</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Okänt alternativ: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Lås upp EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Lås upp reglagen och avsluta mätningen innan du redigerar profiler.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Slå på högtalarljudet för equalizern</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Studio-profilformatet stöds inte</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>WAVE-samplingsfrekvens eller kanalantal stöds inte</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Antalet kabelkanaler stöds inte</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Utrustningsprofilens schema stöds inte (förväntat: 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Utrustningsprofilens schema stöds inte (2/3/4 förväntas).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Undertyp av utökningsbart WAVE-format stöds inte</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Filtertypen stöds inte.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Mikrofonens kanallayout stöds inte</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Inspelningsformatet stöds inte</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Högtalarnas kanaluppsättning eller samplingsfrekvens stöds inte</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Samplingsformatet för högtalarmixen stöds inte</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Högtalarprofilens schema stöds inte</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Uppdatera</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Uppdatering %1 är hämtad och kontrollerad: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Uppdateringen %1 har hämtats: %2. Avsluta, installera över den befintliga appen och öppna sedan igen.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Uppdatering %1 är signerad med SoundCurrents versionsnyckel och stämmer med de publicerade kontrollsummorna.

%2 avslutas och installationsprogrammet öppnas. Installera nu?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Mapp för hämtade uppdateringar</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Uppdatera vald</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Användning: %1 [alternativ]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Använd ett tyst rum. Mäter högtalare, rum och mikrofon tillsammans; resultaten inkluderar mikrofonens frekvensgång.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Använd en importerad mätning av hela kedjan. Välj endast uppmätta responser för komponenter i den kedjan. Korrigeringsfilter subtraheras aldrig.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Använd systemspråk</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Använd systemets regionala inställningar</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Använd den valda profilen för den här utrustningen.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Användning utan virtuell ljuddrivrutin: välj en ledig utgång utan något anslutet, inställd på 48 kHz. Allt som ansluts till den spelar också upp det obearbetade ljudet.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Användarimporterad relativ frekvensrespons; ange mikrofonens riktning / serienummer eller högtalarens mätförhållanden före användning.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Användarskapad profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE är registrerat som drivrutin men har inga användbara ljudslutpunkter. Installationsprogrammet erbjuder reparation: ta bort drivrutinen, starta om, installera den igen och starta om en gång till.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE är redan installerat. Starta om Windows innan du använder equalizern eller VB-CABLE-inställningarna om det just installerades eller uppdaterades. Välj annars dina högtalare i SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE finns redan och återanvänds. SoundCurrent återställer din vanliga utgång när det stängs av eller när du använder %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE är inte installerat. Öppna "%1" och starta om Windows innan du öppnar kabelinställningarna.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE finns inte. Starta om Windows om du uppmanades att göra det och försök med ljudinstallationen igen.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE finns fortfarande. Starta om Windows och försök avinstallera SoundCurrent igen om borttagningen begärde en omstart; slutför annars Remove Driver i det officiella installationsprogrammet.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Kontrollsumman för VB-CABLE-paketet stämmer inte. Reparera installationen.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Borttagningen av VB-CABLE slutfördes inte. Den här appen behölls så att du kan försöka igen.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE leder uppspelningen genom appen. Välj högtalare i SoundCurrent. VB-CABLE är programvara från VB-Audio som stöds av donationer: https://vb-cable.com — donationer är välkomna.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>VB-CABLE-inställningar</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>VB-CABLE-inställningarna kunde inte öppnas. Starta om Windows om drivrutinen just installerades eller uppdaterades och försök igen.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>VB-CABLE-installationen är klar. Starta om Windows nu innan du använder equalizern eller VB-CABLE-inställningarna. Dina tidigare standardljudenheter behölls där de fortfarande var tillgängliga.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Installationen av VB-CABLE kräver att Windows startas om. Starta om innan du använder equalizern eller öppnar inställningarna för VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>VB-CABLE-installationen avbröts eller slutfördes inte (kod %1). SoundCurrent finns kvar installerat så att du kan försöka igen.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE saknar fortfarande användbara uppspelnings- eller inspelningsenheter. Slutför Remove Driver i det officiella installationsprogrammet, starta om Windows och öppna %1 igen för att installera om drivrutinen. CABLE Input och CABLE Output måste vara aktiverade i Windows ljudinställningar.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Volymkonfigurationen för VB-CABLE är ofullständig (kod %1). SoundCurrent förblir installerat. Öppna ljuddrivrutinens inställningar med administratörsgodkännande och starta sedan om Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE behölls eftersom den andra SoundCurrent-appen är installerad. Ta bort det med den sista appen om ingen annan programvara behöver det.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vektorskop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Vy</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Viola</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Violin</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Den virtuella utgången kräver en kanaluppsättning som stöds med 48 kHz i flyttalsformat</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Sångfokus</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Röst</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>WAVE-ljud (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>WAVE-utdata överskrider sin deklarerade längd</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Väntar på en mikrofon.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Varm</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Varm hall</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Värme</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Vågform</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Dit Windows skickar ljud för bearbetning: SoundCurrent Audio eller en annan virtuell ljuddrivrutin. Den måste använda 48 kHz och döljs i utgångslistan medan den är vald.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Vitt brus</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Hela lyssningssystemet</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Bredd</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM för Windows-ljud är inte tillgängligt</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows kunde inte verifiera signaturen för VB-Audios körbara fil.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows har en drivrutinspost för VB-CABLE men inga användbara slutpunkter för kabeln. Kontrollera först att CABLE Input och CABLE Output är aktiverade i Windows ljudinställningar. För att installera om: klicka på Remove Driver i det officiella installationsprogrammet som öppnas härnäst, starta om Windows, öppna sedan %1 i appen igen och klicka på Install Driver. Starta om en gång till innan du spelar upp ljud via SoundCurrent. Om den här delade kabeln tas bort påverkas andra appar som använder den.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows har en drivrutinspost för VB-CABLE, men uppspelnings- eller inspelningsslutpunkten är inte tillgänglig. Öppna %1 för reparation om du redan har startat om. Aktivera CABLE Input och CABLE Output i Windows ljudinställningar om de är inaktiverade.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows begär administratörens godkännande för den signerade drivrutinshanteraren. Installationsprogrammet meddelar om en omstart krävs.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Vin</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Skriva till högtalarbufferten</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Skriva testljud för uppspelning</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Fel antal fält avgränsade med kolon</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Ja</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Ja till alla</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Noll stänger av varje effekt. Dessa lyssningseffekter påverkar högtalaruppspelning, inte mikrofonkorrigering.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>lägg till 0-30 sekunder för effekternas utklingning</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>förbigå EQ, effekter, förstärkning och tystning</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>inaktivera automatisk EQ-nivåmarginal</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>explicit matrisförstärkning; varje rutt tar bort standardrutterna</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>gränssnittsspråk; språk som inte stöds använder engelska</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>valfritt högpassfilter för kanalen</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>valfritt lågpassfilter för kanalen (t.ex. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>nivåjustering för utkanalen, -60 till +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>total förstärkning efter bearbetning, -84 till +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>peaking-EQ för en utkanal; upprepa vid behov</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>andel effektsignal 0-1 (aktiverar delay)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>andel effektsignal 0-1 (aktiverar reverb)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>