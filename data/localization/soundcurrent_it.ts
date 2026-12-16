<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="it" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (attualmente selezionato)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (modello originale; non SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (selezione ripristinata)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [personalizzato]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> e </translation>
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
      <translation> · nessun microfono USB rilevato</translation>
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

Dettagli tecnici:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Cartella non trovata.
Verifica che sia stato inserito il nome corretto della cartella.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
File non trovato.
Verifica che sia stato inserito il nome corretto del file.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
L’app rimane aperta; le impostazioni sono state conservate.</translation>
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
Importare nella libreria?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: livello misurato %2%3 dB; correzione suggerita %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: segnale %2, rumore di fondo %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: livello troppo basso per la misurazione</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 esiste già.
Vuoi sostituirlo?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 scollegato. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Operazione non riuscita: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 è già in esecuzione oppure il blocco dell’istanza non è disponibile</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 è in esecuzione. Chiudilo prima di usare SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>La configurazione di %1 non è stata completata. %2 è comunque installato. Usare %3 nel menu Start per riprovare; consultare i dettagli dell’installazione per il motivo.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>La configurazione di %1 non è stata completata. Riprovare tramite il collegamento nel menu Start.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' è protetto da scrittura.
Vuoi eliminarlo comunque?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 secondi (predefinito: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (predefinito: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (predefinito: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (predefinito: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 canali di uscita (predefinito: numero di canali di ingresso)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 canali</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Un componente non può essere sottratto due volte o da sé stesso.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>È richiesta una risposta misurata della catena; i filtri correttivi non possono essere sottratti.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>È richiesta una risposta misurata del componente; i filtri correttivi non possono essere sottratti.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>È necessaria una cartella di esecuzione privata per l’utente</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Interrompi</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Colore di evidenziazione</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Acustico</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Attivo / passivo / sconosciuto</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Aggiungi un profilo JSON alla libreria salvata.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Aggiungi filtro</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Aggiungi punto</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Regola l’uscita da -60 a +12 dB dopo l’equalizzazione. Un guadagno maggiore può causare clipping.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Regola questa banda tonale rispetto al profilo vocale naturale</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Equalizzatore regolabile per tutto il sistema con PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Avanzate</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Controlli avanzati degli effetti</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Aria</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Tutti i marchi</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Tutte le apparecchiature</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Tutte le serie</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Tutti i file (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Tutti i produttori</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Tutti i tipi di diffusore</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Tutti i sottotipi</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Consenti un’uscita reale come sorgente di riproduzione</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Rimuovi anche VB-CABLE (usa il suo programma di rimozione ufficiale; è necessario riavviare)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Ambra</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Dettagli amplificatore</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Amplificatore</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Amplificatore / ricevitore</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profilo del modello di amplificatore</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Dettagli del profilo amplificatore</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>I profili amplificatore richiedono misurazioni elettriche con carico del diffusore, ingresso e impostazioni di tono noti. Importa un file di correzione misurata; non vengono dedotte curve dell’amplificatore dalle specifiche commerciali.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Ampiezza</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>È stato installato un aggiornamento dell’app. Usa Esci e riapri l’app per caricarlo; chiudendo questa finestra la versione precedente rimane in esecuzione.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analisi &amp;&amp; calibrazione</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Frequenza di campionamento analisi</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>È già in esecuzione un altro dispositivo di uscita SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>È in esecuzione un’altra app SoundCurrent o una configurazione del driver audio. Chiudila prima di aprire questa app.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>È in esecuzione un altro equalizzatore SoundCurrent. Esci da EQ o Studio prima di aprire l’altra app.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>È in esecuzione un altro filtro microfono SoundCurrent</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>È presente un altro percorso di equalizzazione: %1. Chiudilo prima di usare SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Aspetto</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Mixer applicazioni</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>I flussi delle applicazioni non sono disponibili. Sono necessari il servizio di compatibilità PulseAudio di PipeWire e pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Flussi delle applicazioni sul dispositivo di uscita corrente. Questi controlli modificano i volumi per applicazione del sistema operativo.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Aggiornamento dell’app</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Aggiornamenti dell’app</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Applicato</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Applica</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Applicare la correzione dell’amplificatore?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Applica modifiche</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Applicare solo se queste condizioni corrispondono al proprio sistema.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Applica profilo</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Applica impostazioni</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Applica equalizzazione suggerita</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Sei sicuro di voler eliminare '%1'?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Le frecce regolano il punto selezionato; Canc lo rimuove.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Il ponte audio non si è avviato</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Buffer audio</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Configurazione driver audio</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>La configurazione del driver audio è completata. Riavviare Windows prima di usare SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>La configurazione del driver audio non è stata completata: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Errore audio: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Assistente di ripristino audio</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Impossibile avviare l’assistente di ripristino del percorso audio. Riparare o reinstallare SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Configurazione audio</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Impossibile completare la configurazione audio</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Configurazione audio non riuscita. Se VB-CABLE è appena stato installato, riavvia Windows e riprova.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Il programma di configurazione audio non è presente. Ripara o reinstalla SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Configurazione audio in corso. L’elaborazione è in pausa; l’app rimane aperta.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Margine automatico %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automatico</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automatico (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automatico (segui i dispositivi collegati)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automatico (segui i microfoni collegati)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Margine automatico dell’equalizzatore</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Instradamento audio automatico non disponibile</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Intervallo automatico</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Modifica automaticamente il suono di un microfono collegato; fai clic per escludere l’equalizzazione del microfono</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Media</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Spettro mediato</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Indietro</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Colore di sfondo</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Bilanciamento</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Posizione del bilanciamento</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Bilanciato</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Guadagno banda %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Bande</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Le barre accanto ai cursori mostrano i livelli stimati dopo l’equalizzazione. I valori di picco in rosso segnalano un possibile clipping.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Enfasi dei bassi</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Riduzione dei bassi</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Esaltazione dei bassi</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>L’esaltazione dei bassi aggiunge corpo alle basse frequenze; la presenza aggiunge dettaglio alle frequenze alte; l’ampiezza stereo allarga l’immagine stereo; il riverbero ambientale aggiunge riflessioni della stanza; la compressione uniforma i livelli e alza i passaggi più deboli sotto un tetto di picco. Possono aumentare il livello di uscita.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Frequenza dei bassi</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Basso elettrico</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Nero</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Blu</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Diffusore da scaffale</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Suono scatolato</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Marchio</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Marchio, serie e modello sono obbligatori (massimo 120 caratteri ciascuno).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Brillante</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Marrone</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Rumore marrone</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Esplora tutti i profili apparecchiatura / editor</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Bordeaux</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Escludi elaborazione Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Il pacchetto del cavo supera la capacità del buffer di acquisizione</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>L’endpoint di registrazione del cavo virtuale non supporta audio stereo a virgola mobile a 48 kHz in modalità condivisa</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Segnale di prova per la calibrazione</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Livello del tono di calibrazione</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>La calibrazione funziona con le viste a grafico. Scegli una vista diversa dall’accordatore.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Annulla</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Annulla rendering</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Impossibile acquisire il blocco di sessione condiviso di SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Impossibile connettere i flussi PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Impossibile creare il ciclo PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Impossibile creare i flussi PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Impossibile creare la cartella dei profili amplificatore.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Impossibile creare il file WAVE di uscita</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Impossibile creare la cartella temporanea di uscita</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Impossibile creare la cartella dei profili.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Impossibile creare il blocco di sessione condiviso di SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Impossibile creare la cartella delle impostazioni utente</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Impossibile completare la verifica degli equalizzatori in esecuzione; SoundCurrent non attiverà l’elaborazione.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Impossibile completare il salvataggio del profilo amplificatore.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Impossibile completare il salvataggio della libreria dei profili.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Impossibile completare il salvataggio della configurazione.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Impossibile verificare gli equalizzatori in esecuzione; SoundCurrent non attiverà l’elaborazione.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Impossibile aprire il file WAVE di ingresso</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Impossibile proteggere la cartella temporanea di uscita</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Impossibile pubblicare il file di uscita: %1; scegliere un nuovo nome su un file system che supporti i collegamenti fisici</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Impossibile leggere la libreria dei profili.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Impossibile leggere il profilo oppure il file supera 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Impossibile leggere la risposta oppure il file supera 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Impossibile salvare il profilo amplificatore.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Impossibile salvare la libreria dei profili.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Impossibile salvare il profilo.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Impossibile salvare la configurazione</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Impossibile posizionarsi sui dati audio WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Impossibile avviare la misurazione: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Byte acquisiti: %1, byte del rumore: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Acquisisci riferimento</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Violoncello</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Centro</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Centrale</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Diffusore centrale</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Cambiare il dispositivo audio predefinito</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Passa alla modalità vista dettagliata</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Passa alla modalità vista a elenco</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Le modifiche si applicano immediatamente</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Le modifiche hanno effetto subito. Scuro è l'aspetto originale di SoundCurrent. Segui il sistema passa da Scuro a Chiaro in base all'impostazione di sistema e usa Contrasto elevato quando è attivo. Qualsiasi colore di evidenziazione si abbina a qualsiasi tema e viene regolato dove serve perché il testo resti leggibile.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Canale</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>Canale %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>Il numero di configurazioni dei canali non corrisponde al motore</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Guadagno del canale in passi di mezzo dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Gli indici dei canali iniziano da 1 e devono indicare canali esistenti</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Gli indici dei canali iniziano da 1. I file di uscita esistenti non vengono mai sovrascritti.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Misuratori dei canali</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Mixer canali</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Canali</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Canali e percorsi</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Controlla aggiornamenti</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Verifica a %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Controllo degli aggiornamenti pubblicati…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Controlla le versioni pubblicate e gli installer scaricati. Nessun aggiornamento viene installato automaticamente.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Scegli</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Scegli un nome diverso da quello di un preset integrato.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Scegli una sorgente di riproduzione</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Scegli una sola azione di configurazione audio.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Scegli cartella aggiornamenti…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Cromatico</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Il blocco supera i limiti RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Diffusore per cinema</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Chiarezza</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Classica</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Voce chiara</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Rimuovi correzioni apparecchiatura importate</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Fai clic per attivare o disattivare l’equalizzatore</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Rischio di clipping · picco stimato %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Chiudi</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Chiudi la finestra mantenendo la correzione applicata.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Diffusore a colonna per sonorizzazione</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Risposta combinata di diffusori/amplificatore/microfono/ambiente; non è una misura isolata di un dispositivo. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Compressione</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Attacco del compressore</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Rapporto del compressore</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Rilascio del compressore</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Soglia del compressore</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Condizioni</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Collega un’uscita e un microfono prima della misurazione.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Collega l’audio</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Diffusore a larghezza del fascio costante</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Copia</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>EQ di correzione</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Filtri di correzione:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Profilo di correzione (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Impossibile allocare la memoria di stato degli effetti</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Impossibile chiudere il file WAVE di uscita</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Impossibile creare una cartella di prova privata</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Impossibile creare la cartella di configurazione del microfono</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Impossibile creare la cartella dei preset.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Impossibile creare lo sweep di frequenza a basso volume</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Impossibile creare il tono di prova</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Impossibile creare il socket di attivazione locale per %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Impossibile rimuovere la cartella.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Impossibile completare il salvataggio del preset.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Impossibile svuotare il buffer di uscita WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Impossibile inizializzare COM per l’audio Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Impossibile aprire la forma d’onda di prova</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Impossibile riprodurre l’audio di prova a basso volume</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Impossibile riprodurre l’audio di prova attraverso l’uscita selezionata</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Impossibile leggere il volume di uscita</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Impossibile eseguire %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Impossibile salvare il preset.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Impossibile avviare la configurazione audio: %1. L’app rimane aperta.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Impossibile avviare l’acquisizione del microfono</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Impossibile avviare il filtro microfono</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Impossibile avviare la protezione del volume di uscita</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Impossibile avviare il monitoraggio della riproduzione</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Impossibile avviare la misurazione.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Impossibile aggiornare le impostazioni di avvio.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Impossibile scrivere i dati audio WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Impossibile scrivere l’intestazione WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Impossibile scrivere lo sweep di frequenza</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Impossibile scrivere la configurazione del microfono</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Impossibile scrivere il tono di prova</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Contare i dispositivi audio</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Crea una nuova cartella</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Crea un nuovo profilo di correzione.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Crea profilo microfono</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Crea nuova cartella</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Crea profilo</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Equalizzazione attuale conservata.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Personalizzato</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Colore di evidenziazione personalizzato, come #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Sfondo personalizzato</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Colore di sfondo personalizzato, come #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Colore personalizzato</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Copia personalizzata di %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Taglia</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Smorzamento</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dance</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Scuro</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Data di modifica</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Decadimento</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Bassi profondi</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Ritardo / eco</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Le impostazioni del ritardo sono fuori dall’intervallo supportato</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Tempo di ritardo</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Mix del segnale ritardato</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Percentuale del segnale ritardato</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Segnale ritardato · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Elimina</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Elimina questo profilo personalizzato salvato.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Denim</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>I metadati di derivazione superano 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>I metadati di derivazione richiedono un profilo stimato.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Vista dettagliata</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Cartelle</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Cartella:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Disattiva accesso al microfono</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Scarta</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Limite superiore visualizzazione</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Sensibilità visualizzazione</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Fai una donazione</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Fai doppio clic su un punto vuoto del grafico per aggiungervi una banda.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Download dell'aggiornamento %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Download dell'aggiornamento %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Scarica il programma di installazione dalla release GitHub di questa app, verifica la firma della release e i checksum SHA-256 e chiede conferma prima di installare.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Trascina i punti della curva o regola la banda selezionata sotto.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Trascina i punti per modellare la correzione. Fai doppio clic per aggiungere un punto.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Svuotare il buffer della riproduzione di prova</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Le correzioni disegnate sono regolazioni d’ascolto, non misurazioni dell’apparecchiatura.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Unità</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>La configurazione del driver non è riuscita (codice %1). Nessuna impostazione di sicurezza di Windows è stata modificata.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Senza effetto</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Collegamento audio Studio duplicato</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Crepuscolo</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Eco e spazio</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Modifica / salva copia</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Modifica una copia senza cambiare l’originale.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Preset effetti</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Coda dell’effetto</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Effetti</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Gli effetti superano il limite di 128 MiB per la memoria di stato dell’anteprima</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elettronica</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Miglioramenti sonori fuori dagli intervalli supportati</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Enumerare i dispositivi audio</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Enumerare i dispositivi</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Equalizzatore</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Pagine equalizzatore e configurazione</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Conflitto tra equalizzatori</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Curva dell’equalizzatore. Seleziona un punto o trascinalo per regolare frequenza e guadagno.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>L’equalizzatore è disattivato. Windows ha selezionato direttamente l’uscita fisica.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>L’equalizzatore è disattivato. L’audio usa la sua uscita normale.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>L’equalizzatore è ancora in esecuzione. Usa l’icona nell’area di notifica per riaprirlo o uscire.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Equalizzatore disattivato</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Equalizzatore attivato</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Attiva o disattiva equalizzatore</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Marchio dell’apparecchiatura</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Serie dell’apparecchiatura</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Il tipo di apparecchiatura deve essere diffusore, microfono o amplificatore.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Profilo apparecchiatura (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Editor profili apparecchiatura</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Profili apparecchiatura (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Profili apparecchiatura per marchio, serie e modello</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Profili apparecchiatura — marchio / serie / modello</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Risorsa apparecchiatura non presente.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Sottotipo di apparecchiatura</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Tipo di apparecchiatura</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Stima profilo</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Livello di uscita stimato vicino alla banda %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Uscita stimata vicino a %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Picco di uscita stimato e rischio di clipping</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Livello di uscita complessivo stimato</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Picco di uscita complessivo stimato: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Picco stimato %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Picco stimato: equalizzatore disattivato</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Picco stimato: in attesa di audio</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Livello stimato dopo l’equalizzazione vicino a questa frequenza</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Picco di uscita stimato dopo l’equalizzazione, inclusi guadagno finale e bilanciamento</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Profilo stimato</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Lo schema 4 richiede lo stato di profilo stimato.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>I profili stimati richiedono metadati di derivazione.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>I profili stimati richiedono metodo e limitazioni.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>La risposta stimata supera l’intervallo supportato.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Numero eccessivo di blocchi RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Esci da SoundCurrent Studio e ripristina l’audio normale</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Lingua di prova con testo espanso</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Espansione / compressione</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Era previsto un profilo apparecchiatura JSON. Importa il testo della risposta con il pulsante di importazione della risposta.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Erano previste frequenza in Hz e risposta relativa misurata in dB su ogni riga di dati.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Esporta</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Esporta JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Esporta profilo</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Esporta il profilo selezionato in un file JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Dimensione FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Passi nei giochi FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Serie</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Feedback</translation>
    </message>
    <message>
      <source>File</source>
      <translation>File</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Nome del file:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>File</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>File di tipo:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Fattore Q del filtro</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Tipo di filtro</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>I valori dei filtri devono essere numeri.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>I filtri superano i limiti di frequenza, guadagno o Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Trova cartella</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Piatto</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Diffusore da pavimento</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Cartella</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Segui il sistema</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Foresta</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Vai avanti</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Frame: %1 · FFT: %2 ms · Risoluzione: %3 · Finestra: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Blocca la visualizzazione</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frequenza</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frequenza Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Scala delle frequenze</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Effetti sui canali anteriori S/D (mono supportato); gli altri canali mantengono i propri effetti Studio. Un valore zero esclude ogni effetto.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Anteriore sinistro</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Anteriore destro</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Guadagno</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Guadagno / polarità</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Guadagno dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Giochi</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Vai indietro</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Avanti</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Vai alla cartella superiore</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Oro</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafite</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Grigio</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Verde</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Griglia</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Chitarra</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Cuffie</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Erica</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Aiuto</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Nascondi controlli avanzati</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Contrasto elevato</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Passa-alto</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Shelving degli alti</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Filtro shelving degli alti</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Durata della cronologia</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Quanti decibel il grafico mostra sotto il suo bordo superiore. Aumentalo per vedere il rumore di fondo. Anche Ctrl+rotellina sul grafico lo modifica.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Comprendo che gli effetti sconosciuti di ambiente, microfono, abbigliamento e posizionamento rimangono inclusi nella stima.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Ghiaccio</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ignora</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importa</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Importa JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Importa, crea e modifica profili apparecchiatura</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importa profilo apparecchiatura</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importa correzione misurata dell’amplificatore</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importa profilo misurato</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Importare il profilo?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importa risposta relativa misurata</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importa testo della risposta</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Importato %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Diffusore da incasso a parete</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Includi versioni di anteprima</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Uscita WAVE incompleta</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Inizializzare l’acquisizione audio</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Inizializzare la registrazione del microfono</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Inizializzare l’uscita degli altoparlanti</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Inizializzare la riproduzione di prova</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>File WAVE di ingresso</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Canale di ingresso</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Guadagno di ingresso</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>L’ingresso ha più canali della configurazione Studio; scegli una configurazione uguale o più ampia</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Il file di ingresso è troppo corto per RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Ingresso: PCM16/24/32 o float32 RIFF/WAVE. Uscita: float32 in WAVE estensibile.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Installa SoundCurrent Audio tramite la configurazione del driver audio, quindi riapri l’app per attivare il percorso del microfono.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Installa VB-CABLE se manca (approvazione dell’amministratore)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Installa i nuovi pacchetti sopra questa versione; non serve disinstallare. Preset e profili vengono conservati. Salva il lavoro, usa Esci (chiudendo la finestra l’app rimane in esecuzione), installa l’aggiornamento e riapri l’app.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Installare o aggiornare %1. Non è necessario disinstallare una versione precedente. Impostazioni, preset e profili delle apparecchiature verranno mantenuti.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Installa o aggiorna il driver condiviso SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Installa aggiornamento</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Versione installata: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Strumento</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Lingua dell’interfaccia</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Banda EQ non valida</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Dimensione RIFF non valida</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Numero di canali Studio non valido</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Nome del canale Studio o elenco dei filtri non valido</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Numero di canali del profilo Studio non valido</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Collegamento audio Studio non valido</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Matrice di routing Studio non valida</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Impostazioni Studio non valide</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Allineamento dei frame o velocità in byte WAVE non validi</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Buffer di lettura WAVE non valido</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Impostazioni di analisi non valide. La finestra FFT deve essere al massimo di 250 ms e le frequenze devono rientrare nella banda audio acquisita.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Routing audio non valido: il loopback richiede una sorgente di riproduzione separata</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Processo richiedente della configurazione audio non valido.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Audio di calibrazione non valido</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Guadagno del canale non valido o troppe bande EQ</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Numero di parametri di miglioramento sonoro non valido</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Tipo di dati di un parametro di miglioramento sonoro non valido</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Impostazioni di miglioramento del suono non valide</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Impostazioni dell’equalizzatore non valide</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Sottotipo di apparecchiatura o tipo di alimentazione non valido</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Tipo di apparecchiatura stimata non valido.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Stato del profilo stimato non valido.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Tipo di filtro non valido</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Filtro non valido.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Argomento numerico finito non valido</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Formato WAVE a virgola mobile non valido</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Guadagno di ingresso non valido</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Profilo misurato dell’amplificatore non valido. Richiede modello, fonte di misurazione HTTPS, condizioni e 1–16 filtri PK/LS/HS entro i limiti. Vedi il formato del profilo nel README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Regolazione del microfono non valida</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Risposta misurata non valida o non ordinata.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Dati di risposta non validi o non ordinati.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Formato WAVE di uscita non valido</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Maschera dei canali degli altoparlanti di uscita non valida</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Buffer di elaborazione non valido</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Libreria dei profili non valida.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Risposta di pactl non valida</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Punto di risposta non valido.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Indici dei canali o coefficiente di mixaggio non validi</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Valore numerico del collegamento audio non valido</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Buffer di instradamento non valido</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Matrice di instradamento non valida</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Numero di filtri di correzione diffusore non valido</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Tipo di filtro diffusore non valido</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Identità del diffusore non valida</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Formato di mixaggio degli altoparlanti non valido</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Numero di bit validi non corretto</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Mantieni equalizzazione attuale</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>È stata mantenuta la sorgente di riproduzione precedente.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Risposte note dei componenti</translation>
    </message>
    <message>
      <source>L</source>
      <translation>S</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Lingua e impostazioni regionali</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Sala grande</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lavanda</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Configurazione canali</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Sinistra</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Bilanciamento sinistra-destra</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Intervallo di aggiornamento dell’indicatore di livello</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Aggiornamento livelli</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>La libreria supera 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Chiaro</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limitatore</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Lineare</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Guadagno lineare del percorso (negativo = inverti)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Elencare i dispositivi audio</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Lista di risorse e segnalibri</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Vista a elenco</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Preset di ascolto</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Dal vivo</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>La disposizione attiva è diversa da quella preparata</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Carica preset</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Blocca equalizzatore</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Blocca impostazioni dell’equalizzatore</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritmica</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Cerca in:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Compensazione loudness</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Passa-basso</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Shelving dei bassi</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Filtro shelving dei bassi</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Guadagno di compensazione</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Gestisci profili</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolino</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Produttore</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Frequenza massima</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Raggiunto il massimo di 32 profili amplificatore.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Ampiezza stereo massima</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Misura</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Misura con un microfono come diffusori e ambiente modificano il suono, quindi visualizza l’anteprima delle correzioni EQ di riproduzione suggerite.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Misura la risposta di diffusori, stanza e microfono</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Catena misurata</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Posizione d’ascolto misurata</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>La correzione misurata del modello viene aggiunta all’equalizzazione di ascolto. Puoi ancora aggiungere bassi o regolare qualsiasi banda. Include limiti di guadagno conservativi; gli effetti di stanza e amplificatore richiedono una misurazione del sistema.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Risposta misurata</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Risposta misurata, se disponibile. La scala verticale è in dB relativi.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Le risposte misurate devono sovrapporsi per almeno due ottave.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Le condizioni di misurazione sono obbligatorie.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Condizioni di misurazione: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>I dati di misurazione erano incompleti.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Misurazione non riuscita. Prova un livello di test maggiore o avvicina il microfono.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Misurazione non riuscita: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Misurazione interrotta.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Misurazione: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>I misuratori mostrano la riproduzione in corso</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Guadagno microfono</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Microfono</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Regolazione %1 del microfono</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>L’equalizzazione del microfono è disattivata.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>L’accesso al microfono è disattivato.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Il ponte audio del microfono non si è avviato</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>L’acquisizione del microfono si è interrotta durante la riproduzione</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>L’acquisizione del microfono si è interrotta durante il test</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Errore microfono: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Il filtro microfono non è comparso</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Il filtro microfono è scomparso</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Regolazione del guadagno microfono</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Dispositivo di ingresso microfono</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>L’elaborazione della registrazione del microfono si è bloccata</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>La registrazione del microfono presenta clipping. Riduci il guadagno o l’enfasi del microfono e ripeti la misurazione.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Risposta del microfono</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Percorso microfono</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Tempo di attesa scaduto per l’avvio del microfono</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Mezzanotte</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Frequenza minima</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Menta</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Byte di riempimento RIFF mancante</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Valore dell’opzione mancante</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Dati audio WAVE mancanti o incompleti</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Metadati del formato WAVE mancanti, duplicati o troppo grandi</translation>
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
      <translation>Modello</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>Mono</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>Muschio</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Sposta a destra per ampliare la regolazione.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Sposta verso S o D per ridurre il canale opposto; al centro entrambi rimangono al livello massimo</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Film</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Più blocchi di dati WAVE non sono supportati</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Modalità musicale</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Silenzia</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>La mia attrezzatura</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Nome</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>Equalizzazione naturale microfono</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Equalizzazione naturale microfono attivata · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Attiva o disattiva equalizzazione naturale microfono</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Blu marino</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Nuova cartella</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Nuovo profilo</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Nuovo file WAVE renderizzato</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Ascolto notturno</translation>
    </message>
    <message>
      <source>No</source>
      <translation>No</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Nessun flusso audio di applicazioni attivo.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Nessun percorso audio trovato</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Nessuna correzione apparecchiatura importata selezionata.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Nessuna correzione misurata dell’amplificatore selezionata. Le specifiche commerciali dell’intervallo di frequenza non bastano a ricavare una curva di correzione.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Nessun microfono collegato.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Nessuna correzione del modello selezionata. L’equalizzazione di ascolto funziona normalmente.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Nessuna versione pubblicata più recente trovata. Vengono controllati anche gli installer scaricati.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Nessun dispositivo di uscita disponibile.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Nessun dispositivo di uscita collegato.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Non è stata scelta una sorgente di riproduzione, quindi viene usato %1. Puoi cambiarla in Sorgente di riproduzione.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>No a tutti</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Nessuno — usa la mia equalizzazione</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Dati di riferimento a banda larga insufficienti.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Griglia delle note</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>In riproduzione: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Formato di numeri e date</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Numero di bande dell’equalizzatore</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Oceano</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Ottava</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Offline</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Rendering WAVE offline</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Modifica offline — mantieni invariata la riproduzione attuale</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Modifica offline. La riproduzione attuale mantiene l’ultima configurazione Studio dal vivo.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Il rendering offline e le prove silenziose dei misuratori supportano tutti i canali.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Diffusore omnidirezionale</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Attivo · Riproduzione attraverso %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>È supportato solo WAVE PCM16/24/32 o float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>È supportato solo RIFF/WAVE con ordine dei byte little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Al momento dell’accesso si avvia una sola app SoundCurrent. Abilitando questa opzione si sostituisce l’impostazione di avvio dell’altra app. L’app si avvia in background quando è disponibile un’icona nell’area di notifica.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Apri</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Apri configurazione Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Apri il pannello di controllo VB-Audio per latenza del cavo e frequenza di campionamento interna. Modificare questi valori durante la riproduzione può interromperla.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Apri pannello di controllo VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Apri una configurazione completa salvata (.scall) per Studio ed EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Apri tutto</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Aprire il flusso audio</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Aprire il flusso di acquisizione del cavo</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Aprire il dispositivo di registrazione del cavo</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Aprire il dispositivo</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Aprire il controllo del volume del dispositivo</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Aprire l’interfaccia di lettura del microfono</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Apri download delle versioni</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Aprire il dispositivo degli altoparlanti</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Aprire il flusso di uscita degli altoparlanti</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Aprire l’interfaccia di scrittura della riproduzione di prova</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Apri la risposta stimata e la correzione nell’editor. Nulla viene ancora salvato o applicato.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Apri cartella aggiornamenti</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Apertura dell’installazione di %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Arancione</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Diffusore da esterno</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>L’uscita esiste già; scegli un nuovo nome file</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Dispositivo di uscita</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Il dispositivo di uscita non è più disponibile</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>L’uscita supera il limite RIFF/WAVE di 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Guadagno di uscita</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>L’uscita non ha canali di volume</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Uscita, buffer, aspetto, lingua, avvio e aggiornamenti</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Uscita complessiva</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Azzurro pallido</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Verde pallido</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Tavolozza</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Diffusore a pannello</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Carta</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Cartella superiore</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Incolla</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Picco</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Picco prima del clipping: %1; campioni con clipping: %2; campioni non validi: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Tetto di picco</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Memoria dei picchi</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Indicatori di picco</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Campana</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Filtro a campana</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Fosforo</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Pianoforte</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Rosa</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Rumore rosa</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>I flussi PipeWire dal vivo supportano al massimo 64 canali; usare il rendering offline per configurazioni più grandi</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Il flusso PipeWire è fallito</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Riproduci audio di prova a basso volume e visualizza le modifiche suggerite all’equalizzazione di riproduzione</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Riproduzione</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Monitor di riproduzione</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Sorgente di riproduzione</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Dispositivo sorgente di riproduzione</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Riproduzione di uno sweep logaritmico da 20 Hz a 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Riproduzione di rumore marrone per circa %1 secondi</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Riproduzione di rumore rosa per circa %1 secondi</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Riproduzione di audio di prova a basso volume. Interrompi se provoca fastidio.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Riproduzione di rumore bianco per circa %1 secondi</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Collega il microfono per selezionare un profilo microfono</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Prugna</translation>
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
      <translation>Diffusore PA portatile</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Guadagno finale</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Guadagno dopo l’equalizzazione</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Il guadagno di uscita deve essere finito e compreso tra -84 e +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Valore del guadagno finale in decibel</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Presenza</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Frequenza di presenza</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Nome del preset:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Impedisci modifiche a preset, bande EQ, guadagno finale e bilanciamento</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Anteprima</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>L’anteprima è temporanea. Chiudendo l’editor si ripristina la correzione precedente.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profilo</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Dettagli profilo</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Il profilo supera il limite di 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>La libreria dei profili supera 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>I metadati del profilo sono troppo lunghi.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Il profilo deve essere leggibile e inferiore a 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>I profili vengono applicati immediatamente alla selezione.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>I profili richiedono 1–32 filtri di correzione.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Fonti di misurazioni pubblicate: &lt;a href="https://www.spinorama.org/"&gt;Misurazioni diffusori / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Calibrazione Dayton per numero di serie&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Calibrazione miniDSP per numero di serie&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Grafici microfoni Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Grafico di risposta AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Misurazioni amplificatori&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>I profili pubblicati richiedono una fonte di misurazione HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Impossibile controllare le versioni pubblicate. Usa Apri download delle versioni; gli installer scaricati vengono comunque rilevati localmente.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Risposta pubblicata e curve di correzione modificabili</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>È disponibile l’aggiornamento pubblicato %1. Apri i download delle versioni, installa sopra questa versione e riapri l’app.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>L'aggiornamento pubblicato %1 è disponibile. Usa Installa aggiornamento per scaricarlo, verificarlo e installarlo.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Bassi incisivi</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Viola</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Sweep logaritmico a basso volume</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Esci</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Uscire da %1 prima di disinstallare l’app.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Uscire da %1 prima di aggiornare. La chiusura della finestra lascia l’app in esecuzione. Non è necessario disinstallarla.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Esci da SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Esci da tutte le app SoundCurrent in esecuzione prima di modificare il driver condiviso. La disinstallazione di un’app conserva il driver se l’altra lo usa ancora.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Uscire da tutti gli equalizzatori in esecuzione prima di installare il driver. Quando si rimuove l’ultima app SoundCurrent, il suo programma di disinstallazione propone di rimuovere VB-CABLE. Anche altri programmi potrebbero aver bisogno del cavo. I cavi A/B aggiuntivi non sono inclusi.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Esci dall’app</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Chiudere le app SoundCurrent in esecuzione e attendere il completamento del ripristino audio prima di modificare il driver audio condiviso.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Prima di modificare VB-CABLE, chiudere quanto segue: %1.</translation>
    </message>
    <message>
      <source>R</source>
      <translation>D</translation>
    </message>
    <message>
      <source>R&amp;B</source>
      <translation>R&amp;B</translation>
    </message>
    <message>
      <source>Read audio endpoint</source>
      <translation>Leggere il dispositivo audio</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Leggere l’identificatore del dispositivo audio</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Leggere il nome del dispositivo audio</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Leggere le proprietà del dispositivo audio</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Leggere l’audio del cavo</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Leggere l’interfaccia di acquisizione del cavo</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Leggere la disposizione dei canali del cavo</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Leggere la dimensione del pacchetto del cavo</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Leggere la maschera degli altoparlanti del cavo</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Leggere l’identificatore dell’uscita predefinita</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Leggere il dispositivo di uscita predefinito</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Leggere il formato di mixaggio del microfono</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Leggere la dimensione del pacchetto del microfono</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Leggere i campioni del microfono</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Leggere la dimensione del pacchetto successivo del cavo</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Leggere il pacchetto successivo del microfono</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Leggere il livello di riempimento del buffer di uscita</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Leggere il livello di uscita</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Leggere lo stato muto dell’uscita</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Leggere il livello degli altoparlanti</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Leggere il formato di mixaggio degli altoparlanti</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Leggere lo stato muto degli altoparlanti</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Leggere l’interfaccia di uscita degli altoparlanti</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Leggere il volume degli altoparlanti</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Leggere il livello di riempimento del buffer della riproduzione di prova</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Leggere il formato di mixaggio dell’uscita virtuale</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Posteriore sinistro</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Posteriore destro</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Risorse recenti</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Rosso</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Ripeti</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Ripeti l’ultima modifica all’equalizzatore annullata</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Ripeti l’ultima modifica annullata nella pagina selezionata (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>I confronti con il riferimento includono la sorgente sonora, la stanza e il microfono di riferimento. Non costituiscono una misura isolata o certificata del microfono.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Aggiorna applicazioni</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Aggiorna dispositivi</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Le misurazioni relative includono la risposta di diffusori, stanza e microfono. Le modifiche proposte sono limitate a 3 dB per frequenza misurata.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Rilasciare l’audio del cavo</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Rilasciare il pacchetto del microfono</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Rilasciare il buffer degli altoparlanti</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Rilasciare il buffer della riproduzione di prova</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Avvisami quando sono disponibili aggiornamenti o serve un riavvio</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Rimuovere VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Rimuovi punto</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Rimuovi selezione</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Rimuovi percorso selezionato</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Rimuovere anche il driver VB-CABLE condiviso? Altri utenti, app di registrazione o strumenti vocali potrebbero averne bisogno. Confermare per aprire il programma di rimozione ufficiale, quindi fare clic su Remove Driver. Rifiutare per mantenere il cavo e disinstallare solo SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Rinomina</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Renderizza file audio…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Rendering annullato; nessun file di uscita pubblicato</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Rendering: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Rendering: canali %1 -&gt; %2, frame %3 a %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Renderizzati %1 canali. Campioni in clipping: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Rendering in corso…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Riparare l’installazione incompleta di VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Ripristina</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Ripristina colore di evidenziazione</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Ripristina tutto</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Ripristinare tutte le impostazioni dell’applicazione e uscire? I profili personalizzati delle apparecchiature e i file salvati verranno conservati. L’operazione non può essere annullata.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Ripristina tutti i percorsi</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Ripristina effetti</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Ripristina tono microfono</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Ripristina risposta piatta</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Dati di risposta (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>La risposta supera 4096 punti.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Le frequenze di risposta devono essere crescenti, con valori finiti entro i limiti.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>La risposta non ha un intervallo audio utilizzabile.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Importazione risposta</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>La risposta richiede 2–4096 punti misurati.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Riavviare Windows prima di usare VB-CABLE. La configurazione audio è completata, ma il driver e le sue impostazioni richiedono un riavvio del sistema.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Riavvia Windows prima di usare l’equalizzatore o le impostazioni VB-CABLE. Le modifiche al driver audio richiedono un riavvio del sistema.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Riavvia ora con la lingua e i formati selezionati. L’audio si interrompe brevemente durante il riavvio dell’app.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Ripristina valori predefiniti</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Ripristina l’impostazione EQ che hai annullato (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Ripristina l’impostazione EQ precedente (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Riprova</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Riverbero</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Smorzamento del riverbero</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Decadimento del riverbero</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Le impostazioni del riverbero sono fuori dall’intervallo supportato</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Mix del segnale riverberato</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Percentuale del segnale riverberato</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Segnale riverberato · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Esamina profilo stimato</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Eco ritmico</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Destra</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Lingua di prova da destra a sinistra</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Riverbero ambientale</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Rosa</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Il guadagno del percorso deve essere compreso tra -120 e +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Percorsi nel canale di uscita selezionato</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Salvia</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Sabbia</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Salva</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Salva tutto</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Salva preset EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Salva configurazione Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Salva tutto con nome…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Salva come</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Salva copia</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Salva immagine</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Salvare il profilo modificato?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Salva preset</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Salva profilo</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Salva profilo di risposta del sistema</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Salvare il lavoro e uscire dall’app in esecuzione prima di continuare. La chiusura della finestra lascia l’app in esecuzione in background.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Preset «%1» salvato.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Velocità di scorrimento</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Cerca marchio, serie, modello o condizioni di misurazione</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Secondo cavo virtuale per l’equalizzazione del microfono</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Seleziona un filtro da aggiornare o rimuovi filtri prima di aggiungerne altri</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Seleziona tutto</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Seleziona banda %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Seleziona da una a otto risposte note dei componenti.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Seleziona questa banda per modificare frequenza, guadagno e Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Il dispositivo audio selezionato non è disponibile</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Banda selezionata</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Fattore Q del filtro della banda selezionata</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frequenza della banda selezionata</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Guadagno della banda selezionata</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Canale selezionato</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Filtri EQ del canale selezionato</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Il dispositivo di uscita selezionato non è più disponibile</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>L’uscita selezionata è stata scollegata. Passaggio all’uscita automatica.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Gli altoparlanti selezionati sono scollegati</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Toni separati a basso volume</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Impostare gli altoparlanti al livello massimo per l’EQ</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Impostare il livello di uscita</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Impostare lo stato muto dell’uscita</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Imposta percorso</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Configura %1 per %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Configurazione del driver condiviso %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Impostazioni</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Impostazioni &amp;&amp; calibrazione</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Le impostazioni sono state ripristinate.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Impossibile leggere la configurazione oppure supera 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Il programma di installazione non ha potuto verificare il driver. Puoi riprovare con %1 nell’app o nel menu Start.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>La procedura apre il programma di installazione firmato di VB-Audio. Fare clic su Install Driver, quindi riavviare Windows prima di usare l’equalizzatore o le impostazioni di VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>L’EQ condiviso e l’EQ del canale superano 96 filtri; rimuovere alcuni filtri del canale</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>La rimozione del driver audio condiviso non è stata completata. Questa app è stata mantenuta per consentire un nuovo tentativo. Uscire da tutte le app SoundCurrent in esecuzione e riprovare la disinstallazione.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Collegamento</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Intervalli più brevi aggiornano i livelli più spesso e usano più CPU; la consegna dell’audio può limitare la frequenza effettiva</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Mostra la curva di risposta EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Mostra una linea di mantenimento del picco decrescente per ogni livello di frequenza</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Mostra controlli avanzati</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Mostra gli accordi</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Mostra data di modifica</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Mostra i comandi precedenti</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Mostra i file nascosti</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Mostra altri comandi</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Mostra la riproduzione in corso</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Mostra indicatori di picco sui livelli di frequenza</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Mostra le note deboli</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Mostra solo i profili personalizzati salvati.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Mostra dimensione</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Mostra tipo</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Laterale sinistro</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Laterale destro</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Barra laterale</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Dimensione</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Determinare la dimensione del buffer di acquisizione</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Determinare la dimensione del buffer di uscita</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Determinare la dimensione del buffer della riproduzione di prova</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Cielo</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Eco breve</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Ardesia</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Diffusori piccoli</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Stanza piccola</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Buffer più piccoli riducono il ritardo ma possono causare crepitii. Automatico mantiene i valori Linux e richiede 40 ms su Windows. I dispositivi possono adattare la richiesta. Applica riavvia brevemente l’audio attivo.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Alti morbidi</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Effetti sonori</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio è già presente. Se la configurazione del driver rimane abilitata, il programma di installazione registrerà questa app e manterrà il driver condiviso disponibile per l’altra app SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio è pronto. Aprire l’app e scegliere gli altoparlanti o le cuffie.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio fornisce un proprio percorso microfono quando è installato. Con VB-CABLE, l’equalizzazione simultanea di microfono e diffusori richiede un secondo cavo installato separatamente (A o B). Seleziona quel cavo nelle app di registrazione. La modalità automatica preferisce il percorso SoundCurrent quando è disponibile.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio instrada la riproduzione attraverso l’app. Scegli gli altoparlanti o le cuffie fisiche all’interno dell’app. I relativi driver hardware vengono conservati.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ sta già elaborando la riproduzione. Esci dall’app prima di attivare SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Renderer offline di SoundCurrent Studio (nessun dispositivo audio richiesto)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Configurazione completa SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent richiede un endpoint audio virtuale per instradare la riproduzione e non ne installa alcuno. Installa un driver audio virtuale dal sito web del suo produttore, quindi riavvia Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Misura SoundCurrent con scansione o toni; relativa alla mediana; EQ del microfono esclusa. Può includere l’EQ di riproduzione.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Soundbar</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Fonte</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Fonte: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Diffusore</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Calibrazione diffusori &amp;&amp; stanza</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Verifica diffusori + stanza</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Misurazione diffusori e stanza</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Il filtro diffusore supera i limiti conservativi</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Produttore del diffusore</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>La maschera dei canali degli altoparlanti non corrisponde al numero di canali</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profilo del modello di diffusore</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Dettagli del profilo diffusore</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Risorsa del profilo diffusore non presente</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Tipo di diffusore</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Correzione del modello di diffusore/amplificatore</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Spettrogramma</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Spettro</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: il guadagno di correzione è limitato a %1 e Q a %2. Gli aumenti sotto %3 sono esclusi. Il preset di ascolto viene aggiunto separatamente.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Avviare l’acquisizione del cavo</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Avviare la registrazione del microfono</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Inizia a basso volume. Aumentalo solo se il microfono non rileva i toni.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Avviare l’uscita degli altoparlanti</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Avviare la riproduzione di prova</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Avvia quando accedo</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Avvio</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Acciaio</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Diminuisci il valore</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Aumenta il valore</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Ampiezza stereo</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Pietra</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Interrompi la calibrazione del microfono prima di modificare il driver audio.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Interrompi toni</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Numero di canali Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Livelli di uscita dei canali Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Canali &amp;&amp; effetti Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Preset effetti Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Il profilo Studio contiene un campo booleano non valido</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Il profilo Studio contiene un campo numerico non valido</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Canale selezionato Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Impostazioni Studio pronte. Attivare la riproduzione nella scheda Equalizzatore.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Configurazione Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Configurazione Studio caricata per la revisione offline. Deseleziona la modifica offline per usarla dal vivo.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Configurazione Studio salvata.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Sottrai le risposte misurate note dalla risposta della catena, poi esamina la correzione stimata.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Equalizzazione suggerita applicata. Usa Salva preset per conservarla.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Modifiche suggerite all’equalizzazione di riproduzione</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Diffusore surround</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Colore di evidenziazione del sistema</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Editor del profilo di risposta del sistema aperto. I profili salvati sono disponibili nella libreria apparecchiature.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Volume di sistema</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Dialoghi TV</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>La durata della coda degli effetti deve essere compresa tra 0 e 30 secondi</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Verde acqua</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Prova i misuratori dei canali con un segnale generato silenzioso</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Livello di test</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Il livello di test è fuori dall’intervallo consentito</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Modalità di test</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Quel punto è troppo vicino a una banda esistente. Trascina invece quella banda.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Manca il pacchetto VB-CABLE. Ripara l’installazione di SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Il processore audio si è arrestato inaspettatamente.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Manca l’assistente per la verifica della disponibilità audio. Riparare l’installazione di SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>La libreria personalizzata contiene fino a 256 profili.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Il programma di installazione scaricato è cambiato dopo la verifica. Non è stato installato nulla.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Il programma di installazione scaricato non corrisponde al checksum pubblicato con la release ed è stato eliminato. Non è stato installato nulla.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Il programma di installazione scaricato ha una firma digitale non valida ed è stato eliminato. Non è stato installato nulla.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Il gestore dei driver non è firmato. Installare una versione firmata di SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Il pacchetto del driver è incompleto o Windows non può verificarne la firma.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>L’equalizzatore ha già il numero massimo di bande (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>L’installazione incompleta di VB-CABLE è stata rimossa. Riavviare Windows, aprire di nuovo %1, fare clic su Install Driver, quindi riavviare ancora una volta.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Impossibile avviare il programma di installazione. Apri la cartella degli aggiornamenti ed eseguilo dopo essere uscito.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Manca il programma di configurazione che preserva il routing audio.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Il gestore dei driver condiviso è mancante. Riparare l’installazione dell’app.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Impossibile salvare l'aggiornamento nella cartella degli aggiornamenti. Non è stato installato nulla.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Impossibile verificare l'aggiornamento perché manca il checksum pubblicato. Non è stato installato nulla.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Il download dell'aggiornamento non è stato completato. Non è stato installato nulla.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>La risposta dell’aggiornamento non era valida. Nessun installer è stato aperto.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>La firma della release dell'aggiornamento manca o non è valida. Non è stato installato nulla.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Tema</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Predefinito del tema</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Questa configurazione Studio ha più canali del dispositivo di uscita. Usa la modifica offline o seleziona un dispositivo compatibile.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Viene importata la RISPOSTA misurata, non guadagni EQ già invertiti. Conferma il tipo di apparecchiatura. Il livello di pressione sonora assoluto richiede normalizzazione prima dell’importazione.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>È una risposta residua stimata, non una misura certificata dell’apparecchiatura. Include gli effetti sconosciuti di ambiente, microfono, abbigliamento, posizione o interfaccia. Le curve pubblicate potrebbero non corrispondere alla configurazione. Non correggere annullamenti profondi o frequenze non misurate.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Questo profilo è stato modificato. Salvare una copia personalizzata prima di uscire?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Tempo di attesa scaduto per il dispositivo di uscita dell’equalizzatore: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Troppo poco audio di prova ha raggiunto il microfono. Avvicinalo o aumenta leggermente il livello di test.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Troppi filtri su un canale Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Troppi collegamenti audio Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Diffusore PA da tournée</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Marcatori dei transienti</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Copertura della traduzione: %1 di %2 messaggi. Le traduzioni mancanti usano l’inglese. I pacchetti lingua non sono verificati e attendono la revisione di madrelingua.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Dettaglio degli alti</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Regolazione del guadagno</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Regolazione del guadagno · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>File WAVE troncato</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Intestazione del blocco troncata</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Struttura del formato WAVE estensibile troncata</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Accordatore</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Disattiva equalizzatore</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Attiva equalizzatore</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Converti i dati di risposta misurati in una curva di correzione.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Attiva l’equalizzatore o l’EQ del microfono prima dell’anteprima.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Disattivare la riproduzione prima di applicare una nuova configurazione dei canali dal vivo</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Tipo</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukulele</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Apparecchio non classificato</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Annulla modifica</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Annulla ultima modifica all’equalizzatore</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Annulla l’ultima modifica nella pagina selezionata (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Disinstalla</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Sconosciuto</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Applicazione sconosciuta</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Opzione sconosciuta: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Sblocca equalizzatore</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Sblocca i controlli e termina la misurazione prima di modificare i profili.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Riattivare l’audio degli altoparlanti per l’EQ</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Formato del profilo Studio non supportato</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Frequenza di campionamento o numero di canali WAVE non supportati</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Numero di canali del cavo non supportato</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Schema del profilo apparecchiatura non supportato (previsto 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Schema del profilo non supportato (previsto 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Sottotipo WAVE estensibile non supportato</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Tipo di filtro non supportato.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Configurazione dei canali microfono non supportata</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Formato di registrazione non supportato</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Disposizione dei canali degli altoparlanti o frequenza di campionamento non supportata</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Formato dei campioni del mixaggio degli altoparlanti non supportato</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Schema del profilo diffusore non supportato</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Aggiorna</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>L'aggiornamento %1 è stato scaricato e verificato: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Aggiornamento %1 scaricato: %2. Esci, installa sopra l’app esistente e riaprila.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>L'aggiornamento %1 è firmato con la chiave di release di SoundCurrent e corrisponde ai checksum pubblicati.

%2 verrà chiuso e si aprirà il programma di installazione. Installare ora?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Cartella download aggiornamenti</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Aggiorna selezione</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Uso: %1 [opzioni]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Usa una stanza silenziosa. Misura insieme diffusori, stanza e microfono; i risultati includono la risposta del microfono.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Usa una misura importata della catena completa. Seleziona solo le risposte misurate dei componenti presenti nella catena. I filtri correttivi non vengono mai sottratti.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Usa lingua del sistema</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Usa impostazioni regionali del sistema</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Usa il profilo selezionato per questa apparecchiatura.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Uso senza driver audio virtuale: scegli un’uscita libera senza nulla collegato, impostata a 48 kHz. Qualsiasi dispositivo collegato riprodurrà anche l’audio non elaborato.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Risposta in frequenza relativa importata dall’utente; specificare l’orientamento / il numero di serie del microfono o le condizioni di misurazione del diffusore prima dell’uso.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Profilo creato dall’utente</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE risulta registrato come driver, ma non dispone di endpoint audio utilizzabili. Il programma di installazione offre una riparazione: rimuovere il driver, riavviare, reinstallare e riavviare di nuovo.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE è già installato. Se è appena stato installato o aggiornato, riavviare Windows prima di usare l’equalizzatore o le impostazioni di VB-CABLE. Altrimenti, selezionare gli altoparlanti in SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE è già presente e verrà riutilizzato. SoundCurrent ripristina l’uscita normale quando viene disattivato o quando usi %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE non è installato. Aprire "%1", quindi riavviare Windows prima di aprire le impostazioni del cavo.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE non è presente. Riavviare Windows se richiesto, quindi riprovare la configurazione audio.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE è ancora presente. Se la rimozione ha richiesto un riavvio, riavviare Windows e riprovare a disinstallare SoundCurrent; altrimenti completare Remove Driver nel programma di installazione ufficiale.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>La somma di controllo del pacchetto VB-CABLE non corrisponde. Ripara l’installazione.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>La rimozione di VB-CABLE non è stata completata. Questa app è stata mantenuta per consentire un nuovo tentativo.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE instrada la riproduzione attraverso l’app. Selezionare gli altoparlanti in SoundCurrent. VB-CABLE è un software di VB-Audio sostenuto dalle donazioni: https://vb-cable.com — le donazioni sono benvenute.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Impostazioni VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Impossibile aprire le impostazioni di VB-CABLE. Riavviare Windows se il driver è appena stato installato o aggiornato, quindi riprovare.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>La configurazione di VB-CABLE è completata. Riavviare Windows ora prima di usare l’equalizzatore o le impostazioni di VB-CABLE. I precedenti dispositivi audio predefiniti sono stati mantenuti ove ancora disponibili.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>L’installazione di VB-CABLE richiede il riavvio di Windows. Riavvia prima di usare l’equalizzatore o aprire le impostazioni di VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>La configurazione di VB-CABLE è stata annullata o non è stata completata (codice %1). SoundCurrent rimane installato per consentire un nuovo tentativo.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE non dispone ancora di dispositivi di riproduzione o registrazione utilizzabili. Completa Remove Driver nel programma di installazione ufficiale, riavvia Windows, quindi riapri %1 per reinstallare il driver. CABLE Input e CABLE Output devono essere abilitati nelle impostazioni audio di Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>La configurazione del volume di VB-CABLE è incompleta (codice %1). SoundCurrent resta installato. Aprire la configurazione del driver audio con l’approvazione di un amministratore, quindi riavviare Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE è stato mantenuto perché l’altra app SoundCurrent è installata. Rimuoverlo insieme all’ultima app se nessun altro software ne ha bisogno.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vettorscopio</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Vista</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Viola</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Violino</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>L’uscita virtuale richiede una disposizione dei canali supportata a 48 kHz in virgola mobile</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Voci in evidenza</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Voce</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Audio WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>L’uscita WAVE supera la lunghezza dichiarata</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>In attesa di un microfono.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Caldo</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Sala calda</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Calore</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Forma d’onda</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Dove Windows invia l'audio da elaborare: SoundCurrent Audio o un altro driver audio virtuale. Deve usare 48 kHz e resta nascosto dall'elenco delle uscite finché è selezionato.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Rumore bianco</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Intero sistema d’ascolto</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Larghezza</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM per l’audio Windows non disponibile</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows non ha potuto verificare la firma del file eseguibile VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows ha una voce del driver VB-CABLE, ma non ci sono endpoint del cavo utilizzabili. Verificare prima che CABLE Input e CABLE Output siano abilitati nelle impostazioni audio di Windows. Per reinstallare: fare clic su Remove Driver nel programma di installazione ufficiale che si apre subito dopo, riavviare Windows, quindi aprire di nuovo %1 nell’app e fare clic su Install Driver. Riavviare ancora prima di riprodurre audio tramite SoundCurrent. La rimozione di questo cavo condiviso riguarda anche le altre app che lo usano.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows ha una voce del driver VB-CABLE, ma il suo endpoint di riproduzione o registrazione non è disponibile. Se è già stato effettuato un riavvio, aprire %1 per ripararlo. Abilitare CABLE Input e CABLE Output nelle impostazioni audio di Windows se sono disabilitati.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows richiederà l’approvazione dell’amministratore per il gestore dei driver firmato. Il programma di installazione ti informerà se è necessario un riavvio.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Vino</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Scrivere nel buffer degli altoparlanti</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Scrivere la riproduzione di prova</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Numero errato di campi separati da due punti</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Sì</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Sì a tutti</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Il valore zero disattiva ogni effetto. Questi effetti di ascolto si applicano alla riproduzione dei diffusori, non alla correzione del microfono.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>aggiungere 0-30 secondi per renderizzare le code degli effetti</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>bypassare EQ, effetti, guadagni e mute</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>disattivare il margine di livello automatico dell’EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>guadagno esplicito della matrice; qualsiasi percorso elimina i percorsi predefiniti</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>lingua dell’interfaccia; i codici non supportati usano l’inglese</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>passa-alto opzionale del canale</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>passa-basso opzionale del canale (ad es. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>regolazione del livello del canale di uscita, da -60 a +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>guadagno complessivo dopo l’elaborazione, da -84 a +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ a campana per un canale di uscita; ripetere secondo necessità</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporzione del segnale elaborato 0-1 (attiva il delay)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporzione del segnale elaborato 0-1 (attiva il riverbero)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>