<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="el" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (τρέχουσα επιλογή)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (αρχικό μοντέλο· όχι SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (επαναφερμένη επιλογή)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [προσαρμοσμένο]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> και </translation>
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
      <translation> · μονοφωνικό</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · δεν εντοπίστηκε μικρόφωνο USB</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · στερεοφωνικό</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

Τεχνικές λεπτομέρειες:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Ο κατάλογος δεν βρέθηκε.
Ελέγξτε ότι το όνομα του καταλόγου είναι σωστό.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Το αρχείο δεν βρέθηκε.
Ελέγξτε ότι το όνομα του αρχείου είναι σωστό.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Η εφαρμογή παραμένει ανοιχτή· οι ρυθμίσεις σας διατηρήθηκαν.</translation>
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
Εισαγωγή στη βιβλιοθήκη σας;</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: μέτρηση %2%3 dB· πρόταση %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: σήμα %2, θόρυβος υποβάθρου %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: πολύ χαμηλή στάθμη για μέτρηση</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>Το %1 υπάρχει ήδη.
Θέλετε να το αντικαταστήσετε;</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 αποσυνδέθηκε. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Αποτυχία λειτουργίας: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>Το %1 εκτελείται ήδη ή το κλείδωμα της διεργασίας δεν είναι διαθέσιμο</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>Το %1 εκτελείται. Τερματίστε το πριν χρησιμοποιήσετε το SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Η εγκατάσταση του %1 δεν ολοκληρώθηκε. Το ίδιο το %2 έχει εγκατασταθεί. Χρησιμοποιήστε το %3 στο μενού Έναρξη για να δοκιμάσετε ξανά· δείτε τις λεπτομέρειες εγκατάστασης για την αιτία.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Η εγκατάσταση του %1 δεν ολοκληρώθηκε. Δοκιμάστε ξανά μέσω της συντόμευσης στο μενού Έναρξη.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>Το '%1' προστατεύεται από εγγραφή.
Θέλετε να το διαγράψετε παρ' όλα αυτά;</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 δευτερόλεπτα (προεπιλογή: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (προεπιλογή: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (προεπιλογή: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (προεπιλογή: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 κανάλια εξόδου (προεπιλογή: αριθμός καναλιών εισόδου)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 κανάλια</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Ένα εξάρτημα δεν μπορεί να αφαιρεθεί δύο φορές ή από τον εαυτό του.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Απαιτείται μετρημένη απόκριση αλυσίδας· τα φίλτρα διόρθωσης δεν αφαιρούνται.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Απαιτείται μετρημένη απόκριση εξαρτήματος· τα φίλτρα διόρθωσης δεν αφαιρούνται.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Απαιτείται ιδιωτικός κατάλογος εκτέλεσης χρήστη</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Διακοπή</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Χρώμα έμφασης</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Ακουστική μουσική</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Ενεργό / παθητικό / άγνωστο</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Προσθήκη προφίλ JSON στην αποθηκευμένη βιβλιοθήκη.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Προσθήκη φίλτρου</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Προσθήκη σημείου</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Ρυθμίστε την έξοδο από −60 έως +12 dB μετά τον ισοσταθμιστή. Η μεγαλύτερη ενίσχυση μπορεί να προκαλέσει ψαλιδισμό.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Ρυθμίστε αυτή τη ζώνη συχνοτήτων σε σχέση με το προφίλ φυσικής φωνής</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Ρυθμιζόμενος ισοσταθμιστής για ολόκληρο το σύστημα με PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Για προχωρημένους</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Προχωρημένα χειριστήρια ηχητικών εφέ</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Αέρινος ήχος</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Όλες οι μάρκες</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Όλος ο εξοπλισμός</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Όλες οι σειρές</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Όλα τα αρχεία (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Όλοι οι κατασκευαστές</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Όλοι οι τύποι ηχείων</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Όλοι οι υποτύποι</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Να επιτρέπεται πραγματική έξοδος ως πηγή αναπαραγωγής</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Κατάργηση και του VB-CABLE (χρησιμοποιεί το επίσημο πρόγραμμα κατάργησης· απαιτείται επανεκκίνηση)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Κεχριμπάρι</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Λεπτομέρειες ενισχυτή</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Ενισχυτής</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Ενισχυτής / ραδιοενισχυτής</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Προφίλ μοντέλου ενισχυτή</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Λεπτομέρειες προφίλ ενισχυτή</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Τα προφίλ ενισχυτών απαιτούν ηλεκτρικές μετρήσεις με γνωστό φορτίο ηχείων, είσοδο και ρυθμίσεις τόνου. Εισαγάγετε ένα αρχείο μετρημένης διόρθωσης· δεν εξάγονται καμπύλες ενισχυτών από διαφημιστικές προδιαγραφές.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Πλάτος</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Εγκαταστάθηκε ενημέρωση της εφαρμογής. Επιλέξτε έξοδο και ανοίξτε την ξανά για να φορτωθεί· το κλείσιμο αυτού του παραθύρου αφήνει την παλιά έκδοση σε λειτουργία.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Ανάλυση &amp;&amp; βαθμονόμηση</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Ρυθμός δειγματοληψίας ανάλυσης</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Μια άλλη έξοδος SoundCurrent Studio λειτουργεί ήδη</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Μια άλλη εφαρμογή SoundCurrent ή διαδικασία εγκατάστασης οδηγού ήχου εκτελείται. Τερματίστε την πριν ανοίξετε αυτή την εφαρμογή.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Ένας άλλος ισοσταθμιστής SoundCurrent λειτουργεί. Τερματίστε το EQ ή το Studio πριν ανοίξετε την άλλη εφαρμογή.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Ένα άλλο φίλτρο μικροφώνου SoundCurrent λειτουργεί</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Υπάρχει διαδρομή άλλου ισοσταθμιστή: %1. Τερματίστε τον πριν χρησιμοποιήσετε το SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Εμφάνιση</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Μίκτης εφαρμογών</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Οι ροές εφαρμογών δεν είναι διαθέσιμες. Απαιτούνται η υπηρεσία συμβατότητας PulseAudio του PipeWire και το pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Ροές εφαρμογών στην τρέχουσα συσκευή εξόδου. Αυτά τα στοιχεία αλλάζουν την ένταση ανά εφαρμογή του λειτουργικού συστήματος.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Ενημέρωση εφαρμογής</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Ενημερώσεις εφαρμογής</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Εφαρμόστηκε</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Εφαρμογή</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Εφαρμογή διόρθωσης ενισχυτή;</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Εφαρμογή αλλαγών</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Εφαρμόστε μόνο εάν αυτές οι συνθήκες αντιστοιχούν στο σύστημά σας.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Εφαρμογή προφίλ</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Εφαρμογή ρυθμίσεων</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Εφαρμογή προτεινόμενης ισοστάθμισης</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Είστε βέβαιοι ότι θέλετε να διαγράψετε το '%1';</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Τα βέλη ρυθμίζουν το επιλεγμένο σημείο· το Delete το αφαιρεί.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Η γέφυρα ήχου δεν ξεκίνησε</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Προσωρινή αποθήκευση ήχου</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Εγκατάσταση οδηγού ήχου</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Η ρύθμιση του προγράμματος οδήγησης ήχου ολοκληρώθηκε. Επανεκκινήστε τα Windows πριν χρησιμοποιήσετε το SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Η ρύθμιση του προγράμματος οδήγησης ήχου δεν ολοκληρώθηκε: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Σφάλμα ήχου: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Βοηθός ανάκτησης ήχου</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Δεν ήταν δυνατή η εκκίνηση του βοηθητικού προγράμματος επαναφοράς της διαδρομής ήχου. Επιδιορθώστε ή επανεγκαταστήστε το SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Ρύθμιση ήχου</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Η ρύθμιση ήχου δεν ολοκληρώθηκε</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Η ρύθμιση ήχου απέτυχε. Αν μόλις εγκαταστάθηκε το VB-CABLE, επανεκκινήστε τα Windows και δοκιμάστε ξανά.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Το εργαλείο ρύθμισης ήχου λείπει. Επιδιορθώστε ή επανεγκαταστήστε το SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Η ρύθμιση ήχου εκτελείται. Η επεξεργασία έχει παύσει· η εφαρμογή παραμένει ανοιχτή.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Αυτόματο περιθώριο %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Αυτόματα</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Αυτόματα (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Αυτόματα (ανάλογα με τις συνδεδεμένες συσκευές)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Αυτόματα (ανάλογα με τα συνδεδεμένα μικρόφωνα)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Αυτόματο περιθώριο στάθμης EQ</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Η αυτόματη δρομολόγηση ήχου δεν είναι διαθέσιμη</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Αυτόματο εύρος</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Αυτόματη διόρθωση του συνδεδεμένου μικροφώνου· πατήστε για παράκαμψη του EQ μικροφώνου</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Μέσος όρος</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Μέσο φάσμα</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Πίσω</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Χρώμα φόντου</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Ισορροπία</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Θέση ισορροπίας</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Ισορροπημένο</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Ενίσχυση ζώνης %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Ζώνες</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Οι ενδείξεις δίπλα στα ρυθμιστικά δείχνουν εκτιμώμενες στάθμες μετά το EQ. Το κόκκινο κείμενο κορυφών προειδοποιεί για πιθανό ψαλιδισμό.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Ενίσχυση μπάσων</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Μείωση μπάσων</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Ενίσχυση μπάσων</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Η ενίσχυση μπάσων προσθέτει βάρος στις χαμηλές συχνότητες· η παρουσία προσθέτει λεπτομέρεια στις υψηλές συχνότητες· το στερεοφωνικό εύρος διευρύνει τη στερεοφωνική εικόνα· η αντήχηση χώρου προσθέτει ανακλάσεις του χώρου· η συμπίεση εξισορροπεί τις στάθμες και ανεβάζει τα πιο ήσυχα σημεία κάτω από ένα ανώτατο όριο κορυφής. Μπορούν να αυξήσουν τη στάθμη εξόδου.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Συχνότητα μπάσων</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Ηλεκτρικό μπάσο</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Μαύρο</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Μπλε</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Ηχείο βιβλιοθήκης</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Χροιά κουτιού</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Μάρκα</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Η μάρκα, η σειρά και το μοντέλο είναι υποχρεωτικά (έως 120 χαρακτήρες το καθένα).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Φωτεινό</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Καφέ</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Καφέ θόρυβος</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Περιήγηση σε όλα τα προφίλ εξοπλισμού / επεξεργασία</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Μπορντό</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Παράκαμψη επεξεργασίας Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Το πακέτο του καλωδίου υπερβαίνει τη χωρητικότητα της ενδιάμεσης μνήμης καταγραφής</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Το τελικό σημείο εγγραφής του εικονικού καλωδίου δεν υποστηρίζει στερεοφωνικό ήχο κινητής υποδιαστολής 48 kHz σε κοινόχρηστη λειτουργία</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Δοκιμαστικό σήμα βαθμονόμησης</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Στάθμη τόνου βαθμονόμησης</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Η βαθμονόμηση λειτουργεί με τις προβολές γραφήματος. Επιλέξτε προβολή εκτός από τον Κουρδιστή.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Ακύρωση</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Ακύρωση απόδοσης</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Δεν είναι δυνατή η απόκτηση κλειδώματος της κοινής συνεδρίας SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Δεν είναι δυνατή η σύνδεση ροών PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Δεν είναι δυνατή η δημιουργία βρόχου PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Δεν είναι δυνατή η δημιουργία ροών PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Δεν είναι δυνατή η δημιουργία φακέλου προφίλ ενισχυτή.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Δεν είναι δυνατή η δημιουργία του αρχείου εξόδου WAVE</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Δεν είναι δυνατή η δημιουργία προσωρινού καταλόγου εξόδου</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Δεν είναι δυνατή η δημιουργία φακέλου προφίλ.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Δεν είναι δυνατή η δημιουργία κλειδώματος της κοινής συνεδρίας SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Δεν είναι δυνατή η δημιουργία καταλόγου ρυθμίσεων χρήστη</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Δεν είναι δυνατή η ολοκλήρωση του ελέγχου ενεργών ισοσταθμιστών· το SoundCurrent δεν θα ενεργοποιήσει την επεξεργασία.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Δεν είναι δυνατή η ολοκλήρωση της αποθήκευσης προφίλ ενισχυτή.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Δεν είναι δυνατή η ολοκλήρωση της αποθήκευσης βιβλιοθήκης προφίλ.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Δεν είναι δυνατή η ολοκλήρωση της αποθήκευσης ρυθμίσεων.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Δεν είναι δυνατός ο έλεγχος ενεργών ισοσταθμιστών· το SoundCurrent δεν θα ενεργοποιήσει την επεξεργασία.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Δεν είναι δυνατό το άνοιγμα του αρχείου εισόδου WAVE</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Δεν είναι δυνατή η προστασία του προσωρινού καταλόγου εξόδου</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Δεν είναι δυνατή η δημοσίευση της εξόδου: %1· επιλέξτε νέο όνομα σε σύστημα αρχείων που υποστηρίζει σκληρούς συνδέσμους</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Δεν είναι δυνατή η ανάγνωση της βιβλιοθήκης προφίλ.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Δεν είναι δυνατή η ανάγνωση του προφίλ ή το αρχείο υπερβαίνει το 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Δεν είναι δυνατή η ανάγνωση της απόκρισης ή το αρχείο υπερβαίνει το 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Δεν είναι δυνατή η αποθήκευση του προφίλ ενισχυτή.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Δεν είναι δυνατή η αποθήκευση της βιβλιοθήκης προφίλ.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Δεν είναι δυνατή η αποθήκευση του προφίλ.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Δεν είναι δυνατή η αποθήκευση ρυθμίσεων</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Δεν είναι δυνατή η μετάβαση στη θέση των δεδομένων ήχου WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Δεν είναι δυνατή η έναρξη μέτρησης: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Καταγεγραμμένα byte: %1, byte θορύβου: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Καταγραφή αναφοράς</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Βιολοντσέλο</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Κέντρο</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Κεντρικό</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Κεντρικό ηχείο</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Αλλαγή προεπιλεγμένου τελικού σημείου ήχου</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Αλλαγή σε λεπτομερή προβολή</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Αλλαγή σε προβολή λίστας</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Οι αλλαγές εφαρμόζονται αμέσως</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Οι αλλαγές ισχύουν αμέσως. Το Σκούρο είναι η αρχική εμφάνιση του SoundCurrent. Το Όπως το σύστημα εναλλάσσει Σκούρο και Ανοιχτό με τη ρύθμιση του συστήματος και χρησιμοποιεί Υψηλή αντίθεση όταν είναι ενεργή. Οποιοδήποτε χρώμα έμφασης ταιριάζει με οποιοδήποτε θέμα και προσαρμόζεται όπου χρειάζεται ώστε το κείμενο να διαβάζεται.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Κανάλι</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>Κανάλι %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>Ο αριθμός των διαμορφώσεων καναλιών δεν αντιστοιχεί στη μηχανή</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Ενίσχυση καναλιού σε βήματα μισού dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Οι δείκτες καναλιών ξεκινούν από το 1 και πρέπει να αντιστοιχούν σε υπάρχοντα κανάλια</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Οι δείκτες καναλιών ξεκινούν από το 1. Τα υπάρχοντα αρχεία εξόδου δεν αντικαθίστανται ποτέ.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Μετρητές καναλιών</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Μίκτης καναλιών</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Κανάλια</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Κανάλια και δρομολόγηση</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Έλεγχος ενημερώσεων</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Έλεγχος στα %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Έλεγχος δημοσιευμένων ενημερώσεων…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Ελέγχει δημοσιευμένες εκδόσεις και ληφθέντα προγράμματα εγκατάστασης. Καμία ενημέρωση δεν εγκαθίσταται αυτόματα.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Επιλογή</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Επιλέξτε όνομα που δεν ανήκει σε ενσωματωμένη προρύθμιση.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Επιλέξτε πηγή αναπαραγωγής</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Επιλέξτε μία μόνο ενέργεια ρύθμισης ήχου.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Επιλογή φακέλου ενημερώσεων…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Χρωματικό</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Το τμήμα δεδομένων υπερβαίνει τα όρια RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Ηχείο κινηματογράφου</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Καθαρότητα</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Κλασική μουσική</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Καθαρή φωνή</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Εκκαθάριση εισαγμένων διορθώσεων εξοπλισμού</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Πατήστε για ενεργοποίηση ή απενεργοποίηση του ισοσταθμιστή</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Κίνδυνος ψαλιδισμού · εκτιμώμενη κορυφή %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Κλείσιμο</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Κλείσιμο του διαλόγου με διατήρηση της εφαρμοσμένης διόρθωσης.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Ηχείο στήλης για ηχητική κάλυψη</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Συνδυασμένη απόκριση ηχείων/ενισχυτή/μικροφώνου/χώρου· δεν είναι μεμονωμένη μέτρηση εξοπλισμού. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Συμπίεση</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Χρόνος επίθεσης συμπιεστή</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Λόγος συμπιεστή</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Χρόνος αποδέσμευσης συμπιεστή</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Κατώφλι συμπιεστή</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Συνθήκες</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Συνδέστε έξοδο και μικρόφωνο πριν από τη μέτρηση.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Σύνδεση ήχου</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Ηχείο σταθερού εύρους δέσμης</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Αντιγραφή</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Διορθωτικός ισοσταθμιστής</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Φίλτρα διόρθωσης:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Προφίλ διόρθωσης (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Δεν ήταν δυνατή η δέσμευση μνήμης για την κατάσταση των εφέ</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Δεν ήταν δυνατό το κλείσιμο του αρχείου εξόδου WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Δεν ήταν δυνατή η δημιουργία ιδιωτικού δοκιμαστικού φακέλου</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Δεν ήταν δυνατή η δημιουργία φακέλου ρυθμίσεων μικροφώνου</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Δεν ήταν δυνατή η δημιουργία φακέλου προρυθμίσεων.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Δεν ήταν δυνατή η δημιουργία ήσυχου σήματος με συνεχή μεταβολή συχνότητας</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Δεν ήταν δυνατή η δημιουργία δοκιμαστικού τόνου</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Δεν ήταν δυνατή η δημιουργία της τοπικής υποδοχής ενεργοποίησης για το %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Δεν ήταν δυνατή η διαγραφή του καταλόγου.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Δεν ήταν δυνατή η ολοκλήρωση αποθήκευσης της προρύθμισης.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Δεν ήταν δυνατή η εκκένωση της προσωρινής μνήμης εξόδου WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Δεν ήταν δυνατή η αρχικοποίηση του COM για τον ήχο των Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Δεν ήταν δυνατό το άνοιγμα του δοκιμαστικού αρχείου ήχου</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Δεν ήταν δυνατή η αναπαραγωγή ήσυχου δοκιμαστικού ήχου</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Δεν ήταν δυνατή η αναπαραγωγή δοκιμαστικού ήχου μέσω της επιλεγμένης εξόδου</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Δεν ήταν δυνατή η ανάγνωση της έντασης εξόδου</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Δεν ήταν δυνατή η εκτέλεση του %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Δεν ήταν δυνατή η αποθήκευση της προρύθμισης.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Δεν ήταν δυνατή η έναρξη ρύθμισης ήχου: %1. Η εφαρμογή παραμένει ανοιχτή.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Δεν ήταν δυνατή η έναρξη εγγραφής μικροφώνου</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Δεν ήταν δυνατή η εκκίνηση του φίλτρου μικροφώνου</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Δεν ήταν δυνατή η εκκίνηση της προστασίας έντασης εξόδου</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Δεν ήταν δυνατή η έναρξη παρακολούθησης αναπαραγωγής</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Δεν ήταν δυνατή η έναρξη της μέτρησης.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Δεν ήταν δυνατή η ενημέρωση ρυθμίσεων αυτόματης εκκίνησης.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Δεν ήταν δυνατή η εγγραφή των δεδομένων ήχου WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Δεν ήταν δυνατή η εγγραφή της κεφαλίδας WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Δεν ήταν δυνατή η εγγραφή σήματος με συνεχή μεταβολή συχνότητας</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Δεν ήταν δυνατή η εγγραφή ρυθμίσεων μικροφώνου</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Δεν ήταν δυνατή η εγγραφή δοκιμαστικού τόνου</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Καταμέτρηση τελικών σημείων ήχου</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Δημιουργία νέου φακέλου</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Δημιουργία νέου προφίλ διόρθωσης.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Δημιουργία προφίλ μικροφώνου</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Δημιουργία νέου φακέλου</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Δημιουργία προφίλ</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Οι τρέχουσες ρυθμίσεις EQ διατηρήθηκαν.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Προσαρμοσμένο</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Προσαρμοσμένο χρώμα έμφασης, ως #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Προσαρμοσμένο φόντο</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Προσαρμοσμένο χρώμα φόντου, ως #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Προσαρμοσμένο χρώμα</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Προσαρμοσμένο αντίγραφο του %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Αποκοπή</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Απόσβεση</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Χορευτική μουσική</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Σκούρο</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Ημερομηνία τροποποίησης</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Χρόνος εξασθένησης</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Βαθιά μπάσα</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Καθυστέρηση / ηχώ</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Οι ρυθμίσεις καθυστέρησης είναι εκτός του υποστηριζόμενου εύρους</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Χρόνος καθυστέρησης</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Ποσοστό εφέ καθυστέρησης</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Ποσοστό εφέ καθυστέρησης επί τοις εκατό</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Ποσοστό εφέ καθυστέρησης · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Διαγραφή</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Διαγραφή αυτού του αποθηκευμένου προσαρμοσμένου προφίλ.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Τζιν</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Τα μεταδεδομένα εξαγωγής υπερβαίνουν τα 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Τα μεταδεδομένα εξαγωγής απαιτούν εκτιμώμενο προφίλ.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Λεπτομερής προβολή</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Κατάλογοι</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Κατάλογος:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Απενεργοποίηση πρόσβασης στο μικρόφωνο</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Απόρριψη</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Άνω όριο προβολής</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Ευαισθησία προβολής</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Δωρεά</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Κάντε διπλό κλικ σε ένα κενό σημείο του γραφήματος για να προσθέσετε μια ζώνη εκεί.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Λήψη ενημέρωσης %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Λήψη ενημέρωσης %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Κατεβάζει το πρόγραμμα εγκατάστασης από την έκδοση GitHub αυτής της εφαρμογής, ελέγχει την υπογραφή της έκδοσης και τα αθροίσματα SHA-256 και ρωτά πριν από την εγκατάσταση.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Σύρετε σημεία της καμπύλης ή ρυθμίστε την επιλεγμένη ζώνη παρακάτω.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Σύρετε σημεία για να διαμορφώσετε τη διόρθωση. Με διπλό κλικ προσθέτετε σημείο.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Ολοκλήρωση αναπαραγωγής δοκιμαστικού ήχου</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Οι σχεδιασμένες διορθώσεις είναι ρυθμίσεις ακρόασης, όχι μετρήσεις εξοπλισμού.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Μονάδα δίσκου</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Η ρύθμιση του προγράμματος οδήγησης απέτυχε (κωδικός %1). Δεν άλλαξαν ρυθμίσεις ασφαλείας των Windows.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Χωρίς εφέ</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Διπλότυπη σύνδεση ήχου Studio</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Σούρουπο</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Ηχώ και χώρος</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Επεξεργασία / αποθήκευση αντιγράφου</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Επεξεργασία αντιγράφου χωρίς αλλαγή του πρωτοτύπου.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Προρύθμιση εφέ</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Ουρά εφέ</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Εφέ</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Τα εφέ υπερβαίνουν το όριο μνήμης κατάστασης της προεπισκόπησης των 128 MiB</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Ηλεκτρονική μουσική</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Βελτιώσεις ήχου εκτός των υποστηριζόμενων περιοχών τιμών</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Απαρίθμηση συσκευών ήχου</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Απαρίθμηση τελικών σημείων</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Ισοσταθμιστής</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Σελίδες ισοσταθμιστή και ρυθμίσεων</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Διένεξη μεταξύ ισοσταθμιστών</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Καμπύλη ισοσταθμιστή. Επιλέξτε ένα σημείο ή σύρετέ το για να αλλάξετε τη συχνότητα και την ενίσχυση.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Ο ισοσταθμιστής είναι ανενεργός. Τα Windows επέλεξαν απευθείας τη φυσική έξοδο.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Ο ισοσταθμιστής είναι ανενεργός. Ο ήχος χρησιμοποιεί την κανονική του έξοδο.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Ο ισοσταθμιστής λειτουργεί ακόμα. Χρησιμοποιήστε το εικονίδιο στην περιοχή ειδοποιήσεων για να τον ανοίξετε ξανά ή να τερματίσετε τη λειτουργία του.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Ισοσταθμιστής ανενεργός</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Ισοσταθμιστής ενεργός</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Ενεργοποίηση ή απενεργοποίηση ισοσταθμιστή</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Μάρκα εξοπλισμού</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Σειρά εξοπλισμού</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Το είδος εξοπλισμού πρέπει να είναι ηχείο, μικρόφωνο ή ενισχυτής.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Προφίλ εξοπλισμού (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Επεξεργασία προφίλ εξοπλισμού</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Προφίλ εξοπλισμού (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Προφίλ εξοπλισμού ανά μάρκα, σειρά και μοντέλο</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Προφίλ εξοπλισμού — μάρκα / σειρά / μοντέλο</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Λείπει ο πόρος εξοπλισμού.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Υποτύπος εξοπλισμού</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Τύπος εξοπλισμού</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Εσπρέσο</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Εκτίμηση προφίλ</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Εκτιμώμενη στάθμη εξόδου κοντά στη ζώνη %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Εκτιμώμενη έξοδος κοντά στο %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Εκτιμώμενη κορυφή εξόδου και κίνδυνος ψαλιδισμού</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Εκτιμώμενη συνολική στάθμη εξόδου</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Εκτιμώμενη συνολική κορυφή εξόδου: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Εκτιμώμενη κορυφή %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Εκτιμώμενη κορυφή: EQ ανενεργό</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Εκτιμώμενη κορυφή: αναμονή ήχου</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Εκτιμώμενη στάθμη μετά το EQ κοντά σε αυτή τη συχνότητα</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Εκτιμώμενη κορυφή εξόδου μετά το EQ, με την τελική ενίσχυση και την ισορροπία</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Εκτιμώμενο προφίλ</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Το σχήμα 4 απαιτεί κατάσταση εκτιμώμενου προφίλ.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Τα εκτιμώμενα προφίλ απαιτούν μεταδεδομένα εξαγωγής.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Τα εκτιμώμενα προφίλ απαιτούν μέθοδο και περιορισμούς.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Η εκτιμώμενη απόκριση υπερβαίνει το υποστηριζόμενο εύρος.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Υπερβολικός αριθμός τμημάτων δεδομένων RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Έξοδος από το SoundCurrent Studio και επαναφορά κανονικού ήχου</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Εκτεταμένη δοκιμαστική γλώσσα</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Επέκταση / συμπίεση</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Αναμένεται προφίλ εξοπλισμού JSON. Εισαγάγετε κείμενο απόκρισης με το κουμπί εισαγωγής απόκρισης.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Σε κάθε γραμμή δεδομένων αναμένονται συχνότητα σε Hz και σχετική μετρημένη απόκριση σε dB.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Εξαγωγή</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Εξαγωγή JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Εξαγωγή προφίλ</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Εξαγωγή του επιλεγμένου προφίλ σε αρχείο JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Μέγεθος FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Βήματα σε παιχνίδια FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Σειρά</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Ανάδραση</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Αρχείο</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Όνομα αρχείου:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Αρχεία</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Αρχεία τύπου:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Συντελεστής ποιότητας φίλτρου Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Τύπος φίλτρου</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Οι τιμές φίλτρου πρέπει να είναι αριθμοί.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Τα φίλτρα υπερβαίνουν τα όρια συχνότητας, ενίσχυσης ή Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Εύρεση καταλόγου</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Επίπεδη απόκριση</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Ηχείο δαπέδου</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Φάκελος</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Όπως το σύστημα</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Δάσος</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Μπροστά</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Πλαίσια: %1 · FFT: %2 ms · Ανάλυση: %3 · Παράθυρο: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Πάγωμα προβολής</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Συχνότητα</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Συχνότητα σε Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Κλίμακα συχνοτήτων</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Εφέ εμπρός καναλιών L/R (υποστηρίζεται μονοφωνικό)· τα άλλα κανάλια διατηρούν τα δικά τους εφέ Studio. Οι μηδενικές τιμές παρακάμπτουν κάθε εφέ.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Μπροστά αριστερά</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Μπροστά δεξιά</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Ενίσχυση</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Ενίσχυση / πολικότητα</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Ενίσχυση σε dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Παιχνίδια</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Μετάβαση πίσω</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Μετάβαση μπροστά</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Μετάβαση στον γονικό κατάλογο</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Χρυσό</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Γραφίτης</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Γκρι</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Πράσινο</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Πλέγμα</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Κιθάρα</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Ακουστικά</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Ρείκι</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Βοήθεια</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Απόκρυψη προχωρημένων χειριστηρίων</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Υψηλή αντίθεση</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Υψιπερατό φίλτρο</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Φίλτρο ραφιού υψηλών συχνοτήτων</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Φίλτρο shelving υψηλών συχνοτήτων</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Χιπ χοπ</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Διάρκεια ιστορικού</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Πόσα ντεσιμπέλ δείχνει το γράφημα κάτω από το πάνω άκρο του. Αυξήστε την τιμή για να δείτε το επίπεδο θορύβου. Το Ctrl+ροδέλα στο γράφημα την αλλάζει επίσης.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Κατανοώ ότι οι άγνωστες επιδράσεις χώρου, μικροφώνου, ρουχισμού και τοποθέτησης παραμένουν στην εκτίμηση.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Πάγος</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Παράβλεψη</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Εισαγωγή</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Εισαγωγή JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Εισαγωγή, δημιουργία και επεξεργασία προφίλ εξοπλισμού</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Εισαγωγή προφίλ εξοπλισμού</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Εισαγωγή μετρημένης διόρθωσης ενισχυτή</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Εισαγωγή μετρημένου προφίλ</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Εισαγωγή προφίλ;</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Εισαγωγή σχετικής μετρημένης απόκρισης</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Εισαγωγή κειμένου απόκρισης</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Εισήχθη %1· SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Εντοιχιζόμενο ηχείο</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Συμπερίληψη δοκιμαστικών εκδόσεων</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Ελλιπής έξοδος WAVE</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Αρχικοποίηση λήψης ήχου</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Αρχικοποίηση εγγραφής μικροφώνου</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Αρχικοποίηση εξόδου ηχείων</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Αρχικοποίηση αναπαραγωγής δοκιμαστικού ήχου</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Αρχείο εισόδου WAVE</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Κανάλι εισόδου</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Απολαβή εισόδου</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Η είσοδος έχει περισσότερα κανάλια από τη διάταξη Studio· επιλέξτε αντίστοιχη ή μεγαλύτερη διάταξη</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Το αρχείο εισόδου είναι πολύ μικρό για RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Είσοδος: PCM16/24/32 ή float32 RIFF/WAVE. Έξοδος: float32 σε επεκτάσιμο WAVE.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Εγκαταστήστε το SoundCurrent Audio μέσω της ρύθμισης προγράμματος οδήγησης ήχου και ανοίξτε ξανά την εφαρμογή για να ενεργοποιήσετε τη διαδρομή μικροφώνου.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Εγκατάσταση του VB-CABLE αν λείπει (έγκριση διαχειριστή)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Εγκαταστήστε τα νέα πακέτα πάνω από αυτή την έκδοση — δεν χρειάζεται απεγκατάσταση. Οι προρυθμίσεις και τα προφίλ διατηρούνται. Αποθηκεύστε την εργασία σας, τερματίστε την εφαρμογή (το κλείσιμο του παραθύρου την αφήνει σε λειτουργία), εγκαταστήστε την ενημέρωση και ανοίξτε την ξανά.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Εγκαταστήστε ή ενημερώστε το %1. Δεν χρειάζεται να απεγκαταστήσετε παλαιότερη έκδοση. Οι ρυθμίσεις, οι προεπιλογές και τα προφίλ εξοπλισμού σας θα διατηρηθούν.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Εγκατάσταση ή ενημέρωση του κοινόχρηστου προγράμματος οδήγησης SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Εγκατάσταση ενημέρωσης</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Εγκατεστημένη έκδοση: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Όργανο</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Γλώσσα διεπαφής</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Μη έγκυρη ζώνη ισοστάθμισης</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Μη έγκυρο μέγεθος RIFF</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Μη έγκυρος αριθμός καναλιών Studio</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Μη έγκυρο όνομα καναλιού Studio ή λίστα φίλτρων</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Μη έγκυρος αριθμός καναλιών στο προφίλ Studio</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Μη έγκυρη σύνδεση ήχου Studio</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Μη έγκυρος πίνακας δρομολόγησης Studio</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Μη έγκυρες ρυθμίσεις Studio</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Μη έγκυρη ευθυγράμμιση πλαισίων ή ρυθμός byte WAVE</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Μη έγκυρη προσωρινή μνήμη ανάγνωσης WAVE</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Μη έγκυρες ρυθμίσεις ανάλυσης. Το παράθυρο FFT δεν πρέπει να ξεπερνά τα 250 ms και οι συχνότητες πρέπει να βρίσκονται μέσα στη συλλαμβανόμενη ζώνη ήχου.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Μη έγκυρη δρομολόγηση ήχου: η καταγραφή loopback απαιτεί ξεχωριστή πηγή αναπαραγωγής</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Μη έγκυρη διεργασία που ζητά ρύθμιση ήχου.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Μη έγκυρος ήχος βαθμονόμησης</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Μη έγκυρο κέρδος καναλιού ή υπερβολικά πολλές ζώνες ισοστάθμισης</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Μη έγκυρος αριθμός παραμέτρων βελτίωσης ήχου</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Μη έγκυρος τύπος δεδομένων παραμέτρου βελτίωσης ήχου</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Μη έγκυρες ρυθμίσεις βελτίωσης ήχου</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Μη έγκυρες ρυθμίσεις ισοσταθμιστή</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Μη έγκυρος υποτύπος εξοπλισμού ή τύπος τροφοδοσίας</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Μη έγκυρος τύπος εκτιμώμενου εξοπλισμού.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Μη έγκυρη κατάσταση εκτιμώμενου προφίλ.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Μη έγκυρος τύπος φίλτρου</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Μη έγκυρο φίλτρο.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Μη έγκυρο πεπερασμένο αριθμητικό όρισμα</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Μη έγκυρη μορφή WAVE κινητής υποδιαστολής</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Μη έγκυρη απολαβή εισόδου</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Μη έγκυρο μετρημένο προφίλ ενισχυτή. Απαιτούνται μοντέλο, πηγή μέτρησης HTTPS, συνθήκες και 1–16 φίλτρα PK/LS/HS εντός ορίων. Δείτε τη μορφή προφίλ στο README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Μη έγκυρη ρύθμιση μικροφώνου</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Μη έγκυρη ή μη ταξινομημένη μετρημένη απόκριση.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Μη έγκυρα ή μη ταξινομημένα δεδομένα απόκρισης.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Μη έγκυρη μορφή εξόδου WAVE</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Μη έγκυρη μάσκα καναλιών ηχείων εξόδου</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Μη έγκυρη προσωρινή μνήμη επεξεργασίας</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Μη έγκυρη βιβλιοθήκη προφίλ.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Μη έγκυρη απάντηση από το pactl</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Μη έγκυρο σημείο απόκρισης.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Μη έγκυροι δείκτες καναλιών ή συντελεστής μίξης</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Μη έγκυρη αριθμητική τιμή σύνδεσης ήχου</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Μη έγκυρη προσωρινή μνήμη δρομολόγησης</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Μη έγκυρος πίνακας δρομολόγησης</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Μη έγκυρος αριθμός φίλτρων διόρθωσης ηχείου</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Μη έγκυρος τύπος φίλτρου ηχείου</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Μη έγκυρα στοιχεία ταυτότητας ηχείου</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Μη έγκυρη μορφή μίξης ηχείων</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Μη έγκυρος αριθμός έγκυρων bit</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Τζαζ</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Διατήρηση τρέχοντος EQ</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Διατηρήθηκε η προηγούμενη πηγή αναπαραγωγής.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Γνωστές αποκρίσεις εξαρτημάτων</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Γλώσσα και τοπικές ρυθμίσεις</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Μεγάλη αίθουσα</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Λεβάντα</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Διάταξη</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Αριστερά</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Ισορροπία αριστερά/δεξιά</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Διάστημα ανανέωσης ενδείξεων στάθμης</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Ανανέωση στάθμης</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Η βιβλιοθήκη υπερβαίνει τα 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Ανοιχτό</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Περιοριστής</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Γραμμική</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Γραμμική ενίσχυση διαδρομής (αρνητική = αντιστροφή πολικότητας)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Λήψη λίστας τελικών σημείων ήχου</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Λίστα τοποθεσιών και σελιδοδεικτών</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Προβολή λίστας</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Προρύθμιση ακρόασης</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Σε πραγματικό χρόνο</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Η ενεργή διάταξη διαφέρει από την προετοιμασμένη</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Λόου φάι</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Φόρτωση προρύθμισης</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Κλείδωμα EQ</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Κλείδωμα ρυθμίσεων ισοσταθμιστή</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Λογαριθμική</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Αναζήτηση σε:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Αντιστάθμιση χαμηλής έντασης</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Χαμηλοπερατό φίλτρο</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Φίλτρο ραφιού χαμηλών συχνοτήτων</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Φίλτρο shelving χαμηλών συχνοτήτων</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Αντισταθμιστική ενίσχυση</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Διαχείριση προφίλ</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Μαντολίνο</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Κατασκευαστής</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Μέγιστη συχνότητα</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Συμπληρώθηκε το όριο των 32 προφίλ ενισχυτών.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Μέγιστο στερεοφωνικό πλάτος</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Μέτρηση</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Μετρήστε με μικρόφωνο πώς τα ηχεία και ο χώρος αλλάζουν τον ήχο και δείτε προεπισκόπηση των προτεινόμενων διορθώσεων EQ αναπαραγωγής.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Μέτρηση απόκρισης ηχείων, χώρου και μικροφώνου</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Μετρημένη αλυσίδα</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Μετρημένη θέση ακρόασης</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Η μετρημένη διόρθωση μοντέλου προστίθεται στο EQ ακρόασής σας. Μπορείτε ακόμα να προσθέσετε μπάσα ή να ρυθμίσετε οποιαδήποτε ζώνη. Περιλαμβάνει συντηρητικά όρια ενίσχυσης· οι επιδράσεις χώρου και ενισχυτή απαιτούν μέτρηση ολόκληρου του συστήματος.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Μετρημένη απόκριση</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Μετρημένη απόκριση, όταν παρέχεται. Η κατακόρυφη κλίμακα είναι σε σχετικά dB.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Οι μετρημένες αποκρίσεις πρέπει να επικαλύπτονται τουλάχιστον δύο οκτάβες.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Οι συνθήκες μέτρησης είναι υποχρεωτικές.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Συνθήκες μέτρησης: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Τα δεδομένα μέτρησης ήταν ελλιπή.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Η μέτρηση απέτυχε. Δοκιμάστε υψηλότερη στάθμη δοκιμής ή φέρτε το μικρόφωνο πιο κοντά.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Η μέτρηση απέτυχε: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Η μέτρηση διακόπηκε.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Μέτρηση: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Μέταλ</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Οι μετρητές δείχνουν την τρέχουσα αναπαραγωγή</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Ενίσχυση μικροφώνου</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Μικρόφωνο</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Ρύθμιση μικροφώνου %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Το EQ μικροφώνου είναι ανενεργό.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Η πρόσβαση στο μικρόφωνο είναι απενεργοποιημένη.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Η γέφυρα ήχου μικροφώνου δεν ξεκίνησε</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Η εγγραφή μικροφώνου διακόπηκε κατά την αναπαραγωγή</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Η εγγραφή μικροφώνου διακόπηκε κατά τη δοκιμή</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Σφάλμα μικροφώνου: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Το φίλτρο μικροφώνου δεν εμφανίστηκε</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Το φίλτρο μικροφώνου εξαφανίστηκε</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Ρύθμιση ενίσχυσης μικροφώνου</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Συσκευή εισόδου μικροφώνου</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Η επεξεργασία της εγγραφής μικροφώνου έχει κολλήσει</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Η εγγραφή μικροφώνου ψαλιδίζεται. Μειώστε την ενίσχυση μικροφώνου ή την πρόσθετη ενίσχυση και επαναλάβετε τη μέτρηση.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Απόκριση μικροφώνου</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Διαδρομή μικροφώνου</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Έληξε το χρονικό όριο εκκίνησης του μικροφώνου</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Μεσάνυχτα</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Ελάχιστη συχνότητα</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Μέντα</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Λείπει byte συμπλήρωσης RIFF</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Λείπει η τιμή της επιλογής</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Λείπουν δεδομένα ήχου WAVE ή είναι ελλιπή</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Λείπουν μεταδεδομένα μορφής WAVE, είναι διπλά ή υπερβολικά μεγάλα</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Μίξη</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Μίκτης</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>Μοντέλο</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>Μονοφωνικό</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>Βρύα</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Μετακινήστε δεξιά για ευρύτερη ρύθμιση.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Μετακινήστε προς L ή R για να μειώσετε το αντίθετο κανάλι· το κέντρο διατηρεί και τα δύο στην πλήρη στάθμη</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Ταινίες</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Δεν υποστηρίζονται πολλαπλά τμήματα δεδομένων WAVE</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Μουσική λειτουργία</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Σίγαση</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Ο εξοπλισμός μου</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Όνομα</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>EQ φυσικής φωνής</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>EQ φυσικής φωνής ενεργό · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Ενεργοποίηση ή απενεργοποίηση ισοσταθμιστή φυσικής φωνής μικροφώνου</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Ναυτικό μπλε</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Νέος φάκελος</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Νέο προφίλ</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Νέο επεξεργασμένο αρχείο WAVE</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Νυχτερινή ακρόαση</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Όχι</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Δεν υπάρχουν ενεργές ροές ήχου εφαρμογών.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Δεν βρέθηκε διαδρομή ήχου</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Δεν έχει επιλεγεί εισαγμένη διόρθωση εξοπλισμού.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Δεν έχει επιλεγεί μετρημένη διόρθωση ενισχυτή. Οι διαφημιστικές προδιαγραφές εύρους συχνοτήτων δεν επαρκούν για να εξαχθεί καμπύλη διόρθωσης.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Δεν υπάρχει συνδεδεμένο μικρόφωνο.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Δεν έχει επιλεγεί διόρθωση μοντέλου. Το EQ ακρόασής σας λειτουργεί κανονικά.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Δεν βρέθηκε νεότερη δημοσιευμένη έκδοση. Ελέγχονται επίσης τα ληφθέντα προγράμματα εγκατάστασης.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Δεν υπάρχει διαθέσιμη συσκευή εξόδου.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Δεν υπάρχει συνδεδεμένη συσκευή εξόδου.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Δεν επιλέχθηκε πηγή αναπαραγωγής, επομένως χρησιμοποιείται το %1. Μπορείτε να την αλλάξετε στην Πηγή αναπαραγωγής.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Όχι σε όλα</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Καμία — χρήση του δικού μου EQ</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Ανεπαρκή ευρυζωνικά δεδομένα αναφοράς.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Πλέγμα νοτών</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Αναπαράγεται: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Μορφή αριθμών και ημερομηνίας</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Αριθμός ζωνών ισοσταθμιστή</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Ωκεανός</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Οκτάβα</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Εκτός σύνδεσης</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Απόδοση WAVE μη πραγματικού χρόνου</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Επεξεργασία εκτός ζωντανής λειτουργίας — διατήρηση της τρέχουσας αναπαραγωγής</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Επεξεργασία εκτός πραγματικού χρόνου. Η τρέχουσα αναπαραγωγή διατηρεί την τελευταία διαμόρφωση Studio σε πραγματικό χρόνο.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Η απόδοση μη πραγματικού χρόνου και οι αθόρυβες δοκιμές ενδείξεων υποστηρίζουν όλα τα κανάλια.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Πανκατευθυντικό ηχείο</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Ενεργό · Αναπαραγωγή μέσω %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Υποστηρίζεται μόνο WAVE PCM16/24/32 ή float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Υποστηρίζεται μόνο RIFF/WAVE με σειρά byte little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Μόνο μία εφαρμογή SoundCurrent εκκινεί κατά τη σύνδεση. Η ενεργοποίηση αυτής της επιλογής αντικαθιστά τη ρύθμιση εκκίνησης της άλλης εφαρμογής. Εκκινεί στο παρασκήνιο όταν υπάρχει εικονίδιο στην περιοχή ειδοποιήσεων.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Άνοιγμα</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Άνοιγμα ρυθμίσεων Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Άνοιγμα του πίνακα ελέγχου VB-Audio για την καθυστέρηση καλωδίου και την εσωτερική συχνότητα δειγματοληψίας. Αλλαγές κατά τη λειτουργία ήχου μπορεί να διακόψουν την αναπαραγωγή.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Άνοιγμα πίνακα ελέγχου VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Άνοιγμα αποθηκευμένης πλήρους ρύθμισης (.scall) για Studio και EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Άνοιγμα όλων</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Άνοιγμα ροής ήχου</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Άνοιγμα ροής λήψης εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Άνοιγμα τελικού σημείου εγγραφής εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Άνοιγμα τελικού σημείου</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Άνοιγμα διεπαφής έντασης τελικού σημείου</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Άνοιγμα διεπαφής ανάγνωσης μικροφώνου</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Άνοιγμα λήψεων εκδόσεων</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Άνοιγμα τελικού σημείου ηχείων</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Άνοιγμα ροής αναπαραγωγής ηχείων</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Άνοιγμα διεπαφής εγγραφής δοκιμαστικού ήχου</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Άνοιγμα της εκτιμώμενης απόκρισης και διόρθωσης στον επεξεργαστή. Τίποτα δεν αποθηκεύεται ή εφαρμόζεται ακόμη.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Άνοιγμα φακέλου ενημερώσεων</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Άνοιγμα της εγκατάστασης του %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Πορτοκαλί</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Ηχείο εξωτερικού χώρου</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Η έξοδος υπάρχει ήδη· επιλέξτε νέο όνομα αρχείου</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Συσκευή εξόδου</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Η συσκευή εξόδου δεν είναι πλέον διαθέσιμη</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Η έξοδος υπερβαίνει το όριο RIFF/WAVE των 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Απολαβή εξόδου</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Η έξοδος δεν έχει κανάλια ρύθμισης έντασης</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Έξοδος, προσωρινή αποθήκευση, εμφάνιση, γλώσσα, εκκίνηση και ενημερώσεις</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Συνολική έξοδος</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Ανοιχτό μπλε</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Ανοιχτό πράσινο</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Παλέτα</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Ηχείο πάνελ</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Χαρτί</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Γονικός κατάλογος</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Επικόλληση</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Κορυφή</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Κορυφή πριν τον ψαλιδισμό: %1· ψαλιδισμένα δείγματα: %2· μη έγκυρα δείγματα: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Ανώτατο όριο κορυφής</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Διατήρηση κορυφών</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Δείκτες κορυφών</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Φίλτρο καμπάνας</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Φίλτρο καμπάνας</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Φώσφορος</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Πιάνο</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Ροζ</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Ροζ θόρυβος</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Οι ροές PipeWire σε πραγματικό χρόνο υποστηρίζουν έως 64 κανάλια· για μεγαλύτερες διατάξεις χρησιμοποιήστε απόδοση εκτός πραγματικού χρόνου</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Αποτυχία ροής PipeWire</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Αναπαραγωγή ήσυχου δοκιμαστικού ήχου και προεπισκόπηση προτεινόμενων αλλαγών EQ αναπαραγωγής</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Αναπαραγωγή</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Παρακολούθηση αναπαραγωγής</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Πηγή αναπαραγωγής</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Συσκευή πηγής αναπαραγωγής</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Αναπαραγωγή λογαριθμικής σάρωσης από 20 Hz έως 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Αναπαραγωγή καφέ θορύβου για περίπου %1 δευτερόλεπτα</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Αναπαραγωγή ροζ θορύβου για περίπου %1 δευτερόλεπτα</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Αναπαράγεται ήσυχος δοκιμαστικός ήχος. Διακόψτε τον αν είναι δυσάρεστος.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Αναπαραγωγή λευκού θορύβου για περίπου %1 δευτερόλεπτα</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Συνδέστε το μικρόφωνό σας για να επιλέξετε προφίλ μικροφώνου</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Δαμασκηνί</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>Πόντκαστ</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>Ποπ</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>Φορητό ηχείο PA</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Τελική ενίσχυση</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Τελική ενίσχυση μετά την ισοστάθμιση</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Το κέρδος εξόδου πρέπει να είναι πεπερασμένο και μεταξύ -84 και +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Τιμή τελικής ενίσχυσης σε ντεσιμπέλ</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Παρουσία</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Συχνότητα παρουσίας</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Όνομα προρύθμισης:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Αποτροπή αλλαγών σε προρυθμίσεις, ζώνες EQ, τελική ενίσχυση και ισορροπία</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Προεπισκόπηση</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Η προεπισκόπηση είναι προσωρινή. Το κλείσιμο του επεξεργαστή επαναφέρει την προηγούμενη διόρθωση.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Προφίλ</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Λεπτομέρειες προφίλ</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Το προφίλ υπερβαίνει το όριο του 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Η βιβλιοθήκη προφίλ υπερβαίνει τα 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Τα μεταδεδομένα προφίλ είναι πολύ μεγάλα.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Το προφίλ πρέπει να είναι αναγνώσιμο και μικρότερο από 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Τα προφίλ εφαρμόζονται αμέσως μόλις επιλεγούν.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Τα προφίλ χρειάζονται 1–32 φίλτρα διόρθωσης.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Δημοσιευμένες πηγές μετρήσεων: &lt;a href="https://www.spinorama.org/"&gt;Μετρήσεις ηχείων / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Βαθμονόμηση Dayton ανά σειριακό αριθμό&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Βαθμονόμηση miniDSP ανά σειριακό αριθμό&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Γραφήματα μικροφώνων Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Γράφημα απόκρισης AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Μετρήσεις ενισχυτών&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Τα δημοσιευμένα προφίλ χρειάζονται πηγή μέτρησης HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Δεν ήταν δυνατός ο έλεγχος δημοσιευμένων εκδόσεων. Χρησιμοποιήστε το Άνοιγμα λήψεων εκδόσεων· τα ληφθέντα προγράμματα εγκατάστασης εξακολουθούν να εντοπίζονται τοπικά.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Δημοσιευμένη απόκριση και επεξεργάσιμες καμπύλες διόρθωσης</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Η δημοσιευμένη ενημέρωση %1 είναι διαθέσιμη. Ανοίξτε τις λήψεις εκδόσεων, εγκαταστήστε πάνω από αυτή την έκδοση και ανοίξτε ξανά την εφαρμογή.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Η δημοσιευμένη ενημέρωση %1 είναι διαθέσιμη. Χρησιμοποιήστε την Εγκατάσταση ενημέρωσης για λήψη, έλεγχο και εγκατάσταση.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Δυνατά κρουστικά μπάσα</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Μωβ</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Ήσυχη λογαριθμική σάρωση συχνοτήτων</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Έξοδος</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Τερματίστε το %1 πριν από την απεγκατάστασή του.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Τερματίστε το %1 πριν από την ενημέρωση. Το κλείσιμο του παραθύρου αφήνει την εφαρμογή σε λειτουργία. Δεν απαιτείται απεγκατάσταση.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Έξοδος από το SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Κλείστε κάθε εφαρμογή SoundCurrent που εκτελείται πριν αλλάξετε το κοινόχρηστο πρόγραμμα οδήγησης. Η απεγκατάσταση μιας εφαρμογής διατηρεί το πρόγραμμα οδήγησης αν η άλλη το χρησιμοποιεί ακόμη.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Κλείστε όλους τους ισοσταθμιστές που εκτελούνται πριν εγκαταστήσετε το πρόγραμμα οδήγησης. Κατά την αφαίρεση της τελευταίας εφαρμογής SoundCurrent, το πρόγραμμα απεγκατάστασής της προσφέρει αφαίρεση του VB-CABLE. Άλλο λογισμικό μπορεί επίσης να χρειάζεται το καλώδιο. Τα πρόσθετα καλώδια A/B δεν περιλαμβάνονται.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Έξοδος εφαρμογής</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Κλείστε τις εφαρμογές SoundCurrent που εκτελούνται και περιμένετε να ολοκληρωθεί η ανάκτηση ήχου πριν αλλάξετε το κοινόχρηστο πρόγραμμα οδήγησης ήχου.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Πριν αλλάξετε το VB-CABLE, κλείστε τα εξής: %1.</translation>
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
      <translation>Ανάγνωση τελικού σημείου ήχου</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Ανάγνωση αναγνωριστικού τελικού σημείου ήχου</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Ανάγνωση ονόματος τελικού σημείου ήχου</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Ανάγνωση ιδιοτήτων τελικού σημείου ήχου</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Ανάγνωση ήχου εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Λήψη διεπαφής λήψης εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Ανάγνωση διάταξης καναλιών εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Ανάγνωση μεγέθους πακέτου εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Ανάγνωση μάσκας ηχείων εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Ανάγνωση αναγνωριστικού προεπιλεγμένης εξόδου</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Ανάγνωση προεπιλεγμένου τελικού σημείου εξόδου</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Ανάγνωση μορφής μίξης μικροφώνου</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Ανάγνωση μεγέθους πακέτου μικροφώνου</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Ανάγνωση δειγμάτων μικροφώνου</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Ανάγνωση μεγέθους επόμενου πακέτου εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Ανάγνωση επόμενου πακέτου μικροφώνου</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Ανάγνωση πληρότητας προσωρινής μνήμης εξόδου</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Ανάγνωση στάθμης εξόδου</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Ανάγνωση κατάστασης σίγασης εξόδου</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Ανάγνωση στάθμης ηχείων</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Ανάγνωση μορφής μίξης ηχείων</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Ανάγνωση κατάστασης σίγασης ηχείων</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Λήψη διεπαφής αναπαραγωγής ηχείων</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Ανάγνωση έντασης ηχείων</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Ανάγνωση αριθμού πλαισίων δοκιμαστικού ήχου στην προσωρινή μνήμη</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Ανάγνωση μορφής μίξης εικονικής εξόδου</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Πίσω αριστερά</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Πίσω δεξιά</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Πρόσφατες τοποθεσίες</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Κόκκινο</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Επανάληψη</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Επανάληψη τελευταίας αλλαγής ισοσταθμιστή που αναιρέθηκε</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Επανάληψη της τελευταίας αλλαγής που αναιρέθηκε στην επιλεγμένη σελίδα (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Οι συγκρίσεις αναφοράς περιλαμβάνουν την πηγή ήχου, τον χώρο και το μικρόφωνο αναφοράς. Δεν αποτελούν απομονωμένη ή πιστοποιημένη μέτρηση μικροφώνου.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Ανανέωση εφαρμογών</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Ανανέωση συσκευών</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Οι σχετικές μετρήσεις περιλαμβάνουν την απόκριση ηχείων, χώρου και μικροφώνου. Οι προτεινόμενες αλλαγές περιορίζονται σε 3 dB ανά μετρημένη συχνότητα.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Αποδέσμευση πακέτου ήχου εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Αποδέσμευση πακέτου μικροφώνου</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Αποδέσμευση προσωρινής μνήμης ηχείων</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Αποδέσμευση προσωρινής μνήμης δοκιμαστικής αναπαραγωγής</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Υπενθύμιση όταν υπάρχουν ενημερώσεις ή απαιτείται επανεκκίνηση</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Αφαίρεση του VB-CABLE;</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Αφαίρεση σημείου</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Αφαίρεση επιλεγμένων</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Αφαίρεση επιλεγμένης διαδρομής</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Να αφαιρεθεί και το κοινόχρηστο πρόγραμμα οδήγησης VB-CABLE; Άλλοι χρήστες, εφαρμογές εγγραφής ή εργαλεία φωνής μπορεί να το χρειάζονται. Επιβεβαιώστε για να ανοίξετε το επίσημο πρόγραμμα αφαίρεσης και κάντε κλικ στο Remove Driver. Αρνηθείτε για να διατηρήσετε το καλώδιο και να απεγκαταστήσετε μόνο το SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Μετονομασία</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Απόδοση αρχείου ήχου…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Η απόδοση ακυρώθηκε· δεν δημιουργήθηκε τελικό αρχείο εξόδου</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Απόδοση: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Απόδοση: κανάλια %1 -&gt; %2, πλαίσια %3 στα %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Αποδομένα κανάλια: %1. Ψαλιδισμένα δείγματα: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Απόδοση…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Επιδιόρθωση ελλιπούς εγκατάστασης του VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Επαναφορά</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Επαναφορά χρώματος έμφασης</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Επαναφορά όλων</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Επαναφορά όλων των ρυθμίσεων της εφαρμογής και έξοδος; Τα προσαρμοσμένα προφίλ εξοπλισμού και τα αποθηκευμένα αρχεία θα διατηρηθούν. Δεν είναι δυνατή η αναίρεση.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Επαναφορά όλης της δρομολόγησης</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Επαναφορά ηχητικών εφέ</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Επαναφορά τόνου μικροφώνου</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Επαναφορά επίπεδης απόκρισης</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Δεδομένα απόκρισης (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Η απόκριση υπερβαίνει τα 4096 σημεία.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Οι συχνότητες απόκρισης πρέπει να αυξάνονται, με πεπερασμένες τιμές εντός ορίων.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Η απόκριση δεν έχει χρήσιμο εύρος ήχου.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Εισαγωγή απόκρισης</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Η απόκριση χρειάζεται 2–4096 μετρημένα σημεία.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Επανεκκινήστε τα Windows πριν χρησιμοποιήσετε το VB-CABLE. Η ρύθμιση ήχου ολοκληρώθηκε, αλλά το πρόγραμμα οδήγησης και οι ρυθμίσεις του απαιτούν επανεκκίνηση του συστήματος.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Επανεκκινήστε τα Windows πριν χρησιμοποιήσετε τον ισοσταθμιστή ή τις ρυθμίσεις VB-CABLE. Οι αλλαγές οδηγού ήχου χρειάζονται επανεκκίνηση συστήματος.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Επανεκκίνηση τώρα με την επιλεγμένη γλώσσα και μορφές. Ο ήχος διακόπτεται για λίγο κατά την επανεκκίνηση της εφαρμογής.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Επαναφορά προεπιλογών</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Επαναφορά της ρύθμισης EQ που αναιρέσατε (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Επαναφορά προηγούμενης ρύθμισης EQ (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Επανάληψη</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Αντήχηση</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Απόσβεση αντήχησης</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Διάρκεια αντήχησης</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Οι ρυθμίσεις αντήχησης είναι εκτός του υποστηριζόμενου εύρους</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Ποσοστό εφέ αντήχησης</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Ποσοστό εφέ αντήχησης επί τοις εκατό</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Ποσοστό εφέ αντήχησης · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Έλεγχος εκτιμώμενου προφίλ</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Ρυθμική ηχώ</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Δεξιά</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Δοκιμαστική γλώσσα από δεξιά προς αριστερά</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Ροκ</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Αντήχηση χώρου</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Ροζ</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Η απολαβή της διαδρομής πρέπει να είναι μεταξύ -120 και +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Διαδρομές προς το επιλεγμένο κανάλι εξόδου</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Φασκόμηλο</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Άμμος</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Αποθήκευση</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Αποθήκευση όλων</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Αποθήκευση προρύθμισης EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Αποθήκευση ρυθμίσεων Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Αποθήκευση όλων ως…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Αποθήκευση ως</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Αποθήκευση αντιγράφου</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Αποθήκευση εικόνας</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Αποθήκευση τροποποιημένου προφίλ;</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Αποθήκευση προρύθμισης</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Αποθήκευση προφίλ</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Αποθήκευση προφίλ απόκρισης συστήματος</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Αποθηκεύστε την εργασία σας και τερματίστε την εφαρμογή που εκτελείται πριν συνεχίσετε. Το κλείσιμο του παραθύρου της την αφήνει να εκτελείται στο παρασκήνιο.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Αποθηκεύτηκε η προρύθμιση «%1».</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Ταχύτητα κύλισης</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Αναζήτηση μάρκας, σειράς, μοντέλου ή συνθηκών μέτρησης</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Δεύτερο εικονικό καλώδιο για EQ μικροφώνου</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Επιλέξτε φίλτρο για ενημέρωση ή αφαιρέστε φίλτρα πριν προσθέσετε άλλα</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Επιλογή όλων</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Επιλογή ζώνης %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Επιλέξτε μία έως οκτώ γνωστές αποκρίσεις εξαρτημάτων.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Επιλέξτε αυτή τη ζώνη για επεξεργασία συχνότητας, ενίσχυσης και Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Η επιλεγμένη συσκευή ήχου δεν είναι διαθέσιμη</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Επιλεγμένη ζώνη</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Συντελεστής Q επιλεγμένης ζώνης</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Συχνότητα επιλεγμένης ζώνης</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Ενίσχυση επιλεγμένης ζώνης</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Επιλεγμένο κανάλι</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Φίλτρα EQ επιλεγμένου καναλιού</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Η επιλεγμένη συσκευή εξόδου δεν είναι πλέον διαθέσιμη</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Η επιλεγμένη έξοδος αποσυνδέθηκε. Έγινε μετάβαση στην αυτόματη έξοδο.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Τα επιλεγμένα ηχεία έχουν αποσυνδεθεί</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Ξεχωριστοί ήσυχοι τόνοι</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Ρύθμιση πλήρους στάθμης ηχείων για τον ισοσταθμιστή</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Ρύθμιση στάθμης εξόδου</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Ρύθμιση κατάστασης σίγασης εξόδου</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Ορισμός διαδρομής</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Ρυθμίστε το %1 για το %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Ρύθμιση του κοινόχρηστου προγράμματος οδήγησης %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Ρυθμίσεις</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Ρυθμίσεις &amp;&amp; βαθμονόμηση</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Έγινε επαναφορά των ρυθμίσεων.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Δεν είναι δυνατή η ανάγνωση ρυθμίσεων ή υπερβαίνουν τα 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Το πρόγραμμα εγκατάστασης δεν μπόρεσε να ελέγξει το πρόγραμμα οδήγησης. Μπορείτε να δοκιμάσετε ξανά με το %1 στην εφαρμογή ή στο μενού Έναρξη.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Η εγκατάσταση ανοίγει το υπογεγραμμένο πρόγραμμα εγκατάστασης της VB-Audio. Κάντε κλικ στο Install Driver και έπειτα επανεκκινήστε τα Windows πριν χρησιμοποιήσετε τον ισοσταθμιστή ή τις ρυθμίσεις του VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Το κοινό EQ και το EQ καναλιού υπερβαίνουν τα 96 φίλτρα· αφαιρέστε μερικά φίλτρα καναλιού</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Η αφαίρεση του κοινόχρηστου προγράμματος οδήγησης ήχου δεν ολοκληρώθηκε. Αυτή η εφαρμογή διατηρήθηκε ώστε να μπορείτε να δοκιμάσετε ξανά. Τερματίστε όλες τις εφαρμογές SoundCurrent που εκτελούνται και δοκιμάστε ξανά την απεγκατάσταση.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Συντόμευση</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Τα μικρότερα διαστήματα ανανεώνουν τις στάθμες συχνότερα και χρησιμοποιούν περισσότερη CPU· η παροχή ήχου μπορεί να περιορίζει τον πραγματικό ρυθμό</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Εμφάνιση καμπύλης απόκρισης EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Εμφάνιση γραμμής συγκράτησης κορυφής που πέφτει σε κάθε ένδειξη συχνότητας</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Εμφάνιση προχωρημένων χειριστηρίων</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Εμφάνιση συγχορδιών</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Εμφάνιση ημερομηνίας τροποποίησης</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Εμφάνιση προηγούμενων εντολών</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Εμφάνιση κρυφών αρχείων</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Εμφάνιση περισσότερων εντολών</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Εμφάνιση του τρέχοντος κομματιού</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Εμφάνιση δεικτών κορυφών στις ενδείξεις συχνότητας</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Εμφάνιση σιγανών νότων</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Εμφάνιση μόνο αποθηκευμένων προσαρμοσμένων προφίλ.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Εμφάνιση μεγέθους</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Εμφάνιση τύπου</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Πλάγια αριστερά</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Πλάγια δεξιά</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Πλευρική στήλη</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Μέγεθος</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Προσδιορισμός μεγέθους προσωρινής μνήμης λήψης</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Προσδιορισμός μεγέθους προσωρινής μνήμης εξόδου</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Προσδιορισμός μεγέθους προσωρινής μνήμης δοκιμαστικής αναπαραγωγής</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Ουρανός</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Σύντομη ηχώ slapback</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Σχιστόλιθος</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Μικρά ηχεία</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Μικρός χώρος</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Μικρότερα buffer μειώνουν την καθυστέρηση αλλά μπορεί να προκαλέσουν τριξίματα. Η αυτόματη ρύθμιση διατηρεί τις προεπιλογές Linux και ζητά 40 ms στα Windows. Οι συσκευές μπορεί να προσαρμόσουν το αίτημα. Η εφαρμογή επανεκκινεί για λίγο τον ενεργό ήχο.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Απαλά πρίμα</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Σόλο</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Ηχητικά εφέ</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>Το SoundCurrent Audio υπάρχει ήδη. Αν η ρύθμιση του προγράμματος οδήγησης παραμείνει ενεργοποιημένη, το πρόγραμμα εγκατάστασης θα καταχωρίσει αυτή την εφαρμογή και θα διατηρήσει το κοινόχρηστο πρόγραμμα οδήγησης διαθέσιμο για την άλλη εφαρμογή SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>Το SoundCurrent Audio είναι έτοιμο. Ανοίξτε την εφαρμογή και επιλέξτε τα ηχεία ή τα ακουστικά σας.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>Το SoundCurrent Audio παρέχει τη δική του διαδρομή μικροφώνου όταν εγκατασταθεί. Με το VB-CABLE, ταυτόχρονο EQ μικροφώνου και ηχείων χρειάζεται ξεχωριστά εγκατεστημένο δεύτερο καλώδιο (A ή B). Επιλέξτε αυτό το καλώδιο στις εφαρμογές εγγραφής. Η αυτόματη επιλογή προτιμά τη διαδρομή SoundCurrent όταν είναι διαθέσιμη.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>Το SoundCurrent Audio δρομολογεί την αναπαραγωγή μέσω της εφαρμογής. Επιλέξτε τα φυσικά ηχεία ή ακουστικά σας μέσα στην εφαρμογή. Τα προγράμματα οδήγησης του υλικού τους διατηρούνται.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>Το SoundCurrent EQ επεξεργάζεται ήδη την αναπαραγωγή. Τερματίστε το πριν ενεργοποιήσετε το SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Μηχανή απόδοσης εκτός σύνδεσης SoundCurrent Studio (δεν απαιτείται συσκευή ήχου)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Πλήρης ρύθμιση SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>Το SoundCurrent χρειάζεται ένα εικονικό τελικό σημείο ήχου για να δρομολογεί την αναπαραγωγή σας και δεν εγκαθιστά κανένα. Εγκαταστήστε έναν εικονικό οδηγό ήχου από τον ιστότοπο του κατασκευαστή του και επανεκκινήστε τα Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Μέτρηση SoundCurrent με σάρωση ή τόνους· ως προς τη διάμεσο· παρακάμφθηκε η ισοστάθμιση μικροφώνου. Μπορεί να περιλαμβάνεται η ισοστάθμιση αναπαραγωγής.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Ηχομπάρα</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Πηγή</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Πηγή: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Ηχείο</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Βαθμονόμηση ηχείων &amp;&amp; χώρου</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Έλεγχος ηχείων και χώρου</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Μέτρηση ηχείων και χώρου</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Το φίλτρο ηχείου βρίσκεται εκτός συντηρητικών ορίων</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Κατασκευαστής ηχείου</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Η μάσκα καναλιών ηχείων δεν αντιστοιχεί στον αριθμό καναλιών</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Προφίλ μοντέλου ηχείου</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Λεπτομέρειες προφίλ ηχείου</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Λείπει ο πόρος προφίλ ηχείου</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Τύπος ηχείου</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Διόρθωση μοντέλου ηχείου/ενισχυτή</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Φασματογράφημα</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Φάσμα</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: το κέρδος διόρθωσης περιορίζεται σε %1 και το Q σε %2. Οι ενισχύσεις κάτω από %3 παραλείπονται. Η προεπιλογή ακρόασής σας προστίθεται ξεχωριστά.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Έναρξη λήψης εικονικού καλωδίου</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Έναρξη εγγραφής μικροφώνου</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Ξεκινήστε ήσυχα. Αυξήστε μόνο αν το μικρόφωνο δεν ακούει τους τόνους.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Έναρξη εξόδου ηχείων</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Έναρξη αναπαραγωγής δοκιμαστικού ήχου</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Εκκίνηση κατά τη σύνδεση</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Εκκίνηση</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Ατσάλι</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Μείωση τιμής</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Αύξηση τιμής</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Στερεοφωνικό</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Στερεοφωνικό εύρος</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Πέτρα</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Σταματήστε τη βαθμονόμηση μικροφώνου πριν αλλάξετε τον οδηγό ήχου.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Διακοπή τόνων</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Αριθμός καναλιών Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Στάθμες εξόδου καναλιών Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Κανάλια &amp;&amp; εφέ Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Προρύθμιση εφέ Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Το προφίλ Studio περιέχει μη έγκυρο λογικό πεδίο</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Το προφίλ Studio περιέχει μη έγκυρο αριθμητικό πεδίο</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Επιλεγμένο κανάλι Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Οι ρυθμίσεις Studio είναι έτοιμες. Ενεργοποιήστε την αναπαραγωγή στην καρτέλα Ισοσταθμιστής.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Ρυθμίσεις Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Οι ρυθμίσεις Studio φορτώθηκαν για έλεγχο εκτός ζωντανής λειτουργίας. Απενεργοποιήστε αυτή την επεξεργασία για ζωντανή χρήση.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Οι ρυθμίσεις Studio αποθηκεύτηκαν.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Αφαίρεση γνωστών μετρημένων αποκρίσεων από την απόκριση της αλυσίδας και έλεγχος της εκτιμώμενης διόρθωσης.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Το προτεινόμενο EQ εφαρμόστηκε. Χρησιμοποιήστε την Αποθήκευση προρύθμισης για να το διατηρήσετε.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Προτεινόμενες αλλαγές στο EQ αναπαραγωγής</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Ηχείο περιφερειακού ήχου</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Χρώμα έμφασης συστήματος</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Άνοιξε η επεξεργασία προφίλ απόκρισης συστήματος. Τα αποθηκευμένα προφίλ είναι διαθέσιμα στη βιβλιοθήκη εξοπλισμού.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Ένταση συστήματος</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Τηλεοπτικοί διάλογοι</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Η διάρκεια της ουράς των εφέ πρέπει να είναι μεταξύ 0 και 30 δευτερολέπτων</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Πετρόλ</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Δοκιμή ενδείξεων καναλιών με αθόρυβο παραγόμενο σήμα</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Στάθμη δοκιμής</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Η στάθμη δοκιμής βρίσκεται εκτός επιτρεπόμενου εύρους</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Λειτουργία δοκιμής</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Αυτό το σημείο είναι πολύ κοντά σε μια υπάρχουσα ζώνη. Σύρετε καλύτερα εκείνη τη ζώνη.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Λείπει το πακέτο VB-CABLE. Επιδιορθώστε την εγκατάσταση του SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Ο επεξεργαστής ήχου σταμάτησε απρόσμενα.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Λείπει ο βοηθός ελέγχου ετοιμότητας ήχου. Επιδιορθώστε την εγκατάσταση του SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Η προσαρμοσμένη βιβλιοθήκη χωρά έως 256 προφίλ.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Το πρόγραμμα εγκατάστασης που λήφθηκε άλλαξε μετά τον έλεγχο. Δεν εγκαταστάθηκε τίποτα.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Το πρόγραμμα εγκατάστασης που λήφθηκε δεν ταιριάζει με το δημοσιευμένο άθροισμα ελέγχου της έκδοσης και διαγράφηκε. Δεν εγκαταστάθηκε τίποτα.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Το πρόγραμμα εγκατάστασης που λήφθηκε έχει μη έγκυρη ψηφιακή υπογραφή και διαγράφηκε. Δεν εγκαταστάθηκε τίποτα.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Ο διαχειριστής προγραμμάτων οδήγησης δεν είναι υπογεγραμμένος. Εγκαταστήστε μια υπογεγραμμένη έκδοση του SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Το πακέτο του προγράμματος οδήγησης είναι ελλιπές ή τα Windows δεν μπορούν να επαληθεύσουν την υπογραφή του.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Ο ισοσταθμιστής έχει ήδη τον μέγιστο αριθμό ζωνών (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Η ελλιπής εγκατάσταση του VB-CABLE αφαιρέθηκε. Επανεκκινήστε τα Windows, ανοίξτε ξανά το %1, κάντε κλικ στο Install Driver και επανεκκινήστε άλλη μία φορά.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Δεν ήταν δυνατή η εκκίνηση του προγράμματος εγκατάστασης. Ανοίξτε τον φάκελο ενημερώσεων και εκτελέστε το αφού κλείσετε την εφαρμογή.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Λείπει το βοηθητικό πρόγραμμα ρύθμισης που διατηρεί τη δρομολόγηση ήχου.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Λείπει ο κοινόχρηστος διαχειριστής προγραμμάτων οδήγησης. Επιδιορθώστε την εγκατάσταση της εφαρμογής.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Δεν ήταν δυνατή η αποθήκευση της ενημέρωσης στον φάκελο ενημερώσεων. Δεν εγκαταστάθηκε τίποτα.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Δεν ήταν δυνατός ο έλεγχος της ενημέρωσης επειδή λείπει το δημοσιευμένο άθροισμα ελέγχου. Δεν εγκαταστάθηκε τίποτα.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Η λήψη της ενημέρωσης δεν ολοκληρώθηκε. Δεν εγκαταστάθηκε τίποτα.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Η απάντηση ενημέρωσης ήταν μη έγκυρη. Δεν άνοιξε πρόγραμμα εγκατάστασης.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Η υπογραφή έκδοσης της ενημέρωσης λείπει ή δεν είναι έγκυρη. Δεν εγκαταστάθηκε τίποτα.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Θέμα</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Προεπιλογή θέματος</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Αυτή η διάταξη Studio έχει περισσότερα κανάλια από τη συσκευή εξόδου. Χρησιμοποιήστε επεξεργασία εκτός ζωντανής λειτουργίας ή επιλέξτε συμβατή συσκευή.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Εισάγεται μετρημένη ΑΠΟΚΡΙΣΗ, όχι ήδη ανεστραμμένες ενισχύσεις EQ. Επιβεβαιώστε τον τύπο εξοπλισμού. Το απόλυτο SPL χρειάζεται κανονικοποίηση πριν από την εισαγωγή.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Πρόκειται για εκτιμώμενη υπολειπόμενη απόκριση, όχι πιστοποιημένη μέτρηση εξοπλισμού. Παραμένουν άγνωστες επιδράσεις χώρου, μικροφώνου, ρουχισμού, τοποθέτησης ή διεπαφής. Οι δημοσιευμένες καμπύλες μπορεί να διαφέρουν από τη διάταξή σας. Μη διορθώνετε βαθιές ακυρώσεις ή μη μετρημένες συχνότητες.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Αυτό το προφίλ έχει αλλάξει. Αποθήκευση προσαρμοσμένου αντιγράφου πριν φύγετε;</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Έληξε η αναμονή για την έξοδο ισοσταθμιστή: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Πολύ λίγος δοκιμαστικός ήχος έφτασε στο μικρόφωνο. Φέρτε το πιο κοντά ή αυξήστε λίγο τη στάθμη δοκιμής.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Υπερβολικά πολλά φίλτρα σε κανάλι Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Υπερβολικά πολλές συνδέσεις ήχου Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Ηχείο PA για περιοδείες</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Δείκτες μεταβατικών</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Κάλυψη μετάφρασης: %1 από %2 μηνύματα. Οι ελλείπουσες μεταφράσεις χρησιμοποιούν αγγλικά. Τα γλωσσικά πακέτα δεν έχουν επαληθευτεί και αναμένουν έλεγχο από φυσικό ομιλητή.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Λεπτομέρεια πρίμων</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Μικρορύθμιση στάθμης</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Μικρορύθμιση · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Περικομμένο αρχείο WAVE</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Περικομμένη κεφαλίδα τμήματος δεδομένων</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Περικομμένη δομή επεκτάσιμης μορφής WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Κουρδιστήρι</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Απενεργοποίηση ισοσταθμιστή</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Ενεργοποίηση ισοσταθμιστή</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Μετατροπή μετρημένης απόκρισης σε καμπύλη διόρθωσης.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Ενεργοποιήστε τον ισοσταθμιστή ή το EQ μικροφώνου πριν από την προεπισκόπηση.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Απενεργοποιήστε την αναπαραγωγή πριν εφαρμόσετε νέα διάταξη καναλιών για επεξεργασία σε πραγματικό χρόνο</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Τύπος</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Γιουκαλίλι</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Μη ταξινομημένος εξοπλισμός</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Αναίρεση</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Αναίρεση τελευταίας αλλαγής ισοσταθμιστή</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Αναίρεση της τελευταίας αλλαγής στην επιλεγμένη σελίδα (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Απεγκατάσταση</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Άγνωστο</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Άγνωστη εφαρμογή</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Άγνωστη επιλογή: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Ξεκλείδωμα EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Ξεκλειδώστε τα χειριστήρια και ολοκληρώστε τη μέτρηση πριν επεξεργαστείτε προφίλ.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Άρση σίγασης ηχείων για τον ισοσταθμιστή</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Μη υποστηριζόμενη μορφή προφίλ Studio</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Μη υποστηριζόμενος ρυθμός δειγματοληψίας ή αριθμός καναλιών WAVE</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Μη υποστηριζόμενος αριθμός καναλιών καλωδίου</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Μη υποστηριζόμενο σχήμα προφίλ εξοπλισμού (αναμένεται 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Μη υποστηριζόμενο σχήμα προφίλ εξοπλισμού (αναμένεται 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Μη υποστηριζόμενος υποτύπος επεκτάσιμης μορφής WAVE</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Μη υποστηριζόμενος τύπος φίλτρου.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Μη υποστηριζόμενη διάταξη καναλιών μικροφώνου</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Μη υποστηριζόμενη μορφή εγγραφής</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Μη υποστηριζόμενη διάταξη καναλιών ηχείων ή συχνότητα δειγματοληψίας</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Μη υποστηριζόμενη μορφή δειγμάτων μίξης ηχείων</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Μη υποστηριζόμενο σχήμα προφίλ ηχείου</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Ενημέρωση</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Η ενημέρωση %1 λήφθηκε και ελέγχθηκε: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Η ενημέρωση %1 έχει ληφθεί: %2. Τερματίστε, εγκαταστήστε πάνω από την υπάρχουσα εφαρμογή και ανοίξτε ξανά.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Η ενημέρωση %1 είναι υπογεγραμμένη με το κλειδί έκδοσης του SoundCurrent και ταιριάζει με τα δημοσιευμένα αθροίσματα ελέγχου.

Το %2 θα κλείσει και θα ανοίξει το πρόγραμμα εγκατάστασης. Εγκατάσταση τώρα;</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Φάκελος λήψης ενημερώσεων</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Ενημέρωση επιλεγμένων</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Χρήση: %1 [επιλογές]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Χρησιμοποιήστε ήσυχο χώρο. Μετρά ηχεία, χώρο και μικρόφωνο μαζί· τα αποτελέσματα περιλαμβάνουν την απόκριση μικροφώνου.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Χρησιμοποιήστε εισαγόμενη μέτρηση ολόκληρης της αλυσίδας. Επιλέξτε μόνο μετρημένες αποκρίσεις εξαρτημάτων αυτής της αλυσίδας. Τα φίλτρα διόρθωσης δεν αφαιρούνται ποτέ.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Χρήση γλώσσας συστήματος</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Χρήση τοπικών ρυθμίσεων συστήματος</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Χρήση του επιλεγμένου προφίλ για αυτόν τον εξοπλισμό.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Χρήση χωρίς εικονικό πρόγραμμα οδήγησης ήχου: επιλέξτε μια ελεύθερη έξοδο χωρίς τίποτα συνδεδεμένο, ρυθμισμένη στα 48 kHz. Ό,τι συνδεθεί σε αυτήν θα αναπαράγει και τον μη επεξεργασμένο ήχο.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Σχετική απόκριση συχνότητας που εισήγαγε ο χρήστης· πριν από τη χρήση δηλώστε τον προσανατολισμό / σειριακό αριθμό του μικροφώνου ή τις συνθήκες μέτρησης του ηχείου.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Προφίλ που δημιούργησε ο χρήστης</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>Το VB-CABLE είναι καταχωρισμένο ως πρόγραμμα οδήγησης, αλλά δεν έχει διαθέσιμα τελικά σημεία ήχου. Το πρόγραμμα εγκατάστασης προσφέρει επιδιόρθωση: αφαιρέστε το πρόγραμμα οδήγησης, επανεκκινήστε, εγκαταστήστε το ξανά και επανεκκινήστε πάλι.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>Το VB-CABLE είναι ήδη εγκατεστημένο. Αν μόλις εγκαταστάθηκε ή ενημερώθηκε, επανεκκινήστε τα Windows πριν χρησιμοποιήσετε τον ισοσταθμιστή ή τις ρυθμίσεις του VB-CABLE. Διαφορετικά, επιλέξτε τα ηχεία σας στο SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>Το VB-CABLE υπάρχει ήδη και θα επαναχρησιμοποιηθεί. Το SoundCurrent επαναφέρει τη συνηθισμένη έξοδο όταν απενεργοποιείται ή όταν χρησιμοποιείτε το %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>Το VB-CABLE δεν είναι εγκατεστημένο. Ανοίξτε το "%1" και επανεκκινήστε τα Windows πριν ανοίξετε τις ρυθμίσεις του καλωδίου.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>Το VB-CABLE δεν υπάρχει. Επανεκκινήστε τα Windows αν σας ζητήθηκε και δοκιμάστε ξανά τη ρύθμιση ήχου.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>Το VB-CABLE εξακολουθεί να υπάρχει. Αν η αφαίρεση ζήτησε επανεκκίνηση, επανεκκινήστε τα Windows και δοκιμάστε ξανά την απεγκατάσταση του SoundCurrent· διαφορετικά, ολοκληρώστε το Remove Driver στο επίσημο πρόγραμμα εγκατάστασης.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Το άθροισμα ελέγχου του πακέτου VB-CABLE δεν συμφωνεί. Επιδιορθώστε την εγκατάσταση.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Η αφαίρεση του VB-CABLE δεν ολοκληρώθηκε. Αυτή η εφαρμογή διατηρήθηκε ώστε να μπορείτε να δοκιμάσετε ξανά.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>Το VB-CABLE δρομολογεί την αναπαραγωγή μέσω της εφαρμογής. Επιλέξτε ηχεία μέσα στο SoundCurrent. Το VB-CABLE είναι λογισμικό της VB-Audio που υποστηρίζεται από δωρεές: https://vb-cable.com — οι δωρεές είναι ευπρόσδεκτες.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Ρυθμίσεις VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Δεν ήταν δυνατό να ανοίξουν οι ρυθμίσεις του VB-CABLE. Επανεκκινήστε τα Windows αν το πρόγραμμα οδήγησης μόλις εγκαταστάθηκε ή ενημερώθηκε και δοκιμάστε ξανά.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Η ρύθμιση του VB-CABLE ολοκληρώθηκε. Επανεκκινήστε τώρα τα Windows πριν χρησιμοποιήσετε τον ισοσταθμιστή ή τις ρυθμίσεις του VB-CABLE. Οι προηγούμενες προεπιλεγμένες συσκευές ήχου διατηρήθηκαν όπου ήταν ακόμη διαθέσιμες.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Η εγκατάσταση του VB-CABLE απαιτεί επανεκκίνηση των Windows. Επανεκκινήστε πριν χρησιμοποιήσετε τον ισοσταθμιστή ή ανοίξετε τις ρυθμίσεις του VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Η ρύθμιση του VB-CABLE ακυρώθηκε ή δεν ολοκληρώθηκε (κωδικός %1). Το SoundCurrent παραμένει εγκατεστημένο για νέα προσπάθεια.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>Το VB-CABLE εξακολουθεί να μην έχει διαθέσιμες συσκευές αναπαραγωγής ή εγγραφής. Ολοκληρώστε το Remove Driver στο επίσημο πρόγραμμα εγκατάστασης, επανεκκινήστε τα Windows και ανοίξτε ξανά το %1 για επανεγκατάσταση του προγράμματος οδήγησης. Τα CABLE Input και CABLE Output πρέπει να είναι ενεργοποιημένα στις ρυθμίσεις ήχου των Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Η ρύθμιση έντασης του VB-CABLE δεν ολοκληρώθηκε (κωδικός %1). Το SoundCurrent παραμένει εγκατεστημένο. Ανοίξτε τη ρύθμιση προγράμματος οδήγησης ήχου με έγκριση διαχειριστή και επανεκκινήστε τα Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>Το VB-CABLE διατηρήθηκε επειδή είναι εγκατεστημένη η άλλη εφαρμογή SoundCurrent. Αφαιρέστε το μαζί με την τελευταία εφαρμογή αν δεν το χρειάζεται άλλο λογισμικό.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Διανυσματοσκόπιο</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Προβολή</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Βιόλα</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Βιολί</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Η εικονική έξοδος απαιτεί υποστηριζόμενη διάταξη καναλιών 48 kHz κινητής υποδιαστολής</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Έμφαση φωνής</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Φωνή</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Ήχος WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>Η έξοδος WAVE υπερβαίνει το δηλωμένο μήκος της</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Αναμονή μικροφώνου.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Ζεστό</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Ζεστή αίθουσα</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Ζεστασιά</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Κυματομορφή</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Πού στέλνουν τα Windows τον ήχο για επεξεργασία: SoundCurrent Audio ή άλλο εικονικό πρόγραμμα οδήγησης ήχου. Πρέπει να χρησιμοποιεί 48 kHz και κρύβεται από τη λίστα εξόδων όσο είναι επιλεγμένο.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Λευκός θόρυβος</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Ολόκληρο το σύστημα ακρόασης</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Πλάτος</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>Το COM για τον ήχο των Windows δεν είναι διαθέσιμο</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Τα Windows δεν μπόρεσαν να επαληθεύσουν την υπογραφή του εκτελέσιμου αρχείου VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Τα Windows έχουν καταχώριση προγράμματος οδήγησης VB-CABLE, αλλά δεν υπάρχουν διαθέσιμα τελικά σημεία του καλωδίου. Ελέγξτε πρώτα ότι τα CABLE Input και CABLE Output είναι ενεργοποιημένα στις ρυθμίσεις ήχου των Windows. Για επανεγκατάσταση: κάντε κλικ στο Remove Driver στο επίσημο πρόγραμμα εγκατάστασης που ανοίγει στη συνέχεια, επανεκκινήστε τα Windows, έπειτα ανοίξτε ξανά το %1 μέσα στην εφαρμογή και κάντε κλικ στο Install Driver. Επανεκκινήστε ακόμη μία φορά πριν αναπαραγάγετε ήχο μέσω του SoundCurrent. Η αφαίρεση αυτού του κοινόχρηστου καλωδίου επηρεάζει άλλες εφαρμογές που το χρησιμοποιούν.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Τα Windows έχουν καταχώριση προγράμματος οδήγησης VB-CABLE, αλλά το τελικό σημείο αναπαραγωγής ή εγγραφής δεν είναι διαθέσιμο. Αν έχετε ήδη επανεκκινήσει, ανοίξτε το %1 για επιδιόρθωση. Ενεργοποιήστε τα CABLE Input και CABLE Output στις ρυθμίσεις ήχου των Windows αν είναι απενεργοποιημένα.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Τα Windows θα ζητήσουν έγκριση διαχειριστή για τον υπογεγραμμένο διαχειριστή προγραμμάτων οδήγησης. Το πρόγραμμα εγκατάστασης θα σας ενημερώσει αν απαιτείται επανεκκίνηση.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Κρασί</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Εγγραφή στην προσωρινή μνήμη ηχείων</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Εγγραφή δοκιμαστικού ήχου για αναπαραγωγή</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Λανθασμένος αριθμός πεδίων που χωρίζονται με άνω και κάτω τελεία</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Ναι</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Ναι σε όλα</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Το μηδέν απενεργοποιεί κάθε εφέ. Αυτά τα εφέ ακρόασης εφαρμόζονται στην αναπαραγωγή ηχείων, όχι στη διόρθωση μικροφώνου.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>προσθήκη 0-30 δευτερολέπτων για την απόδοση της ουράς των εφέ</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>παράκαμψη EQ, εφέ, απολαβών και σίγασης</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>απενεργοποίηση της αυτόματης εφεδρείας στάθμης EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>ρητή απολαβή πίνακα· οποιαδήποτε διαδρομή καταργεί τις προεπιλεγμένες διαδρομές</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>γλώσσα διεπαφής· οι μη υποστηριζόμενοι κωδικοί χρησιμοποιούν αγγλικά</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>προαιρετικό υψιπερατό φίλτρο καναλιού</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>προαιρετικό χαμηλοπερατό φίλτρο καναλιού (π.χ. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>ρύθμιση στάθμης καναλιού εξόδου, από -60 έως +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>συνολική απολαβή μετά την επεξεργασία, από -84 έως +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ τύπου καμπάνας για ένα κανάλι εξόδου· επαναλάβετε αν χρειάζεται</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>ποσοστό επεξεργασμένου σήματος 0-1 (ενεργοποιεί την καθυστέρηση)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>ποσοστό επεξεργασμένου σήματος 0-1 (ενεργοποιεί την αντήχηση)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>