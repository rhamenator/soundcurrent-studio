<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="nn" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (valt no)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (opphavleg modell; ikkje SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (gjenoppretta val)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [eigendefinert]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> og </translation>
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
      <translation> · ingen USB-mikrofon registrert</translation>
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

Tekniske detaljar:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Fann ikkje mappa.
Kontroller at du har oppgjeve rett mappenamn.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Fann ikkje fila.
Kontroller at du har oppgjeve rett filnamn.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Appen held seg open; innstillingane dine er tekne vare på.</translation>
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
Importere til biblioteket ditt?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: målt %2%3 dB; føreslått %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: signal %2, bakgrunn %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: for lågt til å måle</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 finst frå før.
Vil du byta ho ut?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 fråkopla. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Operasjonen mislukkast: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 køyrer alt, eller instanslåsen er utilgjengeleg</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 køyrer. Avslutt det før du bruker SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Oppsettet av %1 vart ikkje fullført. Sjølve %2 er installert. Bruk %3 i Start-menyen for å prøve på nytt; sjå oppsettdetaljane for årsaka.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Oppsettet av %1 vart ikkje fullført. Prøv på nytt via snarvegen i Start-menyen.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>«%1» er skriveverna.
Vil du likevel sletta ho?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 sekund (standard: 1.5)</translation>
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
      <translation>1-256 utkanalar (standard: tal på innkanalar)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 kanalar</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Ein komponent kan ikkje trekkjast frå to gonger eller frå seg sjølv.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Ein målt kjederespons er påkravd; korreksjonsfilter kan ikkje trekkjast frå.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Ein målt komponentrespons er påkravd; korreksjonsfilter kan ikkje trekkjast frå.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Ei privat køyretidsmappe for brukaren er påkravd</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Avbryt</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Uthevingsfarge</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akustisk</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Aktiv / passiv / ukjend</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Legg til ein JSON-profil i det lagra biblioteket.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Legg til filter</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Legg til punkt</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Juster utgangen frå -60 til +12 dB etter EQ. Høgare forsterking kan føre til klipping.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Juster dette frekvensbandet rundt den naturlege røysteprofilen</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Justerbar equalizer for heile systemet med PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Avansert</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Avanserte kontrollar for lydforbetring</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Luft</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Alle merke</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Alt utstyr</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Alle familiar</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Alle filer (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Alle produsentar</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Alle høgtalartypar</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Alle undertypar</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Tillat ein fysisk utgang som avspelingskjelde</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Fjern også VB-CABLE (brukar det offisielle fjerningsverktøyet; omstart trengst)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Rav</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Forsterkardetaljar</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Forsterkar</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Forsterkar / receiver</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profil for forsterkarmodell</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Detaljar om forsterkarprofil</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Forsterkarprofilar krev elektriske målingar med kjend høgtalarlast, inngang og toneinnstillingar. Importer ei målt korreksjonsfil; ingen forsterkarkurver vert utleidde frå marknadsføringsspesifikasjonar.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitude</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Ei appoppdatering er installert. Bruk Avslutt og opne att for å laste henne; lukking av dette vindauget lèt den gamle versjonen halde fram med å køyre.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analyse &amp;&amp; kalibrering</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Samplingsfrekvens for analyse</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Ein annan SoundCurrent Studio-sink køyrer alt</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Ein annan SoundCurrent-app eller eit lyddrivaroppsett køyrer. Avslutt det før du opnar denne appen.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Ein annan SoundCurrent-equalizer køyrer. Avslutt EQ eller Studio før du opnar den andre appen.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Eit anna SoundCurrent-mikrofonfilter køyrer</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Ei anna equalizerruting finst: %1. Avslutt henne før du brukar SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Utsjånad</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Programmikser</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Programstraumar er ikkje tilgjengelege. PulseAudio-kompatibilitetstenesta til PipeWire og pactl er påkravde.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Programstraumar på gjeldande utdataeining. Desse kontrollane endrar volumet for kvart program i operativsystemet.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Appoppdatering</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Appoppdateringar</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Brukt</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Bruk</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Bruke forsterkarkorreksjon?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Bruk endringane</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Bruk berre dersom desse tilhøva stemmer med systemet ditt.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Bruk profil</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Bruk innstillingane</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Bruk føreslått EQ</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Er du sikker på at du vil sletta «%1»?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Piltastar justerer valt punkt; Delete fjernar det.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Lydbrua starta ikkje</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Lydbufring</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Lyddrivaroppsett</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Oppsettet av lyddrivaren er fullført. Start Windows på nytt før du brukar SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Oppsettet av lyddrivaren vart ikkje fullført: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Lydfeil: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Lydgjenopprettingshjelpar</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Hjelpeprogrammet for gjenoppretting av lydruta kunne ikkje starte. Reparer eller installer SoundCurrent på nytt.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Lydoppsett</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Lydoppsettet kunne ikkje fullførast</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Lydoppsettet mislukkast. Start Windows på nytt dersom VB-CABLE nett vart installert, og prøv att.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Lydoppsettet manglar. Reparer eller installer SoundCurrent på nytt.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Lydoppsettet køyrer. Handsaminga er sett på pause; appen held seg open.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Automatisk nivåmargin %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automatisk</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automatisk (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automatisk (følg tilkopla einingar)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automatisk (følg tilkopla mikrofonar)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Automatisk EQ-nivåmargin</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Automatisk lydruting er ikkje tilgjengeleg</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Automatisk område</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Tilpass automatisk lyden frå ein tilkopla mikrofon; klikk for å omgå mikrofon-EQ</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Gjennomsnitt</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Gjennomsnittsspekter</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Tilbake</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Bakgrunnsfarge</translation>
    </message>
    <message>
      <source>Balance</source>
      <translation>Balanse</translation>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Balanseposisjon</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Balansert</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Forsterking for band %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <translation>Band</translation>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Søylene ved sida av glidebrytarane viser estimerte nivå etter EQ. Raud tekst for toppnivå varslar om mogleg klipping.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Bassforsterking</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Bassdemping</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Bassforsterking</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Bassforsterking gir tyngd i bassen; nærvær gir detaljar i diskanten; stereobreidd utvidar stereobiletet; romklang legg til refleksjonar frå rommet; kompresjon jamnar ut nivå og løftar svakare parti under eit topptak. Dei kan auke utgangsnivået.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Bassfrekvens</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Bassgitar</translation>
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
      <translation>Bokhyllehøgtalar</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Kasselyd</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Merke</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Merke, familie og modell er påkravde (maksimalt 120 teikn kvar).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Lys</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Brun</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Brun støy</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Bla gjennom alle utstyrsprofilar / rediger</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Burgunder</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Omgå Studio-handsaming</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Kabelpakken overskrid kapasiteten til opptaksbufferen</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Opptaksendepunktet til den virtuelle kabelen støttar ikkje 48 kHz stereolyd i flyttalsformat i delt modus</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Testsignal for kalibrering</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Nivå for kalibreringstonar</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Kalibrering fungerer med grafvisingane. Vel ei anna vising enn Stemmeapparat.</translation>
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
      <translation>Kan ikkje få tilgang til den delte SoundCurrent-øktlåsen.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Kan ikkje kople til PipeWire-straumar</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Kan ikkje opprette PipeWire-lykkje</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Kan ikkje opprette PipeWire-straumar</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Kan ikkje opprette mappe for forsterkarprofilar.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Kan ikkje opprette WAVE-utdatafila</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Kan ikkje opprette mellombels utgangsmappe</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Kan ikkje opprette profilmappe.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Kan ikkje opprette den delte SoundCurrent-øktlåsen.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Kan ikkje opprette mappa for brukarinnstillingar</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Kan ikkje fullføre kontrollen av køyrande equalizerar; SoundCurrent vil ikkje aktivere handsaming.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Kan ikkje fullføre lagring av forsterkarprofil.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Kan ikkje fullføre lagring av profilbibliotek.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Kan ikkje fullføre lagring av oppsett.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Kan ikkje kontrollere køyrande equalizerar; SoundCurrent vil ikkje aktivere handsaming.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Kan ikkje opne WAVE-inndatafila</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Den mellombelse utdatamappa kan ikkje vernast</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Utdata kan ikkje publiserast: %1; vel eit nytt namn på eit filsystem som støttar harde lenkjer</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Kan ikkje lese profilbiblioteket.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Kan ikkje lese profilen, eller fila er større enn 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Kan ikkje lese frekvensresponsen, eller fila er større enn 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Kan ikkje lagre forsterkarprofilen.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Kan ikkje lagre profilbiblioteket.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Kan ikkje lagre profilen.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Kan ikkje lagre oppsettet</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Kan ikkje gå til posisjonen for WAVE-lyddata</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Kan ikkje starte måling: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Opptak i byte: %1, støy i byte: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Ta opp referanse</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Cello</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Midten</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Senter</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Senterhøgtalar</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Endring av standard lydendepunkt</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Byt til detaljert vising</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Byt til listevising</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Endringar blir tekne i bruk med ein gong</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Endringar tek til å gjelde med ein gong. Mørk er den opphavlege utsjånaden til SoundCurrent. Følg systemet byter mellom Mørk og Lys etter systeminnstillinga og brukar Høg kontrast når det er slått på. Kva aksentfarge som helst kan brukast med kva tema som helst, og blir justert ved behov slik at teksten held seg lesbar.</translation>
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
      <translation>Talet på kanalkonfigurasjonar samsvarar ikkje med motoren</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Kanalforsterking i steg på ein halv dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Kanalindeksar startar på 1 og må vise til eksisterande kanalar</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Kanalindeksar startar på 1. Eksisterande utdatafiler blir aldri overskrivne.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Kanalmålarar</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Kanalmikser</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanalar</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Kanalar og ruting</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Sjå etter oppdateringar</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Kontrollerer %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Ser etter publiserte oppdateringar…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Kontrollerer publiserte utgåver og nedlasta installasjonsprogram. Ingen oppdateringar vert installerte automatisk.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Vel</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Vel eit namn som ikkje høyrer til ei innebygd førehandsinnstilling.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Vel ei avspelingskjelde</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Vel nøyaktig éi handling for lydoppsett.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Vel oppdateringsmappe…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Kromatisk</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Datablokka går utanfor RIFF-grensene</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Kinohøgtalar</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Klårleik</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Klassisk</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Klår røyst</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Fjern importerte utstyrskorreksjonar</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Klikk for å slå equalizeren på eller av</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Fare for klipping · estimert toppnivå %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Lukk</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Lukk dialogen; behald korreksjonen som er teken i bruk.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Søylehøgtalar</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Samla respons frå høgtalarar/forsterkar/mikrofon/rom; ikkje ei isolert måling av ei eining. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Kompresjon</translation>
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
      <translation>Kompressorterskel</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Tilhøve</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Kople til ein utgang og ein mikrofon før måling.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Kople til lyd</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Høgtalar med konstant strålebreidd</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Kopier</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Korreksjons-EQ</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Korreksjonsfilter:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Korreksjonsprofil (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Kunne ikkje tildele minne til effekttilstanden</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Kunne ikkje lukke WAVE-utdatafila</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Kunne ikkje opprette ei privat testmappe</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Kunne ikkje opprette konfigurasjonsmappe for mikrofon</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Kunne ikkje opprette mappe for førehandsinnstillingar.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Kunne ikkje opprette eit stille frekvenssveip</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Kunne ikkje opprette testtone</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Kunne ikkje opprette den lokale aktiveringssocketen for %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Klarte ikkje sletta mappa.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Kunne ikkje fullføre lagring av førehandsinnstillinga.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Kunne ikkje tømme WAVE-utdatabufferen</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Kunne ikkje initialisere COM for Windows-lyd</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Kunne ikkje opne testbølgjeforma</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Kunne ikkje spele av stille testlyd</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Kunne ikkje spele av testlyd gjennom den valde utgangen</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Kunne ikkje lese utgangsvolumet</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Kunne ikkje køyre %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Kunne ikkje lagre førehandsinnstillinga.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Kunne ikkje starte lydoppsettet: %1. Appen held seg open.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Kunne ikkje starte mikrofonopptak</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Kunne ikkje starte mikrofonfilter</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Kunne ikkje starte tryggleikskontrollen for utgangsvolum</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Klarte ikkje å starte avspelingsovervaking</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Kunne ikkje starte målinga.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Kunne ikkje oppdatere oppstartsinnstillingane.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Kunne ikkje skrive WAVE-lyddata</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Kunne ikkje skrive WAVE-filhovudet</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Kunne ikkje skrive frekvenssveip</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Kunne ikkje skrive mikrofonkonfigurasjon</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Kunne ikkje skrive testtone</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Teljing av lydendepunkt</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Lag ei ny mappe</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Opprett ein ny korreksjonsprofil.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Opprett mikrofonprofil</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Lag ny mappe</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Opprett profil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Gjeldande EQ er teken vare på.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Eigendefinert</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Eigendefinert uthevingsfarge som #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Eigendefinert bakgrunn</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Eigendefinert bakgrunnsfarge, som #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Eigendefinert farge</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Tilpassa kopi av %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Klipp ut</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Demping</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dans</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Mørk</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Sist endra</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Avklingingstid</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Djup bass</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Forseinking / ekko</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Forseinkingsinnstillingane er utanfor det støtta området</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Forseinkingstid</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Effektdel for forseinking</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Effektdel for forseinking i prosent</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Effektdel for forseinking · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Slett</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Slett denne lagra eigendefinerte profilen.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Denim</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Avleiingsmetadata overstig 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Avleiingsmetadata krev ein estimert profil.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Detaljert vising</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Mapper</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Mappe:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Slå av mikrofontilgang</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Forkast</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Øvre visingsgrense</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Visingsfølsemd</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Doner</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Dobbeltklikk på ein tom stad i grafen for å leggje til eit band der.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Lastar ned oppdatering %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Lastar ned oppdatering %1… %2 %</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Lastar ned installasjonsprogrammet frå GitHub-utgivinga til appen, kontrollerer signaturen til utgivinga og SHA-256-kontrollsummane, og spør før installering.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Dra punkta på kurva eller juster det valde bandet nedanfor.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Dra punkt for å forme korreksjonen. Dobbeltklikk for å leggje til eit punkt.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Fullføring av testavspeling</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Teikna korreksjonar er lytteinnstillingar, ikkje målingar av utstyret.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Stasjon</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Drivaroppsettet mislukkast (kode %1). Ingen tryggleiksinnstillingar i Windows vart endra.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Uhandsama</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Duplisert Studio-lydsamband</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Skumring</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Ekko og rom</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Rediger / lagre kopi</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Rediger ein kopi; lat originalen vere uendra.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Effektførehandsinnstilling</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Effekthale</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Effektar</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Effektane overskrid budsjettet på 128 MiB for tilstandsminnet til førehandslyttinga</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektronisk</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Lydforbetringar utanfor dei støtta områda</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Opplisting av lydeiningar</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Opplisting av endepunkt</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <translation>Equalizer</translation>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Equalizer- og konfigurasjonssider</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Konflikt mellom equalizerar</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Equalizerkurve. Vel eit punkt eller dra det for å justere frekvens og forsterking.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Equalizeren er av. Windows valde den fysiske utgangen direkte.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Equalizeren er av. Lyden brukar den vanlege utgangen sin.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Equalizeren køyrer framleis. Bruk systemstatusikonet for å opne att eller avslutte.</translation>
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
      <translation>Utstyrsmerke</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Utstyrsfamilie</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Utstyrstypen må vere høgtalar, mikrofon eller forsterkar.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Utstyrsprofil (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Redigering av utstyrsprofil</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Utstyrsprofilar (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Utstyrsprofilar etter merke, familie og modell</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Utstyrsprofilar — merke / familie / modell</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Utstyrsressurs manglar.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Undertype for utstyr</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Utstyrstype</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Estimer profil</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Estimert utgangsnivå nær band %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Estimert utgang nær %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Estimert utgangstopp og fare for klipping</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Estimert samla utgangsnivå</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Estimert samla utgangstopp: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Estimert toppnivå %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Estimert toppnivå: EQ av</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Estimert toppnivå: ventar på lyd</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Estimert nivå etter EQ nær denne frekvensen</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Estimert utgangstopp etter EQ, inkludert etterforsterking og balanse</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Estimert profil</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Skjema 4 krev status som estimert profil.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Estimerte profilar krev avleiingsmetadata.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Estimerte profilar krev metode og avgrensingar.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Estimert respons overskrid støtta område.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>For mange RIFF-datablokker</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Avslutt SoundCurrent Studio og gjenopprett vanleg lyd</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Utvida testspråk</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Ekspansjon / kompresjon</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Venta ein JSON-utstyrsprofil. Importer frekvensresponstekst med knappen for import av frekvensrespons.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Venta frekvens i Hz og relativ målt frekvensrespons i dB på kvar datalinje.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Eksporter</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Eksporter JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Eksporter profil</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Eksporter den valde profilen til ei JSON-fil.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>FFT-storleik</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Fotsteg i FPS-spel</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Familie</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Tilbakekopling</translation>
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
      <translation>Kvalitetsfaktor Q for filteret</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Filtertype</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Filterverdiane må vere tal.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Filtra overskrid grensene for frekvens, forsterking eller Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Finn mappe</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <translation>Flat</translation>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Golvståande høgtalar</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Mappe</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Følg systemet</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Skog</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Fram</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Rammer: %1 · FFT: %2 ms · Oppløysing: %3 · Vindauge: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Frys visinga</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frekvens</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frekvens Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Frekvensskala</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Forbetringar for fremre V/H-kanalar (mono er støtta); andre kanalar held på sine eigne Studio-effektar. Null omgår kvar forbetring.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Framme til venstre</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Framme til høgre</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <translation>Forsterking</translation>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Forsterking / polaritet</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Forsterking dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Spel</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Gå tilbake</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Gå fram</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Gå til foreldermappa</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Gull</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafitt</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Grå</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Grøn</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Rutenett</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Gitar</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Hovudtelefonar</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Lyng</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Hjelp</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Gøym avanserte kontrollar</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Høg kontrast</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Høgpassfilter</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Hyllefilter for høge frekvensar</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Shelvingfilter for diskant</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Historikklengd</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Kor mange desibel grafen viser under overkanten. Auk verdien for å sjå støygolvet. Ctrl+musehjul på grafen endrar han òg.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Eg forstår at ukjende påverknader frå rom, mikrofon, klede og plassering vert verande i estimatet.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Is</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ignorer</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importer</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Importer JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Importer, opprett og rediger utstyrsprofilar</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importer utstyrsprofil</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importer målt forsterkarkorreksjon</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importer målt profil</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Importere profil?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importer relativ målt frekvensrespons</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importer frekvensresponstekst</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Importert %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Vegginnbygd høgtalar</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Ta med førehandsutgåver</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Ufullstendige WAVE-utdata</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Initialisering av lydopptak</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Initialisering av mikrofonopptak</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Initialisering av høgtalarutgang</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Initialisering av testavspeling</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>WAVE-inngangsfil</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Inngangskanal</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Inngangsforsterking</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Inngangen har fleire kanalar enn Studio-oppsettet; vel eit tilsvarande eller større oppsett</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Inndatafila er for kort for RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Inndata: PCM16/24/32 eller float32 RIFF/WAVE. Utdata: float32 i utvidbart WAVE-format.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Installer SoundCurrent Audio via oppsettet av lyddrivaren, og opne deretter appen på nytt for å aktivere lydruta til mikrofonen.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Installer VB-CABLE dersom det manglar (administratorgodkjenning)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Installer nye pakkar over denne versjonen — avinstallering er ikkje naudsynt. Førehandsinnstillingar og profilar vert tekne vare på. Lagre arbeidet, bruk Avslutt (lukking av vindauget lèt appen køyre vidare), installer oppdateringa og opne att.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Installer eller oppdater %1. Du treng ikkje å avinstallere ein eldre versjon. Innstillingane, førehandsinnstillingane og utstyrsprofilane dine blir tekne vare på.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Installer eller oppdater den delte SoundCurrent Audio-drivaren</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Installer oppdatering</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Installert versjon: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrument</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Grensesnittspråk</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Ugyldig EQ-band</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Ugyldig RIFF-storleik</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Ugyldig tal på Studio-kanalar</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Ugyldig Studio-kanalnamn eller filterliste</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Ugyldig tal på kanalar i Studio-profilen</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Ugyldig Studio-lydsamband</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Ugyldig Studio-rutingsmatrise</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Ugyldige Studio-innstillingar</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Ugyldig WAVE-rammejustering eller bytefart</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Ugyldig WAVE-lesebuffer</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Ugyldige analyseinnstillingar. FFT-vindauget må vere høgst 250 ms, og frekvensane må liggje innanfor det innsamla lydbandet.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Ugyldig lydruting: loopback krev ei separat avspelingskjelde</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Ugyldig prosess som ber om lydoppsett.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Ugyldig kalibreringslyd</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Ugyldig kanalforsterking eller for mange EQ-band</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Ugyldig tal på parametrar for lydforbetring</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Ugyldig datatype for ein lydforbetringsparameter</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Ugyldige innstillingar for lydforbetring</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Ugyldige equalizerinnstillingar</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Ugyldig utstyrsundertype eller aktiv/passiv-type</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Ugyldig estimert utstyrstype.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Ugyldig status for estimert profil.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Ugyldig filtertype</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Ugyldig filter.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Ugyldig endeleg numerisk argument</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Ugyldig WAVE-flyttalsformat</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Ugyldig inngangsforsterking</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Ugyldig målt forsterkarprofil. Krev modell, HTTPS-målekjelde, tilhøve og 1–16 PK/LS/HS-filter innanfor grensene. Sjå profilformatet i README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Ugyldig mikrofonjustering</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Ugyldig eller usortert målt frekvensrespons.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Ugyldige eller usorterte frekvensresponsdata.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Ugyldig WAVE-utdataformat</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Ugyldig høgtalarkanalmaske for utdata</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Ugyldig handsamingsbuffer</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Ugyldig profilbibliotek.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Ugyldig svar frå pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Ugyldig frekvensresponspunkt.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Ugyldige kanalindeksar eller blandingskoeffisient</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Ugyldig talverdi i lydsambandet</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Ugyldig rutingsbuffer</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Ugyldig rutingsmatrise</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Ugyldig tal på høgtalarkorreksjonsfilter</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Ugyldig høgtalarfiltertype</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Ugyldig høgtalaridentitet</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Ugyldig miksformat for høgtalarar</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Ugyldig tal på gyldige bit</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Behald gjeldande EQ</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Den førre avspelingskjelda vart halden på.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Kjende komponentresponsar</translation>
    </message>
    <message>
      <source>L</source>
      <translation>V</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Språk og regionale innstillingar</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Stor hall</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lavendel</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Oppsett</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Venstre</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Venstre/høgre-balanse</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Oppdateringsintervall for nivåindikatorar</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Nivåoppdatering</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Biblioteket er større enn 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Lys</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limiter</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Lineær</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Lineær ruteforsterking (negativ = snu polariteten)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Henting av liste over lydendepunkt</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Oversikt over stadar og bokmerke</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Listevising</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <translation>Lytteførehandsinnstilling</translation>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
    </message>
    <message>
      <source>Live</source>
      <translation>Sanntid</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Det aktive oppsettet er ulikt det klargjorde</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Last inn førehandsinnstilling</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <translation>Lås EQ</translation>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Lås equalizerinnstillingar</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritmisk</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Leit i:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Loudness-kompensasjon</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Lågpassfilter</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Hyllefilter for låge frekvensar</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Shelvingfilter for bass</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Makeup-forsterking</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Administrer profilar</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolin</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Produsent</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Høgaste frekvens</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Maksimum på 32 forsterkarprofilar er nådd.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Maksimal stereobreidd</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Mål</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Mål med ein mikrofon korleis høgtalarane og rommet endrar lyden, og førehandsvis foreslåtte EQ-korrigeringar for avspeling.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Mål frekvensresponsen til høgtalar, rom og mikrofon</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Målt kjede</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Målt lytteposisjon</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Målt modellkorreksjon vert lagd til lytte-EQ-en. Du kan framleis leggje til bass eller justere kvart band. Har varsame forsterkingsgrenser; rom- og forsterkareffektar krev ei systemmåling.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Målt respons</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Målt respons, når han finst. Den loddrette skalaen er relative dB.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Målte responsar må overlappe minst to oktavar.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Måletilhøve er påkravde.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Måletilhøve: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Måledataa var ufullstendige.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Målinga mislukkast. Prøv eit høgare testnivå eller flytt mikrofonen nærare.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Målinga mislukkast: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Målinga er stoppa.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Måling: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Målarane viser gjeldande avspeling</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Mikrofonforsterking</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Mikrofon</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Justering av mikrofon %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Mikrofon-EQ er av.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Mikrofontilgang er slått av.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Lydbrua til mikrofonen starta ikkje</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Mikrofonopptaket stoppa under avspeling</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Mikrofonopptaket stoppa under testen</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Mikrofonfeil: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Mikrofonfilteret kom ikkje fram</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Mikrofonfilteret forsvann</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Justering av mikrofonforsterking</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Mikrofoninngangseining</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Behandlinga av mikrofonopptaket har stoppa opp</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Mikrofonopptaket klipper. Reduser mikrofonforsterkinga eller ekstra forsterking og gjenta målinga.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Mikrofonrespons</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Mikrofonruting</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Tidsavbrot ved start av mikrofonen</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Midnatt</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Lågaste frekvens</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Mynte</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Manglande RIFF-utfyllingsbyte</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Manglande alternativverdi</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Manglande eller ufullstendige WAVE-lyddata</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Manglande, dupliserte eller for store WAVE-formatmetadata</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Miks</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Miksar</translation>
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
      <translation>Mose</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Flytt mot høgre for ei breiare justering.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Flytt mot V eller H for å redusere den motsette kanalen; midten held begge på fullt nivå</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Film</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Fleire WAVE-datablokker er ikkje støtta</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Musikkmodus</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Demp</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Utstyret mitt</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Namn</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <translation>Naturleg mikrofon-EQ</translation>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Naturleg mikrofon-EQ på · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Naturleg mikrofonequalizer på eller av</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Marineblå</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Ny mappe</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Ny profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Ny rendra WAVE-fil</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Nattlytting</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Nei</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Ingen aktive lydstraumar frå program.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Ingen lydrute funnen</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Ingen importert utstyrskorreksjon er vald.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Ingen målt forsterkarkorreksjon er vald. Marknadsførte frekvensområde er ikkje tilstrekkelege til å utleie ei korreksjonskurve.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Ingen mikrofon tilkopla.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Ingen modellkorreksjon er vald. Lytte-EQ-en fungerer som vanleg.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Ingen nyare publisert utgåve funnen. Nedlasta installasjonsprogram vert òg kontrollerte.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Ingen utgangseining er tilgjengeleg.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Ingen utgangseining er tilkopla.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Inga avspelingskjelde var vald, så %1 vert brukt. Du kan endre henne under Avspelingskjelde.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Nei til alle</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Ingen — bruk min eigen EQ</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>For lite breibandsreferansedata.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Noterutenett</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Spelast no: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Tal- og datoformat</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Tal på equalizerband</translation>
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
      <translation>Fråkopla</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Offline WAVE-rendering</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Offline-redigering — hald gjeldande avspeling uendra</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Fråkopla redigering. Den gjeldande avspelinga beheld den siste Studio-konfigurasjonen for sanntid.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Offline-rendering og lydlause målartestar støttar alle kanalar.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Rundstrålande høgtalar</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>På · Spelar gjennom %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Berre PCM16/24/32 eller float32 WAVE er støtta</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Berre RIFF/WAVE med little-endian-byterekkefølgje er støtta</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Berre éin SoundCurrent-app startar ved innlogging. Aktivering erstattar oppstartsinnstillinga til den andre appen. Han startar i bakgrunnen når eit systemstatusikon er tilgjengeleg.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Opne</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Opne Studio-oppsett</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Opne kontrollpanelet til VB-Audio for kabelforseinking og intern samplingsfrekvens. Endringar medan lyden køyrer kan avbryte avspelinga.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Opne VB-CABLE-kontrollpanel</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Opne eit lagra fullstendig oppsett (.scall) for Studio og EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Opna alle</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Opning av lydstraum</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Opning av opptaksstraumen til den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Opning av opptaksendepunktet til den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Opning av endepunkt</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Opning av volumgrensesnittet til endepunktet</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Opning av lesegrensesnittet til mikrofonen</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Opne utgåvenedlastingar</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Opning av høgtalarendepunkt</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Opning av avspelingsstraumen til høgtalarane</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Opning av skrivegrensesnittet for testavspeling</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Opne estimert respons og korreksjon i redigeringsvindauget. Ingenting vert lagra eller teke i bruk enno.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Opne oppdateringsmappe</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Opnar installasjonen av %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Oransje</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Utandørshøgtalar</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Utgangsfila finst alt; vel eit nytt filnamn</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Utgangseining</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Utgangseininga er ikkje lenger tilgjengeleg</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Utdata overskrid RIFF/WAVE-grensa på 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Utgangsforsterking</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Utgangen har ingen volumkanalar</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Utdata, bufring, utsjånad, språk, oppstart og oppdateringar</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Samla utgang</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Lyseblå</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Lysegrøn</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Palett</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Panelhøgtalar</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Papir</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Foreldermappe</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Lim inn</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Toppnivå</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Topp før klipping: %1; klipte samplar: %2; ugyldige samplar: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Topptak</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Hald toppverdi</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Toppmarkørar</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Klokkefilter</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Klokkefilter</translation>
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
      <translation>Rosa støy</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>PipeWire-straumar i sanntid støttar høgst 64 kanalar; bruk fråkopla rendering for større kanaloppsett</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>PipeWire-straumen feila</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Spel av stille testlyd og førehandsvis føreslåtte endringar i avspelings-EQ</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Avspeling</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Avspelingsmonitor</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Avspelingskjelde</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Eining for avspelingskjelde</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Spelar av eit logaritmisk sveip frå 20 Hz til 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Speler brun støy i omtrent %1 sekund</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Speler rosa støy i omtrent %1 sekund</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Spelar av stille testlyd. Stopp dersom det er ubehageleg.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Speler kvit støy i omtrent %1 sekund</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Kople til mikrofonen for å velje ein mikrofonprofil</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Plomme</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>Podkast</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>Pop</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>Berbar PA-høgtalar</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <translation>Etterforsterking</translation>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Etterforsterking etter equalizeren</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Utgangsforsterkinga må vere endeleg og liggje mellom -84 og +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Etterforsterking i desibel</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Nærvær</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Nærværsfrekvens</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Namn på førehandsinnstilling:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Hindre endringar i førehandsinnstillingar, EQ-band, etterforsterking og balanse</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Førehandslytt</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Førehandslytting er mellombels. Når redigeraren vert lukka, vert førre korreksjon gjenoppretta.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Profildetaljar</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Profilen overskrid grensa på 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Profilbiblioteket er større enn 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Profilmetadataa er for lange.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profilen må vere lesbar og mindre enn 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profilar vert tekne i bruk straks dei vert valde.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profilar treng 1–32 korreksjonsfilter.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Publiserte målekjelder: &lt;a href="https://www.spinorama.org/"&gt;Høgtalarmålingar / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton-kalibrering etter serienummer&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP-kalibrering etter serienummer&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann-mikrofonkurver&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020-frekvensresponskurve&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Forsterkarmålingar&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Publiserte profilar treng ei HTTPS-målekjelde.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Publiserte utgåver kunne ikkje kontrollerast. Bruk Opne utgåvenedlastingar; nedlasta installasjonsprogram vert framleis oppdaga lokalt.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Publisert frekvensrespons og redigerbare korreksjonskurver</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Publisert oppdatering %1 er tilgjengeleg. Opne utgåvenedlastingar, installer over denne versjonen og opne att.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Den publiserte oppdateringa %1 er tilgjengeleg. Bruk Installer oppdatering for å laste ned, kontrollere og installere ho.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Slagkraftig bass</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Lilla</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Stille logaritmisk sveip</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Avslutt</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Avslutt %1 før du avinstallerer appen.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Avslutt %1 før oppdateringa. Appen held fram med å køyre når vindauget blir lukka. Avinstallering er ikkje nødvendig.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Avslutt SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Avslutt alle SoundCurrent-appar som køyrer, før du endrar den delte drivaren. Når éin app vert avinstallert, vert drivaren behalden dersom den andre appen framleis brukar han.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Avslutt alle equalizerar som køyrer før drivarinstallasjonen. Når den siste SoundCurrent-appen blir fjerna, tilbyr avinstallasjonsprogrammet å fjerne VB-CABLE. Andre program kan òg trenge kabelen. Ekstra A/B-kablar er ikkje med i pakken.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <translation>Avslutt app</translation>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Avslutt SoundCurrent-appar som køyrer, og vent til lydgjenopprettinga er ferdig før du endrar den delte lyddrivaren.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Avslutt følgjande før du endrar VB-CABLE: %1.</translation>
    </message>
    <message>
      <source>R</source>
      <translation>H</translation>
    </message>
    <message>
      <source>R&amp;B</source>
      <translation>R&amp;B</translation>
    </message>
    <message>
      <source>Read audio endpoint</source>
      <translation>Lesing av lydendepunkt</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Lesing av ID-en til lydendepunktet</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Lesing av namnet til lydendepunktet</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Lesing av eigenskapane til lydendepunktet</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Lesing av lyden frå den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Henting av opptaksgrensesnittet til den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Lesing av kanaloppsettet til den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Lesing av pakkestorleiken til den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Lesing av høgtalarmaska til den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Lesing av ID-en til standardutgangen</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Lesing av endepunktet til standardutgangen</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Lesing av mikseformatet til mikrofonen</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Lesing av pakkestorleiken til mikrofonen</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Lesing av lydprøvene frå mikrofonen</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Lesing av storleiken på neste pakke frå den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Lesing av neste mikrofonpakke</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Lesing av fyllingsnivået i utgangsbufferen</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Lesing av utgangsnivå</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Lesing av statusen for avslått lyd på utgangen</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Lesing av høgtalarnivå</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Lesing av mikseformatet til høgtalarane</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Lesing av statusen for avslått lyd på høgtalarane</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Henting av avspelingsgrensesnittet til høgtalarane</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Lesing av høgtalarvolum</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Lesing av talet på bufra lydrammer for testavspeling</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Lesing av mikseformatet til den virtuelle utgangen</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Bak til venstre</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Bak til høgre</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Nyleg brukte stadar</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Raud</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Gjer om</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Gjer om siste angra equalizerendring</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Gjer om den siste angra endringa på den valde sida (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Referansesamanlikningar omfattar lydkjelda, rommet og referansemikrofonen. Dei er ikkje ei isolert eller sertifisert mikrofonmåling.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Oppdater program</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Oppdater einingar</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Relative målingar inkluderer frekvensresponsen til høgtalar, rom og mikrofon. Føreslåtte endringar er avgrensa til 3 dB per målt frekvens.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Frigjering av lydpakken frå den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Frigjering av mikrofonpakke</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Frigjering av høgtalarbuffer</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Frigjering av bufferen for testavspeling</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Minn meg på tilgjengelege oppdateringar eller naudsynt omstart</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Fjerne VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Fjern punkt</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Fjern valt</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Fjern vald ruting</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Fjerne den delte VB-CABLE-drivaren òg? Andre brukarar, opptaksappar eller taleverktøy kan trenge han. Stadfest for å opne det offisielle fjerningsprogrammet, og klikk deretter på Remove Driver. Avslå for å halde på kabelen og berre avinstallere SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Endra namn</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Rendr lydfil…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Rendering avbroten; inga utgangsfil publisert</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Rendering: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Rendra: kanalar %1 -&gt; %2, rammer %3 ved %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Rendra kanalar: %1. Klipte samplingar: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Rendrar…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Reparer ufullstendig VB-CABLE-installasjon</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Tilbakestill</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Tilbakestill uthevingsfarge</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Nullstill alle</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Nullstilla alle programinnstillingar og avslutta? Eigendefinerte utstyrsprofilar og lagra filer blir tekne vare på. Dette kan ikkje angrast.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Tilbakestill all ruting</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Tilbakestill lydforbetringar</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Tilbakestill mikrofontone</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <translation>Tilbakestill til flat respons</translation>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Frekvensresponsdata (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Frekvensresponsen har meir enn 4096 punkt.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Frekvensane må vere stigande, med endelege verdiar innanfor grensene.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Frekvensresponsen har ikkje noko brukande lydfrekvensområde.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Import av frekvensrespons</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Frekvensresponsen treng 2–4096 målte punkt.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Start Windows på nytt før du brukar VB-CABLE. Lydoppsettet er fullført, men drivaren og innstillingane krev ein omstart av systemet.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Start Windows på nytt før du brukar equalizeren eller VB-CABLE-innstillingane. Endringar av lyddrivarar krev ein systemomstart.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Start på nytt no med valt språk og valde format. Lyden stoppar kort medan appen startar på nytt.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Gjenopprett standardinnstillingar</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Gjenopprett EQ-innstillinga du angra (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Gjenopprett førre EQ-innstilling (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Prøv att</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Romklang</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Romklangdemping</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Etterklangstid</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Romklanginnstillingane er utanfor det støtta området</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Effektdel for romklang</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Effektdel for romklang i prosent</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Effektdel for romklang · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Sjå gjennom estimert profil</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Rytmisk ekko</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Høgre</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Testspråk med høgre-til-venstre-retning</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Romklang</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Rosa</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Forsterkinga for ruta må vere mellom -120 og +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Rutingar til vald utgangskanal</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Salvie</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Sand</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Lagre</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Lagre alle</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Lagre EQ-førehandsinnstilling</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Lagre Studio-oppsett</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Lagra alle som…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Lagra som</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Lagre kopi</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Lagre bilete</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Lagre endra profil?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Lagre førehandsinnstilling</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Lagre profil</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Lagre profil for systemets frekvensrespons</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Lagre arbeidet ditt og avslutt appen som køyrer før du held fram. Når vindauget blir lukka, held appen fram med å køyre i bakgrunnen.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Førehandsinnstillinga «%1» er lagra.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Rullefart</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Søk etter merke, familie, modell eller måletilhøve</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Andre virtuelle kabel for mikrofon-EQ</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Vel eit filter som skal oppdaterast, eller fjern filter før du legg til fleire</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Vel alt</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Vel band %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Vel éin til åtte kjende komponentresponsar.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Vel dette bandet for å redigere frekvens, forsterking og Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Den valde lydeininga er ikkje tilgjengeleg</translation>
    </message>
    <message>
      <source>Selected band</source>
      <translation>Valt band</translation>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Filter-Q for valt band</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frekvens for valt band</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Forsterking for valt band</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Vald kanal</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>EQ-filter for vald kanal</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Den valde utgangseininga er ikkje lenger tilgjengeleg</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Den valde utgangen vart fråkopla. Bytte til automatisk utgang.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Dei valde høgtalarane er fråkopla</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Separate stille tonar</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Innstilling av fullt høgtalarnivå for equalizeren</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Innstilling av utgangsnivå</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Innstilling av statusen for avslått lyd på utgangen</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Set ruting</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Set opp %1 for %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Set opp den delte %1-drivaren...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Innstillingar</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Innstillingar &amp;&amp; kalibrering</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Innstillingane vart nullstilte.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Oppsettet kan ikkje lesast eller er større enn 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Installasjonsprogrammet kunne ikkje kontrollere drivaren. Du kan prøve igjen med %1 i appen eller Start-menyen.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Installasjonsprogrammet opnar det signerte installasjonsprogrammet frå VB-Audio. Klikk på Install Driver, og start deretter Windows på nytt før du brukar equalizeren eller VB-CABLE-innstillingane.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Felles EQ og kanal-EQ overskrid 96 filter; fjern nokre kanalfilter</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Fjerninga av den delte lyddrivaren vart ikkje fullført. Denne appen vart ikkje fjerna, slik at du kan prøve på nytt. Avslutt alle SoundCurrent-appar som køyrer, og prøv deretter å avinstallere på nytt.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Snarveg</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Kortare intervall oppdaterer nivåa oftare og brukar meir CPU; lydleveringa kan avgrense den faktiske oppdateringstakten</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Vis EQ-responskurve</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Vis ei fallande linje som held toppnivået for kvart frekvensnivå</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Vis avanserte kontrollar</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Vis akkordar</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Vis endringsdato</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Vis tidlegare kommandoar</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Vis gøymde filer</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Vis fleire kommandoar</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Vis kva som spelast</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Vis toppmarkørar på frekvensnivåa</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Vis svake tonar</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Vis berre lagra eigendefinerte profilar.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Vis storleik</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Vis type</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Venstre side</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Høgre side</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Sidestolpe</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Storleik</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Fastsetjing av storleiken på opptaksbufferen</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Fastsetjing av storleiken på utgangsbufferen</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Fastsetjing av storleiken på testavspelingsbufferen</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Himmel</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Slapback-ekko</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Skifer</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Små høgtalarar</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Lite rom</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Mindre bufferar reduserer forseinkinga, men kan gje knitring. Automatisk held på Linux-standardane og ber om 40 ms i Windows. Einingar kan tilpasse førespurnaden. Bruk startar aktiv lyd kort på nytt.</translation>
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
      <translation>Lydforbetringar</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio finst allereie. Dersom drivaroppsettet framleis er aktivert, registrerer installasjonsprogrammet denne appen og held den delte drivaren tilgjengeleg for den andre SoundCurrent-appen.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio er klart. Opne appen og vel høgtalarar eller hovudtelefonar.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio tilbyr si eiga mikrofonruting når det er installert. Med VB-CABLE krev samtidig mikrofon- og høgtalar-EQ ein separat installert andre kabel (A eller B). Vel denne kabelen i opptaksappar. Automatisk føretrekkjer SoundCurrent-rutinga når ho er tilgjengeleg.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio sender avspelinga gjennom appen. Vel dei fysiske høgtalarane eller hovudtelefonane dine i appen. Maskinvaredrivarane deira vert bevarte.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ handsamar alt avspeling. Avslutt det før du aktiverer SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>SoundCurrent Studio filbasert rendrar (inga lydeining er nødvendig)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Fullstendig SoundCurrent-oppsett (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent treng eit virtuelt lydendepunkt for å styre avspelinga di, og installerer ikkje sjølv noko. Installer ein virtuell lyddrivar frå nettstaden til produsenten, og start deretter Windows på nytt.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>SoundCurrent-måling med frekvenssveip eller tonar; relativt til medianen; mikrofon-EQ forbigått. Avspelings-EQ kan vere inkludert.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Lydplanke</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Kjelde</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Kjelde: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Høgtalar</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Høgtalar- &amp;&amp; romkalibrering</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Høgtalar- og romkontroll</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Høgtalar- og rommåling</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Høgtalarfilteret ligg utanfor dei varsame grensene</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Høgtalarprodusent</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Høgtalarkanalmaska samsvarar ikkje med talet på kanalar</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profil for høgtalarmodell</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Detaljar om høgtalarprofil</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Ressursen for høgtalarprofilen manglar</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Høgtalartype</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Modellkorrigering for høgtalar/forsterkar</translation>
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
      <translation>Spinorama AutoEQ: korreksjonsforsterkinga er avgrensa til %1 og Q til %2. Forsterkingar under %3 vert utelatne. Lytteførehandsinnstillinga di vert lagd til separat.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Start av lydopptak frå den virtuelle kabelen</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Start av mikrofonopptak</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Start stille. Auk berre dersom mikrofonen ikkje kan høyre tonane.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Start av høgtalarutgang</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Start av testavspeling</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Start når eg loggar inn</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Oppstart</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Stål</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Mink verdien</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Auk verdien</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Stereobreidd</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Stein</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Stopp mikrofonkalibreringa før du byter lyddrivar.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Stopp tonar</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Tal på Studio-kanalar</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Utgangsnivå for Studio-kanalar</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Studio-kanalar &amp;&amp; effektar</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Studio-effektførehandsinnstilling</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Studio-profilen inneheld eit ugyldig boolsk felt</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Studio-profilen inneheld eit ugyldig talfelt</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Vald Studio-kanal</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Studio-innstillingane er klare. Aktiver avspeling på fana Equalizer.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Studio-oppsett (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Studio-oppsett lasta for offline-gjennomgang. Fjern avmerkinga for offline-redigering for å bruke det i sanntid.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Studio-oppsettet er lagra.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Trekk kjende målte responsar frå kjederesponsen, og sjå gjennom estimert korreksjon.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Føreslått EQ er brukt. Bruk Lagre førehandsinnstilling for å ta vare på han.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Føreslåtte endringar i avspelings-EQ</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Surroundhøgtalar</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Uthevingsfargen til systemet</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Profilredigering for systemets frekvensrespons er opna. Lagra profilar finst i utstyrsbiblioteket.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Systemvolum</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>TV-dialog</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Etterklangstida til effektane må vere mellom 0 og 30 sekund</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Blågrøn</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Test kanalmålarar med eit lydlaust generert signal</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Testnivå</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Testnivået ligg utanfor det tillatne området</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Testmodus</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Staden er for nær eit eksisterande band. Dra det bandet i staden.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>VB-CABLE-pakken manglar. Reparer SoundCurrent-installasjonen.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Lydprosessoren stoppa uventa.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Hjelparen for kontroll av lydberedskap manglar. Reparer SoundCurrent-installasjonen.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Det eigendefinerte biblioteket rommar opptil 256 profilar.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Det nedlasta installasjonsprogrammet vart endra etter at det vart kontrollert. Ingenting vart installert.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Det nedlasta installasjonsprogrammet samsvarer ikkje med den publiserte kontrollsummen til utgivinga og vart sletta. Ingenting vart installert.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Det nedlasta installasjonsprogrammet har ein ugyldig digital signatur og vart sletta. Ingenting vart installert.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Drivarhandsamaren er ikkje signert. Installer ein signert versjon av SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Drivarpakka er ufullstendig, eller Windows kan ikkje stadfeste signaturen.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Equalizeren har alt flest moglege band (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Den ufullstendige VB-CABLE-installasjonen vart fjerna. Start Windows på nytt, opne %1 igjen, klikk på Install Driver og start så på nytt ein gong til.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Installasjonsprogrammet kunne ikkje startast. Opne oppdateringsmappa og køyr det etter at du har avslutta.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Oppsettshjelparen som tek vare på lydrutinga, manglar.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Den delte drivarhandsamaren manglar. Reparer appinstallasjonen.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Oppdateringa kunne ikkje lagrast i oppdateringsmappa. Ingenting vart installert.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Oppdateringa kunne ikkje kontrollerast fordi den publiserte kontrollsummen manglar. Ingenting vart installert.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Nedlastinga av oppdateringa vart ikkje fullført. Ingenting vart installert.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Oppdateringssvaret var ugyldig. Ingen installasjonsprogram vart opna.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Utgivingssignaturen for oppdateringa manglar eller er ugyldig. Ingenting vart installert.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Tema</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Standard for temaet</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Dette Studio-oppsettet har fleire kanalar enn utgangseininga. Bruk offline-redigering eller vel ei kompatibel eining.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Dette importerer målt FREKVENSRESPONS, ikkje allereie inverterte EQ-forsterkingar. Stadfest utstyrstypen. Absolutt lydtrykknivå må normaliserast før import.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Dette er ein estimert restrespons, ikkje ei sertifisert utstyrsmåling. Ukjende påverknader frå rom, mikrofon, klede, plassering eller lydgrensesnitt er framleis med. Publiserte kurver passar kanskje ikkje til oppsettet. Ikkje korriger djupe kanselleringar eller umålte frekvensar.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Denne profilen er endra. Lagre ein eigendefinert kopi før du går vidare?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Tidsavbrot medan equalizer-sinken vart venta på: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>For lite testlyd nådde mikrofonen. Flytt han nærare eller auk testnivået litt.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>For mange filter på ein Studio-kanal</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>For mange Studio-lydsamband</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>PA-høgtalar for turnear</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Transientmarkørar</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Omsetjingsdekning: %1 av %2 meldingar. Manglande omsetjingar brukar engelsk. Språkpakkar er ikkje stadfesta og ventar på gjennomgang av morsmålsbrukarar.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Diskantdetaljar</translation>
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
      <translation>Avkorta WAVE-fil</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Avkorta datablokkhovud</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Avkorta utvidbar WAVE-formatstruktur</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Stemmeapparat</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Slå equalizeren av</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Slå equalizeren på</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Gjer målte responsdata om til ei korreksjonskurve.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Slå på equalizeren eller mikrofon-EQ før førehandslytting.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Slå av avspelinga før du tek i bruk eit nytt kanaloppsett for sanntidsbehandling</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Type</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukulele</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Uklassifisert utstyr</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <translation>Angre</translation>
      <extracomment>Reverse the previous editable setting change.</extracomment>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Angre siste equalizerendring</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Angra den siste endringa på den valde sida (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Avinstaller</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Ukjend</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Ukjent program</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Ukjent alternativ: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Lås opp EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Lås opp kontrollane og fullfør målinga før du redigerer profilar.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Aktivering av høgtalarlyd for equalizeren</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Studio-profilformatet er ikkje støtta</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>WAVE-samplingsfrekvens eller kanaltal er ikkje støtta</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Talet på kabelkanalar er ikkje støtta</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Skjemaet for utstyrsprofilen er ikkje støtta (venta: 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Utstyrsprofilskjema er ikkje støtta (ventar 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Undertype av utvidbart WAVE-format er ikkje støtta</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Filtertypen er ikkje støtta.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Kanaloppsettet til mikrofonen er ikkje støtta</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Opptaksformatet er ikkje støtta</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Kanaloppsettet eller samplingsfrekvensen til høgtalarane er ikkje støtta</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Sampleformatet for høgtalarmiksen er ikkje støtta</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Skjemaet for høgtalarprofilen er ikkje støtta</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Oppdater</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Oppdatering %1 er lasta ned og kontrollert: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Oppdatering %1 er lasta ned: %2. Avslutt, installer over den eksisterande appen og opne att.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Oppdatering %1 er signert med SoundCurrent-utgivingsnøkkelen og samsvarer med dei publiserte kontrollsummane.

%2 vert avslutta, og installasjonsprogrammet vert opna. Installere no?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Mappe for nedlasta oppdateringar</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Oppdater valt</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Bruk: %1 [alternativ]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Bruk eit stille rom. Måler høgtalarar, rom og mikrofon saman; resultata inkluderer frekvensresponsen til mikrofonen.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Bruk ei importert måling av heile kjeda. Vel berre målte responsar frå komponentar i denne kjeda. Korreksjonsfilter vert aldri trekte frå.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Bruk systemspråk</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <translation>Bruk regionale systeminnstillingar</translation>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Bruk den valde profilen for dette utstyret.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Bruk utan ein virtuell lyddrivar: vel ein ledig utgang utan noko tilkopla, sett til 48 kHz. Alt som blir kopla til han, spelar òg av den ubehandla lyden.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Brukarimportert relativ frekvensrespons; oppgje mikrofonretning / serienummer eller måleforhold for høgtalaren før bruk.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Brukaroppretta profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE er registrert som drivar, men har ingen brukande lydendepunkt. Installasjonsprogrammet tilbyr reparasjon: fjern drivaren, start på nytt, installer han på nytt og start på nytt ein gong til.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE er allereie installert. Dersom det nettopp vart installert eller oppdatert, start Windows på nytt før du brukar equalizeren eller VB-CABLE-innstillingane. Vel elles høgtalarane dine i SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE finst allereie og vert brukt på nytt. SoundCurrent gjenopprettar den vanlege utgangen når det vert slått av eller du brukar %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE er ikkje installert. Opne "%1" og start Windows på nytt før du opnar kabelinnstillingane.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE er ikkje til stades. Start Windows på nytt dersom du vart beden om det, og prøv lydoppsettet på nytt.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE er framleis til stades. Dersom fjerninga bad om ein omstart, start Windows på nytt og prøv å avinstallere SoundCurrent igjen; elles fullfør Remove Driver i det offisielle installasjonsprogrammet.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Kontrollsummen for VB-CABLE-pakken stemmer ikkje. Reparer installasjonen.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Fjerninga av VB-CABLE vart ikkje fullført. Denne appen vart ikkje fjerna, slik at du kan prøve på nytt.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE rutar avspelinga gjennom appen. Vel høgtalarar i SoundCurrent. VB-CABLE er programvare frå VB-Audio som blir støtta av donasjonar: https://vb-cable.com — donasjonar er velkomne.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>VB-CABLE-innstillingar</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>VB-CABLE-innstillingane kunne ikkje opnast. Start Windows på nytt dersom drivaren nettopp vart installert eller oppdatert, og prøv på nytt.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>VB-CABLE-oppsettet er fullført. Start Windows på nytt no før du brukar equalizeren eller VB-CABLE-innstillingane. Dei tidlegare standardlydeiningane dine vart haldne på der dei framleis var tilgjengelege.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Oppsett av VB-CABLE krev ein omstart av Windows. Start på nytt før du brukar equalizeren eller opnar innstillingane for VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>VB-CABLE-oppsettet vart avbrote eller ikkje fullført (kode %1). SoundCurrent blir verande installert slik at du kan prøve på nytt.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE har framleis ingen brukande avspelings- eller opptakseiningar. Fullfør Remove Driver i det offisielle installasjonsprogrammet, start Windows på nytt, og opne %1 igjen for å installere drivaren på nytt. CABLE Input og CABLE Output må vere aktiverte i lydinnstillingane i Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Volumoppsettet for VB-CABLE er ufullstendig (kode %1). SoundCurrent vert verande installert. Opne oppsett av lyddrivar med administratorgodkjenning, og start Windows på nytt.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE vart halde på fordi den andre SoundCurrent-appen er installert. Fjern det saman med den siste appen dersom inga anna programvare treng det.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vektorskop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Vising</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Bratsj</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Fiolin</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Den virtuelle utgangen krev eit støtta kanaloppsett ved 48 kHz i flyttalsformat</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Vokalfokus</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Stemme</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>WAVE-lyd (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>WAVE-utdata overskrid den oppgjevne lengda</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Ventar på ein mikrofon.</translation>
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
      <translation>Varme</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Bølgjeform</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Kvar Windows sender lyd for handsaming: SoundCurrent Audio eller ein annan virtuell lyddrivar. Han må bruke 48 kHz og blir gøymd frå utgangslista medan han er vald.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Kvit støy</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Heile lyttesystemet</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Breidd</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM for Windows-lyd er ikkje tilgjengeleg</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows kunne ikkje stadfeste signaturen til den køyrbare VB-Audio-fila.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows har ei drivaroppføring for VB-CABLE, men ingen brukande endepunkt for kabelen. Kontroller først at CABLE Input og CABLE Output er aktiverte i lydinnstillingane i Windows. For å installere på nytt: klikk på Remove Driver i det offisielle installasjonsprogrammet som opnar etterpå, start Windows på nytt, opne deretter %1 i appen igjen og klikk på Install Driver. Start på nytt ein gong til før du spelar av lyd gjennom SoundCurrent. Fjerning av denne delte kabelen påverkar andre appar som brukar han.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows har ei drivaroppføring for VB-CABLE, men avspelings- eller opptaksendepunktet er utilgjengeleg. Dersom du allereie har starta på nytt, opne %1 for å reparere det. Aktiver CABLE Input og CABLE Output i lydinnstillingane til Windows dersom dei er deaktiverte.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows ber om administratorgodkjenning for den signerte drivarhandsamaren. Installasjonsprogrammet seier frå om ein omstart er nødvendig.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Vin</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Skriving til høgtalarbufferen</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Skriving av testlyd for avspeling</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Feil tal på felt skilde med kolon</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Ja</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Ja til alle</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Null slår kvar effekt av. Desse lytteeffektane gjeld høgtalaravspeling, ikkje mikrofonkorreksjon.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>legg til 0-30 sekund for etterklangen til effektane</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>omgå EQ, effektar, forsterking og demping</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>deaktiver automatisk EQ-nivåmargin</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>eksplisitt matriseforsterking; kvar rute fjernar standardrutene</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>grensesnittspråk; språk som ikkje er støtta brukar engelsk</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>valfritt høgpassfilter for kanalen</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>valfritt lågpassfilter for kanalen (t.d. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>nivåjustering for utkanalen, -60 til +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>samla forsterking etter handsaming, -84 til +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>peaking-EQ for éin utkanal; gjenta ved behov</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>del handsama signal 0-1 (aktiverer delay)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>del handsama signal 0-1 (aktiverer romklang)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>