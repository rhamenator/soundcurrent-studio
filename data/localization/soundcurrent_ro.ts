<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="ro" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (selectat în prezent)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (modelul original; nu SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (selecție restaurată)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [personalizat]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> și </translation>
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
      <translation> · niciun microfon USB detectat</translation>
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

Detalii tehnice:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Directorul nu a fost găsit.
Verificați dacă numele directorului este corect.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Fișierul nu a fost găsit.
Verificați dacă numele fișierului este corect.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Aplicația rămâne deschisă; setările au fost păstrate.</translation>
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
Importați în bibliotecă?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: măsurat %2%3 dB; sugerat %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: semnal %2, zgomot de fond %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: prea încet pentru măsurare</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 există deja.
Doriți să îl înlocuiți?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 deconectat. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Operația a eșuat: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 rulează deja sau blocarea instanței nu este disponibilă</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 rulează. Închideți-l înainte de a utiliza SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Instalarea %1 nu s-a finalizat. Aplicația %2 este instalată. Folosiți %3 din meniul Start pentru a reîncerca; consultați detaliile instalării pentru motiv.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Instalarea %1 nu s-a finalizat. Reîncercați folosind comanda rapidă din meniul Start.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' este protejat la scriere.
Doriți să îl ștergeți totuși?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 secunde (implicit: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (implicit: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (implicit: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (implicit: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 canale de ieșire (implicit: numărul canalelor de intrare)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 canale</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Un component nu poate fi scăzut de două ori sau din el însuși.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Este necesar un răspuns măsurat al lanțului; filtrele de corecție nu pot fi scăzute.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Este necesar un răspuns măsurat al componentei; filtrele de corecție nu pot fi scăzute.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Este necesar un director privat de execuție al utilizatorului</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Abandonați</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Culoare de accent</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Acustic</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Activ / pasiv / necunoscut</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Adaugă un profil JSON în biblioteca salvată.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Adăugați filtru</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Adaugă punct</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Reglați ieșirea de la -60 la +12 dB după EQ. Un câștig mai mare poate provoca tăierea vârfurilor semnalului.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Reglați această bandă de frecvențe în jurul profilului vocal natural</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Egalizator reglabil pentru întregul sistem cu PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Avansat</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Controale avansate pentru îmbunătățirea sunetului</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Aer</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Toate mărcile</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Toate echipamentele</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Toate familiile</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Toate fișierele (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Toți producătorii</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Toate tipurile de boxe</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Toate subtipurile</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Permite o ieșire reală ca sursă de redare</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Elimină și VB-CABLE (folosește programul oficial de eliminare; este necesară repornirea)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Chihlimbar</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Detalii amplificator</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Amplificator</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Amplificator / receiver</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profil de model de amplificator</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Detalii profil amplificator</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Profilurile amplificatoarelor necesită măsurători electrice cu sarcină de boxă, intrare și setări de ton cunoscute. Importați un fișier de corecție măsurată; curbele amplificatoarelor nu sunt deduse din specificațiile de marketing.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitudine</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>A fost instalată o actualizare a aplicației. Folosiți Ieșire și redeschideți pentru a o încărca; închiderea acestei ferestre păstrează versiunea veche în funcțiune.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analiză &amp;&amp; calibrare</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Rata de eșantionare a analizei</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>O altă ieșire virtuală SoundCurrent Studio rulează deja</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>O altă aplicație SoundCurrent sau configurare de driver audio rulează. Închideți-o înainte de a deschide această aplicație.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Un alt egalizator SoundCurrent rulează. Închideți EQ sau Studio înainte de a deschide cealaltă aplicație.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Un alt filtru de microfon SoundCurrent rulează</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Există o altă rută de egalizator: %1. Închideți-o înainte de a utiliza SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Aspect</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Mixer de aplicații</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Fluxurile aplicațiilor nu sunt disponibile. Sunt necesare serviciul de compatibilitate PulseAudio al PipeWire și pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Fluxurile aplicațiilor pe dispozitivul de ieșire curent. Aceste controale modifică volumele pe aplicație ale sistemului de operare.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Actualizare aplicație</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Actualizări aplicație</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Aplicat</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Aplicați</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Aplicați corecția amplificatorului?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Aplică modificările</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Aplicați numai dacă aceste condiții corespund sistemului dumneavoastră.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Aplicați profilul</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Aplică setările</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Aplicați EQ-ul sugerat</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Sigur doriți să ștergeți '%1'?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Săgețile ajustează punctul selectat; Delete îl elimină.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Puntea audio nu a pornit</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Memorie tampon audio</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Configurare driver audio</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Configurarea driverului audio s-a încheiat. Reporniți Windows înainte de a utiliza SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Configurarea driverului audio nu s-a încheiat: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Eroare audio: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Asistent de recuperare audio</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Programul auxiliar de recuperare a rutei audio nu a putut porni. Reparați sau reinstalați SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Configurare audio</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Configurarea audio nu a putut fi finalizată</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Configurarea audio a eșuat. Reporniți Windows dacă VB-CABLE tocmai a fost instalat, apoi încercați din nou.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Configurarea audio lipsește. Reparați sau reinstalați SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Configurarea audio rulează. Procesarea este suspendată; aplicația rămâne deschisă.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Rezervă automată de nivel %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automat</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automat (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automat (urmărește dispozitivele conectate)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automat (urmărește microfoanele conectate)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Rezervă automată de nivel EQ</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Rutarea automată a sunetului nu este disponibilă</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Interval automat</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Modelați automat sunetul unui microfon conectat; clic pentru a ocoli EQ-ul microfonului</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Medie</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Spectru mediat</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Înapoi</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Culoare de fundal</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Balans</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Poziția balansului</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Echilibrat</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Câștig bandă %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Benzi</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Barele de lângă glisoare arată nivelurile estimate după EQ. Textul roșu al vârfurilor avertizează asupra unei posibile tăieri a vârfurilor semnalului.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Amplificare bas</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Atenuare bas</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Amplificarea basului</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Amplificarea basului adaugă greutate frecvențelor joase; prezența adaugă detaliu frecvențelor înalte; lățimea stereo lărgește imaginea stereo; reverberația camerei adaugă reflexii ale camerei; compresia uniformizează nivelurile și ridică pasajele mai încete sub un plafon de vârf. Acestea pot crește nivelul de ieșire.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Frecvență bas</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Chitară bas</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Negru</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Albastru</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Boxă de raft</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Sunet de cutie</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Marcă</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Marca, familia și modelul sunt obligatorii (maximum 120 de caractere fiecare).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Strălucitor</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Maro</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Zgomot maro</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Răsfoiți toate profilurile de echipament / editor</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Vișiniu</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Ocoliți procesarea Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Pachetul cablului depășește capacitatea bufferului de captură</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Punctul final de înregistrare al cablului virtual nu acceptă sunet stereo 48 kHz în format cu virgulă mobilă în modul partajat</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Semnal de test pentru calibrare</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Nivelul tonului de calibrare</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Calibrarea funcționează cu vizualizările de grafic. Alegeți altă vizualizare decât Acordorul.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Anulați</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Anulați randarea</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Nu se poate obține blocarea sesiunii comune SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Nu se pot conecta fluxurile PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Nu se poate crea bucla PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Nu se pot crea fluxurile PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Nu se poate crea dosarul profilurilor de amplificator.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Nu se poate crea fișierul WAVE de ieșire</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Nu se poate crea dosarul temporar de ieșire</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Nu se poate crea dosarul profilurilor.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Nu se poate crea blocarea sesiunii comune SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Nu se poate crea directorul de setări al utilizatorului</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Nu se poate finaliza verificarea egalizatoarelor active; SoundCurrent nu va activa procesarea.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Nu se poate finaliza salvarea profilului de amplificator.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Nu se poate finaliza salvarea bibliotecii de profiluri.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Nu se poate finaliza salvarea configurației.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Nu se pot verifica egalizatoarele active; SoundCurrent nu va activa procesarea.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Nu se poate deschide fișierul WAVE de intrare</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Directorul temporar de ieșire nu poate fi protejat</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Ieșirea nu poate fi publicată: %1; alegeți un nume nou pe un sistem de fișiere care acceptă legături hard</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Nu se poate citi biblioteca de profiluri.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Profilul nu poate fi citit sau fișierul depășește 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Răspunsul în frecvență nu poate fi citit sau fișierul depășește 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Nu se poate salva profilul de amplificator.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Nu se poate salva biblioteca de profiluri.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Nu se poate salva profilul.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Nu se poate salva configurația</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Nu se poate ajunge la poziția datelor audio WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Nu se poate începe măsurarea: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Octeți capturați: %1, octeți de zgomot: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Capturează referința</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Violoncel</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Centru</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Central</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Boxă centrală</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Schimbarea punctului final audio implicit</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Comută la vizualizarea detaliată</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Comută la vizualizarea listă</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Modificările se aplică imediat</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Modificările se aplică imediat. Întunecat este aspectul original al SoundCurrent. Ca sistemul comută între Întunecat și Luminos după setarea sistemului și folosește Contrast ridicat când este activat. Orice culoare de accent merge cu orice temă și este ajustată când e nevoie, ca textul să rămână lizibil.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Canal</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>Canal %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>Numărul configurațiilor de canale nu corespunde motorului</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Câștig de canal în pași de jumătate de dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Indicii canalelor încep de la 1 și trebuie să desemneze canale existente</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Indicii canalelor încep de la 1. Fișierele de ieșire existente nu sunt niciodată suprascrise.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Indicatoare de canale</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Mixer de canale</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Canale</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Canale și rutare</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Verificați actualizările</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Se verifică %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Se verifică actualizările publicate…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Verifică versiunile publicate și programele de instalare descărcate. Nicio actualizare nu este instalată automat.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Alege</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Alegeți un nume care nu aparține unei presetări încorporate.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Alegeți o sursă de redare</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Alegeți o singură acțiune de configurare audio.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Alegeți dosarul de actualizare…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Cromatic</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Blocul de date depășește limitele RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Boxă de cinema</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Claritate</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Clasic</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Voce clară</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Ștergeți corecțiile de echipament importate</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Clic pentru a activa sau dezactiva egalizatorul</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Risc de tăiere a vârfurilor · vârf estimat %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Închideți</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Închide dialogul, păstrând corecția aplicată.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Boxă coloană pentru sonorizare</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Răspuns combinat al boxelor/amplificatorului/microfonului/camerei; nu este o măsurare izolată a unui echipament. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Compresie</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Atacul compresorului</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Raportul compresorului</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Eliberarea compresorului</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Pragul compresorului</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Condiții</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Conectați o ieșire și un microfon înainte de măsurare.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Conectați sunetul</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Boxă cu lățime constantă a fasciculului</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Copiază</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>EQ de corecție</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Filtre de corecție:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Profil de corecție (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Nu s-a putut aloca memoria pentru starea efectelor</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Nu s-a putut închide fișierul WAVE de ieșire</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Nu s-a putut crea un dosar privat de test</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Nu s-a putut crea dosarul de configurare a microfonului</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Nu s-a putut crea dosarul presetărilor.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Nu s-a putut crea o baleiere silențioasă a frecvențelor</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Nu s-a putut crea tonul de test</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Nu s-a putut crea socketul local de activare pentru %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Directorul nu a putut fi șters.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Nu s-a putut finaliza salvarea presetării.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Nu s-a putut goli bufferul de ieșire WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Nu s-a putut inițializa COM pentru sunetul Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Nu s-a putut deschide forma de undă de test</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Nu s-a putut reda sunetul de test silențios</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Nu s-a putut reda sunetul de test prin ieșirea selectată</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Nu s-a putut citi volumul de ieșire</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Nu s-a putut executa %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Nu s-a putut salva presetarea.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Nu s-a putut porni configurarea audio: %1. Aplicația rămâne deschisă.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Nu s-a putut porni captarea microfonului</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Nu s-a putut porni filtrul microfonului</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Nu s-a putut porni protecția volumului de ieșire</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Nu s-a putut porni monitorizarea redării</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Nu s-a putut începe măsurarea.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Nu s-au putut actualiza setările de pornire.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Nu s-au putut scrie datele audio WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Nu s-a putut scrie antetul WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Nu s-a putut scrie baleierea frecvențelor</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Nu s-a putut scrie configurația microfonului</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Nu s-a putut scrie tonul de test</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Numărarea punctelor finale audio</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Creează un dosar nou</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Creează un profil de corecție nou.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Creează profil de microfon</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Creează un dosar nou</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Creați profil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>EQ-ul curent a fost păstrat.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Personalizat</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Culoare de accent personalizată, ca #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Fundal personalizat</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Culoare de fundal personalizată, ca #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Culoare personalizată</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Copie personalizată a %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Decupează</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Amortizare</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dance</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Întunecat</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Data modificării</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Timp de stingere</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Bas profund</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Întârziere / ecou</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Setările de întârziere sunt în afara intervalului acceptat</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Timp de întârziere</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Proporția efectului de întârziere</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Proporția efectului de întârziere în procente</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Proporția efectului de întârziere · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Șterge</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Șterge acest profil personalizat salvat.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Denim</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Metadatele derivării depășesc 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Metadatele derivării necesită un profil estimat.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Vizualizare detaliată</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Directoare</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Director:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Dezactivează accesul la microfon</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Renunțați la modificări</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Limita superioară a afișării</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Sensibilitatea afișării</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Donează</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Faceți dublu clic pe un loc gol din grafic pentru a adăuga acolo o bandă.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Se descarcă actualizarea %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Se descarcă actualizarea %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Descarcă programul de instalare din versiunea GitHub a acestei aplicații, verifică semnătura versiunii și sumele SHA-256, apoi întreabă înainte de instalare.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Trageți punctele curbei sau reglați banda selectată mai jos.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Trage punctele pentru a modela corecția. Dublu clic adaugă un punct.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Finalizarea redării de test</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Corecțiile desenate sunt ajustări de ascultare, nu măsurători ale echipamentului.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Unitate</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Configurarea driverului a eșuat (cod %1). Nu au fost modificate setări de securitate Windows.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Neprocesat</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Conexiune audio Studio duplicată</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Amurg</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Ecou și spațiu</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Editați / salvați copie</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Editează o copie, păstrând originalul neschimbat.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Presetare efect</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Coada efectului</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Efecte</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Efectele depășesc limita de 128 MiB pentru memoria stării previzualizării</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Electronic</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Îmbunătățirile sunetului sunt în afara intervalelor acceptate</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Enumerarea dispozitivelor audio</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Enumerarea punctelor finale</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Egalizator</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Pagini de egalizator și configurare</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Conflict între egalizatoare</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Curba egalizatorului. Selectați un punct sau trageți-l pentru a regla frecvența și câștigul.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Egalizatorul este oprit. Windows a selectat direct ieșirea fizică.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Egalizatorul este oprit. Sunetul folosește ieșirea sa normală.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Egalizatorul încă rulează. Folosiți pictograma din zona de notificare pentru a-l redeschide sau închide.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Egalizator oprit</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Egalizator pornit</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Egalizator pornit sau oprit</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Marcă echipament</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Familie echipament</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Tipul echipamentului trebuie să fie boxă, microfon sau amplificator.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Profil de echipament (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Editor de profil de echipament</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Profiluri de echipament (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Profiluri de echipament după marcă, familie și model</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Profiluri de echipament — marcă / familie / model</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Resursa echipamentului lipsește.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Subtip echipament</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Tip echipament</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Estimează profilul</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Nivel de ieșire estimat lângă banda %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Ieșire estimată lângă %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Vârf de ieșire estimat și risc de tăiere a vârfurilor</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Nivel de ieșire general estimat</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Vârf de ieșire general estimat: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Vârf estimat %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Vârf estimat: EQ oprit</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Vârf estimat: se așteaptă sunetul</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Nivel estimat după EQ lângă această frecvență</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Vârf de ieșire estimat după EQ, incluzând câștigul final și balansul</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Profil estimat</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Schema 4 necesită starea de profil estimat.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Profilurile estimate necesită metadatele derivării.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Profilurile estimate necesită metodă și limitări.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Răspunsul estimat depășește intervalul acceptat.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Număr excesiv de blocuri RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Ieșiți din SoundCurrent Studio și restaurați sunetul normal</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Limbă de test extinsă</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Expansiune / compresie</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Se aștepta un profil de echipament JSON. Importați textul răspunsului în frecvență folosind butonul de import al răspunsului.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Se așteptau frecvența în Hz și răspunsul relativ măsurat în dB pe fiecare linie de date.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Exportați</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Exportați JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Exportați profil</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Exportă profilul selectat într-un fișier JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Dimensiune FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Pași în jocuri FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Familie</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Reacție</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Fișier</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Nume fișier:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Fișiere</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Tip de fișiere:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Factor de calitate Q al filtrului</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Tip de filtru</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Valorile filtrului trebuie să fie numere.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Filtrele depășesc limitele de frecvență, câștig sau Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Găsește directorul</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Plat</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Boxă de podea</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Dosar</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Ca sistemul</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Pădure</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Înainte</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Cadre: %1 · FFT: %2 ms · Rezoluție: %3 · Fereastră: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Îngheață afișarea</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frecvență</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frecvență Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Scală de frecvență</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Îmbunătățiri pentru canalele frontale S/D (mono acceptat); celelalte canale își păstrează efectele Studio. Valorile zero ocolesc fiecare îmbunătățire.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Față stânga</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Față dreapta</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Câștig</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Câștig / polaritate</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Câștig dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Jocuri</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Mergi înapoi</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Mergi înainte</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Mergi la directorul părinte</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Auriu</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafit</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Gri</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Verde</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Grilă</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Chitară</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Căști</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Iarbă-neagră</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Ajutor</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Ascundeți controalele avansate</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Contrast ridicat</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Filtru trece-sus</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Filtru shelving pentru înalte</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Filtru shelving pentru frecvențe înalte</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Durata istoricului</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Câți decibeli arată graficul sub marginea de sus. Măriți valoarea pentru a vedea nivelul de zgomot. Ctrl+rotița mouse-ului pe grafic o modifică și ea.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Înțeleg că efectele necunoscute ale camerei, microfonului, îmbrăcămintei și amplasării rămân în estimare.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Gheață</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ignorați</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importați</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Importați JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Importați, creați și editați profiluri de echipament</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importați profil de echipament</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importați corecție măsurată de amplificator</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importați profil măsurat</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Importați profilul?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importați răspunsul relativ măsurat</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importați textul răspunsului în frecvență</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>S-a importat %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Boxă încastrată în perete</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Includeți versiuni preliminare</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Ieșire WAVE incompletă</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Inițializarea capturii audio</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Inițializarea înregistrării microfonului</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Inițializarea ieșirii către difuzoare</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Inițializarea redării de test</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Fișier WAVE de intrare</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Canal de intrare</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Câștig de intrare</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Intrarea are mai multe canale decât configurația Studio; alegeți o configurație corespunzătoare sau mai mare</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Fișierul de intrare este prea scurt pentru RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Intrare: PCM16/24/32 sau float32 RIFF/WAVE. Ieșire: float32 în WAVE extensibil.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Instalează SoundCurrent Audio prin configurarea driverului audio, apoi redeschide aplicația pentru a activa ruta microfonului.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Instalați VB-CABLE dacă lipsește (aprobare de administrator)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Instalați pachetele noi peste această versiune — dezinstalarea nu este necesară. Presetările și profilurile sunt păstrate. Salvați lucrul, folosiți Ieșire (închiderea ferestrei o păstrează în funcțiune), instalați actualizarea, apoi redeschideți.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Instalați sau actualizați %1. Nu trebuie să dezinstalați o versiune mai veche. Setările, presetările și profilurile echipamentelor vor fi păstrate.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Instalați sau actualizați driverul partajat SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Instalează actualizarea</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Versiune instalată: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrument</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Limba interfeței</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Bandă EQ nevalidă</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Dimensiune RIFF nevalidă</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Număr de canale Studio invalid</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Nume de canal Studio sau listă de filtre invalide</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Număr de canale invalid în profilul Studio</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Conexiune audio Studio invalidă</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Matrice de rutare Studio nevalidă</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Setări Studio nevalide</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Aliniere a cadrelor sau rată de octeți WAVE nevalidă</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Buffer de citire WAVE nevalid</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Setări de analiză nevalide. Fereastra FFT trebuie să aibă cel mult 250 ms, iar frecvențele trebuie să fie în banda audio captată.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Rutare audio nevalidă: capturarea în buclă necesită o sursă de redare separată</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Procesul care solicită configurarea audio nu este valid.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Semnal audio de calibrare nevalid</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Câștig de canal nevalid sau prea multe benzi EQ</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Număr de parametri de îmbunătățire a sunetului invalid</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Tip de date invalid pentru un parametru de îmbunătățire a sunetului</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Setări de îmbunătățire a sunetului nevalide</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Setări ale egalizatorului nevalide</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Subtip de echipament sau tip activ/pasiv nevalid</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Tip de echipament estimat nevalid.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Stare de profil estimat nevalidă.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Tip de filtru invalid</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Filtru nevalid.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Argument numeric finit nevalid</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Format WAVE în virgulă mobilă nevalid</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Câștig de intrare nevalid</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Profil măsurat de amplificator nevalid. Necesită model, sursă de măsurare HTTPS, condiții și 1–16 filtre PK/LS/HS în limite. Consultați formatul profilului în README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Reglaj al microfonului nevalid</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Răspuns măsurat nevalid sau neordonat.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Date de răspuns nevalide sau neordonate.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Format WAVE de ieșire nevalid</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Mască de canale a difuzoarelor de ieșire nevalidă</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Buffer de procesare nevalid</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Bibliotecă de profiluri nevalidă.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Răspuns nevalid de la pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Punct de răspuns nevalid.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Indici de canale sau coeficient de mixaj invalizi</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Valoare numerică invalidă a conexiunii audio</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Buffer de rutare nevalid</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Matrice de rutare nevalidă</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Număr nevalid de filtre de corecție pentru boxă</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Tip nevalid de filtru pentru boxă</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Identitate nevalidă de boxă</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Format de mixaj al difuzoarelor nevalid</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Număr nevalid de biți valizi</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Păstrați EQ-ul curent</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>S-a păstrat sursa de redare anterioară.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Răspunsuri cunoscute ale componentelor</translation>
    </message>
    <message>
      <source>L</source>
      <translation>S</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Limbă și setări regionale</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Sală mare</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lavandă</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Configurație</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Stânga</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Balans stânga/dreapta</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Interval de actualizare a indicatoarelor de nivel</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Actualizare niveluri</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Biblioteca depășește 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Luminos</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limitator</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Liniară</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Câștig liniar al rutei (negativ = inversare de polaritate)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Obținerea listei de puncte finale audio</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Listă de locații și marcaje</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Vizualizare listă</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Presetare de ascultare</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>În timp real</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Configurația activă diferă de cea pregătită</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Încarcă presetarea</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Blocați EQ</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Blocați setările egalizatorului</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritmică</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Caută în:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Compensare loudness</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Filtru trece-jos</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Filtru shelving pentru joase</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Filtru shelving pentru frecvențe joase</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Câștig de compensare</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Gestionează profilurile</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolină</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Producător</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Frecvență maximă</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>S-a atins limita de 32 de profiluri de amplificator.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Lățime stereo maximă</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Măsurați</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Măsurați cu un microfon cum modifică boxele și încăperea sunetul, apoi previzualizați corecțiile EQ de redare sugerate.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Măsurați răspunsul boxei, camerei și microfonului</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Lanț măsurat</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Poziția de audiție măsurată</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Corecția măsurată de model se adaugă EQ-ului de ascultare. Puteți adăuga în continuare bas sau regla orice bandă. Include limite prudente de câștig; efectele camerei și amplificatorului necesită o măsurare a sistemului.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Răspuns măsurat</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Răspunsul măsurat, când este furnizat. Scara verticală este în dB relativi.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Răspunsurile măsurate trebuie să se suprapună cu cel puțin două octave.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Condițiile de măsurare sunt obligatorii.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Condiții de măsurare: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Datele de măsurare au fost incomplete.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Măsurarea a eșuat. Încercați un nivel de test mai mare sau apropiați microfonul.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Măsurarea a eșuat: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Măsurarea a fost oprită.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Măsurare: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Indicatoarele arată redarea curentă</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Câștig microfon</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Microfon</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Reglaj microfon %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>EQ-ul microfonului este oprit.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Accesul la microfon este dezactivat.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Puntea audio a microfonului nu a pornit</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Captarea microfonului s-a oprit în timpul redării</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Captarea microfonului s-a oprit în timpul testului</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Eroare microfon: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Filtrul microfonului nu a apărut</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Filtrul microfonului a dispărut</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Reglaj câștig microfon</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Dispozitiv de intrare microfon</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Procesarea înregistrării microfonului s-a blocat</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Înregistrarea microfonului are vârfuri tăiate. Reduceți câștigul sau amplificarea suplimentară a microfonului și repetați măsurarea.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Răspunsul microfonului</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Rută microfon</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>A expirat timpul de așteptare pentru pornirea microfonului</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Miez de noapte</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Frecvență minimă</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Mentă</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Octet de umplere RIFF lipsă</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Valoarea opțiunii lipsește</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Date audio WAVE lipsă sau incomplete</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Metadate de format WAVE lipsă, duplicate sau prea mari</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Mixaj</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mixer</translation>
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
      <translation>Mușchi</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Deplasează spre dreapta pentru o ajustare mai largă.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Deplasați spre S sau D pentru a reduce canalul opus; centrul păstrează ambele la nivel maxim</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Filme</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Mai multe blocuri de date WAVE nu sunt acceptate</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Mod muzical</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Dezactivați sunetul</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Echipamentul meu</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Nume</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>EQ natural de microfon</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>EQ natural de microfon pornit · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Egalizator natural de microfon pornit sau oprit</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Bleumarin</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Dosar nou</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Profil nou</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Fișier WAVE nou randat</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Ascultare nocturnă</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Nu</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Nu există fluxuri audio active ale aplicațiilor.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Nu s-a găsit nicio rută audio</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Nu este selectată nicio corecție de echipament importată.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Nu este selectată nicio corecție măsurată de amplificator. Specificațiile de marketing privind intervalul de frecvențe sunt insuficiente pentru a deriva o curbă de corecție.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Niciun microfon conectat.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Nu este selectată nicio corecție de model. EQ-ul de ascultare funcționează normal.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Nu s-a găsit o versiune publicată mai nouă. Sunt verificate și programele de instalare descărcate.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Niciun dispozitiv de ieșire nu este disponibil.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Niciun dispozitiv de ieșire nu este conectat.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Nu a fost aleasă o sursă de redare, așa că se folosește %1. O puteți schimba la Sursă de redare.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Nu pentru toate</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Niciuna — folosiți propriul meu EQ</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Date de referință în bandă largă insuficiente.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Grilă de note</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Se redă acum: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Formatul numerelor și datelor</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Număr de benzi ale egalizatorului</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Ocean</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Octavă</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Offline</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Randare WAVE offline</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Editare offline — păstrați redarea curentă neschimbată</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Editare offline. Redarea curentă păstrează ultima configurație Studio pentru procesarea în timp real.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Randarea offline și testele silențioase ale indicatoarelor acceptă toate canalele.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Boxă omnidirecțională</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Pornit · Redare prin %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Este acceptat doar WAVE PCM16/24/32 sau float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Este acceptat doar RIFF/WAVE cu ordinea octeților little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>O singură aplicație SoundCurrent pornește la autentificare. Activarea înlocuiește setarea de pornire a celeilalte aplicații. Pornește în fundal când este disponibilă o pictogramă în zona de notificare.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Deschideți</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Deschideți configurația Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Deschideți panoul de control VB-Audio pentru latența cablului și rata internă de eșantionare. Modificarea acestora în timpul redării poate întrerupe sunetul.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Deschideți panoul de control VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Deschide o configurare completă salvată (.scall) pentru Studio și EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Deschide tot</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Deschiderea fluxului audio</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Deschiderea fluxului de captură al cablului virtual</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Deschiderea punctului final de înregistrare al cablului virtual</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Deschiderea punctului final</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Deschiderea interfeței de volum a punctului final</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Deschiderea interfeței de citire a microfonului</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Deschideți descărcările versiunilor</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Deschiderea punctului final al difuzoarelor</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Deschiderea fluxului de redare al difuzoarelor</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Deschiderea interfeței de scriere pentru redarea de test</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Deschide răspunsul estimat și corecția în editor. Nimic nu este încă salvat sau aplicat.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Deschideți dosarul de actualizare</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Se deschide instalarea %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Portocaliu</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Boxă de exterior</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Ieșirea există deja; selectați un nume de fișier nou</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Dispozitiv de ieșire</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Dispozitivul de ieșire nu mai este disponibil</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Ieșirea depășește limita RIFF/WAVE de 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Câștig de ieșire</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Ieșirea nu are canale de volum</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Ieșire, memorie tampon, aspect, limbă, pornire și actualizări</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Ieșire generală</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Albastru pal</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Verde pal</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Paletă</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Boxă tip panou</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Hârtie</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Director părinte</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Lipește</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Vârf</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Vârf înainte de clipping: %1; eșantioane cu clipping: %2; eșantioane nevalide: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Plafon de vârf</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Menținerea vârfurilor</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Marcaje de vârf</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Filtru în clopot</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Filtru de tip clopot</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Fosfor</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Pian</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Roz</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Zgomot roz</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Fluxurile PipeWire în timp real acceptă cel mult 64 de canale; utilizați randarea offline pentru configurații mai mari</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Fluxul PipeWire a eșuat</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Redați sunet de test silențios și previzualizați modificările sugerate ale EQ-ului de redare</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Redare</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Monitor de redare</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Sursă de redare</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Dispozitiv sursă de redare</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Se redă o baleiere logaritmică de la 20 Hz la 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Se redă zgomot maro timp de aproximativ %1 secunde</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Se redă zgomot roz timp de aproximativ %1 secunde</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Se redă sunet de test silențios. Opriți dacă este inconfortabil.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Se redă zgomot alb timp de aproximativ %1 secunde</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Conectați microfonul pentru a selecta un profil de microfon</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Prună</translation>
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
      <translation>Boxă PA portabilă</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Câștig final</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Câștig final după egalizare</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Câștigul de ieșire trebuie să fie finit și între -84 și +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Valoarea câștigului final în decibeli</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Prezență</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Frecvența prezenței</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Nume presetare:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Preveniți modificarea presetărilor, benzilor EQ, câștigului final și balansului</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Previzualizare</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Previzualizarea este temporară. Închiderea editorului restaurează corecția anterioară.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Detalii profil</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Profilul depășește limita de 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Biblioteca de profiluri depășește 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Metadatele profilului sunt prea lungi.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profilul trebuie să poată fi citit și să fie mai mic de 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profilurile se aplică imediat după selectare.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profilurile necesită 1–32 filtre de corecție.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Surse de măsurare publicate: &lt;a href="https://www.spinorama.org/"&gt;Măsurători boxe / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Calibrare Dayton după număr de serie&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Calibrare miniDSP după număr de serie&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Grafice microfoane Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Grafic de răspuns AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Măsurători amplificatoare&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Profilurile publicate necesită o sursă de măsurare HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Versiunile publicate nu au putut fi verificate. Folosiți Deschideți descărcările versiunilor; programele de instalare descărcate sunt detectate în continuare local.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Răspuns publicat și curbe de corecție editabile</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Actualizarea publicată %1 este disponibilă. Deschideți descărcările versiunilor, instalați peste această versiune și redeschideți.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Actualizarea publicată %1 este disponibilă. Folosiți Instalează actualizarea pentru a o descărca, verifica și instala.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Bas incisiv</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Violet</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Baleiere logaritmică silențioasă</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Ieșire</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Ieșiți din %1 înainte de dezinstalarea aplicației.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Ieșiți din %1 înainte de actualizare. Închiderea ferestrei lasă aplicația în funcțiune. Nu este necesară dezinstalarea.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Ieșiți din SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Închideți toate aplicațiile SoundCurrent care rulează înainte de a modifica driverul partajat. Dezinstalarea unei aplicații păstrează driverul dacă cealaltă încă îl utilizează.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Ieșiți din toate egalizatoarele care rulează înainte de instalarea driverului. La eliminarea ultimei aplicații SoundCurrent, programul ei de dezinstalare oferă eliminarea VB-CABLE. Alte programe pot avea și ele nevoie de cablu. Cablurile A/B suplimentare nu sunt incluse.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Ieșiți din aplicație</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Închideți aplicațiile SoundCurrent care rulează și așteptați finalizarea recuperării audio înainte de a modifica driverul audio partajat.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Înainte de a modifica VB-CABLE, închideți următoarele: %1.</translation>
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
      <translation>Citirea punctului final audio</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Citirea identificatorului punctului final audio</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Citirea numelui punctului final audio</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Citirea proprietăților punctului final audio</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Citirea sunetului din cablul virtual</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Obținerea interfeței de captură a cablului virtual</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Citirea configurației canalelor cablului virtual</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Citirea dimensiunii pachetului cablului virtual</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Citirea măștii difuzoarelor cablului virtual</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Citirea identificatorului ieșirii implicite</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Citirea punctului final de ieșire implicit</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Citirea formatului de mixare al microfonului</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Citirea dimensiunii pachetului microfonului</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Citirea eșantioanelor microfonului</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Citirea dimensiunii următorului pachet al cablului virtual</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Citirea următorului pachet al microfonului</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Citirea gradului de umplere a memoriei tampon de ieșire</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Citirea nivelului de ieșire</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Citirea stării de dezactivare a sunetului la ieșire</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Citirea nivelului difuzoarelor</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Citirea formatului de mixare al difuzoarelor</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Citirea stării de dezactivare a sunetului difuzoarelor</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Obținerea interfeței de redare a difuzoarelor</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Citirea volumului difuzoarelor</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Citirea numărului de cadre audio din memoria tampon pentru redarea de test</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Citirea formatului de mixare al ieșirii virtuale</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Spate stânga</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Spate dreapta</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Locații recente</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Roșu</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Refă</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Refaceți ultima modificare anulată a egalizatorului</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Refă ultima modificare anulată de pe pagina selectată (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Comparațiile cu referința includ sursa sonoră, camera și microfonul de referință. Nu reprezintă o măsurare izolată sau certificată a microfonului.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Reîmprospătează aplicațiile</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Actualizați dispozitivele</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Măsurătorile relative includ răspunsul boxei, camerei și microfonului. Modificările propuse sunt limitate la 3 dB pentru fiecare frecvență măsurată.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Eliberarea pachetului audio al cablului virtual</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Eliberarea pachetului microfonului</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Eliberarea memoriei tampon a difuzoarelor</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Eliberarea memoriei tampon pentru redarea de test</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Amintiți-mi când sunt disponibile actualizări sau este necesară o repornire</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Eliminați VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Elimină punctul</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Eliminați selecția</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Eliminați ruta selectată</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Eliminați și driverul VB-CABLE partajat? Alți utilizatori, aplicații de înregistrare sau instrumente vocale pot avea nevoie de el. Confirmați pentru a deschide programul oficial de eliminare, apoi faceți clic pe Remove Driver. Refuzați pentru a păstra cablul și a dezinstala doar SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Redenumește</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Randați fișier audio…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Randare anulată; niciun fișier de ieșire publicat</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Randare: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Randare: canale %1 -&gt; %2, cadre %3 la %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Canale randate: %1. Eșantioane cu vârfuri tăiate: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Se randează…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Reparați instalarea incompletă a VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Resetați</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Resetează culoarea de accent</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Resetează tot</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Resetați toate setările aplicației și ieșiți? Profilurile personalizate de echipamente și fișierele salvate vor fi păstrate. Acest lucru nu poate fi anulat.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Resetați toate rutele</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Resetați îmbunătățirile</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Resetați tonul microfonului</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Resetați la răspuns plat</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Date de răspuns (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Răspunsul depășește 4096 de puncte.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Frecvențele răspunsului trebuie să crească, cu valori finite în limite.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Răspunsul nu are un interval audio utilizabil.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Import răspuns</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Răspunsul necesită 2–4096 de puncte măsurate.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Reporniți Windows înainte de a utiliza VB-CABLE. Configurarea audio s-a încheiat, dar driverul și setările sale necesită repornirea sistemului.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Reporniți Windows înainte de a folosi egalizatorul sau setările VB-CABLE. Modificările driverului audio necesită o repornire a sistemului.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Repornește acum cu limba și formatele selectate. Sunetul se întrerupe scurt cât timp aplicația repornește.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Restaurați valorile implicite</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Restaurați setarea EQ pe care ați anulat-o (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Restaurați setarea EQ anterioară (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Reîncercați</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Reverberație</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Amortizarea reverberației</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Descreșterea reverberației</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Setările de reverberație sunt în afara intervalului acceptat</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Proporția efectului de reverberație</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Proporția efectului de reverberație în procente</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Proporția efectului de reverberație · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Examinează profilul estimat</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Ecou ritmic</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Dreapta</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Limbă de test de la dreapta la stânga</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Reverberația camerei</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Roz</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Câștigul rutei trebuie să fie între -120 și +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Rute către canalul de ieșire selectat</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Salvie</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Nisip</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Salvați</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Salvați tot</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Salvați presetarea EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Salvați configurația Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Salvează tot ca…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Salvează ca</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Salvează o copie</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Salvează imaginea</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Salvați profilul modificat?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Salvați presetarea</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Salvați profilul</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Salvați profilul răspunsului sistemului</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Salvați-vă munca și ieșiți din aplicația care rulează înainte de a continua. Închiderea ferestrei lasă aplicația să ruleze în fundal.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Presetarea „%1” a fost salvată.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Viteză de derulare</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Căutați marca, familia, modelul sau condițiile de măsurare</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Al doilea cablu virtual pentru EQ-ul microfonului</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Selectați un filtru de actualizat sau eliminați filtre înainte de a adăuga altele</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Selectează tot</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Selectați banda %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Selectează între unul și opt răspunsuri cunoscute ale componentelor.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Selectați această bandă pentru a edita frecvența, câștigul și Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Dispozitivul audio selectat nu este disponibil</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Bandă selectată</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Q-ul filtrului benzii selectate</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frecvența benzii selectate</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Câștigul benzii selectate</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Canal selectat</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Filtre EQ ale canalului selectat</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Dispozitivul de ieșire selectat nu mai este disponibil</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Ieșirea selectată a fost deconectată. S-a trecut la ieșire automată.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Difuzoarele selectate sunt deconectate</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Tonuri silențioase separate</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Setarea nivelului maxim al difuzoarelor pentru egalizator</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Setarea nivelului de ieșire</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Setarea stării de dezactivare a sunetului la ieșire</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Setați ruta</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Configurați %1 pentru %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Se configurează driverul partajat %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Setări</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Setări &amp;&amp; calibrare</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Setările au fost resetate.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Configurația nu poate fi citită sau depășește 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Programul de instalare nu a putut verifica driverul. Puteți încerca din nou cu %1 în aplicație sau în meniul Start.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Programul de instalare deschide programul de instalare semnat al VB-Audio. Faceți clic pe Install Driver, apoi reporniți Windows înainte de a utiliza egalizatorul sau setările VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>EQ-ul comun și EQ-ul canalului depășesc 96 de filtre; eliminați unele filtre ale canalului</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Eliminarea driverului audio partajat nu s-a finalizat. Această aplicație a fost păstrată pentru a putea reîncerca. Ieșiți din toate aplicațiile SoundCurrent care rulează, apoi reîncercați dezinstalarea.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Scurtătură</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Intervalele mai scurte actualizează nivelurile mai des și folosesc mai mult CPU; furnizarea sunetului poate limita rata efectivă</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Afișează curba de răspuns EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Afișați o linie descrescătoare de menținere a vârfului pentru fiecare nivel de frecvență</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Afișați controalele avansate</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Afișează acordurile</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Arată data modificării</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Afișează comenzile anterioare</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Arată fișierele ascunse</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Afișează mai multe comenzi</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Afișează ce se redă</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Afișați marcajele de vârf pe nivelurile de frecvență</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Afișează notele slabe</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Afișează doar profilurile personalizate salvate.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Arată dimensiunea</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Arată tipul</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Lateral stânga</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Lateral dreapta</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Bară laterală</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Dimensiune</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Determinarea dimensiunii memoriei tampon de captură</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Determinarea dimensiunii memoriei tampon de ieșire</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Determinarea dimensiunii memoriei tampon pentru redarea de test</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Cer</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Ecou slapback</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Ardezie</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Boxe mici</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Cameră mică</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Memoriile tampon mai mici reduc întârzierea, dar pot provoca pocnituri. Automat păstrează valorile Linux și solicită 40 ms în Windows. Dispozitivele pot adapta cererea. Aplică repornește pentru scurt timp sunetul activ.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Înalte blânde</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Îmbunătățiri sonore</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio este deja prezent. Dacă configurarea driverului rămâne activată, programul de instalare va înregistra această aplicație și va păstra driverul partajat disponibil pentru cealaltă aplicație SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio este pregătit. Deschideți aplicația și alegeți difuzoarele sau căștile.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio oferă propria rută de microfon când este instalat. Cu VB-CABLE, EQ-ul simultan pentru microfon și boxe necesită un al doilea cablu instalat separat (A sau B). Selectați acel cablu în aplicațiile de înregistrare. Modul Automat preferă ruta SoundCurrent când este disponibilă.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio direcționează redarea prin aplicație. Alegeți boxele sau căștile fizice în aplicație. Driverele lor hardware sunt păstrate.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ procesează deja redarea. Ieșiți din el înainte de a activa SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Motor de randare offline SoundCurrent Studio (nu necesită dispozitiv audio)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Configurație completă SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent are nevoie de un punct final audio virtual pentru a direcționa redarea și nu instalează niciunul. Instalați un driver audio virtual de pe site-ul producătorului său, apoi reporniți Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Măsurare SoundCurrent prin baleiaj sau tonuri; relativă la mediană; egalizarea microfonului ocolită. Poate include egalizarea redării.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Bară de sunet</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Sursă</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Sursă: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Boxă</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Calibrare boxă &amp;&amp; cameră</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Verificare boxă + cameră</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Măsurare boxă și cameră</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Filtrul boxei este în afara limitelor prudente</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Producător boxă</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Masca de canale a difuzoarelor nu corespunde numărului de canale</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profil de model de boxă</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Detalii profil boxă</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Resursa profilului boxei lipsește</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Tip de boxă</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Corecția modelului de boxă/amplificator</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Spectrogramă</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Spectru</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: câștigul corecției este limitat la %1, iar Q la %2. Amplificările sub %3 sunt omise. Presetarea de audiție este adăugată separat.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Pornirea capturii audio din cablul virtual</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Pornirea înregistrării microfonului</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Începeți încet. Creșteți nivelul doar dacă microfonul nu poate auzi tonurile.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Pornirea ieșirii către difuzoare</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Pornirea redării de test</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Pornește la autentificare</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Pornire</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Oțel</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Micșorează valoarea</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Mărește valoarea</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Lățime stereo</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Piatră</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Opriți calibrarea microfonului înainte de a schimba driverul audio.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Opriți tonurile</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Număr de canale Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Niveluri de ieșire ale canalelor Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Canale Studio &amp;&amp; efecte</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Presetare de efect Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Profilul Studio conține un câmp boolean invalid</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Profilul Studio conține un câmp numeric invalid</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Canal Studio selectat</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Setările Studio sunt pregătite. Activați redarea în fila Egalizator.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Configurație Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Configurația Studio a fost încărcată pentru examinare offline. Debifați editarea offline pentru a o folosi în timp real.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Configurația Studio a fost salvată.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Scade răspunsurile măsurate cunoscute din răspunsul lanțului și examinează corecția estimată.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>EQ-ul sugerat a fost aplicat. Folosiți Salvați presetarea pentru a-l păstra.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Modificări sugerate ale EQ-ului de redare</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Boxă surround</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Culoarea de accent a sistemului</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Editorul profilului răspunsului sistemului a fost deschis. Profilurile salvate sunt disponibile în biblioteca de echipament.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Volumul sistemului</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Dialog TV</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Durata cozii efectelor trebuie să fie între 0 și 30 de secunde</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Turcoaz închis</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Testați indicatoarele de canal cu un semnal generat fără sunet</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Nivel de test</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Nivelul de test este în afara intervalului permis</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Mod de testare</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Locul este prea aproape de o bandă existentă. Trageți în schimb acea bandă.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Lipsește pachetul VB-CABLE. Reparați instalarea SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Procesorul audio s-a oprit neașteptat.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Lipsește asistentul de verificare a disponibilității audio. Reparați instalarea SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Biblioteca personalizată poate conține până la 256 de profiluri.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Programul de instalare descărcat s-a modificat după verificare. Nu s-a instalat nimic.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Programul de instalare descărcat nu se potrivește cu suma de control publicată a versiunii și a fost șters. Nu s-a instalat nimic.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Programul de instalare descărcat are o semnătură digitală nevalidă și a fost șters. Nu s-a instalat nimic.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Managerul de drivere nu este semnat. Instalați o versiune semnată de SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Pachetul driverului este incomplet sau Windows nu îi poate verifica semnătura.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Egalizatorul are deja numărul maxim de benzi (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Instalarea incompletă a VB-CABLE a fost eliminată. Reporniți Windows, deschideți din nou %1, faceți clic pe Install Driver, apoi reporniți încă o dată.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Programul de instalare nu a putut fi pornit. Deschideți folderul de actualizări și rulați-l după ce ieșiți.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Lipsește asistentul de configurare care păstrează rutarea audio.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Lipsește managerul de drivere partajat. Reparați instalarea aplicației.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Actualizarea nu a putut fi salvată în folderul de actualizări. Nu s-a instalat nimic.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Actualizarea nu a putut fi verificată deoarece lipsește suma de control publicată. Nu s-a instalat nimic.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Descărcarea actualizării nu s-a finalizat. Nu s-a instalat nimic.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Răspunsul de actualizare a fost nevalid. Niciun program de instalare nu a fost deschis.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Semnătura versiunii actualizării lipsește sau nu este validă. Nu s-a instalat nimic.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Temă</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Implicit pentru temă</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Această configurație Studio are mai multe canale decât dispozitivul de ieșire. Folosiți editarea offline sau selectați un dispozitiv compatibil.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Se importă RĂSPUNSUL măsurat, nu câștiguri EQ deja inversate. Confirmați tipul echipamentului. Nivelul absolut de presiune sonoră necesită normalizare înainte de import.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Acesta este un răspuns rezidual estimat, nu o măsurare certificată a echipamentului. Efectele necunoscute ale camerei, microfonului, îmbrăcămintei, amplasării sau interfeței rămân incluse. Curbele publicate pot să nu corespundă configurației. Nu corecta anulările adânci sau frecvențele nemăsurate.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Acest profil a fost modificat. Salvați o copie personalizată înainte de a pleca?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Timpul de așteptare pentru ieșirea virtuală a egalizatorului a expirat: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Prea puțin sunet de test a ajuns la microfon. Apropiați-l sau creșteți ușor nivelul de test.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Prea multe filtre pe un canal Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Prea multe conexiuni audio Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Boxă PA pentru turnee</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Marcaje de tranzienți</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Acoperirea traducerii: %1 din %2 mesaje. Traducerile lipsă folosesc engleza. Pachetele de limbă sunt neverificate și așteaptă revizuirea de către vorbitori nativi.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Detalii înalte</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Reglaj nivel</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Reglaj nivel · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Fișier WAVE trunchiat</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Antet de bloc trunchiat</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Structură de format WAVE extensibil trunchiată</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Acordor</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Opriți egalizatorul</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Porniți egalizatorul</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Transformă datele de răspuns măsurate într-o curbă de corecție.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Activează egalizatorul sau EQ-ul microfonului înainte de previzualizare.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Dezactivați redarea înainte de a aplica o nouă configurație de canale pentru procesarea în timp real</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Tip</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukulele</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Echipament neclasificat</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Anulați ultima acțiune</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Anulați ultima modificare a egalizatorului</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Anulează ultima modificare de pe pagina selectată (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Dezinstalare</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Necunoscut</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Aplicație necunoscută</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Opțiune necunoscută: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Deblocați EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Deblocați controalele și finalizați măsurarea înainte de a edita profilurile.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Activarea sunetului difuzoarelor pentru egalizator</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Format de profil Studio neacceptat</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Rată de eșantionare sau număr de canale WAVE neacceptat</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Număr de canale al cablului neacceptat</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Schemă de profil de echipament neacceptată (se aștepta 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Schemă de profil neacceptată (se așteaptă 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Subtip WAVE extensibil neacceptat</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Tip de filtru neacceptat.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Configurație de canale a microfonului neacceptată</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Format de înregistrare neacceptat</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Configurație de canale a difuzoarelor sau rată de eșantionare neacceptată</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Format de eșantioane al mixajului difuzoarelor neacceptat</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Schemă de profil de boxă neacceptată</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Actualizează</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Actualizarea %1 a fost descărcată și verificată: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Actualizarea %1 a fost descărcată: %2. Ieșiți, instalați peste aplicația existentă, apoi redeschideți.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Actualizarea %1 este semnată cu cheia de versiuni SoundCurrent și se potrivește cu sumele de control publicate.

%2 se va închide și se va deschide programul de instalare. Instalați acum?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Dosar de descărcare a actualizărilor</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Actualizați selecția</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Utilizare: %1 [opțiuni]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Folosiți o cameră liniștită. Măsoară boxele, camera și microfonul împreună; rezultatele includ răspunsul microfonului.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Folosește o măsurare importată a întregului lanț. Selectează doar răspunsurile măsurate ale componentelor din acel lanț. Filtrele de corecție nu sunt niciodată scăzute.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Folosiți limba sistemului</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Folosiți setările regionale ale sistemului</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Folosește profilul selectat pentru acest echipament.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Utilizare fără un driver audio virtual: alegeți o ieșire liberă, fără nimic conectat, setată la 48 kHz. Orice dispozitiv conectat la ea va reda și sunetul neprocesat.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Răspuns în frecvență relativ importat de utilizator; precizați orientarea / numărul de serie al microfonului sau condițiile de măsurare ale boxei înainte de utilizare.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Profil creat de utilizator</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE este înregistrat ca driver, dar nu are puncte terminale audio utilizabile. Programul de instalare oferă repararea: eliminați driverul, reporniți, reinstalați și reporniți din nou.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE este deja instalat. Dacă tocmai a fost instalat sau actualizat, reporniți Windows înainte de a utiliza egalizatorul sau setările VB-CABLE. În caz contrar, selectați difuzoarele în SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE este deja prezent și va fi reutilizat. SoundCurrent restabilește ieșirea obișnuită când este dezactivat sau când utilizați %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE nu este instalat. Deschideți "%1", apoi reporniți Windows înainte de a deschide setările cablului.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE nu este prezent. Reporniți Windows dacă vi s-a solicitat, apoi reîncercați configurarea audio.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE este încă prezent. Dacă eliminarea a solicitat o repornire, reporniți Windows și reîncercați dezinstalarea SoundCurrent; în caz contrar, finalizați Remove Driver în programul oficial de instalare.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Suma de control a pachetului VB-CABLE nu corespunde. Reparați instalarea.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Eliminarea VB-CABLE nu s-a finalizat. Această aplicație a fost păstrată pentru a putea reîncerca.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE direcționează redarea prin aplicație. Selectați difuzoarele în SoundCurrent. VB-CABLE este un software de la VB-Audio susținut prin donații: https://vb-cable.com — donațiile sunt binevenite.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Setări VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Setările VB-CABLE nu au putut fi deschise. Reporniți Windows dacă driverul tocmai a fost instalat sau actualizat, apoi încercați din nou.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Configurarea VB-CABLE s-a încheiat. Reporniți Windows acum înainte de a utiliza egalizatorul sau setările VB-CABLE. Dispozitivele audio implicite anterioare au fost păstrate acolo unde erau încă disponibile.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Configurarea VB-CABLE necesită repornirea Windows. Reporniți înainte de a utiliza egalizatorul sau de a deschide setările VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Configurarea VB-CABLE a fost anulată sau nu s-a încheiat (cod %1). SoundCurrent rămâne instalat pentru o nouă încercare.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE încă nu are dispozitive de redare sau înregistrare utilizabile. Finalizați Remove Driver în programul oficial de instalare, reporniți Windows, apoi deschideți din nou %1 pentru a reinstala driverul. CABLE Input și CABLE Output trebuie să fie activate în setările de sunet Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Configurarea volumului VB-CABLE este incompletă (cod %1). SoundCurrent rămâne instalat. Deschideți configurarea driverului audio cu aprobarea administratorului, apoi reporniți Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE a fost păstrat deoarece cealaltă aplicație SoundCurrent este instalată. Eliminați-l odată cu ultima aplicație dacă niciun alt program nu are nevoie de el.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vectorscop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Vizualizare</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Violă</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Vioară</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Ieșirea virtuală necesită o configurație de canale acceptată la 48 kHz în virgulă mobilă</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Accent pe voce</translation>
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
      <translation>Ieșirea WAVE depășește lungimea declarată</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Se așteaptă un microfon.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Cald</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Sală caldă</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Căldură</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Formă de undă</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Unde trimite Windows sunetul pentru procesare: SoundCurrent Audio sau alt driver audio virtual. Trebuie să folosească 48 kHz și este ascuns din lista de ieșiri cât timp este selectat.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Zgomot alb</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Întregul sistem de audiție</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Lățime</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM pentru sunetul Windows nu este disponibil</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows nu a putut verifica semnătura fișierului executabil VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows are o înregistrare pentru driverul VB-CABLE, dar nu există puncte terminale utilizabile ale cablului. Verificați mai întâi că CABLE Input și CABLE Output sunt activate în setările de sunet Windows. Pentru reinstalare: faceți clic pe Remove Driver în programul oficial de instalare care se deschide în continuare, reporniți Windows, apoi deschideți din nou %1 în aplicație și faceți clic pe Install Driver. Reporniți încă o dată înainte de a reda sunet prin SoundCurrent. Eliminarea acestui cablu partajat afectează alte aplicații care îl folosesc.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows are o înregistrare a driverului VB-CABLE, dar dispozitivul său audio de redare sau înregistrare nu este disponibil. Dacă ați repornit deja, deschideți %1 pentru reparare. Activați CABLE Input și CABLE Output în setările de sunet Windows dacă sunt dezactivate.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows va solicita aprobare de administrator pentru managerul de drivere semnat. Programul de instalare vă va informa dacă este necesară o repornire.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Vin</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Scrierea în memoria tampon a difuzoarelor</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Scrierea sunetului de test pentru redare</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Număr incorect de câmpuri separate prin două puncte</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Da</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Da pentru toate</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Zero oprește fiecare efect. Aceste efecte de ascultare se aplică redării prin boxe, nu corecției microfonului.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>adăugați 0-30 secunde pentru randarea cozilor efectelor</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>ocoliți EQ, efectele, câștigurile și dezactivarea sunetului</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>dezactivați rezerva automată de nivel a EQ-ului</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>câștig explicit al matricei; orice rută șterge rutele implicite</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>limba interfeței; codurile neacceptate folosesc engleza</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>filtru trece-sus opțional al canalului</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>filtru trece-jos opțional al canalului (de ex. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>ajustarea nivelului canalului de ieșire, de la -60 la +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>câștig global după procesare, de la -84 la +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ de tip clopot pentru un canal de ieșire; repetați după nevoie</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporția semnalului procesat 0-1 (activează delay-ul)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporția semnalului procesat 0-1 (activează reverberația)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>