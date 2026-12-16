<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="de" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (derzeit ausgewählt)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (Originalmodell; nicht SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (Auswahl wiederhergestellt)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [benutzerdefiniert]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> und </translation>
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
      <translation> · Mono</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · kein USB-Mikrofon erkannt</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · Stereo</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

Technische Details:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Das Verzeichnis konnte nicht gefunden werden.
Stellen Sie sicher, dass der Verzeichnisname richtig ist.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Die Datei konnte nicht gefunden werden.
Stellen Sie sicher, dass der Dateiname richtig ist.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Die Anwendung bleibt geöffnet; Ihre Einstellungen wurden beibehalten.</translation>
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
In Ihre Bibliothek importieren?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: gemessen %2%3 dB; vorgeschlagen %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: Signal %2, Hintergrund %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: zu leise für eine Messung</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>Die Datei %1 existiert bereits.
Soll sie überschrieben werden?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 wurde getrennt. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>%1 fehlgeschlagen (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 läuft bereits oder die Instanzsperre ist nicht verfügbar</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 läuft. Beenden Sie es, bevor Sie SoundCurrent verwenden.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Die Einrichtung von %1 wurde nicht abgeschlossen. %2 selbst ist installiert. Verwenden Sie %3 im Startmenü, um es erneut zu versuchen; den Grund finden Sie in den Einrichtungsdetails.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Die Einrichtung von %1 wurde nicht abgeschlossen. Versuchen Sie es erneut über die Verknüpfung im Startmenü.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' ist schreibgeschützt.
Möchten Sie die Datei trotzdem löschen?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 Sekunden (Standard: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (Standard: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (Standard: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (Standard: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 Ausgabekanäle (Standard: Anzahl der Eingabekanäle)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 Kanäle</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Eine Komponente darf nicht doppelt oder von sich selbst abgezogen werden.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Eine gemessene Gesamtkettenantwort ist erforderlich; Korrekturfilter können nicht abgezogen werden.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Eine gemessene Komponentenantwort ist erforderlich; Korrekturfilter können nicht abgezogen werden.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Ein privates Laufzeitverzeichnis für den Benutzer ist erforderlich</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Abbrechen</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Akzentfarbe</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akustisch</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Aktiv / passiv / unbekannt</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Ein JSON-Profil zur gespeicherten Bibliothek hinzufügen.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Filter hinzufügen</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Punkt hinzufügen</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Stellen Sie den Ausgangspegel nach dem EQ zwischen -60 und +12 dB ein. Eine höhere Verstärkung kann zu Übersteuerung führen.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Dieses Klangband ausgehend vom natürlichen Stimmprofil anpassen</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Einstellbarer systemweiter Equalizer für PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Erweitert</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Erweiterte Klangregler</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Luftigkeit</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Alle Marken</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Alle Geräte</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Alle Baureihen</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Alle Dateien (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Alle Hersteller</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Alle Lautsprechertypen</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Alle Untertypen</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Echten Ausgang als Wiedergabequelle zulassen</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>VB-CABLE ebenfalls entfernen (verwendet das offizielle Entfernungsprogramm; Neustart erforderlich)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Bernstein</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Verstärkerdetails</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Verstärker</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Verstärker / Receiver</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profil des Verstärkermodells</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Details zum Verstärkerprofil</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Verstärkerprofile erfordern elektrische Messungen mit bekannter Lautsprecherlast, bekanntem Eingangssignal und bekannten Klangreglereinstellungen. Importieren Sie eine gemessene Korrekturdatei; aus Werbeangaben werden keine Verstärkerkurven abgeleitet.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitude</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Ein Anwendungsupdate wurde installiert. Beenden Sie die App und öffnen Sie sie erneut, um das Update zu laden. Beim Schließen dieses Fensters läuft die alte Version weiter.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analyse &amp;&amp; Kalibrierung</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Analyse-Abtastrate</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Ein weiterer virtueller SoundCurrent-Studio-Ausgang läuft bereits</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Eine andere SoundCurrent-App oder eine Audiotreibereinrichtung läuft. Beenden Sie diese, bevor Sie diese App öffnen.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Ein anderer SoundCurrent-Equalizer läuft. Beenden Sie EQ oder Studio, bevor Sie die andere App öffnen.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Ein anderer SoundCurrent-Mikrofonfilter läuft</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Ein anderer Equalizer-Audioweg ist vorhanden: %1. Beenden Sie die zugehörige App, bevor Sie SoundCurrent verwenden.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Darstellung</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Anwendungsmixer</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Anwendungsstreams sind nicht verfügbar. Der PulseAudio-Kompatibilitätsdienst von PipeWire und pactl sind erforderlich.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Anwendungsstreams auf dem aktuellen Ausgabegerät. Diese Regler ändern die anwendungsspezifischen Lautstärken des Betriebssystems.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Anwendungsupdate</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Anwendungsupdates</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Angewendet</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Anwenden</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Verstärkerkorrektur anwenden?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Änderungen übernehmen</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Nur anwenden, wenn diese Bedingungen zu Ihrem System passen.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Profil anwenden</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Einstellungen anwenden</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Vorgeschlagenen EQ anwenden</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Sind Sie sicher, dass Sie '%1' löschen möchten?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Pfeiltasten ändern den ausgewählten Punkt; Entf entfernt ihn.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Die Audiobrücke wurde nicht gestartet</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Audiopufferung</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Audiotreiber einrichten</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Die Audiotreibereinrichtung ist abgeschlossen. Starten Sie Windows neu, bevor Sie SoundCurrent verwenden.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Die Audiotreibereinrichtung wurde nicht abgeschlossen: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Audiofehler: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Audiowiederherstellungshilfe</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Der Helfer zur Wiederherstellung der Audioroute konnte nicht gestartet werden. Reparieren Sie SoundCurrent oder installieren Sie es erneut.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Audioeinrichtung</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Die Audioeinrichtung konnte nicht abgeschlossen werden</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Die Audioeinrichtung ist fehlgeschlagen. Falls VB-CABLE gerade installiert wurde, starten Sie Windows neu und versuchen Sie es erneut.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Die Audioeinrichtung fehlt. Reparieren Sie SoundCurrent oder installieren Sie es erneut.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Die Audioeinrichtung läuft. Die Verarbeitung ist angehalten; die App bleibt geöffnet.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Automatische Pegelreserve: %1 dB</translation>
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
      <translation>Automatisch (angeschlossenen Geräten folgen)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automatisch (angeschlossenen Mikrofonen folgen)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Automatische EQ-Pegelreserve</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Automatische Audiozuordnung nicht verfügbar</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Automatischer Bereich</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Den Klang eines angeschlossenen Mikrofons automatisch anpassen; zum Umgehen des Mikrofon-EQ klicken</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Mittelwert</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Gemitteltes Spektrum</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Zurück</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Hintergrundfarbe</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Balance</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Balanceposition</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Ausgewogen</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Verstärkung von Band %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Bänder</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Die Balken neben den Schiebereglern zeigen geschätzte Pegel nach dem EQ. Rote Spitzenpegelwerte warnen vor möglicher Übersteuerung.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Bassverstärkung</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Bassabsenkung</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Bassverstärkung</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Bassverstärkung gibt den tiefen Frequenzen mehr Gewicht; Präsenz fügt Detail in den oberen Frequenzen hinzu; Stereobreite verbreitert das Stereobild; Raumhall fügt Raumreflexionen hinzu; Kompression gleicht Pegel aus und hebt leisere Passagen unter einer Spitzenobergrenze an. Diese Effekte können den Ausgangspegel erhöhen.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Bassfrequenz</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Bassgitarre</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Schwarz</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Blau</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Regallautsprecher</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Kastiger Klang</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Marke</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Marke, Baureihe und Modell sind erforderlich (jeweils höchstens 120 Zeichen).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Brillant</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Braun</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Braunes Rauschen</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Alle Geräteprofile durchsuchen / bearbeiten</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Burgund</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Studio-Verarbeitung umgehen</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Das Kabelpaket überschreitet seinen Aufnahmebuffer</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Der Aufnahmeendpunkt des virtuellen Kabels unterstützt kein gemeinsames 48-kHz-Stereo-Float-Audio</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Kalibrierungstestsignal</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Kalibrierungstonpegel</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Die Kalibrierung funktioniert mit den Diagrammansichten. Wählen Sie eine andere Ansicht als Stimmgerät.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Abbrechen</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Rendern abbrechen</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Die gemeinsame SoundCurrent-Sessionsperre kann nicht übernommen werden.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>PipeWire-Streams konnten nicht verbunden werden</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Die PipeWire-Schleife konnte nicht erstellt werden</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>PipeWire-Streams konnten nicht erstellt werden</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Der Ordner für Verstärkerprofile kann nicht erstellt werden.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Die WAVE-Ausgabedatei kann nicht erstellt werden</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Der temporäre Ausgabeordner kann nicht erstellt werden</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Der Profilordner kann nicht erstellt werden.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Die gemeinsame SoundCurrent-Sessionsperre kann nicht erstellt werden.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Das Verzeichnis für Benutzereinstellungen kann nicht erstellt werden</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Die Prüfung laufender Equalizer kann nicht abgeschlossen werden; SoundCurrent aktiviert die Verarbeitung nicht.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Das Speichern des Verstärkerprofils kann nicht abgeschlossen werden.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Das Speichern der Profilbibliothek kann nicht abgeschlossen werden.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Das Speichern der Konfiguration kann nicht abgeschlossen werden.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Laufende Equalizer können nicht geprüft werden; SoundCurrent aktiviert die Verarbeitung nicht.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Die WAVE-Eingabedatei kann nicht geöffnet werden</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Das temporäre Ausgabeverzeichnis kann nicht geschützt werden</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Ausgabe kann nicht veröffentlicht werden: %1; wählen Sie einen neuen Namen auf einem Dateisystem, das harte Links unterstützt</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Die Profilbibliothek kann nicht gelesen werden.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Das Profil kann nicht gelesen werden oder die Datei ist größer als 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Die Frequenzgangdaten können nicht gelesen werden oder die Datei ist größer als 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Das Verstärkerprofil kann nicht gespeichert werden.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Die Profilbibliothek kann nicht gespeichert werden.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Das Profil kann nicht gespeichert werden.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Die Konfiguration kann nicht gespeichert werden</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Die Position der WAVE-Audiodaten kann nicht angesteuert werden</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Die Messung kann nicht gestartet werden: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Aufgezeichnete Bytes: %1, Rauschbytes: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Referenz erfassen</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Cello</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Mitte</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Mitte</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Center-Lautsprecher</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Standard-Audioendpunkt ändern</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Wechsle zu Detailansicht</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Wechsle zu Listenansicht</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Änderungen werden sofort wirksam</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Änderungen wirken sofort. Dunkel ist das ursprüngliche Aussehen von SoundCurrent. Wie System wechselt mit deiner Systemeinstellung zwischen Dunkel und Hell und verwendet Hoher Kontrast, wenn er eingeschaltet ist. Jede Akzentfarbe passt zu jedem Design und wird bei Bedarf angepasst, damit Text lesbar bleibt.</translation>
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
      <translation>Die Anzahl der Kanalkonfigurationen stimmt nicht mit der Engine überein</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Kanalverstärkung in Schritten von 0,5 dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Kanalindizes beginnen bei 1 und müssen vorhandene Kanäle bezeichnen</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Kanalindizes beginnen bei 1. Vorhandene Ausgabedateien werden niemals überschrieben.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Kanalpegelanzeigen</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Kanalmixer</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanäle</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Kanäle und Routing</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Nach Updates suchen</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>%1 Hz werden geprüft</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Veröffentlichte Updates werden gesucht…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Prüft veröffentlichte Versionen und heruntergeladene Installationsprogramme. Updates werden nicht automatisch installiert.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Auswählen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Wählen Sie einen Namen, der keinem integrierten Preset entspricht.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Wiedergabequelle auswählen</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Wählen Sie genau eine Aktion für die Audioeinrichtung.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Updateordner auswählen…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Chromatisch</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Der Datenblock überschreitet die RIFF-Grenzen</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Kinolautsprecher</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Klarheit</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Klassik</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Klare Stimme</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Importierte Gerätekorrekturen entfernen</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Klicken, um den Equalizer ein- oder auszuschalten</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Übersteuerungsrisiko · geschätzter Spitzenpegel: %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Schließen</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Dialog schließen; die angewendete Korrektur bleibt aktiv.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Säulenlautsprecher</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Gemeinsamer Frequenzgang von Lautsprecher/Verstärker/Mikrofon/Raum; keine Einzelmessung eines Geräts. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Kompression</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Kompressor-Attack</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Kompressor-Ratio</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Kompressor-Release</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Kompressor-Schwelle</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Bedingungen</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Schließen Sie vor der Messung einen Audioausgang und ein Mikrofon an.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Audio verbinden</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Lautsprecher mit konstanter Abstrahlbreite</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Kopieren</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Korrektur-EQ</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Korrekturfilter:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Korrekturprofil (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Speicher für den Effektzustand konnte nicht zugewiesen werden</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Die WAVE-Ausgabedatei konnte nicht geschlossen werden</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Ein privater Testordner konnte nicht erstellt werden</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Der Ordner für die Mikrofonkonfiguration konnte nicht erstellt werden</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Der Presetordner konnte nicht erstellt werden.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Ein leiser Frequenzsweep konnte nicht erstellt werden</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Ein Testton konnte nicht erstellt werden</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Der lokale Aktivierungssocket für %1 konnte nicht erstellt werden: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Das Verzeichnis konnte nicht gelöscht werden.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Das Speichern des Presets konnte nicht abgeschlossen werden.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Der WAVE-Ausgabepuffer konnte nicht vollständig geschrieben werden</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Windows-Audio-COM konnte nicht initialisiert werden</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Die Testaudiodatei konnte nicht geöffnet werden</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Das leise Testaudio konnte nicht wiedergegeben werden</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Das Testaudio konnte nicht über den ausgewählten Ausgang wiedergegeben werden</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Die Ausgangslautstärke konnte nicht gelesen werden</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>%1 konnte nicht ausgeführt werden</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Das Preset konnte nicht gespeichert werden.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Die Audioeinrichtung konnte nicht gestartet werden: %1. Die Anwendung bleibt geöffnet.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Die Mikrofonaufnahme konnte nicht gestartet werden</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Der Mikrofonfilter konnte nicht gestartet werden</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Die Schutzüberwachung der Ausgangslautstärke konnte nicht gestartet werden</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Wiedergabeüberwachung konnte nicht gestartet werden</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Die Messung konnte nicht gestartet werden.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Die Autostarteinstellungen konnten nicht aktualisiert werden.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Die WAVE-Audiodaten konnten nicht geschrieben werden</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Der WAVE-Dateikopf konnte nicht geschrieben werden</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Der Frequenzsweep konnte nicht geschrieben werden</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Die Mikrofonkonfiguration konnte nicht geschrieben werden</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Der Testton konnte nicht geschrieben werden</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Audioendpunkte zählen</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Neuen Ordner erstellen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Ein neues Korrekturprofil erstellen.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Mikrofonprofil erstellen</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Neuen Ordner erstellen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Profil erstellen</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Aktueller EQ beibehalten.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Benutzerdefiniert</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Eigene Akzentfarbe als #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Eigener Hintergrund</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Eigene Hintergrundfarbe, als #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Eigene Farbe</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Benutzerdefinierte Kopie von %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Ausschneiden</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Dämpfung</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dance</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Dunkel</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Änderungsdatum</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Abklingzeit</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Tiefbass</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Verzögerung / Echo</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Die Verzögerungseinstellungen liegen außerhalb des unterstützten Bereichs</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Verzögerungszeit</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Effektanteil der Verzögerung</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Effektanteil der Verzögerung in Prozent</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Verzögerungsanteil · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Löschen</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Dieses gespeicherte benutzerdefinierte Profil löschen.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Denim</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Herleitungsmetadaten überschreiten 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Herleitungsmetadaten erfordern ein geschätztes Profil.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Details</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Verzeichnisse</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Verzeichnis:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Mikrofonzugriff deaktivieren</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Änderungen verwerfen</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Obere Anzeigegrenze</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Anzeigeempfindlichkeit</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Spenden</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Doppelklicken Sie auf eine freie Stelle im Diagramm, um dort ein Band hinzuzufügen.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Update %1 wird heruntergeladen…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Update %1 wird heruntergeladen… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Lädt das Installationsprogramm aus dem GitHub-Release dieser App herunter, prüft die Signatur des Releases und die SHA-256-Prüfsummen und fragt vor der Installation nach.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Ziehen Sie Kurvenpunkte oder passen Sie das ausgewählte Band unten an.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Ziehen Sie Punkte, um die Korrektur zu formen. Ein Doppelklick fügt einen Punkt hinzu.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Testwiedergabe vollständig ausgeben</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Gezeichnete Korrekturen sind Höreinstellungen, keine Gerätemessungen.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Laufwerk</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Die Treibereinrichtung ist fehlgeschlagen (Code %1). Es wurden keine Windows-Sicherheitseinstellungen geändert.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Ohne Effekt</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Doppelte Studio-Audioverbindung</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Dämmerung</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Echo und Raum</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Bearbeiten / Kopie speichern</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Eine Kopie bearbeiten; das Original bleibt unverändert.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Effektpreset</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Effektnachlauf</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Effekte</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Die Effekte überschreiten das Zustandsbudget der Vorschau von 128 MiB</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektronisch</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Klangverbesserungen außerhalb der unterstützten Wertebereiche</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Audiogeräte auflisten</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Endpunkte auflisten</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Equalizer</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Equalizer- und Konfigurationsseiten</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Konflikt zwischen Equalizern</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Equalizerkurve. Wählen Sie einen Punkt oder ziehen Sie ihn, um Frequenz und Verstärkung anzupassen.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Der Equalizer ist aus. Windows hat den physischen Ausgang direkt ausgewählt.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Der Equalizer ist aus. Ihr Audio verwendet den normalen Ausgang.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Der Equalizer läuft weiterhin. Öffnen oder beenden Sie ihn über das Symbol im Infobereich.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Equalizer aus</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Equalizer an</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Equalizer ein- oder ausschalten</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Gerätemarke</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Gerätebaureihe</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Der Gerätetyp muss Lautsprecher, Mikrofon oder Verstärker sein.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Geräteprofil (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Geräteprofil-Editor</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Geräteprofile (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Geräteprofile nach Marke, Baureihe und Modell</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Geräteprofile — Marke / Baureihe / Modell</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Geräteressource fehlt.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Geräteuntertyp</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Gerätetyp</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Profil schätzen</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Geschätzter Ausgangspegel nahe Band %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Geschätzter Ausgang nahe %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Geschätzter Ausgangsspitzenpegel und Übersteuerungsrisiko</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Geschätzter Gesamtausgangspegel</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Geschätzter Gesamtausgangsspitzenpegel: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Geschätzter Spitzenpegel: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Geschätzter Spitzenpegel: EQ aus</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Geschätzter Spitzenpegel: auf Audio warten</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Geschätzter Pegel nach dem EQ nahe dieser Frequenz</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Geschätzter Ausgangsspitzenpegel nach dem EQ, einschließlich Ausgangsverstärkung und Balance</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Geschätztes Profil</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Schema 4 erfordert den Status „geschätztes Profil“.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Geschätzte Profile erfordern Herleitungsmetadaten.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Geschätzte Profile erfordern Methode und Einschränkungen.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Geschätzte Antwort überschreitet den unterstützten Bereich.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Zu viele RIFF-Datenblöcke</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>SoundCurrent Studio beenden und normale Audiowiedergabe wiederherstellen</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Testsprache mit verlängertem Text</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Expansion / Kompression</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Ein JSON-Geräteprofil wird erwartet. Importieren Sie Frequenzgangtext über die Schaltfläche zum Importieren von Frequenzgangdaten.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Jede Datenzeile muss eine Frequenz in Hz und einen relativen gemessenen Frequenzgang in dB enthalten.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Exportieren</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>JSON exportieren</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Profil exportieren</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Das ausgewählte Profil als JSON-Datei exportieren.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>FFT-Größe</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Schrittgeräusche in FPS-Spielen</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Baureihe</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Rückkopplung</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Datei</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Dateiname:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Dateien</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Dateien des Typs:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Filtergüte Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Filtertyp</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Filterwerte müssen Zahlen sein.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Die Filter überschreiten die Grenzen für Frequenz, Verstärkung oder Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Verzeichnis suchen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Neutral</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Standlautsprecher</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Ordner</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Wie System</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Wald</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Vorwärts</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Frames: %1 · FFT: %2 ms · Auflösung: %3 · Fenster: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Anzeige einfrieren</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frequenz</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frequenz in Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Frequenzskala</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Klangverbesserungen für vorne links/rechts (Mono unterstützt); andere Kanäle behalten ihre eigenen Studio-Effekte. Ein Wert von null umgeht die jeweilige Klangverbesserung.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Vorne links</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Vorne rechts</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Verstärkung</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Verstärkung / Polarität</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Verstärkung in dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Spiele</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Zurück</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Vor</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Gehe zum übergeordneten Verzeichnis</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Gold</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Graphit</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Grau</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Grün</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Raster</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Gitarre</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Kopfhörer</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Heide</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Hilfe</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Erweiterte Regler ausblenden</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Hoher Kontrast</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Hochpass</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Höhen-Shelving</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>High-Shelf-Filter</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Verlaufslänge</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Wie viele Dezibel das Diagramm unterhalb seiner Oberkante zeigt. Erhöhen Sie den Wert, um das Grundrauschen zu sehen. Strg+Mausrad auf dem Diagramm ändert ihn ebenfalls.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Mir ist bewusst, dass unbekannte Einflüsse von Raum, Mikrofon, Kleidung und Position in dieser Schätzung enthalten bleiben.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Eis</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ignorieren</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importieren</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>JSON importieren</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Geräteprofile importieren, erstellen und bearbeiten</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Geräteprofil importieren</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Gemessene Verstärkerkorrektur importieren</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Gemessenes Profil importieren</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Profil importieren?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Relativen gemessenen Frequenzgang importieren</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Frequenzgangtext importieren</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>%1 importiert; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Wandeinbaulautsprecher</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Vorabversionen einschließen</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Unvollständige WAVE-Ausgabe</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Audioaufnahme initialisieren</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Mikrofonaufnahme initialisieren</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Lautsprecherausgabe initialisieren</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Testwiedergabe initialisieren</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>WAVE-Eingabedatei</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Eingangskanal</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Eingangsverstärkung</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Die Eingabe hat mehr Kanäle als die Studio-Konfiguration; wählen Sie eine passende oder größere Konfiguration</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Die Eingabedatei ist für RIFF/WAVE zu kurz</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Eingabe: PCM16/24/32 oder float32 RIFF/WAVE. Ausgabe: float32 im erweiterbaren WAVE-Format.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Installieren Sie SoundCurrent Audio über „Audiotreiber einrichten“ und öffnen Sie die App erneut, um den Mikrofonweg zu aktivieren.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>VB-CABLE installieren, falls es fehlt (Administratorbestätigung)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Installieren Sie neue Pakete über diese Version, ohne sie vorher zu deinstallieren. Presets und Profile bleiben erhalten. Speichern Sie Ihre Arbeit, beenden Sie die App (beim Schließen des Fensters läuft sie weiter), installieren Sie das Update und öffnen Sie die App erneut.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Installieren oder aktualisieren Sie %1. Eine ältere Version muss nicht deinstalliert werden. Ihre Einstellungen, Presets und Geräteprofile bleiben erhalten.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Den gemeinsam genutzten SoundCurrent Audio-Treiber installieren oder aktualisieren</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Update installieren</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Installierte Version: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrument</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Oberflächensprache</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Ungültiges EQ-Band</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Ungültige RIFF-Größe</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Ungültige Studio-Kanalanzahl</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Ungültiger Studio-Kanalname oder ungültige Filterliste</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Ungültige Kanalanzahl im Studio-Profil</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Ungültige Studio-Audioverbindung</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Ungültige Studio-Routingmatrix</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Ungültige Studio-Einstellungen</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Ungültige WAVE-Frame-Ausrichtung oder Byte-Rate</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Ungültiger WAVE-Lesepuffer</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Ungültige Analyseeinstellungen. Das FFT-Fenster darf höchstens 250 ms lang sein; die Frequenzen müssen innerhalb der erfassten Audiobandbreite liegen.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Ungültiger Audiopfad: Loopback benötigt eine separate Wiedergabequelle</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Ungültiger anfordernder Prozess für die Audioeinrichtung.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Ungültiges Kalibrierungsaudio</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Ungültige Kanalverstärkung oder zu viele EQ-Bänder</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Ungültige Anzahl von Klangverbesserungsparametern</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Ungültiger Datentyp eines Klangverbesserungsparameters</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Ungültige Klangverbesserungseinstellungen</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Ungültige Equalizer-Einstellungen</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Ungültiger Geräteuntertyp oder Aktiv-/Passivtyp</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Ungültiger geschätzter Gerätetyp.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Ungültiger Schätzstatus des Profils.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Ungültiger Filtertyp</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Ungültiger Filter.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Ungültiges endliches Zahlenargument</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Ungültiges WAVE-Gleitkommaformat</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Ungültige Eingangsverstärkung</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Ungültiges gemessenes Verstärkerprofil. Erforderlich sind Modell, HTTPS-Messquelle, Bedingungen und 1–16 PK/LS/HS-Filter innerhalb der Grenzen. Das Profilformat steht in der README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Ungültige Mikrofonabstimmung</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Ungültiger oder ungeordneter gemessener Frequenzgang.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Ungültige oder ungeordnete Frequenzgangdaten.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Ungültiges WAVE-Ausgabeformat</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Ungültige Lautsprecherkanalmaske der Ausgabe</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Ungültiger Verarbeitungspuffer</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Ungültige Profilbibliothek.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Ungültige Antwort von pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Ungültiger Frequenzgangpunkt.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Ungültige Kanalindizes oder ungültiger Mischfaktor</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Ungültiger Zahlenwert der Audioverbindung</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Ungültiger Routing-Puffer</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Ungültige Routing-Matrix</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Ungültige Anzahl von Lautsprecherkorrekturfiltern</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Ungültiger Lautsprecherfiltertyp</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Ungültige Lautsprecheridentität</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Ungültiges Lautsprecher-Mischformat</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Ungültige Anzahl gültiger Bits</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Aktuellen EQ beibehalten</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Die vorherige Wiedergabequelle wurde beibehalten.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Bekannte Komponentenfrequenzgänge</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Sprache und Region</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Großer Saal</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lavendel</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Kanalanordnung</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Links</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Links-rechts-Balance</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Aktualisierungsintervall der Pegelanzeigen</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Pegelaktualisierung</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Die Bibliothek überschreitet 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Hell</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limiter</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Linear</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Lineare Verstärkung des Audiowegs (negativ = invertieren)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Audioendpunkte auflisten</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Liste der Orte und Lesezeichen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Liste</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Hörpreset</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Live</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Das aktive Layout unterscheidet sich vom vorbereiteten Layout</translation>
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
      <translation>EQ sperren</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Equalizereinstellungen sperren</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logarithmisch</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Suchen in:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Loudness-Korrektur</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Tiefpass</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Bass-Shelving</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Low-Shelf-Filter</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Aufholverstärkung</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Profile verwalten</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandoline</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Hersteller</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Höchstfrequenz</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Die Höchstzahl von 32 Verstärkerprofilen ist erreicht.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Maximale Stereobreite</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Messen</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Messen Sie mit einem Mikrofon, wie Lautsprecher und Raum den Klang verändern, und sehen Sie eine Vorschau der vorgeschlagenen Wiedergabe-EQ-Korrekturen.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Frequenzgang von Lautsprechern, Raum und Mikrofon messen</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Gemessene Gesamtkette</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Gemessene Hörposition</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Die gemessene Modellkorrektur wird zu Ihrem Hör-EQ hinzugefügt. Sie können weiterhin Bass hinzufügen oder jedes Band anpassen. Die Verstärkungsgrenzen sind vorsichtig gewählt; Raum- und Verstärkereinflüsse erfordern eine Messung des gesamten Systems.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Gemessener Frequenzgang</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Gemessener Frequenzgang, falls vorhanden. Die senkrechte Skala zeigt relative dB.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Gemessene Antworten müssen sich um mindestens zwei Oktaven überlappen.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Messbedingungen sind erforderlich.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Messbedingungen: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Die Messdaten waren unvollständig.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Die Messung ist fehlgeschlagen. Versuchen Sie einen höheren Testpegel oder bewegen Sie das Mikrofon näher heran.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Messung fehlgeschlagen: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Messung gestoppt.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Messung: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Pegelanzeigen zeigen die laufende Wiedergabe</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Mikrofonverstärkung</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Mikrofon</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Mikrofonanpassung: %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Der Mikrofon-EQ ist aus.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Der Mikrofonzugriff ist deaktiviert.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Die Mikrofon-Audiobrücke wurde nicht gestartet</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Die Mikrofonaufnahme wurde während der Wiedergabe gestoppt</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Die Mikrofonaufnahme wurde während des Tests gestoppt</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Mikrofonfehler: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Der Mikrofonfilter ist nicht erschienen</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Der Mikrofonfilter ist verschwunden</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Mikrofonverstärkung anpassen</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Mikrofoneingabegerät</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Die Verarbeitung der Mikrofonaufnahme kommt nicht nach</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Die Mikrofonaufnahme übersteuert. Senken Sie die Mikrofonverstärkung oder die zusätzliche Anhebung und wiederholen Sie die Messung.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Mikrofonfrequenzgang</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Mikrofon-Audioweg</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Zeitüberschreitung beim Starten des Mikrofons</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Mitternacht</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Mindestfrequenz</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Minze</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>RIFF-Füllbyte fehlt</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Optionswert fehlt</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>WAVE-Audiodaten fehlen oder sind unvollständig</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>WAVE-Formatmetadaten fehlen, sind doppelt vorhanden oder zu groß</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Mischung</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mischpult</translation>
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
      <translation>Moos</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Nach rechts wird die Anpassung breiter.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Nach L oder R verschieben, um den gegenüberliegenden Kanal abzusenken; in der Mitte bleiben beide Kanäle auf vollem Pegel</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Filme</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Mehrere WAVE-Datenblöcke werden nicht unterstützt</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Musikmodus</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Stummschalten</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Meine Geräte</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Name</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>Natürlicher Mikrofon-EQ</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Natürlicher Mikrofon-EQ an · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Natürlichen Mikrofon-Equalizer ein- oder ausschalten</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Marineblau</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Neues Verzeichnis</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Neues Profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Neue gerenderte WAVE-Datei</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Nächtliches Hören</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Nein</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Keine aktiven Anwendungs-Audiostreams.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Keine Audioroute gefunden</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Keine importierte Gerätekorrektur ausgewählt.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Keine gemessene Verstärkerkorrektur ausgewählt. Frequenzbereichsangaben aus der Werbung reichen nicht aus, um eine Korrekturkurve abzuleiten.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Kein Mikrofon angeschlossen.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Keine Modellkorrektur ausgewählt. Ihr Hör-EQ funktioniert normal.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Keine neuere veröffentlichte Version gefunden. Heruntergeladene Installationsprogramme werden ebenfalls geprüft.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Kein Ausgabegerät verfügbar.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Kein Ausgabegerät angeschlossen.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Es wurde keine Wiedergabequelle gewählt, daher wird %1 verwendet. Sie können dies unter Wiedergabequelle ändern.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Nein zu allen</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Keine — meinen eigenen EQ verwenden</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Nicht genügend breitbandige Referenzdaten.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Notenraster</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Aktuelle Wiedergabe: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Zahlen- und Datumsformat</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Anzahl der Equalizerbänder</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Ozean</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Oktave</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Offline</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Offline-WAVE-Rendern</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Offline-Bearbeitung — aktuelle Wiedergabe unverändert lassen</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Offline-Bearbeitung. Die aktuelle Wiedergabe behält die letzte Live-Studio-Konfiguration bei.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Offline-Rendern und stille Pegelanzeigetests unterstützen alle Kanäle.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Rundumstrahlender Lautsprecher</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>An · Wiedergabe über %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Nur WAVE mit PCM16/24/32 oder float32 wird unterstützt</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Nur RIFF/WAVE mit Little-Endian-Byte-Reihenfolge wird unterstützt</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Bei der Anmeldung startet nur eine SoundCurrent-Anwendung. Diese Option ersetzt die Autostarteinstellung der anderen Anwendung. Wenn ein Symbol im Infobereich verfügbar ist, startet sie im Hintergrund.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Öffnen</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Studio-Konfiguration öffnen</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Öffnet das VB-Audio-Kontrollfeld für Kabellatenz und interne Abtastrate. Änderungen während der Audiowiedergabe können diese unterbrechen.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>VB-CABLE-Kontrollfeld öffnen</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Gespeicherte Gesamteinrichtung (.scall) für Studio und EQ öffnen</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Alles öffnen</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Audiostream öffnen</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Kabel-Aufnahmestream öffnen</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Kabel-Aufnahmeendpunkt öffnen</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Endpunkt öffnen</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Endpunkt-Lautstärkeregelung öffnen</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Mikrofon-Leseschnittstelle öffnen</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Versionsdownloads öffnen</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Lautsprecherendpunkt öffnen</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Lautsprecher-Ausgabestream öffnen</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Schreibschnittstelle für Testwiedergabe öffnen</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Geschätzten Frequenzgang und Korrektur im Editor öffnen. Es wird noch nichts gespeichert oder angewendet.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Updateordner öffnen</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>%1-Setup wird geöffnet...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Orange</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Außenlautsprecher</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Die Ausgabe existiert bereits; wählen Sie einen neuen Dateinamen</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Ausgabegerät</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Das Ausgabegerät ist nicht mehr verfügbar</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Die Ausgabe überschreitet die RIFF/WAVE-Grenze von 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Ausgangsverstärkung</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Der Ausgang hat keine Lautstärkekanäle</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Ausgabe, Pufferung, Darstellung, Sprache, Start und Updates</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Gesamtausgang</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Hellblau</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Hellgrün</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Farbpalette</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Flächenlautsprecher</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Papier</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Übergeordnetes Verzeichnis</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Einfügen</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Spitzenpegel</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Spitzenpegel vor dem Clipping: %1; geclippte Samples: %2; ungültige Samples: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Spitzenobergrenze</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Spitzenwert halten</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Spitzenmarkierungen</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Glockenfilter</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Glockenfilter</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Phosphor</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Klavier</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Rosa</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Rosa Rauschen</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>PipeWire-Livestreams unterstützen höchstens 64 Kanäle; verwenden Sie Offline-Rendering für größere Kanalbelegungen</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>PipeWire-Stream fehlgeschlagen</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Leises Testaudio wiedergeben und vorgeschlagene Änderungen am Wiedergabe-EQ vorab ansehen</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Wiedergabe</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Wiedergabemonitor</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Wiedergabequelle</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Gerät für die Wiedergabequelle</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Logarithmischer Sweep von 20 Hz bis 25 kHz wird abgespielt</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Braunes Rauschen wird etwa %1 Sekunden lang abgespielt</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Rosa Rauschen wird etwa %1 Sekunden lang abgespielt</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Leises Testaudio wird wiedergegeben. Stoppen Sie es, wenn es unangenehm ist.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Weißes Rauschen wird etwa %1 Sekunden lang abgespielt</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Schließen Sie Ihr Mikrofon an, um ein Mikrofonprofil auszuwählen</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Pflaume</translation>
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
      <translation>Tragbarer PA-Lautsprecher</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Ausgangsverstärkung</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Ausgangsverstärkung nach der Entzerrung</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Die Nachverstärkung muss endlich sein und zwischen -84 und +24 dB liegen</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Wert der Ausgangsverstärkung in Dezibel</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Präsenz</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Präsenzfrequenz</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Presetname:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Änderungen an Presets, EQ-Bändern, Ausgangsverstärkung und Balance verhindern</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Vorschau</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Die Vorschau ist vorübergehend. Beim Schließen des Editors wird die vorherige Korrektur wiederhergestellt.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Profildetails</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Das Profil überschreitet die Grenze von 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Die Profilbibliothek überschreitet 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Die Profilmetadaten sind zu lang.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Das Profil muss lesbar und kleiner als 64 KiB sein.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profile werden sofort nach der Auswahl angewendet.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profile benötigen 1–32 Korrekturfilter.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Veröffentlichte Messquellen: &lt;a href="https://www.spinorama.org/"&gt;Lautsprechermessungen / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton-Kalibrierung nach Seriennummer&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP-Kalibrierung nach Seriennummer&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann-Mikrofonkurven&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020-Frequenzgangkurve&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Verstärkermessungen&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Veröffentlichte Profile benötigen eine HTTPS-Messquelle.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Veröffentlichte Versionen konnten nicht geprüft werden. Verwenden Sie „Versionsdownloads öffnen“; heruntergeladene Installationsprogramme werden weiterhin lokal erkannt.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Veröffentlichter Frequenzgang und bearbeitbare Korrekturkurven</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Das veröffentlichte Update %1 ist verfügbar. Öffnen Sie die Versionsdownloads, installieren Sie es über diese Version und öffnen Sie die App erneut.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Das veröffentlichte Update %1 ist verfügbar. Mit Update installieren wird es heruntergeladen, geprüft und installiert.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Kräftiger Bass</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Lila</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Leiser logarithmischer Sweep</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Beenden</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Beenden Sie %1 vor der Deinstallation.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Beenden Sie %1 vor dem Aktualisieren. Beim Schließen des Fensters läuft die App weiter. Eine Deinstallation ist nicht erforderlich.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>SoundCurrent Studio beenden</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Beenden Sie jede laufende SoundCurrent-App, bevor Sie den gemeinsam genutzten Treiber ändern. Beim Entfernen einer App bleibt der Treiber erhalten, wenn die andere App ihn noch verwendet.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Beenden Sie alle laufenden Equalizer vor der Treiberinstallation. Beim Entfernen der letzten SoundCurrent-App bietet deren Deinstallationsprogramm die Entfernung von VB-CABLE an. Andere Software benötigt das Kabel möglicherweise ebenfalls. Zusätzliche A/B-Kabel sind nicht enthalten.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>App beenden</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Beenden Sie laufende SoundCurrent-Apps und warten Sie, bis die Audiowiederherstellung abgeschlossen ist, bevor Sie den gemeinsamen Audiotreiber ändern.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Beenden Sie vor dem Ändern von VB-CABLE Folgendes: %1.</translation>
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
      <translation>Audioendpunkt lesen</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Audioendpunkt-ID lesen</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Audioendpunktnamen lesen</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Audioendpunkteigenschaften lesen</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Kabelaudio lesen</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Kabel-Aufnahmeschnittstelle lesen</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Kabelkanalbelegung lesen</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Kabelpaketgröße lesen</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Kabel-Lautsprechermaske lesen</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Standard-Ausgabe-ID lesen</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Standard-Ausgabeendpunkt lesen</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Mikrofon-Mischformat lesen</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Mikrofonpaketgröße lesen</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Mikrofonsamples lesen</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Nächste Kabelpaketgröße lesen</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Nächstes Mikrofonpaket lesen</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Füllstand des Ausgabebuffers lesen</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Ausgabepegel lesen</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Ausgabestummschaltung lesen</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Lautsprecherpegel lesen</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Lautsprecher-Mischformat lesen</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Lautsprecherstummschaltung lesen</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Lautsprecher-Ausgabeschnittstelle lesen</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Lautsprecherlautstärke lesen</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Pufferfüllstand der Testwiedergabe lesen</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Mischformat der virtuellen Ausgabe lesen</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Hinten links</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Hinten rechts</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Zuletzt besucht</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Rot</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Wiederholen</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Letzte rückgängig gemachte Equalizeränderung wiederholen</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Letzte rückgängig gemachte Änderung auf der ausgewählten Seite wiederholen (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Referenzvergleiche enthalten die Einflüsse von Schallquelle, Raum und Referenzmikrofon. Sie sind keine isolierte oder zertifizierte Mikrofonmessung.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Anwendungen aktualisieren</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Geräte aktualisieren</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Relative Messungen enthalten die Einflüsse von Lautsprecher, Raum und Mikrofon. Die vorgeschlagenen Änderungen sind auf 3 dB pro gemessener Frequenz begrenzt.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Kabelaudio freigeben</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Mikrofonpaket freigeben</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Lautsprecherbuffer freigeben</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Testwiedergabebuffer freigeben</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Bei verfügbaren Updates oder erforderlichem Neustart erinnern</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>VB-CABLE entfernen?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Punkt entfernen</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Auswahl entfernen</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Ausgewählten Audioweg entfernen</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Auch den gemeinsamen VB-CABLE-Treiber entfernen? Andere Benutzer, Aufnahme-Apps oder Sprachprogramme benötigen ihn möglicherweise. Bestätigen Sie, um das offizielle Deinstallationsprogramm zu öffnen, und klicken Sie dann auf Remove Driver. Lehnen Sie ab, um das Kabel zu behalten und nur SoundCurrent zu deinstallieren.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Umbenennen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Audiodatei rendern…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Rendern abgebrochen; keine Ausgabedatei veröffentlicht</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Rendern: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Gerendert: Kanäle %1 -&gt; %2, Frames %3 bei %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>%1 Kanäle gerendert. Übersteuerte Samples: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Rendern…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Unvollständige VB-CABLE-Installation reparieren</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Zurücksetzen</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Akzentfarbe zurücksetzen</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Alles zurücksetzen</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Alle Anwendungseinstellungen zurücksetzen und beenden? Benutzerdefinierte Geräteprofile und gespeicherte Dateien bleiben erhalten. Dies kann nicht rückgängig gemacht werden.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Gesamtes Routing zurücksetzen</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Klangverbesserungen zurücksetzen</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Mikrofonklang zurücksetzen</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Auf neutrale Klangkurve zurücksetzen</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Frequenzgangdaten (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Der Frequenzgang überschreitet 4096 Punkte.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Die Frequenzen des Frequenzgangs müssen mit endlichen Werten innerhalb der Grenzen aufsteigen.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Der Frequenzgang enthält keinen nutzbaren Audiobereich.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Frequenzgang importieren</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Der Frequenzgang benötigt 2–4096 Messpunkte.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Starten Sie Windows neu, bevor Sie VB-CABLE verwenden. Die Audioeinrichtung ist abgeschlossen, aber der Treiber und seine Einstellungen erfordern einen Systemneustart.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Starten Sie Windows neu, bevor Sie den Equalizer oder die VB-CABLE-Einstellungen verwenden. Änderungen am Audiotreiber erfordern einen Neustart des Systems.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Jetzt mit der ausgewählten Sprache und den ausgewählten Formaten neu starten. Der Ton setzt während des Neustarts kurz aus.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Standardwerte wiederherstellen</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Rückgängig gemachte EQ-Einstellung wiederherstellen (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Vorherige EQ-Einstellung wiederherstellen (Strg+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Erneut versuchen</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Hall</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Halldämpfung</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Hallabklingzeit</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Die Halleinstellungen liegen außerhalb des unterstützten Bereichs</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Hallanteil</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Hallanteil in Prozent</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Hallanteil · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Geschätztes Profil prüfen</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Rhythmisches Echo</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Rechts</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Testsprache für Rechts-nach-links-Schrift</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Raumhall</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Rosé</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Der Routing-Pegel muss zwischen -120 und +12 dB liegen</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Audiowege zum ausgewählten Ausgangskanal</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Salbei</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Sand</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Speichern</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Alles speichern</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>EQ-Preset speichern</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Studio-Konfiguration speichern</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Alles speichern unter…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Speichern unter</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Kopie speichern</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Bild speichern</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Geändertes Profil speichern?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Preset speichern</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Profil speichern</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Profil des Systemfrequenzgangs speichern</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Speichern Sie Ihre Arbeit und beenden Sie die laufende App, bevor Sie fortfahren. Beim Schließen des Fensters läuft die App im Hintergrund weiter.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Preset „%1“ gespeichert.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Bildlaufgeschwindigkeit</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Nach Marke, Baureihe, Modell oder Messbedingungen suchen</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Zweites virtuelles Kabel für Mikrofon-EQ</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Wählen Sie einen Filter zum Aktualisieren oder entfernen Sie Filter, bevor Sie weitere hinzufügen</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Alles auswählen</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Band %1 auswählen</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Wählen Sie eine bis acht bekannte Komponentenantworten.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Dieses Band auswählen, um Frequenz, Verstärkung und Q zu bearbeiten</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Das ausgewählte Audiogerät ist nicht verfügbar</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Ausgewähltes Band</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Filtergüte Q des ausgewählten Bands</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frequenz des ausgewählten Bands</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Verstärkung des ausgewählten Bands</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Ausgewählter Kanal</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>EQ-Filter des ausgewählten Kanals</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Das ausgewählte Ausgabegerät ist nicht mehr verfügbar</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Der ausgewählte Ausgang wurde getrennt. Auf automatische Ausgangswahl umgeschaltet.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Die ausgewählten Lautsprecher sind nicht verbunden</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Einzelne leise Töne</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Vollen Lautsprecherpegel für EQ einstellen</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Ausgabepegel einstellen</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Ausgabestummschaltung einstellen</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Audioweg festlegen</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>%1 für %2 einrichten.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Der gemeinsam genutzte %1-Treiber wird eingerichtet...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Einstellungen</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Einstellungen &amp;&amp; Kalibrierung</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Die Einstellungen wurden zurückgesetzt.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Die Konfiguration kann nicht gelesen werden oder überschreitet 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Das Installationsprogramm konnte den Treiber nicht prüfen. Sie können es mit %1 in der App oder im Startmenü erneut versuchen.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Setup öffnet das signierte Installationsprogramm von VB-Audio. Klicken Sie auf Install Driver und starten Sie Windows neu, bevor Sie den Equalizer oder die VB-CABLE-Einstellungen verwenden.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Gemeinsamer EQ und Kanal-EQ überschreiten 96 Filter; entfernen Sie einige Kanalfilter</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Die Entfernung des gemeinsam genutzten Audiotreibers wurde nicht abgeschlossen. Diese App wurde beibehalten, damit Sie es erneut versuchen können. Beenden Sie alle laufenden SoundCurrent-Apps und versuchen Sie die Deinstallation erneut.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Verknüpfung</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Kürzere Intervalle aktualisieren die Pegel häufiger und benötigen mehr CPU-Leistung; die Audioübertragung kann die tatsächliche Rate begrenzen</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>EQ-Frequenzgang anzeigen</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Eine abfallende Spitzenhaltelinie auf jeder Frequenzpegelanzeige zeigen</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Erweiterte Regler anzeigen</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Akkorde anzeigen</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Änderungsdatum anzeigen</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Vorherige Befehle anzeigen</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Versteckte Dateien anzeigen</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Weitere Befehle anzeigen</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Aktuelle Wiedergabe anzeigen</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Spitzenmarkierungen auf den Frequenzpegelanzeigen zeigen</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Leise Töne anzeigen</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Nur gespeicherte benutzerdefinierte Profile anzeigen.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Größe anzeigen</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Typ anzeigen</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Seitlich links</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Seitlich rechts</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Seitenleiste</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Größe</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Größe des Aufnahmebuffers bestimmen</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Größe des Ausgabebuffers bestimmen</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Größe des Testwiedergabebuffers bestimmen</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Himmel</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Kurzes Echo</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Schiefer</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Kleine Lautsprecher</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Kleiner Raum</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Kleinere Puffer reduzieren die Verzögerung, können aber Knistern verursachen. Automatisch behält die Linux-Vorgaben bei und fordert unter Windows 40 ms an. Geräte können die Anforderung anpassen. Anwenden startet die aktive Audiowiedergabe kurz neu.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Sanfte Höhen</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Klangverbesserungen</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio ist bereits vorhanden. Wenn die Treibereinrichtung aktiviert bleibt, registriert das Installationsprogramm diese App und hält den gemeinsam genutzten Treiber für die andere SoundCurrent-App verfügbar.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio ist bereit. Öffnen Sie die App und wählen Sie Ihre Lautsprecher oder Kopfhörer.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio stellt nach der Installation einen eigenen Mikrofon-Audioweg bereit. Bei VB-CABLE erfordert der gleichzeitige Mikrofon- und Lautsprecher-EQ ein separat installiertes zweites Kabel (A oder B). Wählen Sie dieses Kabel in Aufnahme-Apps aus. Automatisch bevorzugt den SoundCurrent-Audioweg, wenn er verfügbar ist.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio leitet die Wiedergabe durch die App. Wählen Sie Ihre physischen Lautsprecher oder Kopfhörer in der App aus. Deren Hardwaretreiber bleiben erhalten.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ verarbeitet bereits die Wiedergabe. Beenden Sie es, bevor Sie SoundCurrent Studio aktivieren.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>SoundCurrent Studio Offline-Renderer (kein Audiogerät erforderlich)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Vollständige SoundCurrent-Konfiguration (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent benötigt einen virtuellen Audio-Endpunkt, um Ihre Wiedergabe umzuleiten, und installiert keinen. Installieren Sie einen virtuellen Audiotreiber von der Website des Herstellers und starten Sie Windows anschließend neu.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>SoundCurrent-Messung mit Sweep oder Tönen; relativ zum Median; Mikrofon-EQ umgangen. Wiedergabe-EQ kann enthalten sein.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Soundbar</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Quelle</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Quelle: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Lautsprecher</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Lautsprecher- &amp;&amp; Raumkalibrierung</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Lautsprecher und Raum prüfen</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Lautsprecher- und Raummessung</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Der Lautsprecherfilter liegt außerhalb der vorsichtig gewählten Grenzen</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Lautsprecherhersteller</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Die Lautsprecherkanalmaske passt nicht zur Kanalanzahl</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profil des Lautsprechermodells</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Details zum Lautsprecherprofil</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Die Lautsprecherprofilressource fehlt</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Lautsprechertyp</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Modellkorrektur für Lautsprecher/Verstärker</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Spektrogramm</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Spektrum</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: Die Korrekturverstärkung ist auf %1 und Q auf %2 begrenzt. Anhebungen unter %3 werden ausgelassen. Ihr Hörpreset wird separat hinzugefügt.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Kabelaufnahme starten</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Mikrofonaufnahme starten</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Leise beginnen. Nur erhöhen, wenn das Mikrofon die Töne nicht erkennt.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Lautsprecherausgabe starten</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Testwiedergabe starten</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Bei meiner Anmeldung starten</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Autostart</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Stahl</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Wert verringern</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Wert erhöhen</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Stereobreite</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Stein</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Beenden Sie die Mikrofonkalibrierung, bevor Sie den Audiotreiber ändern.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Töne stoppen</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Studio-Kanalanzahl</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Studio-Kanalausgangspegel</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Studio-Kanäle &amp;&amp; Effekte</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Studio-Effektpreset</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Das Studio-Profil enthält ein ungültiges boolesches Feld</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Das Studio-Profil enthält ein ungültiges Zahlenfeld</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Ausgewählter Studio-Kanal</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Studio-Einstellungen bereit. Aktivieren Sie die Wiedergabe auf der Registerkarte Equalizer.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Studio-Konfiguration (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Die Studio-Konfiguration wurde zur Offline-Prüfung geladen. Deaktivieren Sie die Offline-Bearbeitung, um sie live zu verwenden.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Studio-Konfiguration gespeichert.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Bekannte gemessene Frequenzgänge vom Frequenzgang der Gesamtkette abziehen und die geschätzte Korrektur prüfen.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Vorgeschlagener EQ angewendet. Verwenden Sie „Preset speichern“, um ihn zu behalten.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Vorgeschlagene Änderungen am Wiedergabe-EQ</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Surround-Lautsprecher</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Akzentfarbe des Systems</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Der Editor für den Systemfrequenzgang wurde geöffnet. Gespeicherte Profile sind in der Gerätebibliothek verfügbar.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Systemlautstärke</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>TV-Dialoge</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Die Ausklangdauer muss zwischen 0 und 30 Sekunden liegen</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Blaugrün</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Kanalpegelanzeigen mit einem stillen erzeugten Signal testen</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Testpegel</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Der Testpegel liegt außerhalb des erlaubten Bereichs</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Testmodus</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Diese Stelle liegt zu nah an einem vorhandenen Band. Ziehen Sie stattdessen dieses Band.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Das VB-CABLE-Paket fehlt. Reparieren Sie die SoundCurrent-Installation.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Der Audioprozessor wurde unerwartet beendet.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Die Hilfe zur Prüfung der Audiobereitschaft fehlt. Reparieren Sie die SoundCurrent-Installation.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Die benutzerdefinierte Bibliothek fasst bis zu 256 Profile.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Das heruntergeladene Installationsprogramm wurde nach der Prüfung verändert. Es wurde nichts installiert.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Das heruntergeladene Installationsprogramm entspricht nicht der veröffentlichten Prüfsumme des Releases und wurde gelöscht. Es wurde nichts installiert.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Das heruntergeladene Installationsprogramm hat eine ungültige digitale Signatur und wurde gelöscht. Es wurde nichts installiert.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Der Treibermanager ist nicht signiert. Installieren Sie eine signierte SoundCurrent-Version.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Das Treiberpaket ist unvollständig oder Windows kann seine Signatur nicht überprüfen.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Der Equalizer hat bereits die maximale Anzahl an Bändern (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Die unvollständige VB-CABLE-Installation wurde entfernt. Starten Sie Windows neu, öffnen Sie %1 erneut, klicken Sie auf Install Driver und starten Sie anschließend nochmals neu.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Das Installationsprogramm konnte nicht gestartet werden. Öffnen Sie den Update-Ordner und führen Sie es nach dem Beenden aus.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Die Einrichtungshilfe zum Erhalten der Audiowege fehlt.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Der gemeinsame Treibermanager fehlt. Reparieren Sie die App-Installation.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Das Update konnte nicht im Update-Ordner gespeichert werden. Es wurde nichts installiert.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Das Update konnte nicht geprüft werden, weil die veröffentlichte Prüfsumme fehlt. Es wurde nichts installiert.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Der Download des Updates wurde nicht abgeschlossen. Es wurde nichts installiert.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Die Updateantwort war ungültig. Kein Installationsprogramm wurde geöffnet.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Die Release-Signatur des Updates fehlt oder ist ungültig. Es wurde nichts installiert.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Design</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Standard des Designs</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Diese Studio-Konfiguration hat mehr Kanäle als das Ausgabegerät. Verwenden Sie Offline-Bearbeitung oder wählen Sie ein kompatibles Gerät.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Hier wird der gemessene FREQUENZGANG importiert, keine bereits invertierten EQ-Verstärkungen. Bestätigen Sie den Gerätetyp. Absolute SPL-Werte müssen vor dem Import normalisiert werden.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Dies ist ein geschätzter Restfrequenzgang, keine zertifizierte Gerätemessung. Unbekannte Einflüsse von Raum, Mikrofon, Kleidung, Position oder Audiointerface bleiben enthalten. Veröffentlichte Kurven passen möglicherweise nicht zu Ihrem Aufbau. Tiefe Auslöschungen und ungemessene Frequenzen nicht korrigieren.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Dieses Profil wurde geändert. Vor dem Verlassen eine benutzerdefinierte Kopie speichern?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Zeitüberschreitung beim Warten auf den virtuellen Equalizer-Ausgang: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Zu wenig Testaudio hat das Mikrofon erreicht. Bewegen Sie es näher heran oder erhöhen Sie den Testpegel etwas.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Zu viele Filter für einen Studio-Kanal</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Zu viele Studio-Audioverbindungen</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Touring-PA-Lautsprecher</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Transientenmarkierungen</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Übersetzungsumfang: %1 von %2 Meldungen. Fehlende Übersetzungen verwenden Englisch. Sprachpakete sind ungeprüft und benötigen eine Prüfung durch Muttersprachler.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Höhendetails</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Pegelkorrektur</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Pegelkorrektur · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Unvollständige WAVE-Datei</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Unvollständiger Datenblockkopf</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Unvollständige erweiterbare WAVE-Formatstruktur</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Stimmgerät</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Equalizer ausschalten</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Equalizer einschalten</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Gemessene Frequenzgangdaten in eine Korrekturkurve umwandeln.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Schalten Sie vor der Vorschau den Equalizer oder Mikrofon-EQ ein.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Schalten Sie die Wiedergabe aus, bevor Sie eine neue Live-Kanalbelegung anwenden</translation>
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
      <translation>Nicht klassifiziertes Gerät</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Rückgängig</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Letzte Equalizeränderung rückgängig machen</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Letzte Änderung auf der ausgewählten Seite rückgängig machen (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Deinstallieren</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Unbekannt</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Unbekannte Anwendung</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Unbekannte Option: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>EQ entsperren</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Entsperren Sie die Regler und beenden Sie die Messung, bevor Sie Profile bearbeiten.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Lautsprecher für EQ aus der Stummschaltung nehmen</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Nicht unterstütztes Studio-Profilformat</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Nicht unterstützte WAVE-Abtastrate oder Kanalanzahl</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Nicht unterstützte Kabelkanalanzahl</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Nicht unterstützte Geräteprofilversion (Version 2/3 erwartet).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Nicht unterstütztes Geräteprofilschema (erwartet 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Nicht unterstützter Untertyp des erweiterbaren WAVE-Formats</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Nicht unterstützter Filtertyp.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Nicht unterstützte Mikrofonkanalanordnung</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Nicht unterstütztes Aufnahmeformat</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Nicht unterstützte Lautsprecher-Kanalbelegung oder Abtastrate</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Nicht unterstütztes Sampleformat der Lautsprechermischung</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Nicht unterstützte Lautsprecherprofilversion</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Aktualisieren</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Update %1 ist heruntergeladen und geprüft: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Update %1 wurde heruntergeladen: %2. Beenden Sie die App, installieren Sie es über die bestehende App und öffnen Sie sie erneut.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Update %1 ist mit dem SoundCurrent-Release-Schlüssel signiert und entspricht den veröffentlichten Prüfsummen.

%2 wird beendet und das Installationsprogramm geöffnet. Jetzt installieren?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Downloadordner für Updates</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Auswahl aktualisieren</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Aufruf: %1 [Optionen]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Verwenden Sie einen ruhigen Raum. Die Messung erfasst Lautsprecher, Raum und Mikrofon gemeinsam; die Ergebnisse enthalten den Mikrofonfrequenzgang.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Eine importierte Messung der gesamten Kette verwenden. Nur gemessene Komponentenfrequenzgänge auswählen, die zu dieser Kette gehörten. Korrekturfilter werden niemals abgezogen.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Systemsprache verwenden</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Systemregion verwenden</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Das ausgewählte Profil für dieses Gerät verwenden.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Nutzung ohne virtuellen Audiotreiber: Wählen Sie einen freien Ausgang ohne angeschlossenes Gerät, eingestellt auf 48 kHz. Alles, was daran angeschlossen wird, gibt auch den unbearbeiteten Ton wieder.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Vom Benutzer importierter relativer Frequenzgang; vor der Verwendung Mikrofonorientierung / Seriennummer oder Messbedingungen des Lautsprechers angeben.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Vom Benutzer erstelltes Profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE ist als Treiber registriert, hat aber keine nutzbaren Audioendpunkte. Setup bietet eine Reparatur an: Treiber entfernen, neu starten, neu installieren und erneut neu starten.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE ist bereits installiert. Wenn es gerade installiert oder aktualisiert wurde, starten Sie Windows neu, bevor Sie den Equalizer oder die VB-CABLE-Einstellungen verwenden. Wählen Sie andernfalls Ihre Lautsprecher in SoundCurrent aus.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE ist bereits vorhanden und wird wiederverwendet. SoundCurrent stellt Ihre normale Ausgabe wieder her, wenn es ausgeschaltet wird oder Sie %1 verwenden.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE ist nicht installiert. Öffnen Sie "%1" und starten Sie Windows neu, bevor Sie die Kabeleinstellungen öffnen.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE ist nicht vorhanden. Starten Sie Windows neu, falls Sie dazu aufgefordert wurden, und versuchen Sie die Audioeinrichtung erneut.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE ist noch vorhanden. Wenn beim Entfernen ein Neustart angefordert wurde, starten Sie Windows neu und versuchen Sie die SoundCurrent-Deinstallation erneut. Schließen Sie andernfalls Remove Driver im offiziellen Installationsprogramm ab.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Die Prüfsumme des VB-CABLE-Pakets stimmt nicht überein. Reparieren Sie die Installation.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Die Entfernung von VB-CABLE wurde nicht abgeschlossen. Diese App wurde beibehalten, damit Sie es erneut versuchen können.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE leitet die Wiedergabe durch die App. Wählen Sie Ihre Lautsprecher in SoundCurrent aus. VB-CABLE ist spendenfinanzierte Software von VB-Audio: https://vb-cable.com — Spenden sind willkommen.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>VB-CABLE-Einstellungen</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Die VB-CABLE-Einstellungen konnten nicht geöffnet werden. Starten Sie Windows neu, wenn der Treiber gerade installiert oder aktualisiert wurde, und versuchen Sie es erneut.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Die VB-CABLE-Einrichtung ist abgeschlossen. Starten Sie Windows jetzt neu, bevor Sie den Equalizer oder die VB-CABLE-Einstellungen verwenden. Ihre bisherigen Audiostandardgeräte wurden beibehalten, soweit sie noch verfügbar sind.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Die Einrichtung von VB-CABLE erfordert einen Windows-Neustart. Starten Sie neu, bevor Sie den Equalizer verwenden oder die VB-CABLE-Einstellungen öffnen.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Die VB-CABLE-Einrichtung wurde abgebrochen oder nicht abgeschlossen (Code %1). SoundCurrent bleibt für einen erneuten Versuch installiert.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE hat weiterhin keine nutzbaren Wiedergabe-/Aufnahmeendpunkte. Schließen Sie Remove Driver im offiziellen Installationsprogramm ab, starten Sie Windows neu und öffnen Sie %1 erneut zur Neuinstallation. CABLE Input und CABLE Output müssen in den Windows-Soundeinstellungen aktiviert sein.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Die Lautstärkekonfiguration von VB-CABLE ist unvollständig (Code %1). SoundCurrent bleibt installiert. Öffnen Sie die Audiotreibereinrichtung mit Administratorbestätigung und starten Sie Windows neu.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE wurde beibehalten, weil die andere SoundCurrent-App installiert ist. Entfernen Sie es mit der letzten App, wenn keine andere Software es benötigt.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vektorskop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Ansicht</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Bratsche</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Violine</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Die virtuelle Ausgabe benötigt eine unterstützte 48-kHz-Kanalbelegung im Gleitkommaformat</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Stimmenfokus</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Stimme</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>WAVE-Audio (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>Die WAVE-Ausgabe überschreitet ihre deklarierte Länge</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Auf ein Mikrofon warten.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Warm</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Warmer Saal</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Wärme</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Wellenform</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Wohin Windows den Ton zur Verarbeitung sendet: SoundCurrent Audio oder ein anderer virtueller Audiotreiber. Er muss 48 kHz verwenden und wird bei Auswahl in der Ausgabeliste ausgeblendet.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Weißes Rauschen</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Gesamtes Hörsystem</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Breite</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>Windows-Audio-COM ist nicht verfügbar</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows konnte die Signatur der ausführbaren VB-Audio-Datei nicht überprüfen.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows hat einen Treibereintrag für VB-CABLE, aber keine nutzbaren Kabel-Audioendpunkte. Prüfen Sie zuerst, ob CABLE Input und CABLE Output in den Windows-Soundeinstellungen aktiviert sind. Zur Neuinstallation: Klicken Sie im offiziellen Installationsprogramm, das als Nächstes geöffnet wird, auf Remove Driver, starten Sie Windows neu, öffnen Sie dann erneut %1 in der App und klicken Sie auf Install Driver. Starten Sie nochmals neu, bevor Sie Audio über SoundCurrent wiedergeben. Die Entfernung dieses gemeinsam genutzten Kabels betrifft auch andere Apps, die es verwenden.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows hat einen VB-CABLE-Treibereintrag, aber der Wiedergabe- oder Aufnahmeendpunkt ist nicht verfügbar. Wenn Sie bereits neu gestartet haben, öffnen Sie %1 zur Reparatur. Aktivieren Sie CABLE Input und CABLE Output in den Windows-Soundeinstellungen, falls sie deaktiviert sind.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows fordert eine Administratorbestätigung für den signierten Treibermanager an. Das Installationsprogramm informiert Sie, falls ein Neustart erforderlich ist.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Wein</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Lautsprecherbuffer schreiben</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Testwiedergabe schreiben</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Falsche Anzahl durch Doppelpunkte getrennter Felder</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Ja</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Ja zu allen</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Null schaltet den jeweiligen Effekt aus. Diese Höreffekte gelten für die Lautsprecherwiedergabe, nicht für die Mikrofonkorrektur.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>0-30 Sekunden zum Rendern des Effektausklangs anhängen</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>EQ, Effekte, Verstärkung und Stummschaltung umgehen</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>automatische EQ-Pegelreserve deaktivieren</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>explizite Matrixverstärkung; jede Route entfernt die Standardrouten</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>Oberflächensprache; nicht unterstützte Sprachcodes verwenden Englisch</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>optionaler Kanal-Hochpass</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>optionaler Kanal-Tiefpass (z. B. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>Ausgabekanal-Pegelkorrektur, -60 bis +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>gesamte Nachverstärkung, -84 bis +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>Peaking-EQ für einen Ausgabekanal; bei Bedarf wiederholen</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>Effektanteil 0-1 (aktiviert Delay)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>Effektanteil 0-1 (aktiviert Hall)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>