<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="nl" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (momenteel geselecteerd)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (oorspronkelijk model; niet SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (selectie hersteld)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [aangepast]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> en </translation>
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
      <translation> · geen USB-microfoon gedetecteerd</translation>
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

Technische details:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Map niet gevonden.
Ga na dat de juiste mapnaam is gegeven.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Bestand niet gevonden.
Verifieer op juiste bestandsnaam.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
De app blijft geopend; uw instellingen zijn behouden.</translation>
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
Importeren in uw bibliotheek?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: gemeten %2%3 dB; voorgesteld %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: signaal %2, achtergrond %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: te zacht om te meten</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 bestaat al.
Wilt u het vervangen?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 losgekoppeld. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Bewerking mislukt: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 is al actief of de instantie-vergrendeling is niet beschikbaar</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 wordt uitgevoerd. Sluit het af voordat u SoundCurrent gebruikt.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>De installatie van %1 is niet voltooid. %2 zelf is geïnstalleerd. Gebruik %3 in het Startmenu om het opnieuw te proberen; zie de installatiedetails voor de reden.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>De installatie van %1 is niet voltooid. Probeer het opnieuw via de snelkoppeling in het Startmenu.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' is beveiligd tegen schrijven.
Wilt u het toch verwijderen?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 seconden (standaard: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (standaard: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (standaard: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (standaard: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 uitvoerkanalen (standaard: aantal invoerkanalen)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 kanalen</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Een component kan niet tweemaal of van zichzelf worden afgetrokken.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Een gemeten ketenrespons is vereist; correctiefilters kunnen niet worden afgetrokken.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Een gemeten componentrespons is vereist; correctiefilters kunnen niet worden afgetrokken.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Een persoonlijke runtime-map voor de gebruiker is vereist</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Afbreken</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Accentkleur</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akoestisch</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Actief / passief / onbekend</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Voeg een JSON-profiel toe aan de opgeslagen bibliotheek.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Filter toevoegen</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Punt toevoegen</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Pas de uitgang na de EQ aan van -60 tot +12 dB. Een hogere versterking kan clipping veroorzaken.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Pas deze toonband aan ten opzichte van het natuurlijke stemprofiel</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Instelbare systeembrede equalizer voor PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Geavanceerd</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Geavanceerde effectregelaars</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Luchtigheid</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Alle merken</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Alle apparatuur</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Alle series</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Alle bestanden (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Alle fabrikanten</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Alle luidsprekertypen</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Alle subtypen</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Een echte uitgang als afspeelbron toestaan</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>VB-CABLE ook verwijderen (gebruikt het officiële verwijderprogramma; opnieuw opstarten vereist)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Amber</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Versterkerdetails</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Versterker</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Versterker / receiver</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profiel van versterkermodel</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Details van versterkerprofiel</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Versterkerprofielen vereisen elektrische metingen met bekende luidsprekerbelasting, ingang en tooninstellingen. Importeer een gemeten correctiebestand; versterkercurves worden niet afgeleid uit commerciële specificaties.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitude</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Er is een app-update geïnstalleerd. Gebruik Afsluiten en open de app opnieuw om deze te laden; bij het sluiten van dit venster blijft de oude versie actief.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analyse &amp;&amp; kalibratie</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Samplefrequentie voor analyse</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Er is al een ander SoundCurrent Studio-uitgangsapparaat actief</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Er is een andere SoundCurrent-app of audiodriverinstallatie actief. Sluit die af voordat u deze app opent.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Er is een andere SoundCurrent-equalizer actief. Sluit EQ of Studio af voordat u de andere app opent.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Er is een ander SoundCurrent-microfoonfilter actief</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Er is een andere equalizerroute aanwezig: %1. Sluit die af voordat u SoundCurrent gebruikt.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Weergave</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Toepassingsmixer</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Toepassingsstreams zijn niet beschikbaar. De PulseAudio-compatibiliteitsservice van PipeWire en pactl zijn vereist.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Toepassingsstreams op het huidige uitvoerapparaat. Met deze regelaars wijzigt u de volumes per toepassing van het besturingssysteem.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>App-update</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>App-updates</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Toegepast</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Toepassen</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Versterkercorrectie toepassen?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Wijzigingen toepassen</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Alleen toepassen als deze omstandigheden overeenkomen met uw systeem.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Profiel toepassen</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Instellingen toepassen</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Voorgestelde EQ toepassen</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Wilt u '%1' verwijderen?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Pijltjestoetsen wijzigen het geselecteerde punt; Delete verwijdert het.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>De audiobrug is niet gestart</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Audiobuffering</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Audiodriver instellen</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Het instellen van het audiostuurprogramma is voltooid. Start Windows opnieuw op voordat u SoundCurrent gebruikt.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Het instellen van het audiostuurprogramma is niet voltooid: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Audiofout: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Audioherstelhulp</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>De hulpapp voor herstel van de audioroute kon niet starten. Herstel SoundCurrent of installeer het opnieuw.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Audio-instellingen</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Audio-instelling kon niet worden voltooid</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Audio-instelling mislukt. Start Windows opnieuw als VB-CABLE zojuist is geïnstalleerd en probeer het opnieuw.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Het audio-installatieprogramma ontbreekt. Herstel of herinstalleer SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Audio-instelling is actief. Verwerking is gepauzeerd; de app blijft geopend.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Automatische headroom %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automatisch</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automatisch (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automatisch (aangesloten apparaten volgen)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automatisch (aangesloten microfoons volgen)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Automatische EQ-headroom</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Automatische audioroutering niet beschikbaar</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Automatisch bereik</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Pas het geluid van een aangesloten microfoon automatisch aan; klik om de microfoon-EQ te omzeilen</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Gemiddelde</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Gemiddeld spectrum</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Terug</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Achtergrondkleur</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Balans</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Balanspositie</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Gebalanceerd</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Versterking van band %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Banden</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>De balken naast de schuifregelaars tonen geschatte niveaus na de EQ. Rode piekwaarden waarschuwen voor mogelijke clipping.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Basversterking</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Basvermindering</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Basversterking</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Basversterking geeft de lage tonen meer gewicht; presence voegt detail toe aan de hoge tonen; stereobreedte verbreedt het stereobeeld; ruimtegalm voegt reflecties van de ruimte toe; compressie vlakt niveaus af en tilt zachtere passages op onder een piekplafond. Deze effecten kunnen het uitgangsniveau verhogen.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Basfrequentie</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Basgitaar</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Zwart</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Blauw</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Boekenplankluidspreker</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Doosachtig geluid</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Merk</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Merk, serie en model zijn verplicht (maximaal 120 tekens elk).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Helder</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Bruin</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Bruine ruis</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Alle apparatuurprofielen bekijken / bewerken</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Bordeaux</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Studio-verwerking omzeilen</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Het kabelpakket overschrijdt de opnamebuffer</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Het opname-eindpunt van de virtuele kabel ondersteunt geen 48 kHz stereo-audio met zwevendekommagetallen in gedeelde modus</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Kalibratietestsignaal</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Niveau van kalibratietoon</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Kalibratie werkt met de grafiekweergaven. Kies een andere weergave dan Stemapparaat.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Annuleren</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Renderen annuleren</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Kan de gedeelde SoundCurrent-sessievergrendeling niet verkrijgen.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Kan PipeWire-streams niet verbinden</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Kan de PipeWire-lus niet maken</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Kan PipeWire-streams niet maken</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Kan de map voor versterkerprofielen niet aanmaken.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Kan het WAVE-uitvoerbestand niet maken</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Kan de tijdelijke uitvoermap niet aanmaken</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Kan de profielmap niet aanmaken.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Kan de gedeelde SoundCurrent-sessievergrendeling niet aanmaken.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Kan de map voor gebruikersinstellingen niet maken</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Kan de controle van actieve equalizers niet voltooien; SoundCurrent schakelt verwerking niet in.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Kan het opslaan van het versterkerprofiel niet voltooien.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Kan het opslaan van de profielbibliotheek niet voltooien.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Kan het opslaan van de configuratie niet voltooien.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Kan actieve equalizers niet controleren; SoundCurrent schakelt verwerking niet in.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Kan het WAVE-invoerbestand niet openen</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>De tijdelijke uitvoermap kan niet worden beveiligd</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Uitvoer kan niet worden gepubliceerd: %1; kies een nieuwe naam op een bestandssysteem dat harde koppelingen ondersteunt</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Kan de profielbibliotheek niet lezen.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Kan het profiel niet lezen of het bestand is groter dan 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Kan de respons niet lezen of het bestand is groter dan 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Kan het versterkerprofiel niet opslaan.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Kan de profielbibliotheek niet opslaan.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Kan het profiel niet opslaan.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Kan de configuratie niet opslaan</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Kan niet naar de WAVE-audiogegevens springen</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Kan de meting niet starten: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Opgenomen bytes: %1, ruisbytes: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Referentie vastleggen</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Cello</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Midden</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Midden</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Centerluidspreker</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Standaardaudioapparaat wijzigen</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Naar modus detailweergave wijzigen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Naar modus lijstweergave wijzigen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Wijzigingen worden direct toegepast</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Wijzigingen werken meteen. Donker is het oorspronkelijke uiterlijk van SoundCurrent. Systeem volgen wisselt tussen Donker en Licht volgens je systeeminstelling en gebruikt Hoog contrast als dat aan staat. Elke accentkleur past bij elk thema en wordt waar nodig aangepast zodat tekst leesbaar blijft.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Kanaal</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>Kanaal %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>Het aantal kanaalconfiguraties komt niet overeen met de engine</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Kanaalversterking in stappen van een halve dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Kanaalindexen beginnen bij 1 en moeten bestaande kanalen aanduiden</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Kanaalindexen beginnen bij 1. Bestaande uitvoerbestanden worden nooit overschreven.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Kanaalmeters</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Kanaalmixer</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanalen</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Kanalen en routering</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Controleren op updates</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>%1 Hz controleren</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Controleren op gepubliceerde updates…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Controleert gepubliceerde versies en gedownloade installatieprogramma’s. Updates worden niet automatisch geïnstalleerd.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Kiezen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Kies een naam die geen ingebouwde preset is.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Kies een afspeelbron</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Kies precies één actie voor audio-instellingen.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Updatemap kiezen…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Chromatisch</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Het gegevensblok overschrijdt de RIFF-grenzen</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Bioscoopluidspreker</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Helderheid</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Klassiek</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Heldere stem</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Geïmporteerde apparatuurcorrecties verwijderen</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Klik om de equalizer in of uit te schakelen</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Risico op clipping · geschatte piek %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Sluiten</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Sluit het venster; de toegepaste correctie blijft actief.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Kolomluidspreker</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Gecombineerde respons van luidspreker/versterker/microfoon/ruimte; geen afzonderlijke meting van een apparaat. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Compressie</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Compressor-attack</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Compressor-ratio</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Compressor-release</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Compressordrempel</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Omstandigheden</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Sluit een uitgang en een microfoon aan voordat u meet.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Audio aansluiten</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Luidspreker met constante bundelbreedte</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Kopiëren</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Correctie-EQ</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Correctiefilters:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Correctieprofiel (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Kan geen geheugen voor de effecttoestand toewijzen</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Kan het WAVE-uitvoerbestand niet sluiten</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Kon geen besloten testmap aanmaken</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Kon de microfoonconfiguratiemap niet aanmaken</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Kon de presetmap niet aanmaken.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Kon geen frequentiesweep op laag volume aanmaken</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Kon geen testtoon aanmaken</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Kan de lokale activeringssocket voor %1 niet maken: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Kon map niet verwijderen.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Kon het opslaan van de preset niet voltooien.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Kan de WAVE-uitvoerbuffer niet volledig wegschrijven</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Windows-audio-COM kon niet worden geïnitialiseerd</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Kon de testgolfvorm niet openen</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Kon de testaudio op laag volume niet afspelen</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Kon de testaudio niet afspelen via de geselecteerde uitgang</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Kon het uitgangsvolume niet lezen</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Kon %1 niet uitvoeren</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Kon de preset niet opslaan.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Kon audio-instelling niet starten: %1. De app blijft geopend.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Kon microfoonopname niet starten</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Kon het microfoonfilter niet starten</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Kon de beveiliging van het uitgangsvolume niet starten</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Afspeelmonitor kon niet worden gestart</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Kon de meting niet starten.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Kon de opstartinstellingen niet bijwerken.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Kan de WAVE-audiogegevens niet schrijven</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Kan de WAVE-header niet schrijven</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Kon de frequentiesweep niet schrijven</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Kon de microfoonconfiguratie niet schrijven</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Kon de testtoon niet schrijven</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Audioapparaten tellen</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Een nieuwe map aanmaken</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Maak een nieuw correctieprofiel.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Microfoonprofiel maken</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Nieuwe map aanmaken</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Profiel aanmaken</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Huidige EQ behouden.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Aangepast</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Aangepaste accentkleur, als #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Eigen achtergrond</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Eigen achtergrondkleur, als #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Aangepaste kleur</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Aangepaste kopie van %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Knippen</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Demping</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dance</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Donker</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Datum gewijzigd</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Uitklinktijd</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Diepe bas</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Vertraging / echo</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>De vertragingsinstellingen liggen buiten het ondersteunde bereik</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Vertragingstijd</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Mix van vertraagd signaal</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Percentage vertraagd signaal</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Vertraagd signaal · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Verwijderen</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Verwijder dit opgeslagen aangepaste profiel.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Denim</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Afleidingsmetadata overschrijden 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Afleidingsmetadata vereisen een geschat profiel.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Detailweergave</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Mappen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Map:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Microfoontoegang uitschakelen</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Verwerpen</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Bovengrens weergave</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Weergavegevoeligheid</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Doneren</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Dubbelklik op een lege plek in de grafiek om daar een band toe te voegen.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Update %1 downloaden…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Update %1 downloaden… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Downloadt het installatieprogramma uit de GitHub-release van deze app, controleert de handtekening van de release en de SHA-256-controlesommen en vraagt het vóór de installatie.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Sleep curvepunten of stel de geselecteerde band hieronder af.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Versleep punten om de correctie te vormen. Dubbelklik om een punt toe te voegen.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Buffer voor testweergave leegspelen</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Getekende correcties zijn luisterinstellingen, geen apparatuurmetingen.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Station</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Het instellen van het stuurprogramma is mislukt (code %1). Er zijn geen Windows-beveiligingsinstellingen gewijzigd.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Zonder effect</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Dubbele Studio-audioverbinding</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Schemer</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Echo en ruimte</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Bewerken / kopie opslaan</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Bewerk een kopie; het origineel blijft ongewijzigd.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Effectpreset</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Effectstaart</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Effecten</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>De effecten overschrijden het toestandsgeheugenbudget van 128 MiB voor het voorbeeld</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektronisch</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Geluidsverbeteringen buiten de ondersteunde bereiken</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Audioapparaten opsommen</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Apparaten opsommen</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Equalizer</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Equalizer- en configuratiepagina’s</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Conflict tussen equalizers</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Equalizercurve. Selecteer een punt of sleep het om frequentie en versterking aan te passen.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>De equalizer is uitgeschakeld. Windows heeft de fysieke uitgang rechtstreeks geselecteerd.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>De equalizer is uitgeschakeld. Uw audio gebruikt de normale uitgang.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>De equalizer is nog actief. Gebruik het pictogram in het systeemvak om te heropenen of af te sluiten.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Equalizer uit</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Equalizer aan</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Equalizer aan of uit</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Apparatuurmerk</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Apparatuurserie</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Het apparatuurtype moet luidspreker, microfoon of versterker zijn.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Apparatuurprofiel (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Apparatuurprofieleditor</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Apparatuurprofielen (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Apparatuurprofielen op merk, serie en model</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Apparatuurprofielen — merk / serie / model</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Apparatuurbron ontbreekt.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Apparatuursubtype</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Apparatuurtype</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Profiel schatten</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Geschat uitgangsniveau bij band %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Geschatte uitgang bij %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Geschatte uitgangspiek en risico op clipping</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Geschat totaal uitgangsniveau</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Geschatte totale uitgangspiek: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Geschatte piek %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Geschatte piek: EQ uit</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Geschatte piek: wachten op audio</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Geschat niveau na de EQ bij deze frequentie</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Geschatte uitgangspiek na de EQ, inclusief eindversterking en balans</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Geschat profiel</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Schema 4 vereist de status geschat profiel.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Geschatte profielen vereisen afleidingsmetadata.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Geschatte profielen vereisen een methode en beperkingen.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Geschatte respons overschrijdt het ondersteunde bereik.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Te veel RIFF-gegevensblokken</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>SoundCurrent Studio afsluiten en normale audio herstellen</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Testtaal met uitgerekte tekst</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Expansie / compressie</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Een JSON-apparatuurprofiel werd verwacht. Importeer responstekst met de knop voor responsimport.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Op elke gegevensregel werden frequentie in Hz en relatieve gemeten respons in dB verwacht.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Exporteren</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>JSON exporteren</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Profiel exporteren</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Exporteer het geselecteerde profiel naar een JSON-bestand.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>FFT-grootte</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Voetstappen in FPS-games</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Serie</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Terugkoppeling</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Bestand</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Bestandsnaam:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Bestanden</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Bestanden van type:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Filter-Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Filtertype</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Filterwaarden moeten getallen zijn.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Filters overschrijden de grenzen voor frequentie, versterking of Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Map zoeken</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Vlak</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Vloerstaande luidspreker</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Map</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Systeem volgen</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Bos</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Verder</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Frames: %1 · FFT: %2 ms · Resolutie: %3 · Venster: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Weergave bevriezen</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frequentie</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frequentie Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Frequentieschaal</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Effecten voor de voorste L/R-kanalen (mono ondersteund); andere kanalen behouden hun eigen Studio-effecten. Een waarde van nul omzeilt elk effect.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Voor links</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Voor rechts</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Versterking</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Versterking / polariteit</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Versterking dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Gaming</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Ga terug</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Ga verder</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Ga naar de hogere map</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Goud</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafiet</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Grijs</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Groen</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Raster</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Gitaar</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Hoofdtelefoon</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Heide</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Help</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Geavanceerde regelaars verbergen</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Hoog contrast</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Hoogdoorlaat</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Hoge shelving</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>High-shelffilter</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Geschiedenisduur</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Hoeveel decibel de grafiek onder de bovenkant toont. Verhoog dit om de ruisvloer te zien. Ctrl+scrollwiel op de grafiek wijzigt het ook.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Ik begrijp dat onbekende invloeden van kamer, microfoon, kleding en plaatsing in deze schatting blijven zitten.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>IJs</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Negeren</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importeren</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>JSON importeren</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Apparatuurprofielen importeren, maken en bewerken</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Apparatuurprofiel importeren</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Gemeten versterkercorrectie importeren</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Gemeten profiel importeren</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Profiel importeren?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Relatieve gemeten respons importeren</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Responstekst importeren</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>%1 geïmporteerd; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Wandinbouwluidspreker</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Voorlopige versies meenemen</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Onvolledige WAVE-uitvoer</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Audio-opname initialiseren</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Microfoonopname initialiseren</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Luidsprekeruitgang initialiseren</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Testweergave initialiseren</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>WAVE-invoerbestand</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Invoerkanaal</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Ingangsversterking</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>De invoer heeft meer kanalen dan de Studio-indeling; kies een gelijke of grotere indeling</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Het invoerbestand is te kort voor RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Invoer: PCM16/24/32 of float32 RIFF/WAVE. Uitvoer: float32 in uitbreidbaar WAVE-formaat.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Installeer SoundCurrent Audio via de installatie van het audiostuurprogramma en open de app opnieuw om de microfoonroute in te schakelen.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>VB-CABLE installeren als het ontbreekt (goedkeuring van beheerder)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Installeer nieuwe pakketten over deze versie; verwijderen is niet nodig. Presets en profielen blijven behouden. Sla uw werk op, gebruik Afsluiten (het sluiten van het venster laat de app actief), installeer de update en open de app opnieuw.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Installeer of werk %1 bij. Een oudere versie hoeft niet te worden verwijderd. Uw instellingen, voorinstellingen en apparatuurprofielen blijven behouden.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Het gedeelde SoundCurrent Audio-stuurprogramma installeren of bijwerken</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Update installeren</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Geïnstalleerde versie: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrument</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Interfacetaal</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Ongeldige EQ-band</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Ongeldige RIFF-grootte</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Ongeldig aantal Studio-kanalen</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Ongeldige Studio-kanaalnaam of filterlijst</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Ongeldig aantal kanalen in het Studio-profiel</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Ongeldige Studio-audioverbinding</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Ongeldige Studio-routeringsmatrix</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Ongeldige Studio-instellingen</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Ongeldige WAVE-frame-uitlijning of bytesnelheid</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Ongeldige WAVE-leesbuffer</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Ongeldige analyse-instellingen. Het FFT-venster mag maximaal 250 ms lang zijn en de frequenties moeten binnen de opgenomen audiobandbreedte liggen.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Ongeldige audioroutering: loopback vereist een afzonderlijke afspeelbron</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Ongeldig proces dat audio-instellingen aanvraagt.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Ongeldige kalibratieaudio</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Ongeldige kanaalversterking of te veel EQ-banden</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Ongeldig aantal parameters voor geluidsverbetering</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Ongeldig gegevenstype van een parameter voor geluidsverbetering</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Ongeldige instellingen voor geluidsverbetering</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Ongeldige equalizerinstellingen</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Ongeldig apparaatsubtype of voedingstype</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Ongeldig geschat apparatuurtype.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Ongeldige schattingsstatus van profiel.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Ongeldig filtertype</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Ongeldig filter.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Ongeldig eindig numeriek argument</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Ongeldig WAVE-formaat met drijvende komma</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Ongeldige ingangsversterking</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Ongeldig gemeten versterkerprofiel. Vereist model, HTTPS-meetbron, omstandigheden en 1–16 PK/LS/HS-filters binnen de grenzen. Zie het profielformaat in de README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Ongeldige microfoonafstelling</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Ongeldige of ongeordende gemeten respons.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Ongeldige of ongeordende responsgegevens.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Ongeldig WAVE-uitvoerformaat</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Ongeldig luidsprekerkanaalmasker voor uitvoer</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Ongeldige verwerkingsbuffer</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Ongeldige profielbibliotheek.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Ongeldige respons van pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Ongeldig responspunt.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Ongeldige kanaalindices of mengfactor</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Ongeldige numerieke waarde van de audioverbinding</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Ongeldige routeringsbuffer</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Ongeldige routeringsmatrix</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Ongeldig aantal luidsprekercorrectiefilters</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Ongeldig luidsprekerfiltertype</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Ongeldige luidsprekeridentiteit</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Ongeldig mengformaat voor luidsprekers</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Ongeldig aantal geldige bits</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Huidige EQ behouden</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>De vorige afspeelbron is behouden.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Bekende componentresponsen</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Taal en regionale instellingen</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Grote zaal</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lavendel</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Kanaalindeling</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Links</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Links-rechtsbalans</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Verversingsinterval van niveau-indicator</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Niveaus verversen</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Bibliotheek is groter dan 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Licht</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limiter</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Lineair</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Lineaire routeversterking (negatief = omkeren)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Audioapparaten weergeven</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Lijst met plaatsen en bladwijzers</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Lijstweergave</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Luisterpreset</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Live</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>De actieve indeling verschilt van de voorbereide indeling</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Preset laden</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>EQ vergrendelen</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Equalizerinstellingen vergrendelen</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritmisch</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Zoeken in:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Loudnesscompensatie</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Laagdoorlaat</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Lage shelving</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Low-shelffilter</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Make-upversterking</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Profielen beheren</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandoline</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Fabrikant</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Maximumfrequentie</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Maximum van 32 versterkerprofielen bereikt.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Maximale stereobreedte</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Meten</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Meet met een microfoon hoe uw luidsprekers en de ruimte het geluid veranderen en bekijk een voorbeeld van de voorgestelde EQ-correcties voor weergave.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Respons van luidsprekers, kamer en microfoon meten</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Gemeten keten</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Gemeten luisterpositie</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Gemeten modelcorrectie wordt toegevoegd aan uw luister-EQ. U kunt nog steeds bas toevoegen of elke band aanpassen. Bevat conservatieve versterkingsgrenzen; effecten van kamer en versterker vereisen een systeemmeting.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Gemeten respons</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Gemeten respons, indien beschikbaar. De verticale schaal is in relatieve dB.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Gemeten responsen moeten minstens twee octaven overlappen.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Meetomstandigheden zijn verplicht.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Meetomstandigheden: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Meetgegevens waren onvolledig.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Meting mislukt. Probeer een hoger testniveau of plaats de microfoon dichterbij.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Meting mislukt: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Meting gestopt.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Meting: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Meters tonen de huidige weergave</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Microfoonversterking</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Microfoon</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Microfoonaanpassing %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Microfoon-EQ is uitgeschakeld.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Microfoontoegang is uitgeschakeld.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>De audiobrug voor de microfoon is niet gestart</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Microfoonopname stopte tijdens het afspelen</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Microfoonopname stopte tijdens de test</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Microfoonfout: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Microfoonfilter verscheen niet</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Microfoonfilter verdween</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Microfoonversterking aanpassen</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Microfooningangsapparaat</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>De verwerking van de microfoonopname is vastgelopen</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>De microfoonopname clipt. Verlaag de microfoonversterking of boost en herhaal de meting.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Microfoonrespons</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Microfoonroute</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Time-out bij het starten van de microfoon</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Middernacht</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Minimumfrequentie</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Munt</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Ontbrekende RIFF-opvulbyte</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Ontbrekende optiewaarde</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Ontbrekende of onvolledige WAVE-audiogegevens</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Ontbrekende, dubbele of te grote WAVE-formaatmetadata</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Mix</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mengpaneel</translation>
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
      <translation>Mos</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Verplaats naar rechts voor een bredere aanpassing.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Beweeg naar L of R om het tegenoverliggende kanaal te verzwakken; in het midden blijven beide op volledig niveau</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Films</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Meerdere WAVE-gegevensblokken worden niet ondersteund</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Muziekmodus</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Dempen</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Mijn apparatuur</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Naam</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>Natuurlijke microfoon-EQ</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Natuurlijke microfoon-EQ aan · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Natuurlijke microfoonequalizer aan of uit</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Marineblauw</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Nieuwe map</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Nieuw profiel</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Nieuw gerenderd WAVE-bestand</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Nachtelijk luisteren</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Nee</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Geen actieve audiostreams van toepassingen.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Geen audioroute gevonden</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Geen geïmporteerde apparatuurcorrectie geselecteerd.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Geen gemeten versterkercorrectie geselecteerd. Commerciële frequentiebereikspecificaties zijn onvoldoende om een correctiecurve af te leiden.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Geen microfoon aangesloten.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Geen modelcorrectie geselecteerd. Uw luister-EQ werkt normaal.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Geen nieuwere gepubliceerde versie gevonden. Gedownloade installatieprogramma’s worden ook gecontroleerd.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Geen uitgangsapparaat beschikbaar.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Geen uitgangsapparaat aangesloten.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Er was geen afspeelbron gekozen, dus %1 wordt gebruikt. U kunt dit wijzigen bij Afspeelbron.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Nee op alles</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Geen — mijn eigen EQ gebruiken</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Onvoldoende breedbandige referentiegegevens.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Notenraster</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Nu afspelend: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Getal- en datumnotatie</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Aantal equalizerbanden</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Oceaan</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Octaaf</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Offline</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Offline WAVE-renderen</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Offline bewerken — huidige weergave ongewijzigd laten</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Offline bewerken. De huidige weergave behoudt de laatste live Studio-configuratie.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Offline renderen en stille metertests ondersteunen alle kanalen.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Omnidirectionele luidspreker</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Aan · Afspelen via %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Alleen PCM16/24/32 of float32 WAVE wordt ondersteund</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Alleen RIFF/WAVE met little-endian bytevolgorde wordt ondersteund</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Er start bij het aanmelden maar één SoundCurrent-app. Inschakelen vervangt de opstartinstelling van de andere app. De app start op de achtergrond als een systeemvakpictogram beschikbaar is.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Openen</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Studio-configuratie openen</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Open het VB-Audio-configuratiescherm voor kabellatentie en interne samplefrequentie. Wijzigingen tijdens het afspelen kunnen de weergave onderbreken.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>VB-CABLE-configuratiescherm openen</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Een opgeslagen volledige instelling (.scall) voor Studio en EQ openen</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Alles openen</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Audiostream openen</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Kabelopnamestream openen</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Kabelopnameapparaat openen</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Apparaat openen</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Volumeregeling van apparaat openen</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Leesinterface voor microfoon openen</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Versiedownloads openen</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Luidsprekerapparaat openen</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Uitgangsstream voor luidsprekers openen</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Schrijfinterface voor testweergave openen</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Open de geschatte respons en correctie in de editor. Er wordt nog niets opgeslagen of toegepast.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Updatemap openen</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Installatie van %1 wordt geopend...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Oranje</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Buitenluidspreker</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Uitvoer bestaat al; kies een nieuwe bestandsnaam</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Uitgangsapparaat</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Uitgangsapparaat is niet meer beschikbaar</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>De uitvoer overschrijdt de RIFF/WAVE-limiet van 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Uitgangsversterking</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Uitgang heeft geen volumekanalen</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Uitvoer, buffering, weergave, taal, opstarten en updates</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Totale uitgang</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Lichtblauw</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Lichtgroen</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Palet</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Paneelluidspreker</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Papier</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Hogere map</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Plakken</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Piek</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Piek vóór clipping: %1; geclipte samples: %2; ongeldige samples: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Piekplafond</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Piek vasthouden</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Piekmarkeringen</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Klokfilter</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Klokfilter</translation>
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
      <translation>Roze</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Roze ruis</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Live PipeWire-streams ondersteunen maximaal 64 kanalen; gebruik offline rendering voor grotere kanaalindelingen</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>PipeWire-stream mislukt</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Speel testaudio op laag volume en bekijk voorgestelde wijzigingen aan de weergave-EQ</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Weergave</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Afspeelmonitor</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Afspeelbron</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Apparaat voor afspeelbron</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Logaritmische sweep van 20 Hz tot 25 kHz wordt afgespeeld</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Bruine ruis afspelen gedurende ongeveer %1 seconden</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Roze ruis afspelen gedurende ongeveer %1 seconden</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Testaudio op laag volume wordt afgespeeld. Stop als het onaangenaam is.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Witte ruis afspelen gedurende ongeveer %1 seconden</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Sluit uw microfoon aan om een microfoonprofiel te selecteren</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Pruim</translation>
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
      <translation>Draagbare PA-luidspreker</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Eindversterking</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Versterking na de equalizer</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>De uitgangsversterking moet eindig zijn en tussen -84 en +24 dB liggen</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Eindversterkingswaarde in decibel</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Presence</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Presence-frequentie</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Presetnaam:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Wijzigingen aan presets, EQ-banden, eindversterking en balans voorkomen</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Voorbeeld</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Het voorbeeld is tijdelijk. Sluiten van de editor herstelt de vorige correctie.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profiel</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Profieldetails</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Profiel overschrijdt de grens van 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Profielbibliotheek is groter dan 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Profielmetadata is te lang.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profiel moet leesbaar en kleiner dan 64 KiB zijn.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profielen worden onmiddellijk toegepast zodra u ze selecteert.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profielen vereisen 1–32 correctiefilters.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Gepubliceerde meetbronnen: &lt;a href="https://www.spinorama.org/"&gt;Luidsprekermetingen / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton-kalibratie per serienummer&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP-kalibratie per serienummer&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann-microfoongrafieken&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020-responsgrafiek&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Versterkermetingen&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Gepubliceerde profielen vereisen een HTTPS-meetbron.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Gepubliceerde versies konden niet worden gecontroleerd. Gebruik Versiedownloads openen; gedownloade installatieprogramma’s worden nog steeds lokaal gedetecteerd.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Gepubliceerde respons en bewerkbare correctiecurves</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Gepubliceerde update %1 is beschikbaar. Open de versiedownloads, installeer over deze versie en open de app opnieuw.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>De gepubliceerde update %1 is beschikbaar. Gebruik Update installeren om deze te downloaden, te controleren en te installeren.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Krachtige bas</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Paars</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Logaritmische sweep op laag volume</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Afsluiten</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Sluit %1 volledig af voordat u de app verwijdert.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Sluit %1 volledig af voordat u bijwerkt. Na het sluiten van het venster blijft de app actief. Verwijderen is niet nodig.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>SoundCurrent Studio afsluiten</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Sluit elke actieve SoundCurrent-app af voordat u het gedeelde stuurprogramma wijzigt. Bij het verwijderen van één app blijft het stuurprogramma behouden als de andere app het nog gebruikt.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Sluit alle actieve equalizers af voordat u het stuurprogramma installeert. Bij het verwijderen van de laatste SoundCurrent-app biedt het verwijderprogramma aan om VB-CABLE te verwijderen. Andere software kan de kabel ook nodig hebben. Extra A/B-kabels zijn niet inbegrepen.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>App afsluiten</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Sluit actieve SoundCurrent-apps en wacht tot het audioherstel is voltooid voordat u het gedeelde audiostuurprogramma wijzigt.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Sluit het volgende voordat u VB-CABLE wijzigt: %1.</translation>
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
      <translation>Audioapparaat lezen</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Identificatie van audioapparaat lezen</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Naam van audioapparaat lezen</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Eigenschappen van audioapparaat lezen</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Kabelaudio lezen</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Kabelopname-interface lezen</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Kanaalindeling van kabel lezen</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Grootte van kabelpakket lezen</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Luidsprekermasker van kabel lezen</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Identificatie van standaarduitgang lezen</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Standaarduitvoerapparaat lezen</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Microfoonmengformaat lezen</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Grootte van microfoonpakket lezen</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Microfoonsamples lezen</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Grootte van volgend kabelpakket lezen</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Volgend microfoonpakket lezen</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Vulniveau van uitvoerbuffer lezen</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Uitvoerniveau lezen</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Dempingsstatus van uitgang lezen</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Luidsprekerniveau lezen</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Luidsprekermengformaat lezen</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Dempingsstatus van luidsprekers lezen</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Uitgangsinterface van luidsprekers lezen</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Luidsprekervolume lezen</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Vulniveau van buffer voor testweergave lezen</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Mengformaat van virtuele uitgang lezen</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Achter links</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Achter rechts</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Recente plaatsen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Rood</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Opnieuw uitvoeren</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Laatste ongedaan gemaakte equalizerwijziging opnieuw uitvoeren</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>De laatste ongedaan gemaakte wijziging op de geselecteerde pagina opnieuw uitvoeren (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Referentievergelijkingen bevatten de invloeden van de geluidsbron, de ruimte en de referentiemicrofoon. Dit is geen geïsoleerde of gecertificeerde microfoonmeting.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Toepassingen vernieuwen</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Apparaten verversen</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Relatieve metingen omvatten de respons van luidsprekers, kamer en microfoon. De voorgestelde wijzigingen zijn beperkt tot 3 dB per gemeten frequentie.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Kabelaudio vrijgeven</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Microfoonpakket vrijgeven</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Luidsprekerbuffer vrijgeven</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Buffer voor testweergave vrijgeven</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Melden wanneer updates beschikbaar zijn of opnieuw starten nodig is</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>VB-CABLE verwijderen?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Punt verwijderen</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Selectie verwijderen</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Geselecteerde route verwijderen</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Ook het gedeelde VB-CABLE-stuurprogramma verwijderen? Andere gebruikers, opname-apps of spraakprogramma’s hebben het mogelijk nodig. Bevestig om het officiële verwijderprogramma te openen en klik op Remove Driver. Weiger om de kabel te behouden en alleen SoundCurrent te verwijderen.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Hernoemen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Audiobestand renderen…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Renderen geannuleerd; geen uitvoerbestand gepubliceerd</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Renderen: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Gerenderd: kanalen %1 -&gt; %2, frames %3 bij %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>%1 kanalen gerenderd. Geclipte samples: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Renderen…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Onvolledige VB-CABLE-installatie herstellen</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Resetten</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Accentkleur herstellen</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Alles opnieuw instellen</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Alle toepassingsinstellingen opnieuw instellen en afsluiten? Aangepaste apparatuurprofielen en opgeslagen bestanden blijven behouden. Dit kan niet ongedaan worden gemaakt.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Alle routering resetten</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Effecten resetten</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Microfoontoon resetten</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Vlakke respons herstellen</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Responsgegevens (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Respons heeft meer dan 4096 punten.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Responsfrequenties moeten oplopen, met eindige waarden binnen de grenzen.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Respons heeft geen bruikbaar audiobereik.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Responsimport</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Respons vereist 2–4096 gemeten punten.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Start Windows opnieuw op voordat u VB-CABLE gebruikt. De audio-instelling is voltooid, maar het stuurprogramma en de instellingen vereisen een herstart van het systeem.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Start Windows opnieuw voordat u de equalizer of VB-CABLE-instellingen gebruikt. Wijzigingen aan de audiodriver vereisen een herstart van het systeem.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Nu opnieuw starten met de gekozen taal en notaties. Het geluid valt kort weg terwijl de app opnieuw start.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Standaardinstellingen herstellen</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>De ongedaan gemaakte EQ-instelling herstellen (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Vorige EQ-instelling herstellen (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Opnieuw proberen</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Galm</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Galmdemping</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Galmuitsterftijd</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>De galminstellingen liggen buiten het ondersteunde bereik</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Mix van galmsignaal</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Percentage galmsignaal</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Galmsignaal · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Geschat profiel bekijken</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Ritmische echo</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Rechts</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Testtaal van rechts naar links</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Ruimtegalm</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Roos</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>De versterking van de route moet tussen -120 en +12 dB liggen</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Routes naar geselecteerd uitgangskanaal</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Salie</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Zand</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Opslaan</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Alles opslaan</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>EQ-preset opslaan</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Studio-configuratie opslaan</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Alles opslaan als…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Opslaan als</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Kopie opslaan</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Afbeelding opslaan</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Gewijzigd profiel opslaan?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Preset opslaan</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Profiel opslaan</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Systeemresponsprofiel opslaan</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Sla uw werk op en sluit de actieve app volledig af voordat u doorgaat. Als u het venster sluit, blijft de app op de achtergrond actief.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Preset ‘%1’ opgeslagen.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Scrollsnelheid</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Zoeken op merk, serie, model of meetomstandigheden</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Tweede virtuele kabel voor microfoon-EQ</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Selecteer een filter om bij te werken of verwijder filters voordat u er meer toevoegt</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Alles selecteren</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Band %1 selecteren</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Selecteer één tot acht bekende componentresponsen.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Selecteer deze band om frequentie, versterking en Q te bewerken</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Geselecteerd audioapparaat is niet beschikbaar</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Geselecteerde band</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Filter-Q van geselecteerde band</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frequentie van geselecteerde band</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Versterking van geselecteerde band</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Geselecteerd kanaal</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>EQ-filters van geselecteerd kanaal</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Geselecteerd uitgangsapparaat is niet meer beschikbaar</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Geselecteerde uitgang is losgekoppeld. Overgeschakeld op automatische uitgang.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>De geselecteerde luidsprekers zijn losgekoppeld</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Afzonderlijke tonen op laag volume</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Luidsprekerniveau op maximaal instellen voor EQ</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Uitvoerniveau instellen</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Dempingsstatus van uitgang instellen</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Route instellen</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>%1 instellen voor %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Het gedeelde %1-stuurprogramma wordt ingesteld...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Instellingen</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Instellingen &amp;&amp; kalibratie</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>De instellingen zijn opnieuw ingesteld.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Configuratie kan niet worden gelezen of is groter dan 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Het installatieprogramma kon het stuurprogramma niet controleren. U kunt het opnieuw proberen met %1 in de app of het Startmenu.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Het installatieprogramma opent het ondertekende installatieprogramma van VB-Audio. Klik op Install Driver en start Windows opnieuw op voordat u de equalizer of de VB-CABLE-instellingen gebruikt.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>De gedeelde EQ en kanaal-EQ overschrijden 96 filters; verwijder enkele kanaalfilters</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Het verwijderen van het gedeelde audiostuurprogramma is niet voltooid. Deze app is behouden zodat u het opnieuw kunt proberen. Sluit alle actieve SoundCurrent-apps volledig af en probeer opnieuw te verwijderen.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Snelkoppeling</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Kortere intervallen verversen niveaus vaker en gebruiken meer CPU; de aanvoer van audio kan de werkelijke snelheid beperken</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>EQ-responscurve tonen</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Toon een dalende piekvasthoudlijn op elk frequentieniveau</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Geavanceerde regelaars tonen</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Akkoorden tonen</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Wijzigingsdatum tonen</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Eerdere opdrachten weergeven</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Verborgen bestanden tonen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Meer opdrachten weergeven</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Toon wat er wordt afgespeeld</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Piekmarkeringen op frequentieniveaus tonen</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Zachte noten tonen</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Toon alleen opgeslagen aangepaste profielen.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Grootte tonen</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Type tonen</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Zijkant links</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Zijkant rechts</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Zijbalk</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Grootte</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Grootte van opnamebuffer bepalen</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Grootte van uitvoerbuffer bepalen</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Grootte van buffer voor testweergave bepalen</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Hemel</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Korte echo</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Leisteen</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Kleine luidsprekers</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Kleine kamer</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Kleinere buffers verminderen vertraging maar kunnen gekraak veroorzaken. Automatisch behoudt de Linux-standaarden en vraagt 40 ms op Windows. Apparaten kunnen dit verzoek aanpassen. Toepassen herstart actieve audio kort.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Zachte hoge tonen</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Geluidseffecten</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio is al aanwezig. Als stuurprogramma-instelling ingeschakeld blijft, registreert het installatieprogramma deze app en houdt het gedeelde stuurprogramma beschikbaar voor de andere SoundCurrent-app.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio is gereed. Open de app en kies uw luidsprekers of hoofdtelefoon.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio biedt na installatie een eigen microfoonroute. Met VB-CABLE vereist gelijktijdige microfoon- en luidspreker-EQ een afzonderlijk geïnstalleerde tweede kabel (A of B). Selecteer die kabel in opname-apps. Automatisch geeft de voorkeur aan de SoundCurrent-route als deze beschikbaar is.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio leidt de weergave door de app. Kies uw fysieke luidsprekers of hoofdtelefoon in de app. De bijbehorende hardwarestuurprogramma’s blijven behouden.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ verwerkt de weergave al. Sluit die app af voordat u SoundCurrent Studio inschakelt.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>SoundCurrent Studio offline renderer (geen audioapparaat nodig)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Volledige SoundCurrent-configuratie (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent heeft een virtueel audio-eindpunt nodig om uw weergave om te leiden en installeert er zelf geen. Installeer een virtuele audiodriver van de website van de maker en start Windows daarna opnieuw op.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>SoundCurrent-meting met sweep of tonen; relatief ten opzichte van de mediaan; microfoon-EQ omzeild. Afspeel-EQ kan inbegrepen zijn.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Soundbar</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Bron</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Bron: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Luidspreker</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Luidspreker- &amp;&amp; kamerkalibratie</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Luidspreker- en kamercontrole</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Luidspreker- en kamermeting</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Luidsprekerfilter valt buiten conservatieve grenzen</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Luidsprekerfabrikant</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Het luidsprekerkanaalmasker komt niet overeen met het aantal kanalen</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Luidsprekermodelprofiel</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Details van luidsprekerprofiel</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Luidsprekerprofielbron ontbreekt</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Luidsprekertype</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Modelcorrectie voor luidspreker/versterker</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Spectrogram</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Spectrum</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: de correctieversterking is beperkt tot %1 en Q tot %2. Versterkingen onder %3 worden weggelaten. Uw luisterpreset wordt afzonderlijk toegevoegd.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Kabelopname starten</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Microfoonopname starten</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Begin zacht. Verhoog alleen als de microfoon de tonen niet kan horen.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Luidsprekeruitgang starten</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Testweergave starten</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Starten wanneer ik me aanmeld</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Opstarten</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Staal</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Waarde verlagen</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Waarde verhogen</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Stereobreedte</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Steen</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Stop de microfoonkalibratie voordat u de audiodriver wijzigt.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Tonen stoppen</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Aantal Studio-kanalen</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Uitgangsniveaus van Studio-kanalen</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Studio-kanalen &amp;&amp; effecten</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Studio-effectpreset</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Het Studio-profiel bevat een ongeldig booleaans veld</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Het Studio-profiel bevat een ongeldig numeriek veld</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Geselecteerd Studio-kanaal</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Studio-instellingen gereed. Schakel afspelen in op het tabblad Equalizer.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Studio-configuratie (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Studio-configuratie geladen voor offline beoordeling. Schakel offline bewerken uit om deze live te gebruiken.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Studio-configuratie opgeslagen.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Trek bekende gemeten responsen af van de ketenrespons en bekijk de geschatte correctie.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Voorgestelde EQ toegepast. Gebruik Preset opslaan om deze te bewaren.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Voorgestelde wijzigingen aan de weergave-EQ</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Surroundluidspreker</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Accentkleur van systeem</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Systeemresponsprofieleditor geopend. Opgeslagen profielen zijn beschikbaar in de apparatuurbibliotheek.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Systeemvolume</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>TV-dialogen</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>De uitklinktijd moet tussen 0 en 30 seconden liggen</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Blauwgroen</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Kanaalmeters testen met een stil gegenereerd signaal</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Testniveau</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Testniveau valt buiten het toegestane bereik</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Testmodus</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Die plek ligt te dicht bij een bestaande band. Sleep in plaats daarvan die band.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Het VB-CABLE-pakket ontbreekt. Herstel de SoundCurrent-installatie.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>De audioprocessor is onverwacht gestopt.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>De hulp voor het controleren van de audiogereedheid ontbreekt. Herstel de installatie van SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>De aangepaste bibliotheek bevat maximaal 256 profielen.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Het gedownloade installatieprogramma is na de controle gewijzigd. Er is niets geïnstalleerd.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Het gedownloade installatieprogramma komt niet overeen met de gepubliceerde controlesom van de release en is verwijderd. Er is niets geïnstalleerd.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Het gedownloade installatieprogramma heeft een ongeldige digitale handtekening en is verwijderd. Er is niets geïnstalleerd.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>De stuurprogrammabeheerder is niet ondertekend. Installeer een ondertekende versie van SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Het stuurprogrammapakket is onvolledig of Windows kan de handtekening niet verifiëren.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>De equalizer heeft al het maximale aantal banden (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>De onvolledige VB-CABLE-installatie is verwijderd. Start Windows opnieuw op, open %1 opnieuw, klik op Install Driver en start daarna nogmaals opnieuw op.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Het installatieprogramma kon niet worden gestart. Open de updatemap en voer het uit nadat u de app hebt afgesloten.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>De installatiehulp die audioroutes behoudt ontbreekt.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>De gedeelde stuurprogrammabeheerder ontbreekt. Herstel de installatie van de app.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>De update kon niet worden opgeslagen in de updatemap. Er is niets geïnstalleerd.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>De update kon niet worden gecontroleerd omdat de gepubliceerde controlesom ontbreekt. Er is niets geïnstalleerd.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Het downloaden van de update is niet voltooid. Er is niets geïnstalleerd.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>De updaterespons was ongeldig. Er is geen installatieprogramma geopend.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>De releasehandtekening van de update ontbreekt of is ongeldig. Er is niets geïnstalleerd.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Thema</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Standaard van thema</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Deze Studio-indeling heeft meer kanalen dan het uitgangsapparaat. Gebruik offline bewerken of selecteer een geschikt apparaat.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Dit importeert gemeten RESPONS, geen reeds omgekeerde EQ-versterkingen. Bevestig het apparatuurtype. Absolute geluidsdrukniveaus moeten vóór import worden genormaliseerd.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Dit is een geschatte restrespons, geen gecertificeerde apparatuurmeting. Onbekende invloeden van kamer, microfoon, kleding, plaatsing of interface blijven inbegrepen. Gepubliceerde curves passen mogelijk niet bij uw opstelling. Corrigeer geen diepe uitdovingen of ongemeten frequenties.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Dit profiel is gewijzigd. Een aangepaste kopie opslaan voordat u vertrekt?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Wachttijd voor equalizeruitgangsapparaat verstreken: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Te weinig testaudio bereikte de microfoon. Plaats deze dichterbij of verhoog het testniveau iets.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Te veel filters op een Studio-kanaal</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Te veel Studio-audioverbindingen</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>PA-luidspreker voor tournees</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Transiëntmarkeringen</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Vertaaldekking: %1 van %2 berichten. Ontbrekende vertalingen gebruiken Engels. Taalpakketten zijn niet geverifieerd en wachten op beoordeling door moedertaalsprekers.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Detail in hoge tonen</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Niveauaanpassing</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Niveauaanpassing · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Afgekapt WAVE-bestand</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Afgekapte gegevensblokheader</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Afgekapte uitbreidbare WAVE-formaatstructuur</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Stemapparaat</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Equalizer uitschakelen</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Equalizer inschakelen</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Zet gemeten responsgegevens om in een correctiecurve.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Schakel de equalizer of microfoon-EQ in voor het voorbeeld.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Schakel afspelen uit voordat u een nieuwe live kanaalindeling toepast</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Type</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukelele</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Niet-geclassificeerde apparatuur</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Ongedaan maken</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Laatste equalizerwijziging ongedaan maken</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>De laatste wijziging op de geselecteerde pagina ongedaan maken (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Verwijderen</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Onbekend</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Onbekende toepassing</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Onbekende optie: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>EQ ontgrendelen</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Ontgrendel regelaars en voltooi de meting voordat u profielen bewerkt.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Luidsprekers inschakelen voor EQ</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Niet-ondersteund Studio-profielbestandformaat</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Niet-ondersteunde WAVE-samplefrequentie of aantal kanalen</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Niet-ondersteund aantal kabelkanalen</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Niet-ondersteund apparatuurprofielschema (verwacht 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Niet-ondersteund apparatuurschema (2/3/4 verwacht).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Niet-ondersteund subtype van het uitbreidbare WAVE-formaat</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Niet-ondersteund filtertype.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Niet-ondersteunde microfoonkanaalindeling</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Niet-ondersteund opnameformaat</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Niet-ondersteunde luidsprekerkanaalindeling of samplefrequentie</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Niet-ondersteund sampleformaat voor de luidsprekermix</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Niet-ondersteund luidsprekerprofielschema</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Bijwerken</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Update %1 is gedownload en gecontroleerd: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Update %1 is gedownload: %2. Sluit af, installeer over de bestaande app en open deze opnieuw.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Update %1 is ondertekend met de SoundCurrent-releasesleutel en komt overeen met de gepubliceerde controlesommen.

%2 wordt afgesloten en het installatieprogramma wordt geopend. Nu installeren?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Downloadmap voor updates</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Selectie bijwerken</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Gebruik: %1 [opties]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Gebruik een stille kamer. Meet luidsprekers, kamer en microfoon samen; resultaten omvatten de microfoonrespons.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Gebruik een geïmporteerde meting van de volledige keten. Selecteer alleen gemeten responsen van componenten uit die keten. Correctiefilters worden nooit afgetrokken.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Systeemtaal gebruiken</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Regionale systeeminstellingen gebruiken</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Gebruik het geselecteerde profiel voor dit apparaat.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Gebruik zonder virtueel audiostuurprogramma: kies een vrije uitgang waarop niets is aangesloten, ingesteld op 48 kHz. Alles wat erop wordt aangesloten, speelt ook het onbewerkte geluid af.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Door gebruiker geïmporteerde relatieve frequentierespons; geef vóór gebruik de microfoonoriëntatie / het serienummer of de meetomstandigheden van de luidspreker op.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Door gebruiker gemaakt profiel</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE is als stuurprogramma geregistreerd, maar heeft geen bruikbare audio-eindpunten. Het installatieprogramma biedt herstel aan: verwijder het stuurprogramma, start opnieuw op, installeer het opnieuw en start nogmaals opnieuw op.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE is al geïnstalleerd. Start Windows opnieuw op voordat u de equalizer of VB-CABLE-instellingen gebruikt als het zojuist is geïnstalleerd of bijgewerkt. Kies anders uw luidsprekers in SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE is al aanwezig en wordt opnieuw gebruikt. SoundCurrent herstelt uw normale uitvoer wanneer het wordt uitgeschakeld of u %1 gebruikt.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE is niet geïnstalleerd. Open "%1" en start Windows opnieuw op voordat u de kabelinstellingen opent.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE is niet aanwezig. Start Windows opnieuw op als daarom is gevraagd en probeer de audio-instelling opnieuw.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE is nog aanwezig. Start Windows opnieuw op en probeer SoundCurrent opnieuw te verwijderen als bij het verwijderen om een herstart is gevraagd. Voltooi anders Remove Driver in het officiële installatieprogramma.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>De controlesom van het VB-CABLE-pakket komt niet overeen. Herstel de installatie.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Het verwijderen van VB-CABLE is niet voltooid. Deze app is behouden zodat u het opnieuw kunt proberen.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE leidt de weergave door de app. Kies de luidsprekers in SoundCurrent. VB-CABLE is software van VB-Audio die met donaties wordt ondersteund: https://vb-cable.com — donaties zijn welkom.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>VB-CABLE-instellingen</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>De VB-CABLE-instellingen konden niet worden geopend. Start Windows opnieuw op als het stuurprogramma zojuist is geïnstalleerd of bijgewerkt en probeer het opnieuw.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Het instellen van VB-CABLE is voltooid. Start Windows nu opnieuw op voordat u de equalizer of VB-CABLE-instellingen gebruikt. Uw eerdere standaardaudioapparaten zijn behouden waar ze nog beschikbaar waren.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Voor het instellen van VB-CABLE moet Windows opnieuw worden opgestart. Start opnieuw op voordat u de equalizer gebruikt of de instellingen van VB-CABLE opent.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Het instellen van VB-CABLE is geannuleerd of niet voltooid (code %1). SoundCurrent blijft geïnstalleerd zodat u het opnieuw kunt proberen.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE heeft nog steeds geen bruikbare afspeel- of opnameapparaten. Voltooi Remove Driver in het officiële installatieprogramma, start Windows opnieuw op en open %1 opnieuw om het stuurprogramma opnieuw te installeren. CABLE Input en CABLE Output moeten in de geluidsinstellingen van Windows zijn ingeschakeld.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>De volumeconfiguratie van VB-CABLE is onvolledig (code %1). SoundCurrent blijft geïnstalleerd. Open de installatie van het audiostuurprogramma met beheerderstoestemming en start Windows opnieuw op.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE is behouden omdat de andere SoundCurrent-app is geïnstalleerd. Verwijder het met de laatste app als geen andere software het nodig heeft.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vectorscoop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Weergave</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Altviool</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Viool</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>De virtuele uitgang vereist een ondersteunde kanaalindeling van 48 kHz in drijvendekommaformaat</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Stemfocus</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Stem</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>WAVE-audio (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>De WAVE-uitvoer overschrijdt de opgegeven lengte</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Wachten op een microfoon.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Warm</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Warme zaal</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Warmte</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Golfvorm</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Waar Windows geluid naartoe stuurt voor verwerking: SoundCurrent Audio of een ander virtueel audiostuurprogramma. Het moet 48 kHz gebruiken en wordt verborgen in de uitvoerlijst zolang het is geselecteerd.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Witte ruis</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Volledig luistersysteem</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Breedte</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>Windows-audio-COM is niet beschikbaar</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows kon de handtekening van het uitvoerbare VB-Audio-bestand niet verifiëren.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows heeft een stuurprogrammaregistratie voor VB-CABLE, maar geen bruikbare audio-eindpunten van de kabel. Controleer eerst of CABLE Input en CABLE Output zijn ingeschakeld in de geluidsinstellingen van Windows. Om opnieuw te installeren: klik op Remove Driver in het officiële installatieprogramma dat hierna opent, start Windows opnieuw op, open vervolgens %1 opnieuw in de app en klik op Install Driver. Start nogmaals opnieuw op voordat u audio via SoundCurrent afspeelt. Het verwijderen van deze gedeelde kabel heeft gevolgen voor andere apps die deze gebruiken.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows heeft een vermelding van het VB-CABLE-stuurprogramma, maar het afspeel- of opname-eindpunt is niet beschikbaar. Open %1 om dit te herstellen als u al opnieuw hebt opgestart. Schakel CABLE Input en CABLE Output in de Windows-geluidsinstellingen in als ze zijn uitgeschakeld.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows vraagt om goedkeuring van de beheerder voor de ondertekende stuurprogrammabeheerder. Het installatieprogramma meldt of opnieuw opstarten nodig is.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Wijn</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Luidsprekerbuffer schrijven</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Testweergave schrijven</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Onjuist aantal door dubbele punten gescheiden velden</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Ja</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Ja op alles</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Nul schakelt elk effect uit. Deze luistereffecten gelden voor luidsprekerweergave, niet voor microfooncorrectie.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>0-30 seconden toevoegen om effecten te laten uitklinken</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>EQ, effecten, versterking en demping omzeilen</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>automatische EQ-niveaumarge uitschakelen</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>expliciete matrixversterking; elke route verwijdert de standaardroutes</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>interfacetaal; niet-ondersteunde taalcodes gebruiken Engels</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>optioneel hoogdoorlaatfilter voor het kanaal</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>optioneel laagdoorlaatfilter voor het kanaal (bijv. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>niveaucorrectie van het uitvoerkanaal, -60 tot +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>algehele versterking na verwerking, -84 tot +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>peaking-EQ voor één uitvoerkanaal; herhaal indien nodig</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>aandeel bewerkt signaal 0-1 (schakelt delay in)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>aandeel bewerkt signaal 0-1 (schakelt galm in)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>