<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="fr" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (sélection actuelle)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (modèle original ; pas SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (sélection rétablie)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [personnalisé]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> et </translation>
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
      <translation> · aucun microphone USB détecté</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · stéréo</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

Détails techniques :
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Dossier introuvable.
Veuillez vérifier que le nom du dossier est correct.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Fichier introuvable.
Veuillez vérifier que le nom du fichier est correct.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
L’application reste ouverte ; vos réglages ont été conservés.</translation>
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
Importer dans votre bibliothèque ?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz : mesure %2%3 dB ; proposition %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz : signal %2, bruit de fond %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz : niveau trop faible pour mesurer</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>Le fichier %1 existe déjà
Voulez-vous l'écraser ?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 déconnecté. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Échec de %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 est déjà en cours d’exécution ou son verrou d’instance est indisponible</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 est en cours d’exécution. Quittez-le avant d’utiliser SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>La configuration de %1 n’a pas abouti. %2 est bien installé. Utilisez %3 dans le menu Démarrer pour réessayer ; consultez les détails de l’installation pour connaître la raison.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>La configuration de %1 n’a pas abouti. Réessayez via le raccourci du menu Démarrer.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>"%1" est protégé en écriture.
Voulez-vous quand même le supprimer ?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 secondes (par défaut : 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (par défaut : .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (par défaut : .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (par défaut : 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 canaux de sortie (par défaut : nombre de canaux d’entrée)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 canaux</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Un composant ne peut pas être soustrait deux fois ni de lui-même.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Une réponse mesurée de la chaîne est requise ; les filtres correcteurs ne peuvent pas être soustraits.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Une réponse mesurée du composant est requise ; les filtres correcteurs ne peuvent pas être soustraits.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Un dossier privé d’exécution utilisateur est requis</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Abandonner</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Couleur d’accentuation</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Acoustique</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Actif / passif / inconnu</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Ajouter un profil JSON à la bibliothèque enregistrée.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Ajouter un filtre</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Ajouter un point</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Réglez le niveau de sortie entre -60 et +12 dB après l’égalisation. Un gain élevé peut provoquer un écrêtage.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Ajustez cette bande autour du profil de voix naturelle</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Égaliseur réglable pour tout le système avec PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Avancé</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Réglages avancés des améliorations sonores</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Aération</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Toutes les marques</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Tous les équipements</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Toutes les gammes</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Tous les fichiers (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Tous les fabricants</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Tous les types d’enceintes</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Tous les sous-types</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Autoriser une sortie réelle comme source de lecture</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Supprimer aussi VB-CABLE (utilise son outil de suppression officiel ; redémarrage nécessaire)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Ambre</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Détails de l’amplificateur</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Amplificateur</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Amplificateur / ampli-tuner</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profil du modèle d’amplificateur</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Détails du profil d’amplificateur</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Les profils d’amplificateur nécessitent des mesures électriques avec une charge d’enceinte, un signal d’entrée et des réglages de tonalité connus. Importez un fichier de correction mesuré ; aucune courbe d’amplificateur n’est déduite des caractéristiques commerciales.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitude</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Une mise à jour de l’application a été installée. Quittez puis relancez l’application pour la charger ; fermer cette fenêtre laisse l’ancienne version en cours d’exécution.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analyse &amp;&amp; étalonnage</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Fréquence d’échantillonnage d’analyse</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Une autre sortie virtuelle SoundCurrent Studio est déjà active</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Une autre application SoundCurrent ou un programme de configuration du pilote audio est en cours d’exécution. Quittez-le avant d’ouvrir cette application.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Un autre égaliseur SoundCurrent est en cours d’exécution. Quittez EQ ou Studio avant d’ouvrir l’autre application.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Un autre filtre de microphone SoundCurrent est actif</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Un autre chemin d’égalisation est présent : %1. Quittez l’application correspondante avant d’utiliser SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Apparence</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Mélangeur d’applications</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Les flux d’applications ne sont pas disponibles. Le service de compatibilité PulseAudio de PipeWire et pactl sont requis.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Flux d’applications sur le périphérique de sortie actuel. Ces commandes modifient les volumes par application du système d’exploitation.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Mise à jour de l’application</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Mises à jour de l’application</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Appliqué</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Appliquer</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Appliquer la correction de l’amplificateur ?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Appliquer les modifications</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Appliquez uniquement si ces conditions correspondent à votre système.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Appliquer le profil</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Appliquer les réglages</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Appliquer l’égalisation proposée</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Êtes-vous sûr de vouloir supprimer "%1" ?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Les flèches ajustent le point sélectionné ; Suppr le retire.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Le pont audio n’a pas démarré</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Mise en mémoire tampon audio</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Configuration du pilote audio</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>La configuration du pilote audio est terminée. Redémarrez Windows avant d’utiliser SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>La configuration du pilote audio n’a pas abouti : %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Erreur audio : %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Assistant de récupération audio</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>L’assistant de restauration du routage audio n’a pas pu démarrer. Réparez ou réinstallez SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Configuration audio</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>La configuration audio n’a pas pu se terminer</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>La configuration audio a échoué. Si VB-CABLE vient d’être installé, redémarrez Windows, puis réessayez.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Le programme de configuration audio est introuvable. Réparez ou réinstallez SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>La configuration audio est en cours. Le traitement est suspendu ; l’application reste ouverte.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Marge automatique : %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automatique</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automatique (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automatique (suivre les appareils connectés)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automatique (suivre les microphones connectés)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Marge d’égalisation automatique</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Routage audio automatique indisponible</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Plage automatique</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Corrige automatiquement le son d’un microphone connecté ; cliquez pour désactiver son égalisation</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Moyenne</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Spectre moyenné</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Précédent</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Couleur d'arrière-plan</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Balance</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Position de la balance</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Équilibré</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Gain de la bande %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Bandes</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Les barres à côté des curseurs indiquent les niveaux estimés après égalisation. Le texte rouge des crêtes signale un risque d’écrêtage.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Renforcement des basses</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Atténuation des basses</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Renforcement des basses</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Le renforcement des basses ajoute du poids dans les graves ; la présence ajoute du détail dans les fréquences hautes ; la largeur stéréo élargit l’image stéréo ; la réverbération de pièce ajoute des réflexions de pièce ; la compression égalise les niveaux et remonte les passages plus faibles sous un plafond de crête. Ces effets peuvent augmenter le niveau de sortie.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Fréquence des basses</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Guitare basse</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Noir</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Bleu</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Enceinte de bibliothèque</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Résonance de caisse</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Marque</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>La marque, la gamme et le modèle sont obligatoires (120 caractères maximum chacun).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Brillant</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Marron</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Bruit brun</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Parcourir tous les profils d’équipement / éditeur</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Bordeaux</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Désactiver le traitement Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Le paquet du câble dépasse la capacité de son tampon de capture</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Le point de terminaison d’enregistrement du câble virtuel ne prend pas en charge l’audio stéréo flottant à 48 kHz en mode partagé</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Signal de test d’étalonnage</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Niveau du signal d’étalonnage</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>L’étalonnage fonctionne avec les vues graphiques. Choisissez une vue autre que l’accordeur.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Annuler</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Annuler le rendu</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Impossible d’obtenir le verrou de session partagé de SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Impossible de connecter les flux PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Impossible de créer la boucle PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Impossible de créer les flux PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Impossible de créer le dossier des profils d’amplificateur.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Impossible de créer le fichier WAVE de sortie</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Impossible de créer le dossier temporaire de sortie</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Impossible de créer le dossier des profils.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Impossible de créer le verrou de session partagé de SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Impossible de créer le dossier des paramètres utilisateur</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Impossible de terminer l’inspection des égaliseurs actifs ; SoundCurrent n’activera pas le traitement.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Impossible de terminer l’enregistrement du profil d’amplificateur.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Impossible de terminer l’enregistrement de la bibliothèque de profils.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Impossible de terminer l’enregistrement de la configuration.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Impossible d’inspecter les égaliseurs actifs ; SoundCurrent n’activera pas le traitement.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Impossible d’ouvrir le fichier WAVE d’entrée</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Impossible de protéger le dossier temporaire de sortie</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Impossible de publier la sortie : %1 ; choisissez un nouveau nom sur un système de fichiers prenant en charge les liens physiques</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Impossible de lire la bibliothèque de profils.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Impossible de lire le profil, ou le fichier dépasse 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Impossible de lire la réponse, ou le fichier dépasse 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Impossible d’enregistrer le profil d’amplificateur.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Impossible d’enregistrer la bibliothèque de profils.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Impossible d’enregistrer le profil.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Impossible d’enregistrer la configuration</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Impossible de se positionner sur les données audio WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Impossible de démarrer la mesure : %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Octets enregistrés : %1, octets de bruit : %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Capturer la référence</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Violoncelle</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Centre</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Centre</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Enceinte centrale</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Changer le périphérique audio par défaut</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Affichage la vue sous forme détaillée</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Affiche la vue sous forme de liste</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Les modifications s’appliquent immédiatement</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Les modifications s'appliquent immédiatement. Sombre est l'apparence d'origine de SoundCurrent. Suivre le système alterne entre Sombre et Clair selon le réglage du système et utilise Contraste élevé lorsqu'il est activé. Toute couleur d'accentuation convient à tout thème et est ajustée si nécessaire pour que le texte reste lisible.</translation>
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
      <translation>Le nombre de configurations de canaux ne correspond pas au moteur</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Gain du canal par pas de 0,5 dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Les indices de canal commencent à 1 et doivent désigner des canaux existants</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Les indices de canal commencent à 1. Les fichiers de sortie existants ne sont jamais écrasés.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Indicateurs de niveau des canaux</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Mélangeur de canaux</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Canaux</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Canaux et routage</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Rechercher des mises à jour</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Vérification à %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Recherche des mises à jour publiées…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Vérifie les versions publiées et les programmes d’installation téléchargés. Aucune mise à jour n’est installée automatiquement.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Choisir</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Choisissez un nom différent de ceux des préréglages intégrés.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Choisissez une source de lecture</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Choisissez une seule action de configuration audio.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Choisir le dossier des mises à jour…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Chromatique</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Le bloc dépasse les limites RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Enceinte de cinéma</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Clarté</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Classique</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Voix claire</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Effacer les corrections d’équipement importées</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Cliquez pour activer ou désactiver l’égaliseur</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Risque d’écrêtage · crête estimée : %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Fermer</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Fermer la fenêtre en conservant la correction appliquée.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Enceinte colonne de sonorisation</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Réponse combinée des enceintes, de l’amplificateur, du microphone et de la pièce ; ce n’est pas une mesure isolée d’un équipement. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Compression</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Attaque du compresseur</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Taux du compresseur</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Relâchement du compresseur</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Seuil du compresseur</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Conditions</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Connectez une sortie audio et un microphone avant de mesurer.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Connecter votre audio</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Enceinte à largeur de faisceau constante</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Copier</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Égaliseur de correction</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Filtres de correction :</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Profil de correction (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Impossible d’allouer la mémoire d’état des effets</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Impossible de fermer le fichier WAVE de sortie</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Impossible de créer un dossier de test privé</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Impossible de créer le dossier de configuration du microphone</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Impossible de créer le dossier des préréglages.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Impossible de créer le balayage de fréquence à faible niveau</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Impossible de créer le signal de test</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Impossible de créer le socket local d’activation de %1 : %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Impossible de supprimer le dossier.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Impossible de terminer l’enregistrement du préréglage.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Impossible de vider le tampon de sortie WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Impossible d’initialiser COM pour l’audio Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Impossible d’ouvrir le fichier audio de test</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Impossible de lire le signal de test à faible niveau</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Impossible de lire le signal de test sur la sortie sélectionnée</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Impossible de lire le volume de sortie</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Impossible d’exécuter %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Impossible d’enregistrer le préréglage.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Impossible de démarrer la configuration audio : %1. L’application reste ouverte.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Impossible de démarrer la capture du microphone</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Impossible de démarrer le filtre du microphone</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Impossible de démarrer la protection du volume de sortie</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Impossible de démarrer la surveillance de lecture</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Impossible de démarrer la mesure.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Impossible de mettre à jour les réglages de démarrage.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Impossible d’écrire les données audio WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Impossible d’écrire l’en-tête WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Impossible d’écrire le balayage de fréquence</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Impossible d’écrire la configuration du microphone</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Impossible d’écrire le signal de test</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Compter les périphériques audio</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Crée un nouveau dossier</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Créer un nouveau profil de correction.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Créer un profil de microphone</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Créer un nouveau dossier</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Créer un profil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Égalisation actuelle conservée.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Personnalisé</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Couleur d’accentuation personnalisée, au format #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Arrière-plan personnalisé</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Couleur d'arrière-plan personnalisée, au format #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Couleur personnalisée</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Copie personnalisée de %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Couper</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Amortissement</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dance</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Sombre</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Dernière modification</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Décroissance</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Basses profondes</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Retard / écho</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Les paramètres de délai sont hors de la plage prise en charge</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Temps de retard</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Proportion de signal retardé</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Proportion de signal retardé en pourcentage</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Signal retardé · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Supprimer</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Supprimer ce profil personnalisé enregistré.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Denim</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Les métadonnées de dérivation dépassent 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Les métadonnées de dérivation exigent un profil estimé.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Vue détaillée</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Dossiers</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Dossier :</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Désactiver l’accès au microphone</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Abandonner les modifications</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Limite supérieure d’affichage</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Sensibilité d’affichage</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Faire un don</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Double-cliquez sur un emplacement vide du graphique pour y ajouter une bande.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Téléchargement de la mise à jour %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Téléchargement de la mise à jour %1… %2 %</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Télécharge le programme d'installation depuis la version GitHub de cette application, vérifie la signature de la version et les sommes SHA-256, puis demande avant d'installer.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Faites glisser les points de la courbe ou réglez la bande sélectionnée ci-dessous.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Déplacez les points pour dessiner la correction. Double-cliquez pour ajouter un point.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Vider le tampon de lecture de test</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Les corrections dessinées sont des réglages d’écoute, pas des mesures du matériel.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Lecteur</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>La configuration du pilote a échoué (code %1). Aucun paramètre de sécurité Windows n’a été modifié.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Sans effet</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Connexion audio Studio en double</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Crépuscule</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Écho et espace</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Modifier / enregistrer une copie</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Modifier une copie sans changer l’original.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Préréglage d’effets</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Durée résiduelle des effets</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Effets</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Les effets dépassent le budget mémoire d’état de 128 MiB de l’aperçu</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Électronique</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Améliorations sonores hors des plages prises en charge</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Énumérer les appareils audio</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Énumérer les périphériques</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Égaliseur</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Pages d’égalisation et de configuration</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Conflit entre égaliseurs</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Courbe d’égalisation. Sélectionnez un point ou faites-le glisser pour régler la fréquence et le gain.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>L’égaliseur est désactivé. Windows a sélectionné directement la sortie physique.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>L’égaliseur est désactivé. Le son utilise sa sortie habituelle.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>L’égaliseur fonctionne toujours. Utilisez l’icône de notification pour le rouvrir ou le quitter.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Égaliseur désactivé</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Égaliseur activé</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Activer ou désactiver l’égaliseur</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Marque de l’équipement</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Gamme de l’équipement</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Le type d’équipement doit être enceinte, microphone ou amplificateur.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Profil d’équipement (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Éditeur de profils d’équipement</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Profils d’équipement (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Profils d’équipement par marque, gamme et modèle</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Profils d’équipement — marque / gamme / modèle</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Ressource d’équipement introuvable.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Sous-type d’équipement</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Type d’équipement</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Expresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Estimer un profil</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Niveau de sortie estimé près de la bande %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Sortie estimée près de %1 : %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Crête de sortie estimée et risque d’écrêtage</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Niveau global de sortie estimé</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Crête globale de sortie estimée : %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Crête estimée : %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Crête estimée : égaliseur désactivé</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Crête estimée : en attente d’audio</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Niveau estimé après égalisation près de cette fréquence</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Crête de sortie estimée après égalisation, avec gain de sortie et balance</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Profil estimé</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Le schéma 4 exige le statut de profil estimé.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Les profils estimés exigent des métadonnées de dérivation.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Les profils estimés exigent une méthode et des limites.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>La réponse estimée dépasse la plage prise en charge.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Nombre excessif de blocs RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Quitter SoundCurrent Studio et rétablir le son normal</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Langue de test avec texte étendu</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Expansion / compression</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Un profil d’équipement JSON est attendu. Importez un texte de réponse avec le bouton d’importation de réponse.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Chaque ligne de données doit contenir la fréquence en Hz et la réponse mesurée relative en dB.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Exporter</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Exporter en JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Exporter le profil</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Exporter le profil sélectionné dans un fichier JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Taille FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Bruits de pas en jeu FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Gamme</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Réinjection</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Fichier</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Nom de fichier :</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Fichiers</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Fichiers de type :</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Facteur Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Type de filtre</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Les valeurs des filtres doivent être numériques.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Les filtres dépassent les limites de fréquence, de gain ou de Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Chercher dans le dossier</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Réponse plate</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Enceinte colonne</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Dossier</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Suivre le système</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Forêt</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Suivant</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Trames : %1 · FFT : %2 ms · Résolution : %3 · Fenêtre : %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Figer l’affichage</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Fréquence</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Fréquence en Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Échelle de fréquence</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Améliorations avant gauche/droite (mono pris en charge) ; les autres canaux conservent leurs propres effets Studio. Une valeur nulle désactive chaque amélioration.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Avant gauche</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Avant droite</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Gain</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Gain / polarité</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Gain en dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Jeux</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Aller à l'élément précédent</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Va à l'élément suivant</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Va au dossier parent</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Or</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Graphite</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Gris</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Vert</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Grille</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Guitare</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Casque</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Bruyère</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Aide</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Masquer les réglages avancés</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Contraste élevé</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Passe-haut</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Plateau d’aigus</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Filtre en plateau aigu</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Durée de l’historique</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Nombre de décibels affichés sous le haut du graphique. Augmentez-le pour voir le bruit de fond. Ctrl+molette sur le graphique le modifie aussi.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Je comprends que les effets inconnus de la pièce, du microphone, des vêtements et du placement restent inclus dans cette estimation.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Glace</translation>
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
      <translation>Importer un fichier JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Importer, créer et modifier des profils d’équipement</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importer un profil d’équipement</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importer une correction d’amplificateur mesurée</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importer un profil mesuré</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Importer le profil ?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importer une réponse mesurée relative</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importer un texte de réponse</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>%1 importé ; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Enceinte encastrable murale</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Inclure les préversions</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Sortie WAVE incomplète</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Initialiser la capture audio</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Initialiser l’enregistrement du microphone</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Initialiser la sortie des enceintes</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Initialiser la lecture de test</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Fichier WAVE d’entrée</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Canal d’entrée</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Gain d’entrée</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>L’entrée contient plus de canaux que la configuration Studio ; choisissez une configuration correspondante ou plus grande</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Le fichier d’entrée est trop court pour RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Entrée : PCM16/24/32 ou float32 RIFF/WAVE. Sortie : float32 au format WAVE extensible.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Installez SoundCurrent Audio via la configuration du pilote audio, puis rouvrez l’application pour activer le routage du microphone.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Installer VB-CABLE s’il est absent (autorisation administrateur)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Installez les nouveaux paquets par-dessus cette version, sans désinstallation préalable. Les préréglages et les profils sont conservés. Enregistrez votre travail, quittez l’application (fermer la fenêtre la laisse active), installez la mise à jour, puis relancez-la.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Installez ou mettez à jour %1. Il n’est pas nécessaire de désinstaller une ancienne version. Vos paramètres, préréglages et profils d’équipement seront conservés.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Installer ou mettre à jour le pilote SoundCurrent Audio partagé</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Installer la mise à jour</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Version installée : %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrument</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Langue de l’interface</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Bande d’égalisation non valide</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Taille RIFF invalide</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Nombre de canaux Studio invalide</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Nom de canal Studio ou liste de filtres invalide</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Nombre de canaux du profil Studio invalide</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Connexion audio Studio invalide</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Matrice de routage Studio non valide</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Réglages Studio non valides</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Alignement des trames ou débit en octets WAVE invalide</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Tampon de lecture WAVE invalide</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Réglages d’analyse non valides. La fenêtre FFT doit être de 250 ms au maximum et les fréquences doivent rester dans la bande audio capturée.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Routage audio invalide : la capture en boucle nécessite une source de lecture distincte</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Processus demandeur de configuration audio non valide.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Audio de calibration non valide</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Gain de canal non valide ou trop de bandes d’égalisation</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Nombre de paramètres d’amélioration sonore invalide</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Type de données d’un paramètre d’amélioration sonore invalide</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Paramètres d’amélioration du son non valides</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Réglages de l’égaliseur non valides</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Sous-type d’équipement ou type d’alimentation invalide</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Type d’équipement estimé non valide.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Statut de profil estimé non valide.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Type de filtre invalide</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Filtre invalide.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Argument numérique fini invalide</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Format WAVE à virgule flottante invalide</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Gain d’entrée non valide</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Profil d’amplificateur mesuré invalide. Le modèle, une source de mesure HTTPS, les conditions et 1 à 16 filtres PK/LS/HS dans les limites sont requis. Consultez le format de profil dans le README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Réglage du microphone non valide</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Réponse mesurée invalide ou non ordonnée.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Données de réponse invalides ou non ordonnées.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Format WAVE de sortie invalide</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Masque des canaux de haut-parleurs de sortie invalide</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Tampon de traitement non valide</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Bibliothèque de profils invalide.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Réponse de pactl invalide</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Point de réponse invalide.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Indices de canaux ou coefficient de mixage invalides</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Valeur numérique de connexion audio invalide</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Tampon de routage non valide</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Matrice de routage non valide</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Nombre de filtres de correction d’enceinte invalide</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Type de filtre d’enceinte invalide</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Identité d’enceinte invalide</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Format de mixage des enceintes non valide</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Nombre de bits valides incorrect</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Conserver l’égalisation actuelle</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>La source de lecture précédente a été conservée.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Réponses connues des composants</translation>
    </message>
    <message>
      <source>L</source>
      <translation>G</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Langue et paramètres régionaux</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Grande salle</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lavande</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Configuration des canaux</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Gauche</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Balance gauche/droite</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Intervalle d’actualisation des indicateurs de niveau</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Actualisation des niveaux</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>La bibliothèque dépasse 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Clair</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limiteur</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Linéaire</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Gain linéaire du chemin audio (négatif = inversion)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Lister les périphériques audio</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Liste des emplacements et des favoris</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Vue en liste</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Préréglage d’écoute</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>En direct</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>La disposition active diffère de la disposition préparée</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Charger un préréglage</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Verrouiller l’égaliseur</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Verrouiller les réglages de l’égaliseur</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logarithmique</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Voir dans :</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Correction physiologique</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Passe-bas</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Plateau de basses</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Filtre en plateau grave</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Gain de compensation</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Gérer les profils</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandoline</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Fabricant</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Fréquence maximale</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>La limite de 32 profils d’amplificateur est atteinte.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Largeur stéréo maximale</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Mesurer</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Mesurez avec un microphone comment vos enceintes et la pièce modifient le son, puis prévisualisez les corrections d’égaliseur de lecture suggérées.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Mesurer la réponse des enceintes, de la pièce et du microphone</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Chaîne mesurée</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Position d’écoute mesurée</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>La correction mesurée du modèle s’ajoute à votre égalisation d’écoute. Vous pouvez encore renforcer les basses ou ajuster chaque bande. Les limites de gain sont prudentes ; les effets de la pièce et de l’amplificateur nécessitent une mesure du système complet.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Réponse mesurée</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Réponse mesurée, si elle est fournie. L’échelle verticale est en dB relatifs.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Les réponses mesurées doivent se chevaucher sur au moins deux octaves.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Les conditions de mesure sont obligatoires.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Conditions de mesure : %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Les données de mesure étaient incomplètes.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>La mesure a échoué. Essayez un niveau de test plus élevé ou rapprochez le microphone.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Échec de la mesure : %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Mesure arrêtée.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Mesure : %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Les indicateurs affichent la lecture en cours</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Gain du micro</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Microphone</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Réglage du microphone : %1</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>L’égalisation du microphone est désactivée.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>L’accès au microphone est désactivé.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Le pont audio du microphone n’a pas démarré</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>La capture du microphone s’est arrêtée pendant la lecture</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>La capture du microphone s’est arrêtée pendant le test</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Erreur du microphone : %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Le filtre du microphone n’est pas apparu</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Le filtre du microphone a disparu</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Réglage du gain du microphone</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Appareil d’entrée du microphone</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Le traitement de l’enregistrement du microphone ne suit plus</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>L’enregistrement du microphone est écrêté. Réduisez son gain ou son amplification et recommencez la mesure.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Réponse du microphone</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Chemin audio du microphone</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Délai dépassé lors du démarrage du microphone</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Minuit</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Fréquence minimale</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Menthe</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Octet de remplissage RIFF manquant</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Valeur d’option manquante</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Données audio WAVE manquantes ou incomplètes</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Métadonnées de format WAVE manquantes, dupliquées ou trop volumineuses</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Mélange</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mixeur</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>Modèle</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>Mono</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>Mousse</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Déplacez vers la droite pour élargir le réglage.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Déplacez vers G ou D pour réduire le canal opposé ; au centre, les deux canaux gardent leur plein niveau</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Films</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Les multiples blocs de données WAVE ne sont pas pris en charge</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Mode musical</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Couper le son</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Mon matériel</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Nom</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>Égalisation naturelle du micro</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Égalisation naturelle du micro activée · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Activer ou désactiver l’égalisation naturelle du microphone</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Bleu marine</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Nouveau dossier</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Nouveau profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Nouveau fichier WAVE de rendu</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Écoute nocturne</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Non</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Aucun flux audio d’application actif.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Aucune route audio trouvée</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Aucune correction d’équipement importée n’est sélectionnée.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Aucune correction d’amplificateur mesurée n’est sélectionnée. Les plages de fréquences indiquées dans les caractéristiques commerciales ne suffisent pas à calculer une courbe de correction.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Aucun microphone connecté.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Aucune correction de modèle sélectionnée. Votre égalisation d’écoute fonctionne normalement.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Aucune version publiée plus récente n’a été trouvée. Les programmes d’installation téléchargés sont également vérifiés.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Aucun appareil de sortie n’est disponible.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Aucun appareil de sortie n’est connecté.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Aucune source de lecture n'était choisie ; %1 est donc utilisé. Vous pouvez la changer sous Source de lecture.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Non à tout</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Aucune — utiliser ma propre égalisation</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Données de référence à large bande insuffisantes.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Grille des notes</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>En cours de lecture : %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Format des nombres et des dates</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Nombre de bandes de l’égaliseur</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Océan</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Octave</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Hors ligne</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Rendu WAVE hors ligne</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Modification hors ligne — conserver la lecture actuelle</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Édition hors ligne. La lecture actuelle conserve sa dernière configuration Studio en direct.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Le rendu hors ligne et les tests silencieux des indicateurs prennent en charge tous les canaux.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Enceinte omnidirectionnelle</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Activé · Lecture sur %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Seul WAVE en PCM16/24/32 ou float32 est pris en charge</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Seul RIFF/WAVE en ordre petit-boutiste est pris en charge</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Une seule application SoundCurrent démarre à l’ouverture de session. Activer cette option remplace le réglage de démarrage de l’autre application. Elle démarre en arrière-plan si une icône de notification est disponible.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Ouvrir</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Ouvrir une configuration Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Ouvre le panneau de contrôle VB-Audio pour régler la latence du câble et la fréquence d’échantillonnage interne. Modifier ces réglages pendant la lecture peut interrompre le son.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Ouvrir le panneau de contrôle VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Ouvrir une configuration complète enregistrée (.scall) pour Studio et EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Tout ouvrir</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Ouvrir le flux audio</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Ouvrir le flux de capture du câble</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Ouvrir le périphérique d’enregistrement du câble</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Ouvrir le périphérique</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Ouvrir le contrôle du volume du périphérique</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Ouvrir l’interface de lecture du microphone</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Ouvrir les téléchargements de versions</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Ouvrir le périphérique des enceintes</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Ouvrir le flux de sortie des enceintes</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Ouvrir l’interface d’écriture de la lecture de test</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Ouvrir la réponse estimée et sa correction dans l’éditeur. Rien n’est encore enregistré ni appliqué.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Ouvrir le dossier des mises à jour</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Ouverture de l’installation de %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Orange</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Enceinte extérieure</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>La sortie existe déjà ; choisissez un nouveau nom de fichier</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Périphérique de sortie</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>L’appareil de sortie n’est plus disponible</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>La sortie dépasse la limite RIFF/WAVE de 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Gain de sortie</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>La sortie n’a aucun canal de volume</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Sortie, mise en mémoire tampon, apparence, langue, démarrage et mises à jour</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Sortie globale</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Bleu pâle</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Vert pâle</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Palette</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Enceinte à panneau</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Papier</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Dossier parent</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Coller</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Crête</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Crête avant écrêtage : %1 ; échantillons écrêtés : %2 ; échantillons non valides : %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Plafond de crête</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Maintien des crêtes</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Repères de crête</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Filtre en cloche</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Filtre en cloche</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Phosphore</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Piano</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Rose</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Bruit rose</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Les flux PipeWire en direct prennent en charge au maximum 64 canaux ; utilisez le rendu hors ligne pour des configurations plus grandes</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Échec du flux PipeWire</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Lire un signal de test à faible niveau et prévisualiser les corrections proposées pour l’égalisation d’écoute</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Lecture</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Moniteur de lecture</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Source de lecture</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Périphérique source de lecture</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Lecture d’un balayage logarithmique de 20 Hz à 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Lecture d’un bruit brun pendant environ %1 secondes</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Lecture d’un bruit rose pendant environ %1 secondes</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Lecture d’un signal de test à faible niveau. Arrêtez si le son est inconfortable.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Lecture d’un bruit blanc pendant environ %1 secondes</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Branchez votre microphone pour sélectionner un profil de microphone</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Prune</translation>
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
      <translation>Enceinte de sonorisation portable</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Gain de sortie</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Gain de sortie après égalisation</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Le gain de sortie doit être fini et compris entre -84 et +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Valeur du gain de sortie en décibels</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Présence</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Fréquence de présence</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Nom du préréglage :</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Empêcher les modifications des préréglages, des bandes d’égalisation, du gain de sortie et de la balance</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Aperçu</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>L’aperçu est temporaire. Fermer l’éditeur rétablit la correction précédente.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Détails du profil</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Le profil dépasse la limite de 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>La bibliothèque de profils dépasse 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Les métadonnées du profil sont trop longues.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Le profil doit être lisible et sa taille inférieure à 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Les profils sont appliqués dès leur sélection.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Les profils doivent contenir de 1 à 32 filtres de correction.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Sources de mesures publiées : &lt;a href="https://www.spinorama.org/"&gt;Mesures d’enceintes / égalisation&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Étalonnage Dayton par numéro de série&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Étalonnage miniDSP par numéro de série&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Courbes de microphones Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Courbe de réponse AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Mesures d’amplificateurs&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Les profils publiés nécessitent une source de mesure HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Impossible de vérifier les versions publiées. Utilisez « Ouvrir les téléchargements de versions » ; les programmes d’installation téléchargés restent détectés localement.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Réponse publiée et courbes de correction modifiables</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>La mise à jour publiée %1 est disponible. Ouvrez les téléchargements de versions, installez par-dessus cette version puis relancez l’application.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>La mise à jour publiée %1 est disponible. Utilisez Installer la mise à jour pour la télécharger, la vérifier et l'installer.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Basses percutantes</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Violet</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Balayage logarithmique à faible niveau</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Quitter</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Quittez %1 avant de désinstaller l’application.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Quittez %1 avant la mise à jour. Fermer la fenêtre laisse l’application en cours d’exécution. Aucune désinstallation n’est nécessaire.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Quitter SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Quittez toute application SoundCurrent en cours d’exécution avant de modifier le pilote partagé. La désinstallation d’une application conserve le pilote si l’autre l’utilise encore.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Quittez tout égaliseur en cours d’exécution avant l’installation du pilote. Lors de la désinstallation de la dernière application SoundCurrent, son programme de désinstallation propose de supprimer VB-CABLE. D’autres logiciels peuvent aussi avoir besoin du câble. Les câbles A/B supplémentaires ne sont pas inclus.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Quitter l’application</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Quittez les applications SoundCurrent en cours et attendez la fin de la récupération audio avant de modifier le pilote audio partagé.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Avant de modifier VB-CABLE, quittez les éléments suivants : %1.</translation>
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
      <translation>Lire le périphérique audio</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Lire l’identifiant du périphérique audio</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Lire le nom du périphérique audio</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Lire les propriétés du périphérique audio</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Lire l’audio du câble</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Lire l’interface de capture du câble</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Lire la disposition des canaux du câble</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Lire la taille du paquet du câble</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Lire le masque des enceintes du câble</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Lire l’identifiant de la sortie par défaut</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Lire le périphérique de sortie par défaut</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Lire le format de mixage du microphone</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Lire la taille du paquet du microphone</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Lire les échantillons du microphone</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Lire la taille du paquet suivant du câble</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Lire le paquet suivant du microphone</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Lire le niveau de remplissage du tampon de sortie</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Lire le niveau de sortie</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Lire l’état muet de la sortie</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Lire le niveau des enceintes</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Lire le format de mixage des enceintes</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Lire l’état muet des enceintes</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Lire l’interface de sortie des enceintes</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Lire le volume des enceintes</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Lire le niveau de remplissage du tampon de lecture de test</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Lire le format de mixage de la sortie virtuelle</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Arrière gauche</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Arrière droite</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Emplacements récents</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Rouge</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Rétablir</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Rétablir la dernière modification annulée de l’égaliseur</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Rétablir la dernière modification annulée de la page sélectionnée (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Les comparaisons de référence incluent la source sonore, la pièce et le microphone de référence. Elles ne constituent pas une mesure isolée ou certifiée du microphone.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Actualiser les applications</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Actualiser les appareils</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Les mesures relatives incluent la réponse des enceintes, de la pièce et du microphone. Les modifications proposées sont limitées à 3 dB par fréquence mesurée.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Libérer l’audio du câble</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Libérer le paquet du microphone</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Libérer le tampon des enceintes</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Libérer le tampon de lecture de test</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Me prévenir lorsqu’une mise à jour est disponible ou qu’un redémarrage est nécessaire</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Supprimer VB-CABLE ?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Supprimer le point</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Supprimer la sélection</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Supprimer le chemin audio sélectionné</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Supprimer aussi le pilote VB-CABLE partagé ? D’autres utilisateurs, applications d’enregistrement ou outils vocaux peuvent en avoir besoin. Confirmez pour ouvrir le programme de suppression officiel, puis cliquez sur Remove Driver. Refusez pour conserver le câble et désinstaller uniquement SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Renommer</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Effectuer le rendu d’un fichier audio…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Rendu annulé ; aucun fichier de sortie n’a été publié</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Rendu : %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Rendu : canaux %1 -&gt; %2, trames %3 à %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Rendu de %1 canaux. Échantillons écrêtés : %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Rendu en cours…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Réparer l’installation incomplète de VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Réinitialiser</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Réinitialiser la couleur d’accentuation</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Tout réinitialiser</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Réinitialiser tous les paramètres de l’application et quitter ? Les profils d’équipement personnalisés et les fichiers enregistrés seront conservés. Cette action est irréversible.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Réinitialiser tout le routage</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Réinitialiser les améliorations</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Réinitialiser la tonalité du micro</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Rétablir une réponse plate</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Données de réponse (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>La réponse dépasse 4096 points.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Les fréquences de réponse doivent être croissantes, avec des valeurs finies dans les limites.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>La réponse ne contient aucune plage audio utilisable.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Importation de réponse</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>La réponse nécessite de 2 à 4096 points mesurés.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Redémarrez Windows avant d’utiliser VB-CABLE. La configuration audio est terminée, mais le pilote et ses paramètres nécessitent un redémarrage du système.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Redémarrez Windows avant d’utiliser l’égaliseur ou les réglages de VB-CABLE. Les modifications du pilote audio nécessitent un redémarrage du système.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Redémarrer maintenant avec la langue et les formats sélectionnés. Le son s’interrompt brièvement pendant le redémarrage de l’application.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Rétablir les valeurs par défaut</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Rétablir le réglage de l’égaliseur que vous avez annulé (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Rétablir le réglage précédent de l’égaliseur (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Réessayer</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Réverbération</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Amortissement de la réverbération</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Déclin de la réverbération</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Les paramètres de réverbération sont hors de la plage prise en charge</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Proportion de signal réverbéré</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Proportion de signal réverbéré en pourcentage</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Signal réverbéré · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Examiner le profil estimé</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Écho rythmique</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Droite</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Langue de test de droite à gauche</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Réverbération de pièce</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Rose</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Le gain du routage doit être compris entre -120 et +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Chemins audio vers le canal de sortie sélectionné</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Sauge</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Sable</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Enregistrer</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Tout enregistrer</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Enregistrer le préréglage d’égalisation</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Enregistrer la configuration Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Tout enregistrer sous…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Enregistrer sous</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Enregistrer une copie</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Enregistrer l’image</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Enregistrer le profil modifié ?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Enregistrer le préréglage</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Enregistrer le profil</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Enregistrer le profil de réponse du système</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Enregistrez votre travail et quittez l’application en cours d’exécution avant de continuer. Fermer sa fenêtre la laisse fonctionner en arrière-plan.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Préréglage « %1 » enregistré.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Vitesse de défilement</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Rechercher une marque, une gamme, un modèle ou des conditions de mesure</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Deuxième câble virtuel pour l’égalisation du microphone</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Sélectionnez un filtre à modifier ou supprimez des filtres avant d’en ajouter</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Tout sélectionner</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Sélectionner la bande %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Sélectionnez entre une et huit réponses connues de composants.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Sélectionnez cette bande pour modifier la fréquence, le gain et Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>L’appareil audio sélectionné est indisponible</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Bande sélectionnée</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Facteur Q du filtre de la bande sélectionnée</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Fréquence de la bande sélectionnée</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Gain de la bande sélectionnée</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Canal sélectionné</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Filtres d’égalisation du canal sélectionné</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>L’appareil de sortie sélectionné n’est plus disponible</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>La sortie sélectionnée a été débranchée. Passage à la sélection automatique de sortie.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Les enceintes sélectionnées sont déconnectées</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Tonalités séparées à faible niveau</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Régler les enceintes au niveau maximal pour l’EQ</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Régler le niveau de sortie</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Régler l’état muet de la sortie</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Définir le chemin audio</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Configurer %1 pour %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Configuration du pilote partagé %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Réglages</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Réglages &amp;&amp; étalonnage</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Les paramètres ont été réinitialisés.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Impossible de lire la configuration, ou elle dépasse 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Le programme d’installation n’a pas pu vérifier le pilote. Vous pouvez réessayer avec %1 dans l’application ou le menu Démarrer.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>L’installation ouvre le programme d’installation signé de VB-Audio. Cliquez sur Install Driver, puis redémarrez Windows avant d’utiliser l’égaliseur ou les paramètres de VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>L’EQ commun et l’EQ du canal dépassent 96 filtres ; supprimez des filtres du canal</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>La suppression du pilote audio partagé n’a pas abouti. Cette application a été conservée pour vous permettre de réessayer. Quittez toute application SoundCurrent en cours d’exécution, puis réessayez la désinstallation.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Raccourci</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Des intervalles plus courts actualisent les niveaux plus souvent et sollicitent davantage le processeur ; le flux audio peut limiter la fréquence réelle</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Afficher la courbe de réponse EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Afficher une ligne de maintien de crête décroissante sur chaque indicateur de fréquence</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Afficher les réglages avancés</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Afficher les accords</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Afficher la date de modification</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Afficher les commandes précédentes</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Afficher les fichiers cachés</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Afficher d’autres commandes</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Afficher la lecture en cours</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Afficher les repères de crête sur les niveaux de fréquence</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Afficher les notes faibles</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Afficher uniquement les profils personnalisés enregistrés.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Afficher la taille</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Afficher le type</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Latéral gauche</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Latéral droit</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Barre latérale</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Taille</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Déterminer la taille du tampon de capture</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Déterminer la taille du tampon de sortie</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Déterminer la taille du tampon de lecture de test</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Ciel</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Écho court</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Ardoise</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Petites enceintes</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Petite pièce</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Les petits tampons réduisent le retard mais peuvent provoquer des craquements. Automatique conserve les valeurs Linux et demande 40 ms sous Windows. Les appareils peuvent adapter la demande. Appliquer redémarre brièvement le traitement audio actif.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Aigus doux</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Améliorations sonores</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio est déjà présent. Si la configuration du pilote reste activée, le programme d’installation enregistrera cette application et conservera le pilote partagé pour l’autre application SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio est prêt. Ouvrez l’application et choisissez vos haut-parleurs ou votre casque.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio fournit son propre chemin audio pour microphone lorsqu’il est installé. Avec VB-CABLE, l’égalisation simultanée du microphone et des enceintes nécessite un deuxième câble installé séparément (A ou B). Sélectionnez ce câble dans les applications d’enregistrement. Le mode automatique privilégie le chemin SoundCurrent lorsqu’il est disponible.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio fait passer la lecture par l’application. Choisissez vos enceintes ou votre casque physiques dans l’application. Leurs pilotes matériels sont conservés.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ traite déjà la lecture. Quittez-le avant d’activer SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Moteur de rendu hors ligne SoundCurrent Studio (aucun périphérique audio requis)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Configuration complète SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent a besoin d’un point de terminaison audio virtuel pour acheminer votre lecture et n’en installe aucun. Installez un pilote audio virtuel depuis le site de son éditeur, puis redémarrez Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Mesure SoundCurrent par balayage ou sons ; relative à la médiane ; égalisation du microphone contournée. L’égalisation de lecture peut être incluse.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Barre de son</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Source</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Source : %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Enceinte</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Étalonnage des enceintes &amp;&amp; de la pièce</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Vérification des enceintes et de la pièce</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Mesure des enceintes et de la pièce</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Le filtre d’enceinte dépasse les limites prudentes</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Fabricant d’enceintes</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Le masque des canaux de haut-parleurs ne correspond pas au nombre de canaux</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profil du modèle d’enceinte</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Détails du profil d’enceinte</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>La ressource du profil d’enceinte est introuvable</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Type d’enceinte</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Correction du modèle d’enceinte/amplificateur</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Spectrogramme</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Spectre</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ : le gain de correction est limité à %1 et Q à %2. Les renforcements sous %3 sont omis. Votre préréglage d’écoute est ajouté séparément.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Démarrer la capture du câble</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Démarrer l’enregistrement du microphone</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Commencez à faible niveau. Augmentez seulement si le microphone ne détecte pas les tonalités.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Démarrer la sortie des enceintes</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Démarrer la lecture de test</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Démarrer à l’ouverture de ma session</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Démarrage</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Acier</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Diminuer la valeur</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Augmenter la valeur</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stéréo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Largeur stéréo</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Pierre</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Arrêtez l’étalonnage du microphone avant de modifier le pilote audio.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Arrêter les tonalités</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Nombre de canaux Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Niveaux de sortie des canaux Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Canaux &amp;&amp; effets Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Préréglage d’effets Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Le profil Studio contient un champ booléen invalide</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Le profil Studio contient un champ numérique invalide</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Canal Studio sélectionné</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Paramètres Studio prêts. Activez la lecture dans l’onglet Égaliseur.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Configuration Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Configuration Studio chargée pour examen hors ligne. Désactivez la modification hors ligne pour l’utiliser en direct.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Configuration Studio enregistrée.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Soustraire les réponses mesurées connues de celle de la chaîne, puis examiner la correction estimée.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Égalisation proposée appliquée. Utilisez « Enregistrer le préréglage » pour la conserver.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Modifications proposées pour l’égalisation d’écoute</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Enceinte surround</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Couleur d’accentuation du système</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Éditeur de profil de réponse du système ouvert. Les profils enregistrés sont disponibles dans la bibliothèque d’équipement.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Volume du système</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Dialogues TV</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>La durée de la fin des effets doit être comprise entre 0 et 30 secondes</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Bleu-vert</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Tester les indicateurs de canal avec un signal généré silencieux</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Niveau de test</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Le niveau de test est hors de la plage autorisée</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Mode test</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Cet emplacement est trop proche d’une bande existante. Faites plutôt glisser cette bande.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Le paquet VB-CABLE est introuvable. Réparez l’installation de SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Le processeur audio s’est arrêté de manière inattendue.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>L’assistant de vérification de disponibilité audio est manquant. Réparez l’installation de SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>La bibliothèque personnalisée peut contenir jusqu’à 256 profils.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Le programme d'installation téléchargé a été modifié après sa vérification. Rien n'a été installé.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Le programme d'installation téléchargé ne correspond pas à la somme de contrôle publiée avec la version et a été supprimé. Rien n'a été installé.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Le programme d'installation téléchargé a une signature numérique non valide et a été supprimé. Rien n'a été installé.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Le gestionnaire de pilotes n’est pas signé. Installez une version signée de SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Le paquet du pilote est incomplet ou Windows ne peut pas vérifier sa signature.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>L’égaliseur a déjà le nombre maximal de bandes (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>L’installation incomplète de VB-CABLE a été supprimée. Redémarrez Windows, ouvrez à nouveau %1, cliquez sur Install Driver, puis redémarrez encore une fois.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Le programme d'installation n'a pas pu être lancé. Ouvrez le dossier des mises à jour et exécutez-le après avoir quitté l'application.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>L’assistant de configuration qui préserve le routage audio est introuvable.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Le gestionnaire de pilotes partagé est manquant. Réparez l’installation de l’application.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>La mise à jour n'a pas pu être enregistrée dans le dossier des mises à jour. Rien n'a été installé.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>La mise à jour n'a pas pu être vérifiée, car sa somme de contrôle publiée est absente. Rien n'a été installé.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Le téléchargement de la mise à jour n'a pas abouti. Rien n'a été installé.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>La réponse de mise à jour était invalide. Aucun programme d’installation n’a été ouvert.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>La signature de version de la mise à jour est absente ou non valide. Rien n'a été installé.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Thème</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Par défaut du thème</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Cette configuration Studio comporte plus de canaux que l’appareil de sortie. Utilisez la modification hors ligne ou sélectionnez un appareil compatible.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Cet import concerne la RÉPONSE mesurée, et non des gains d’égalisation déjà inversés. Confirmez le type d’équipement. Un niveau SPL absolu doit être normalisé avant l’importation.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Il s’agit d’une réponse résiduelle estimée, pas d’une mesure certifiée de l’équipement. Les effets inconnus de la pièce, du microphone, des vêtements, du placement ou de l’interface restent inclus. Les courbes publiées peuvent différer de votre installation. Ne corrigez pas les creux profonds ni les fréquences non mesurées.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Ce profil a été modifié. Enregistrer une copie personnalisée avant de quitter ?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Délai d’attente de la sortie virtuelle de l’égaliseur dépassé : %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Le signal de test reçu par le microphone est trop faible. Rapprochez-le ou augmentez légèrement le niveau de test.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Trop de filtres sur un canal Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Trop de connexions audio Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Enceinte de sonorisation de tournée</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Repères de transitoires</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Couverture de traduction : %1 messages sur %2. Les traductions manquantes utilisent l’anglais. Les traductions ne sont pas vérifiées et nécessitent une révision par des locuteurs natifs.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Détail des aigus</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Ajustement du niveau</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Ajustement du niveau · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Fichier WAVE tronqué</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>En-tête de bloc tronqué</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Structure de format WAVE extensible tronquée</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Accordeur</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Désactiver l’égaliseur</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Activer l’égaliseur</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Convertir les mesures de réponse en courbe de correction.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Activez l’égaliseur ou l’égalisation du microphone avant l’aperçu.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Désactivez la lecture avant d’appliquer une nouvelle configuration de canaux en direct</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Type</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukulélé</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Équipement non classé</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Annuler la modification</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Annuler la dernière modification de l’égaliseur</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Annuler la dernière modification de la page sélectionnée (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Désinstaller</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Inconnu</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Application inconnue</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Option inconnue : %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Déverrouiller l’égaliseur</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Déverrouillez les réglages et terminez la mesure avant de modifier les profils.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Réactiver le son des enceintes pour l’EQ</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Format de profil Studio non pris en charge</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Fréquence d’échantillonnage ou nombre de canaux WAVE non pris en charge</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Nombre de canaux du câble non pris en charge</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Version du format de profil d’équipement non prise en charge (version 2/3 attendue).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Schéma de profil d’équipement non pris en charge (2/3/4 attendu).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Sous-type de format WAVE extensible non pris en charge</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Type de filtre non pris en charge.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Configuration des canaux du microphone non prise en charge</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Format d’enregistrement non pris en charge</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Disposition des canaux des enceintes ou fréquence d’échantillonnage non prise en charge</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Format des échantillons du mixage des enceintes non pris en charge</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Version du format de profil d’enceinte non prise en charge</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Mettre à jour</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>La mise à jour %1 est téléchargée et vérifiée : %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>La mise à jour %1 est téléchargée : %2. Quittez l’application, installez par-dessus la version existante, puis relancez-la.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>La mise à jour %1 est signée avec la clé de version de SoundCurrent et correspond à ses sommes de contrôle publiées.

%2 va se fermer et le programme d'installation va s'ouvrir. Installer maintenant ?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Dossier de téléchargement des mises à jour</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Modifier la sélection</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Utilisation : %1 [options]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Utilisez une pièce calme. La mesure englobe les enceintes, la pièce et le microphone ; les résultats incluent la réponse du microphone.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Utilisez une mesure importée de la chaîne complète. Sélectionnez uniquement les réponses mesurées des composants de cette chaîne. Les filtres correcteurs ne sont jamais soustraits.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Utiliser la langue du système</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Utiliser les paramètres régionaux du système</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Utiliser le profil sélectionné pour cet équipement.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Utilisation sans pilote audio virtuel : choisissez une sortie libre sans rien de branché, réglée sur 48 kHz. Tout appareil qui y est branché reproduit aussi le son non traité.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Réponse en fréquence relative importée par l’utilisateur ; préciser l’orientation / le numéro de série du microphone ou les conditions de mesure de l’enceinte avant utilisation.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Profil créé par l’utilisateur</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE est enregistré comme pilote, mais aucun point de terminaison audio utilisable n’est disponible. L’installation propose une réparation : désinstaller le pilote, redémarrer, réinstaller, puis redémarrer à nouveau.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE est déjà installé. S’il vient d’être installé ou mis à jour, redémarrez Windows avant d’utiliser l’égaliseur ou les paramètres de VB-CABLE. Sinon, sélectionnez vos haut-parleurs dans SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE est déjà présent et sera réutilisé. SoundCurrent rétablit votre sortie habituelle lorsqu’il est désactivé ou lorsque vous utilisez %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE n’est pas installé. Ouvrez "%1", puis redémarrez Windows avant d’ouvrir les paramètres du câble.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE est absent. Redémarrez Windows si cela vous a été demandé, puis réessayez la configuration audio.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE est toujours présent. Si la suppression a demandé un redémarrage, redémarrez Windows et réessayez de désinstaller SoundCurrent ; sinon, terminez Remove Driver dans le programme d’installation officiel.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>La somme de contrôle du paquet VB-CABLE ne correspond pas. Réparez l’installation.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>La suppression de VB-CABLE n’a pas abouti. Cette application a été conservée pour vous permettre de réessayer.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE fait passer la lecture audio par l’application. Choisissez les enceintes dans SoundCurrent. VB-CABLE est un logiciel de VB-Audio financé par les dons : https://vb-cable.com — les dons sont les bienvenus.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Réglages VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Les paramètres de VB-CABLE n’ont pas pu s’ouvrir. Redémarrez Windows si le pilote vient d’être installé ou mis à jour, puis réessayez.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>La configuration de VB-CABLE est terminée. Redémarrez Windows maintenant avant d’utiliser l’égaliseur ou les paramètres de VB-CABLE. Vos périphériques audio par défaut précédents ont été conservés lorsqu’ils étaient encore disponibles.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>L’installation de VB-CABLE nécessite un redémarrage de Windows. Redémarrez avant d’utiliser l’égaliseur ou d’ouvrir les paramètres de VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>La configuration de VB-CABLE a été annulée ou n’a pas abouti (code %1). SoundCurrent reste installé pour permettre une nouvelle tentative.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE ne dispose toujours d’aucun périphérique de lecture ou d’enregistrement utilisable. Terminez Remove Driver dans le programme d’installation officiel, redémarrez Windows, puis ouvrez à nouveau %1 pour réinstaller le pilote. CABLE Input et CABLE Output doivent être activés dans les paramètres audio de Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>La configuration du volume de VB-CABLE est incomplète (code %1). SoundCurrent reste installé. Ouvrez la configuration du pilote audio avec l’autorisation d’un administrateur, puis redémarrez Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE a été conservé car l’autre application SoundCurrent est installée. Supprimez-le avec la dernière application si aucun autre logiciel n’en a besoin.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vectorscope</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Vue</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Alto</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Violon</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>La sortie virtuelle nécessite une disposition de canaux prise en charge à 48 kHz en virgule flottante</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Mise en avant de la voix</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Voix</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Audio WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>La sortie WAVE dépasse sa longueur déclarée</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>En attente d’un microphone.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Chaleureux</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Salle chaleureuse</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Chaleur</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Forme d’onde</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>L'endroit où Windows envoie le son à traiter : SoundCurrent Audio ou un autre pilote audio virtuel. Il doit utiliser 48 kHz et il est masqué dans la liste des sorties tant qu'il est sélectionné.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Bruit blanc</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Système d’écoute complet</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Largeur</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM pour l’audio Windows n’est pas disponible</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows n’a pas pu vérifier la signature du fichier exécutable VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows possède une entrée de pilote VB-CABLE, mais aucun point de terminaison audio utilisable pour ce câble. Vérifiez d’abord que CABLE Input et CABLE Output sont activés dans les paramètres de son de Windows. Pour réinstaller : cliquez sur Remove Driver dans le programme d’installation officiel qui s’ouvre ensuite, redémarrez Windows, puis ouvrez de nouveau %1 dans l’application et cliquez sur Install Driver. Redémarrez encore une fois avant de lire de l’audio via SoundCurrent. Supprimer ce câble partagé affecte les autres applications qui l’utilisent.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows possède une entrée de pilote VB-CABLE, mais son point de terminaison de lecture ou d’enregistrement est indisponible. Si vous avez déjà redémarré, ouvrez %1 pour le réparer. Activez CABLE Input et CABLE Output dans les paramètres audio de Windows s’ils sont désactivés.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows demandera une autorisation administrateur pour le gestionnaire de pilotes signé. Le programme d’installation vous indiquera si un redémarrage est nécessaire.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Bordeaux</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Écrire dans le tampon des enceintes</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Écrire la lecture de test</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Nombre incorrect de champs séparés par des deux-points</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Oui</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Oui à tout</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Une valeur nulle désactive chaque effet. Ces effets d’écoute s’appliquent à la lecture sur les enceintes, et non à la correction du microphone.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>ajouter 0-30 secondes pour rendre la fin des effets</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>contourner EQ, effets, gains et sourdine</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>désactiver la réserve de niveau automatique de l’EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>gain explicite de matrice ; toute route supprime les routes par défaut</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>langue de l’interface ; les codes non pris en charge utilisent l’anglais</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>passe-haut facultatif du canal</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>passe-bas facultatif du canal (p. ex. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>ajustement du niveau du canal de sortie, de -60 à +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>gain global après traitement, de -84 à +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ en cloche pour un canal de sortie ; répéter si nécessaire</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>proportion du signal traité 0-1 (active le délai)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>proportion du signal traité 0-1 (active la réverbération)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>