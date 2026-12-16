<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="es" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (seleccionado actualmente)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (modelo original; no SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (selección restaurada)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [personalizado]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> y </translation>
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
      <translation> · no se ha detectado ningún micrófono USB</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · estéreo</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

Detalles técnicos:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Directorio no encontrado.
Verifique que el nombre del directorio es correcto.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Fichero no encontrado.
Verifique que el nombre del fichero es correcto.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
La aplicación sigue abierta; se han conservado sus ajustes.</translation>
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
¿Importar a su biblioteca?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: nivel medido %2%3 dB; corrección sugerida %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: señal %2, ruido de fondo %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: nivel demasiado bajo para medir</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>El fichero %1 ya existe.
¿Desea reemplazarlo?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 desconectado. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Operación fallida: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 ya se está ejecutando o su bloqueo de instancia no está disponible</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 está en ejecución. Ciérrelo antes de usar SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>La instalación de %1 no se completó. %2 sí está instalado. Use %3 en el menú Inicio para volver a intentarlo; consulte los detalles de la instalación para conocer el motivo.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>La instalación de %1 no se completó. Vuelva a intentarlo desde el acceso directo del menú Inicio.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>«%1» está protegido contra escritura.
¿Desea borrarlo de todas formas?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 segundos (por defecto: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (por defecto: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (por defecto: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (por defecto: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 canales de salida (por defecto: número de canales de entrada)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 canales</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Un componente no puede restarse dos veces ni de sí mismo.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Se requiere una respuesta medida de la cadena; no se pueden restar filtros correctores.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Se requiere una respuesta medida del componente; no se pueden restar filtros correctores.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Se requiere un directorio privado de ejecución del usuario</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Interrumpir</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Color de énfasis</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Acústico</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Activo / pasivo / desconocido</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Añadir un perfil JSON a la biblioteca guardada.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Añadir filtro</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Añadir punto</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Ajuste la salida de -60 a +12 dB después del ecualizador. Una ganancia mayor puede provocar saturación.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Ajustar esta banda tonal respecto al perfil de voz natural</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Ecualizador ajustable para todo el sistema con PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Avanzado</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Controles avanzados de efectos</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Aire</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Todas las marcas</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Todos los equipos</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Todas las series</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Todos los archivos (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Todos los fabricantes</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Todos los tipos de altavoz</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Todos los subtipos</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Permitir una salida real como fuente de reproducción</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Quitar también VB-CABLE (usa su desinstalador oficial; requiere reiniciar)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Ámbar</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Detalles del amplificador</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Amplificador</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Amplificador / receptor</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Perfil del modelo de amplificador</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Detalles del perfil de amplificador</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Los perfiles de amplificador requieren mediciones eléctricas con una carga de altavoz, una entrada y unos ajustes de tono conocidos. Importe un archivo de corrección medido; no se deducen curvas de amplificador a partir de especificaciones comerciales.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitud</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Se ha instalado una actualización de la aplicación. Use Salir y vuelva a abrirla para cargarla; cerrar esta ventana mantiene en ejecución la versión anterior.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Análisis &amp;&amp; calibración</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Frecuencia de muestreo de análisis</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Ya está en ejecución otro dispositivo de salida de SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Hay otra aplicación de SoundCurrent o una configuración de controlador de audio en ejecución. Ciérrela antes de abrir esta aplicación.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Hay otro ecualizador de SoundCurrent en ejecución. Salga de EQ o Studio antes de abrir la otra aplicación.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Hay otro filtro de micrófono de SoundCurrent en ejecución</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Hay otra ruta de ecualizador: %1. Ciérrela antes de usar SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Apariencia</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Mezclador de aplicaciones</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Los flujos de aplicaciones no están disponibles. Se requieren el servicio de compatibilidad con PulseAudio de PipeWire y pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Flujos de aplicaciones en el dispositivo de salida actual. Estos controles cambian los volúmenes por aplicación del sistema operativo.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Actualización de la aplicación</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Actualizaciones de la aplicación</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Aplicado</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Aplicar</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>¿Aplicar la corrección del amplificador?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Aplicar cambios</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Aplique solo si estas condiciones coinciden con su sistema.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Aplicar perfil</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Aplicar ajustes</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Aplicar la ecualización sugerida</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>¿Está seguro de que quiere borrar «%1»?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Las flechas ajustan el punto seleccionado; Supr lo elimina.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>El puente de audio no se inició</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Almacenamiento de audio en búfer</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Configuración del controlador de audio</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>La configuración del controlador de audio ha finalizado. Reinicie Windows antes de usar SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>La configuración del controlador de audio no finalizó: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Error de audio: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Asistente de recuperación del audio</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>No se pudo iniciar el asistente de recuperación de la ruta de audio. Repare o reinstale SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Configuración de audio</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>No se ha podido completar la configuración de audio</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>La configuración de audio ha fallado. Si acaba de instalar VB-CABLE, reinicie Windows y vuelva a intentarlo.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>No se encuentra el programa de configuración de audio. Repare o reinstale SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>La configuración de audio está en ejecución. El procesamiento está en pausa; la aplicación sigue abierta.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Margen automático de %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automático</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automático (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automático (seguir los dispositivos conectados)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automático (seguir los micrófonos conectados)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Margen automático del ecualizador</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Enrutamiento automático de audio no disponible</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Rango automático</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Ajustar automáticamente el sonido de un micrófono conectado; haga clic para omitir su ecualización</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Promedio</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Espectro promediado</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Atrás</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Color de fondo</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Balance</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Posición del balance</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Equilibrado</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Ganancia de la banda %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Bandas</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Las barras junto a los deslizadores muestran los niveles estimados después de la ecualización. Los valores de pico en rojo advierten de una posible saturación.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Refuerzo de graves</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Reducción de graves</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Realce de graves</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>El realce de graves añade peso a las frecuencias bajas; la presencia añade detalle a las frecuencias altas; la amplitud estéreo amplía la imagen estéreo; la reverberación de sala añade reflexiones de sala; la compresión iguala los niveles y eleva los pasajes más suaves bajo un techo de pico. Pueden elevar el nivel de salida.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Frecuencia de graves</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Bajo eléctrico</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Negro</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Azul</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Altavoz de estantería</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Sonido de caja</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Marca</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>La marca, la serie y el modelo son obligatorios (máximo de 120 caracteres cada uno).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Brillante</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Marrón</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Ruido marrón</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Explorar todos los perfiles de equipo / editor</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Burdeos</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Omitir el procesamiento de Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>El paquete del cable supera su búfer de captura</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>El punto de conexión de grabación del cable virtual no admite audio estéreo de coma flotante a 48 kHz en modo compartido</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Señal de prueba de calibración</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Nivel del tono de calibración</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>La calibración funciona con las vistas de gráfico. Elija una vista distinta de Afinador.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Cancelar</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Cancelar renderizado</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>No se puede adquirir el bloqueo de sesión compartido de SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>No se pueden conectar los flujos de PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>No se puede crear el bucle de PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>No se pueden crear los flujos de PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>No se puede crear la carpeta de perfiles de amplificador.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>No se puede crear el archivo WAVE de salida</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>No se puede crear el directorio temporal de salida</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>No se puede crear la carpeta de perfiles.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>No se puede crear el bloqueo de sesión compartido de SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>No se puede crear el directorio de configuración del usuario</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>No se puede terminar de comprobar los ecualizadores en ejecución; SoundCurrent no activará el procesamiento.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>No se puede terminar de guardar el perfil de amplificador.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>No se puede terminar de guardar la biblioteca de perfiles.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>No se puede terminar de guardar la configuración.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>No se pueden comprobar los ecualizadores en ejecución; SoundCurrent no activará el procesamiento.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>No se puede abrir el archivo WAVE de entrada</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>No se puede proteger el directorio temporal de salida</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>No se puede publicar la salida: %1; elija un nombre nuevo en un sistema de archivos que admita enlaces duros</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>No se puede leer la biblioteca de perfiles.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>No se puede leer el perfil o el archivo supera 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>No se puede leer la respuesta o el archivo supera 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>No se puede guardar el perfil de amplificador.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>No se puede guardar la biblioteca de perfiles.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>No se puede guardar el perfil.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>No se puede guardar la configuración</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>No se puede acceder a la posición de los datos de audio WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>No se puede iniciar la medición: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Bytes capturados: %1, bytes de ruido: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Capturar referencia</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Violonchelo</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Centro</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Central</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Altavoz central</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Cambiar el dispositivo de audio predeterminado</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Cambiar a modo de vista detallada</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Cambiar el modo de vista de la lista</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Los cambios se aplican inmediatamente</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Los cambios se aplican al instante. Oscuro es el aspecto original de SoundCurrent. Seguir al sistema cambia entre Oscuro y Claro según la configuración del sistema, y usa Contraste alto cuando está activado. Cualquier color de énfasis sirve con cualquier tema y se ajusta cuando hace falta para que el texto siga legible.</translation>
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
      <translation>El número de configuraciones de canales no coincide con el motor</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Ganancia del canal en pasos de medio dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Los índices de canal empiezan en 1 y deben corresponder a canales existentes</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Los índices de canal empiezan en 1. Los archivos de salida existentes nunca se sobrescriben.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Medidores de canales</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Mezclador de canales</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Canales</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Canales y rutas</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Buscar actualizaciones</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Comprobando %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Buscando actualizaciones publicadas…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Comprueba las versiones publicadas y los instaladores descargados. No instala ninguna actualización automáticamente.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Seleccionar</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Elija un nombre que no corresponda a un preajuste integrado.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Elija una fuente de reproducción</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Elija una sola acción de configuración de audio.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Elegir carpeta de actualización…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Cromático</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>El bloque excede los límites RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Altavoz de cine</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Claridad</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Clásica</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Voz clara</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Eliminar las correcciones de equipo importadas</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Haga clic para activar o desactivar el ecualizador</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Riesgo de saturación · pico estimado de %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Cerrar</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Cerrar el diálogo y mantener la corrección aplicada.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Altavoz de columna de sonorización</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Respuesta combinada de altavoces/amplificador/micrófono/sala; no es una medición aislada de un equipo. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Compresión</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Ataque del compresor</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Relación del compresor</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Liberación del compresor</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Umbral del compresor</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Condiciones</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Conecte una salida y un micrófono antes de medir.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Conectar el audio</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Altavoz de cobertura angular constante</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Copiar</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Ecualización de corrección</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Filtros de corrección:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Perfil de corrección (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>No se pudo asignar memoria para el estado de los efectos</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>No se pudo cerrar el archivo WAVE de salida</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>No se ha podido crear una carpeta de prueba privada</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>No se ha podido crear la carpeta de configuración del micrófono</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>No se ha podido crear la carpeta de preajustes.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>No se ha podido crear el barrido de frecuencia de bajo volumen</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>No se ha podido crear el tono de prueba</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>No se pudo crear el socket de activación local para %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>No fue posible borrar el directorio.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>No se ha podido terminar de guardar el preajuste.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>No se pudo vaciar el búfer de salida WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>No se pudo inicializar COM para el audio de Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>No se ha podido abrir la forma de onda de prueba</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>No se ha podido reproducir el audio de prueba de bajo volumen</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>No se ha podido reproducir el audio de prueba a través de la salida seleccionada</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>No se ha podido leer el volumen de salida</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>No se ha podido ejecutar %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>No se ha podido guardar el preajuste.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>No se ha podido iniciar la configuración de audio: %1. La aplicación sigue abierta.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>No se ha podido iniciar la captura del micrófono</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>No se ha podido iniciar el filtro del micrófono</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>No se ha podido iniciar la protección del volumen de salida</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>No se pudo iniciar la monitorización de reproducción</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>No se ha podido iniciar la medición.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>No se han podido actualizar los ajustes de inicio.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>No se pudieron escribir los datos de audio WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>No se pudo escribir la cabecera WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>No se ha podido escribir el barrido de frecuencia</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>No se ha podido escribir la configuración del micrófono</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>No se ha podido escribir el tono de prueba</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Contar los dispositivos de audio</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Crear una nueva carpeta</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Crear un nuevo perfil de corrección.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Crear perfil de micrófono</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Crear nueva carpeta</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Crear perfil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Se ha conservado la ecualización actual.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Personalizado</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Color de énfasis personalizado, como #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Fondo personalizado</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Color de fondo personalizado, como #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Color personalizado</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Copia personalizada de %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Cortar</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Amortiguación</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Baile</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Oscuro</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Última modificación</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Decaimiento</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Graves profundos</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Retardo / eco</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Los ajustes de retardo están fuera del intervalo admitido</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Tiempo de retardo</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Mezcla de señal con retardo</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Porcentaje de señal con retardo</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Señal con retardo · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Eliminar</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Eliminar este perfil personalizado guardado.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Vaquero</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Los metadatos de derivación superan 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Los metadatos de derivación requieren un perfil estimado.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Vista detallada</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Directorios</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Directorio:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Desactivar el acceso al micrófono</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Descartar</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Límite superior de visualización</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Sensibilidad de visualización</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Donar</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Haga doble clic en un punto vacío del gráfico para añadir una banda allí.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Descargando la actualización %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Descargando la actualización %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Descarga el instalador de la versión de GitHub de esta aplicación, comprueba la firma de la versión y las sumas SHA-256 y pregunta antes de instalar.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Arrastre los puntos de la curva o ajuste la banda seleccionada abajo.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Arrastre los puntos para dar forma a la corrección. Haga doble clic para añadir un punto.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Vaciar el búfer de reproducción de prueba</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Las correcciones dibujadas son ajustes de escucha, no mediciones del equipo.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Unidad</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>La configuración del controlador falló (código %1). No se modificó ninguna configuración de seguridad de Windows.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Sin efecto</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Conexión de audio de Studio duplicada</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Crepúsculo</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Eco y espacio</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Editar / guardar copia</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Editar una copia sin cambiar el original.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Preajuste de efectos</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Cola del efecto</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Efectos</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Los efectos superan el límite de 128 MiB de memoria de estado de la vista previa</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Electrónica</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Mejoras de sonido fuera de los rangos admitidos</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Enumerar los dispositivos de audio</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Enumerar los dispositivos</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Ecualizador</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Páginas de ecualizador y configuración</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Conflicto entre ecualizadores</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Curva del ecualizador. Seleccione un punto o arrástrelo para ajustar la frecuencia y la ganancia.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>El ecualizador está desactivado. Windows ha seleccionado directamente la salida física.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>El ecualizador está desactivado. El audio utiliza su salida habitual.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>El ecualizador sigue en ejecución. Use el icono de la bandeja para volver a abrirlo o salir.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Ecualizador desactivado</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Ecualizador activado</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Activar o desactivar el ecualizador</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Marca del equipo</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Serie del equipo</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>El tipo de equipo debe ser altavoz, micrófono o amplificador.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Perfil de equipo (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Editor de perfiles de equipo</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Perfiles de equipo (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Perfiles de equipo por marca, serie y modelo</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Perfiles de equipo — marca / serie / modelo</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>No se encuentra el recurso de equipo.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Subtipo de equipo</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Tipo de equipo</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Expreso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Estimar perfil</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Nivel de salida estimado cerca de la banda %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Salida estimada cerca de %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Pico de salida estimado y riesgo de saturación</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Nivel general de salida estimado</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Pico general de salida estimado: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Pico estimado de %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Pico estimado: ecualizador desactivado</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Pico estimado: esperando audio</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Nivel estimado después de la ecualización cerca de esta frecuencia</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Pico de salida estimado después de la ecualización, incluidos la ganancia posterior y el balance</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Perfil estimado</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>El esquema 4 requiere el estado de perfil estimado.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Los perfiles estimados requieren metadatos de derivación.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Los perfiles estimados requieren método y limitaciones.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>La respuesta estimada supera el rango admitido.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Número excesivo de bloques RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Salir de SoundCurrent Studio y restaurar el audio normal</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Idioma de prueba con texto ampliado</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Expansión / compresión</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Se esperaba un perfil de equipo JSON. Importe texto de respuesta con el botón de importación de respuesta.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Se esperaban la frecuencia en Hz y la respuesta relativa medida en dB en cada línea de datos.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Exportar</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Exportar JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Exportar perfil</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Exportar el perfil seleccionado a un archivo JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Tamaño de FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Pasos en juegos FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Serie</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Realimentación</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Archivo</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Nombre de fichero:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Archivos</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Ficheros de tipo:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Factor Q del filtro</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Tipo de filtro</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Los valores de los filtros deben ser números.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Los filtros superan los límites de frecuencia, ganancia o Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Buscar directorio</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Plano</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Altavoz de suelo</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Carpeta</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Seguir al sistema</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Bosque</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Siguiente</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Tramas: %1 · FFT: %2 ms · Resolución: %3 · Ventana: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Congelar la visualización</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frecuencia</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frecuencia en Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Escala de frecuencia</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Efectos para los canales frontales I/D (compatible con mono); los demás canales conservan sus propios efectos de Studio. Un valor de cero omite cada efecto.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Frontal izquierdo</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Frontal derecho</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Ganancia</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Ganancia / polaridad</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Ganancia en dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Juegos</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Ir atrás</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Ir hacia delante</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>r al directorio superior</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Dorado</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafito</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Gris</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Verde</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Cuadrícula</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Guitarra</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Auriculares</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Brezo</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Ayuda</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Ocultar controles avanzados</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Contraste alto</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Paso alto</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Estantería de agudos</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Filtro shelving de agudos</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Duración del historial</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Cuántos decibelios muestra la gráfica por debajo de su parte superior. Súbalo para ver el ruido de fondo. Ctrl+rueda sobre la gráfica también lo cambia.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Entiendo que los efectos desconocidos de la sala, el micrófono, la ropa y la colocación siguen incluidos en esta estimación.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Hielo</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ignorar</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Importar</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Importar JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Importar, crear y editar perfiles de equipo</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importar perfil de equipo</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importar corrección medida del amplificador</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importar perfil medido</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>¿Importar el perfil?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importar respuesta relativa medida</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importar texto de respuesta</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>%1 importado; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Altavoz empotrado en pared</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Incluir versiones preliminares</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Salida WAVE incompleta</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Inicializar la captura de audio</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Inicializar la grabación del micrófono</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Inicializar la salida de los altavoces</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Inicializar la reproducción de prueba</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Archivo WAVE de entrada</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Canal de entrada</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Ganancia de entrada</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>La entrada tiene más canales que la disposición de Studio; elija una disposición igual o mayor</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>El archivo de entrada es demasiado corto para RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Entrada: PCM16/24/32 o float32 RIFF/WAVE. Salida: float32 en WAVE extensible.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Instala SoundCurrent Audio mediante la configuración del controlador de audio y vuelve a abrir la aplicación para activar la ruta del micrófono.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Instalar VB-CABLE si falta (aprobación del administrador)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Instale los nuevos paquetes sobre esta versión; no es necesario desinstalar. Se conservan los preajustes y los perfiles. Guarde su trabajo, use Salir (cerrar la ventana mantiene la aplicación en ejecución), instale la actualización y vuelva a abrirla.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Instale o actualice %1. No es necesario desinstalar una versión anterior. Se conservarán sus ajustes, preajustes y perfiles de equipos.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Instalar o actualizar el controlador compartido de SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Instalar actualización</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Versión instalada: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrumento</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Idioma de la interfaz</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Banda de ecualización no válida</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Tamaño RIFF no válido</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Número de canales de Studio no válido</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Nombre de canal de Studio o lista de filtros no válidos</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Número de canales del perfil de Studio no válido</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Conexión de audio de Studio no válida</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Matriz de enrutamiento de Studio no válida</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Ajustes de Studio no válidos</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Alineación de tramas o tasa de bytes WAVE no válida</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Búfer de lectura WAVE no válido</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Ajustes de análisis no válidos. La ventana FFT no debe superar 250 ms y las frecuencias deben estar dentro de la banda de audio capturada.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Ruta de audio no válida: la captura de bucle invertido requiere una fuente de reproducción independiente</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Proceso solicitante de configuración de audio no válido.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Audio de calibración no válido</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Ganancia de canal no válida o demasiadas bandas de ecualización</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Número de parámetros de mejora de sonido no válido</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Tipo de datos de un parámetro de mejora de sonido no válido</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Ajustes de mejora del sonido no válidos</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Ajustes del ecualizador no válidos</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Subtipo de equipo o tipo de alimentación no válido</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Tipo de equipo estimado no válido.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Estado de perfil estimado no válido.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Tipo de filtro no válido</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Filtro no válido.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Argumento numérico finito no válido</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Formato WAVE de coma flotante no válido</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Ganancia de entrada no válida</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Perfil medido de amplificador no válido. Requiere un modelo, una fuente de medición HTTPS, condiciones y entre 1 y 16 filtros PK/LS/HS dentro de los límites. Consulte el formato del perfil en el README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Ajuste del micrófono no válido</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Respuesta medida no válida o desordenada.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Datos de respuesta no válidos o desordenados.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Formato WAVE de salida no válido</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Máscara de canales de altavoces de salida no válida</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Búfer de procesamiento no válido</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Biblioteca de perfiles no válida.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Respuesta de pactl no válida</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Punto de respuesta no válido.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Índices de canales o coeficiente de mezcla no válidos</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Valor numérico de conexión de audio no válido</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Búfer de enrutamiento no válido</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Matriz de enrutamiento no válida</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Número de filtros de corrección de altavoz no válido</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Tipo de filtro de altavoz no válido</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Identidad del altavoz no válida</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Formato de mezcla de los altavoces no válido</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Número de bits válidos incorrecto</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Conservar la ecualización actual</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Se mantuvo la fuente de reproducción anterior.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Respuestas conocidas de componentes</translation>
    </message>
    <message>
      <source>L</source>
      <translation>I</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Idioma y configuración regional</translation>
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
      <translation>Disposición</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Izquierda</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Balance izquierda-derecha</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Intervalo de actualización del indicador de nivel</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Actualización de nivel</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>La biblioteca supera 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Claro</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Limitador</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Lineal</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Ganancia lineal de la ruta (negativa = invertir)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Listar los dispositivos de audio</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Lista de lugares y marcadores</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Vista de lista</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Preajuste de escucha</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Directo</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>La disposición activa difiere de la preparada</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Cargar preajuste</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Bloquear ecualizador</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Bloquear ajustes del ecualizador</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logarítmica</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Ver en:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Compensación de sonoridad</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Paso bajo</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Estantería de graves</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Filtro shelving de graves</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Ganancia de compensación</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Gestionar perfiles</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolina</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Fabricante</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Frecuencia máxima</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Se ha alcanzado el máximo de 32 perfiles de amplificador.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Anchura estéreo máxima</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Medir</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Mida con un micrófono cómo los altavoces y la sala cambian el sonido y previsualice las correcciones de EQ de reproducción sugeridas.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Medir la respuesta de los altavoces, la sala y el micrófono</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Cadena medida</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Posición de escucha medida</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>La corrección medida del modelo se añade a su ecualización de escucha. Puede seguir añadiendo graves o ajustando cualquier banda. Incluye límites de ganancia conservadores; los efectos de la sala y del amplificador requieren una medición del sistema.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Respuesta medida</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Respuesta medida, cuando se proporciona. La escala vertical está en dB relativos.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Las respuestas medidas deben solaparse al menos dos octavas.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Las condiciones de medición son obligatorias.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Condiciones de medición: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Los datos de medición estaban incompletos.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>La medición ha fallado. Pruebe con un nivel de prueba mayor o acerque el micrófono.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>La medición ha fallado: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Medición detenida.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Medición: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Los medidores muestran la reproducción en directo</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Ganancia del micrófono</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Micrófono</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Ajuste %1 del micrófono</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>La ecualización del micrófono está desactivada.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>El acceso al micrófono está desactivado.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>El puente de audio del micrófono no se inició</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>La captura del micrófono se ha detenido durante la reproducción</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>La captura del micrófono se ha detenido durante la prueba</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Error del micrófono: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>El filtro del micrófono no ha aparecido</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>El filtro del micrófono ha desaparecido</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Ajuste de ganancia del micrófono</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Dispositivo de entrada del micrófono</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>El procesamiento de la grabación del micrófono se ha detenido</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>La grabación del micrófono está saturando. Reduzca la ganancia o el refuerzo del micrófono y repita la medición.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Respuesta del micrófono</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Ruta del micrófono</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Se agotó el tiempo de espera al iniciar el micrófono</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Medianoche</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Frecuencia mínima</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Menta</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Falta el byte de relleno RIFF</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Falta el valor de la opción</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Faltan datos de audio WAVE o están incompletos</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Metadatos de formato WAVE ausentes, duplicados o demasiado grandes</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Mezcla</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mezclador</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>Modelo</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>Mono</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>Musgo</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Mueva a la derecha para ampliar el ajuste.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Mueva hacia I o D para reducir el canal opuesto; el centro mantiene ambos a su nivel máximo</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Películas</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>No se admiten varios bloques de datos WAVE</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Modo musical</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Silenciar</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Mi equipo</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Nombre</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>Ecualización natural del micrófono</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Ecualización natural del micrófono activada · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Activar o desactivar la ecualización natural del micrófono</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Azul marino</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Nueva carpeta</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Nuevo perfil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Nuevo archivo WAVE renderizado</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Escucha nocturna</translation>
    </message>
    <message>
      <source>No</source>
      <translation>No</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>No hay flujos de audio de aplicaciones activos.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>No se encontró ninguna ruta de audio</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>No se ha seleccionado ninguna corrección de equipo importada.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>No se ha seleccionado ninguna corrección medida del amplificador. Las especificaciones comerciales de rango de frecuencia no bastan para deducir una curva de corrección.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>No hay ningún micrófono conectado.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>No se ha seleccionado ninguna corrección de modelo. Su ecualización de escucha funciona con normalidad.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>No se ha encontrado ninguna versión publicada más reciente. También se comprueban los instaladores descargados.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>No hay ningún dispositivo de salida disponible.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>No hay ningún dispositivo de salida conectado.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>No se eligió ninguna fuente de reproducción, así que se usa %1. Puede cambiarla en Fuente de reproducción.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>No a todo</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Ninguno — usar mi propia ecualización</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>No hay suficientes datos de referencia de banda ancha.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Cuadrícula de notas</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Reproduciendo: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Formato de números y fechas</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Número de bandas del ecualizador</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>Aceptar</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Océano</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Octava</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Sin conexión</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Renderizado WAVE sin conexión</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Edición sin conexión — mantener la reproducción actual sin cambios</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Edición sin conexión. La reproducción actual conserva su última configuración de Studio en directo.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>El renderizado sin conexión y las pruebas silenciosas de los medidores admiten todos los canales.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Altavoz omnidireccional</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Activado · Reproduciendo a través de %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Solo se admite WAVE PCM16/24/32 o float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Solo se admite RIFF/WAVE con orden de bytes little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Solo una aplicación de SoundCurrent se inicia al abrir sesión. Activar esta opción sustituye el ajuste de inicio de la otra aplicación. Se inicia en segundo plano cuando hay un icono de bandeja disponible.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Abrir</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Abrir configuración de Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Abrir el panel de control de VB-Audio para la latencia del cable y la frecuencia de muestreo interna. Cambiar estos valores durante la reproducción puede interrumpirla.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Abrir panel de control de VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Abrir una configuración completa guardada (.scall) para Studio y EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Abrir todo</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Abrir el flujo de audio</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Abrir el flujo de captura del cable</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Abrir el dispositivo de grabación del cable</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Abrir el dispositivo</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Abrir el control de volumen del dispositivo</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Abrir la interfaz de lectura del micrófono</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Abrir descargas de versiones</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Abrir el dispositivo de los altavoces</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Abrir el flujo de salida de los altavoces</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Abrir la interfaz de escritura de la reproducción de prueba</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Abrir la respuesta estimada y la corrección en el editor. Aún no se guarda ni aplica nada.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Abrir carpeta de actualización</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Abriendo la instalación de %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Naranja</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Altavoz para exteriores</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>La salida ya existe; elija otro nombre de archivo</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Dispositivo de salida</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>El dispositivo de salida ya no está disponible</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>La salida supera el límite RIFF/WAVE de 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Ganancia de salida</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>La salida no tiene canales de volumen</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Salida, búfer, apariencia, idioma, inicio y actualizaciones</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Salida general</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Azul pálido</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Verde pálido</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Paleta</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Altavoz de panel</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Papel</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Directorio superior</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Pegar</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Pico</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Pico antes del recorte: %1; muestras recortadas: %2; muestras no válidas: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Techo de pico</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Retención de picos</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Marcadores de pico</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Campana</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Filtro de campana</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Fósforo</translation>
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
      <translation>Ruido rosa</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Los flujos en directo de PipeWire admiten como máximo 64 canales; use el renderizado sin conexión para configuraciones mayores</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Falló el flujo de PipeWire</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Reproducir audio de prueba de bajo volumen y previsualizar los cambios sugeridos de ecualización de reproducción</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Reproducción</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Monitor de reproducción</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Fuente de reproducción</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Dispositivo de fuente de reproducción</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Reproduciendo un barrido logarítmico de 20 Hz a 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Reproduciendo ruido marrón durante unos %1 segundos</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Reproduciendo ruido rosa durante unos %1 segundos</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Reproduciendo audio de prueba de bajo volumen. Deténgalo si resulta incómodo.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Reproduciendo ruido blanco durante unos %1 segundos</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Conecte su micrófono para seleccionar un perfil de micrófono</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Ciruela</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>Pódcast</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>Pop</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>Altavoz de PA portátil</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Ganancia posterior</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Ganancia después de la ecualización</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>La ganancia de salida debe ser finita y estar entre -84 y +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Valor de ganancia posterior en decibelios</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Presencia</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Frecuencia de presencia</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Nombre del preajuste:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Impedir cambios en los preajustes, las bandas del ecualizador, la ganancia posterior y el balance</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Vista previa</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>La vista previa es temporal. Al cerrar el editor se restaura la corrección anterior.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Perfil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Detalles del perfil</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>El perfil supera el límite de 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>La biblioteca de perfiles supera 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Los metadatos del perfil son demasiado largos.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>El perfil debe poder leerse y ser menor de 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Los perfiles se aplican inmediatamente al seleccionarlos.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Los perfiles necesitan entre 1 y 32 filtros de corrección.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Fuentes de mediciones publicadas: &lt;a href="https://www.spinorama.org/"&gt;Mediciones de altavoces / ecualización&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Calibración Dayton por número de serie&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Calibración miniDSP por número de serie&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Gráficas de micrófonos Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Gráfica de respuesta del AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Mediciones de amplificadores&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Los perfiles publicados necesitan una fuente de medición HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>No se han podido comprobar las versiones publicadas. Use Abrir descargas de versiones; los instaladores descargados se siguen detectando localmente.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Respuesta publicada y curvas de corrección editables</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Está disponible la actualización publicada %1. Abra las descargas de versiones, instálela sobre esta versión y vuelva a abrir la aplicación.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>La actualización publicada %1 está disponible. Use Instalar actualización para descargarla, verificarla e instalarla.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Graves contundentes</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Morado</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Barrido logarítmico de bajo volumen</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Salir</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Salga de %1 antes de desinstalar la aplicación.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Salga de %1 antes de actualizar. Cerrar la ventana deja la aplicación en ejecución. No es necesario desinstalarla.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Salir de SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Salga de cualquier aplicación SoundCurrent en ejecución antes de cambiar el controlador compartido. Al desinstalar una aplicación se conserva el controlador si la otra aún lo utiliza.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Salga de todos los ecualizadores en ejecución antes de instalar el controlador. Al quitar la última aplicación de SoundCurrent, su desinstalador ofrece quitar VB-CABLE. Otros programas también pueden necesitar el cable. Los cables A/B adicionales no están incluidos.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Salir de la aplicación</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Cierre las aplicaciones SoundCurrent en ejecución y espere a que termine la recuperación del audio antes de cambiar el controlador de audio compartido.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Antes de cambiar VB-CABLE, cierre lo siguiente: %1.</translation>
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
      <translation>Leer el dispositivo de audio</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Leer el identificador del dispositivo de audio</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Leer el nombre del dispositivo de audio</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Leer las propiedades del dispositivo de audio</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Leer el audio del cable</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Leer la interfaz de captura del cable</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Leer la distribución de canales del cable</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Leer el tamaño del paquete del cable</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Leer la máscara de altavoces del cable</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Leer el identificador de la salida predeterminada</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Leer el dispositivo de salida predeterminado</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Leer el formato de mezcla del micrófono</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Leer el tamaño del paquete del micrófono</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Leer las muestras del micrófono</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Leer el tamaño del siguiente paquete del cable</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Leer el siguiente paquete del micrófono</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Leer el nivel de llenado del búfer de salida</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Leer el nivel de salida</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Leer el estado de silencio de la salida</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Leer el nivel de los altavoces</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Leer el formato de mezcla de los altavoces</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Leer el estado de silencio de los altavoces</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Leer la interfaz de salida de los altavoces</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Leer el volumen de los altavoces</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Leer el nivel de llenado del búfer de reproducción de prueba</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Leer el formato de mezcla de la salida virtual</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Trasero izquierdo</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Trasero derecho</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Lugares recientes</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Rojo</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Rehacer</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Rehacer último cambio deshecho del ecualizador</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Rehacer el último cambio deshecho en la página seleccionada (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Las comparaciones de referencia incluyen la fuente de sonido, la sala y el micrófono de referencia. No son una medición aislada ni certificada del micrófono.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Actualizar aplicaciones</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Actualizar dispositivos</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Las mediciones relativas incluyen la respuesta de los altavoces, la sala y el micrófono. Los cambios propuestos están limitados a 3 dB por frecuencia medida.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Liberar el audio del cable</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Liberar el paquete del micrófono</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Liberar el búfer de los altavoces</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Liberar el búfer de reproducción de prueba</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Avisarme cuando haya actualizaciones disponibles o sea necesario reiniciar</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>¿Eliminar VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Quitar punto</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Eliminar selección</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Eliminar ruta seleccionada</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>¿Eliminar también el controlador VB-CABLE compartido? Otros usuarios, aplicaciones de grabación o herramientas de voz pueden necesitarlo. Confirme para abrir el desinstalador oficial y haga clic en Remove Driver. Rechace para conservar el cable y desinstalar solo SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Cambiar de nombre</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Renderizar archivo de audio…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Renderizado cancelado; no se ha publicado ningún archivo de salida</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Renderizado: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Renderizado: canales %1 -&gt; %2, tramas %3 a %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Se han renderizado %1 canales. Muestras saturadas: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Renderizando…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Reparar la instalación incompleta de VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Restablecer</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Restablecer color de énfasis</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Restablecer todo</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>¿Restablecer todos los ajustes de la aplicación y salir? Se conservarán los perfiles de equipo personalizados y los archivos guardados. Esta acción no se puede deshacer.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Restablecer todas las rutas</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Restablecer efectos</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Restablecer tono del micrófono</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Restablecer a plano</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Datos de respuesta (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>La respuesta supera los 4096 puntos.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Las frecuencias de respuesta deben ser crecientes, con valores finitos dentro de los límites.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>La respuesta no tiene un rango de audio utilizable.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Importación de respuesta</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>La respuesta necesita entre 2 y 4096 puntos medidos.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Reinicie Windows antes de usar VB-CABLE. La configuración de audio ha finalizado, pero el controlador y sus ajustes requieren reiniciar el sistema.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Reinicie Windows antes de usar el ecualizador o los ajustes de VB-CABLE. Los cambios del controlador de audio requieren reiniciar el sistema.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Reiniciar ahora con el idioma y los formatos seleccionados. El audio se detiene brevemente mientras se reinicia la aplicación.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Restaurar valores predeterminados</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Restaurar el ajuste de ecualización que deshizo (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Restaurar el ajuste de ecualización anterior (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Reintentar</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Reverberación</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Amortiguación de la reverberación</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Caída de la reverberación</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Los ajustes de reverberación están fuera del intervalo admitido</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Mezcla de señal con reverberación</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Porcentaje de señal con reverberación</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Señal con reverberación · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Revisar perfil estimado</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Eco rítmico</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Derecha</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Idioma de prueba de derecha a izquierda</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Reverberación de sala</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Rosa</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>La ganancia de la ruta debe estar entre -120 y +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Rutas al canal de salida seleccionado</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Salvia</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Arena</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Guardar</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Guardar todo</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Guardar preajuste de ecualización</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Guardar configuración de Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Guardar todo como…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Guardar como</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Guardar copia</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Guardar imagen</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>¿Guardar el perfil modificado?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Guardar preajuste</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Guardar perfil</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Guardar perfil de respuesta del sistema</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Guarde su trabajo y salga de la aplicación en ejecución antes de continuar. Cerrar su ventana deja la aplicación funcionando en segundo plano.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Se ha guardado el preajuste «%1».</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Velocidad de desplazamiento</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Buscar marca, serie, modelo o condiciones de medición</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Segundo cable virtual para la ecualización del micrófono</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Seleccione un filtro para actualizarlo o elimine filtros antes de añadir más</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Seleccionar todo</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Seleccionar banda %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Seleccione entre una y ocho respuestas conocidas de componentes.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Seleccione esta banda para editar la frecuencia, la ganancia y Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>El dispositivo de audio seleccionado no está disponible</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Banda seleccionada</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Factor Q del filtro de la banda seleccionada</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frecuencia de la banda seleccionada</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Ganancia de la banda seleccionada</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Canal seleccionado</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Filtros de ecualización del canal seleccionado</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>El dispositivo de salida seleccionado ya no está disponible</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Se ha desconectado la salida seleccionada. Se ha cambiado a la salida automática.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Los altavoces seleccionados están desconectados</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Tonos separados de bajo volumen</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Ajustar los altavoces al nivel máximo para el EQ</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Ajustar el nivel de salida</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Ajustar el estado de silencio de la salida</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Establecer ruta</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Configurar %1 para %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Configurando el controlador compartido de %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Ajustes</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Ajustes &amp;&amp; calibración</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Se restablecieron los ajustes.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>No se puede leer la configuración o supera 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>El instalador no pudo comprobar el controlador. Puede volver a intentarlo con %1 en la aplicación o en el menú Inicio.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>El instalador abre el programa de instalación firmado de VB-Audio. Haga clic en Install Driver y reinicie Windows antes de usar el ecualizador o la configuración de VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>El EQ compartido y el EQ del canal superan 96 filtros; elimine algunos filtros del canal</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>La eliminación del controlador de audio compartido no se completó. Se ha conservado esta aplicación para que pueda volver a intentarlo. Salga de todas las aplicaciones SoundCurrent en ejecución y vuelva a intentar la desinstalación.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Acceso directo</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Los intervalos más cortos actualizan los niveles con mayor frecuencia y consumen más CPU; la entrega de audio puede limitar la frecuencia real</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Mostrar la curva de respuesta del EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Mostrar una línea de retención de pico descendente en cada nivel de frecuencia</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Mostrar controles avanzados</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Mostrar acordes</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Mostrar fecha de modificación</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Mostrar comandos anteriores</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Mostrar los ficheros ocultos</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Mostrar más comandos</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Mostrar lo que se reproduce</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Mostrar marcadores de pico en los niveles de frecuencia</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Mostrar notas suaves</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Mostrar solo los perfiles personalizados guardados.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Mostrar tamaño</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Mostrar tipo</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Lateral izquierdo</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Lateral derecho</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Barra lateral</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Tamaño</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Determinar el tamaño del búfer de captura</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Determinar el tamaño del búfer de salida</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Determinar el tamaño del búfer de reproducción de prueba</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Cielo</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Eco corto</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Pizarra</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Altavoces pequeños</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Sala pequeña</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Los búferes pequeños reducen el retardo, pero pueden causar chasquidos. Automático conserva los valores de Linux y solicita 40 ms en Windows. Los dispositivos pueden ajustar la solicitud. Aplicar reinicia brevemente el audio activo.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Agudos suaves</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Efectos de sonido</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio ya está presente. Si la configuración del controlador sigue habilitada, el instalador registrará esta aplicación y mantendrá el controlador compartido disponible para la otra aplicación SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio está listo. Abra la aplicación y elija sus altavoces o auriculares.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio proporciona su propia ruta de micrófono cuando está instalado. Con VB-CABLE, la ecualización simultánea de micrófono y altavoces requiere un segundo cable instalado por separado (A o B). Seleccione ese cable en las aplicaciones de grabación. El modo automático prefiere la ruta de SoundCurrent cuando está disponible.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio dirige la reproducción a través de la aplicación. Elija sus altavoces o auriculares físicos dentro de la aplicación. Sus controladores de hardware se conservan.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ ya está procesando la reproducción. Salga de él antes de activar SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Renderizador sin conexión de SoundCurrent Studio (no requiere dispositivo de audio)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Configuración completa de SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent necesita un punto de conexión de audio virtual para dirigir su reproducción y no instala ninguno. Instale un controlador de audio virtual desde el sitio web de su fabricante y reinicie Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Medición SoundCurrent con barrido o tonos; relativa a la mediana; ecualización del micrófono omitida. Puede incluir la ecualización de reproducción.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Barra de sonido</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Fuente</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Fuente: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Altavoz</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Calibración de altavoces &amp;&amp; sala</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Comprobación de altavoces + sala</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Medición de altavoces y sala</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>El filtro de altavoz supera los límites conservadores</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Fabricante de altavoces</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>La máscara de canales de altavoces no coincide con el número de canales</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Perfil del modelo de altavoz</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Detalles del perfil de altavoz</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>No se encuentra el recurso de perfil de altavoz</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Tipo de altavoz</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Corrección del modelo de altavoz/amplificador</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Espectrograma</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Espectro</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: la ganancia de corrección se limita a %1 y Q a %2. Se omiten los refuerzos por debajo de %3. Su preajuste de escucha se añade por separado.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Iniciar la captura del cable</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Iniciar la grabación del micrófono</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Empiece con un volumen bajo. Súbalo solo si el micrófono no capta los tonos.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Iniciar la salida de los altavoces</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Iniciar la reproducción de prueba</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Iniciar cuando abra mi sesión</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Inicio</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Acero</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Disminuir el valor</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Aumentar el valor</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Estéreo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Amplitud estéreo</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Piedra</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Detenga la calibración del micrófono antes de cambiar el controlador de audio.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Detener tonos</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Número de canales de Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Niveles de salida de los canales de Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Canales &amp;&amp; efectos de Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Preajuste de efectos de Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>El perfil de Studio contiene un campo booleano no válido</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>El perfil de Studio contiene un campo numérico no válido</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Canal seleccionado de Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Ajustes de Studio listos. Active la reproducción en la pestaña Ecualizador.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Configuración de Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Configuración de Studio cargada para revisión sin conexión. Desmarque la edición sin conexión para usarla en directo.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Configuración de Studio guardada.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Restar las respuestas medidas conocidas de la respuesta de la cadena y revisar la corrección estimada.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Se ha aplicado la ecualización sugerida. Use Guardar preajuste para conservarla.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Cambios sugeridos en la ecualización de reproducción</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Altavoz envolvente</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Color de énfasis del sistema</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Se ha abierto el editor de perfiles de respuesta del sistema. Los perfiles guardados están disponibles en la biblioteca de equipos.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Volumen del sistema</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Diálogos de TV</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>La duración de la cola de los efectos debe estar entre 0 y 30 segundos</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Verde azulado</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Probar los medidores de canal con una señal generada silenciosa</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Nivel de prueba</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>El nivel de prueba está fuera del rango permitido</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Modo de prueba</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Ese punto está demasiado cerca de una banda existente. Arrastre esa banda en su lugar.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Falta el paquete VB-CABLE. Repare la instalación de SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>El procesador de audio se ha detenido inesperadamente.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Falta el asistente de comprobación de disponibilidad de audio. Repare la instalación de SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>La biblioteca personalizada admite hasta 256 perfiles.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>El instalador descargado cambió después de verificarse. No se instaló nada.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>El instalador descargado no coincide con la suma de comprobación publicada de la versión y se eliminó. No se instaló nada.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>El instalador descargado tiene una firma digital no válida y se eliminó. No se instaló nada.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>El gestor de controladores no está firmado. Instale una versión firmada de SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>El paquete del controlador está incompleto o Windows no puede verificar su firma.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>El ecualizador ya tiene el máximo de bandas (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Se eliminó la instalación incompleta de VB-CABLE. Reinicie Windows, abra %1 de nuevo, haga clic en Install Driver y reinicie una vez más.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>No se pudo iniciar el instalador. Abra la carpeta de actualizaciones y ejecútelo después de salir.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Falta el asistente de configuración que conserva las rutas de audio.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Falta el gestor de controladores compartido. Repare la instalación de la aplicación.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>No se pudo guardar la actualización en la carpeta de actualizaciones. No se instaló nada.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>No se pudo verificar la actualización porque falta la suma de comprobación publicada. No se instaló nada.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>La descarga de la actualización no terminó. No se instaló nada.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>La respuesta de actualización no era válida. No se ha abierto ningún instalador.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>La firma de la versión de la actualización falta o no es válida. No se instaló nada.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Tema</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Predeterminado del tema</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Esta disposición de Studio tiene más canales que el dispositivo de salida. Use la edición sin conexión o seleccione un dispositivo compatible.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Esto importa la RESPUESTA medida, no ganancias de ecualización ya invertidas. Confirme el tipo de equipo. El nivel de presión sonora absoluto requiere normalización antes de importar.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Es una respuesta residual estimada, no una medición certificada del equipo. Incluye los efectos desconocidos de la sala, el micrófono, la ropa, la colocación o la interfaz. Las curvas publicadas pueden no corresponder a su instalación. No corrija cancelaciones profundas ni frecuencias sin medir.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Este perfil ha cambiado. ¿Guardar una copia personalizada antes de salir?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Se ha agotado el tiempo de espera del dispositivo de salida del ecualizador: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Ha llegado demasiado poco audio de prueba al micrófono. Acérquelo o suba ligeramente el nivel de prueba.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Demasiados filtros en un canal de Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Demasiadas conexiones de audio de Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Altavoz de PA para giras</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Marcadores de transitorios</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Cobertura de traducción: %1 de %2 mensajes. Las traducciones que faltan se muestran en inglés. Los paquetes de idioma no están verificados y esperan revisión por hablantes nativos.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Detalle de agudos</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Ajuste de ganancia</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Ajuste de ganancia · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Archivo WAVE truncado</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Cabecera de bloque truncada</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Estructura de formato WAVE extensible truncada</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Afinador</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Desactivar ecualizador</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Activar ecualizador</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Convertir los datos de respuesta medidos en una curva de corrección.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Active el ecualizador o el EQ del micrófono antes de la vista previa.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Desactive la reproducción antes de aplicar una nueva configuración de canales en directo</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Tipo</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukelele</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Equipo sin clasificar</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Deshacer</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Deshacer último cambio del ecualizador</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Deshacer el último cambio de la página seleccionada (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Desinstalar</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Desconocido</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Aplicación desconocida</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Opción desconocida: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Desbloquear ecualizador</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Desbloquee los controles y termine la medición antes de editar perfiles.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Activar el sonido de los altavoces para el EQ</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Formato de perfil de Studio no compatible</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Frecuencia de muestreo o número de canales WAVE no compatible</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Número de canales del cable no compatible</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Esquema de perfil de equipo no compatible (se esperaba 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Esquema de perfil de equipo no compatible (se esperaba 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Subtipo de WAVE extensible no compatible</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Tipo de filtro no compatible.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Disposición de canales de micrófono no compatible</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Formato de grabación no compatible</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Distribución de canales de los altavoces o frecuencia de muestreo no compatible</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Formato de muestras de la mezcla de los altavoces no compatible</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Esquema de perfil de altavoz no compatible</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Actualizar</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>La actualización %1 se descargó y verificó: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>La actualización %1 está descargada: %2. Salga, instálela sobre la aplicación existente y vuelva a abrirla.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>La actualización %1 está firmada con la clave de versiones de SoundCurrent y coincide con sus sumas de comprobación publicadas.

%2 se cerrará y se abrirá el instalador. ¿Instalar ahora?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Carpeta de descarga de actualizaciones</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Actualizar selección</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Uso: %1 [opciones]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Use una sala silenciosa. Mide conjuntamente los altavoces, la sala y el micrófono; los resultados incluyen la respuesta del micrófono.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Use una medición importada de la cadena completa. Seleccione solo las respuestas medidas de los componentes de esa cadena. Nunca se restan los filtros correctores.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Usar idioma del sistema</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Usar configuración regional del sistema</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Usar el perfil seleccionado para este equipo.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Uso sin controlador de audio virtual: elija una salida libre sin nada conectado, configurada a 48 kHz. Todo lo que se conecte a ella reproducirá también el sonido sin procesar.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Respuesta de frecuencia relativa importada por el usuario; indique la orientación / el número de serie del micrófono o las condiciones de medición del altavoz antes de usarla.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Perfil creado por el usuario</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE tiene un registro de controlador, pero no hay puntos de conexión de audio utilizables. El instalador ofrece una reparación: quitar el controlador, reiniciar, reinstalar y reiniciar otra vez.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE ya está instalado. Si acaba de instalarse o actualizarse, reinicie Windows antes de usar el ecualizador o los ajustes de VB-CABLE. De lo contrario, seleccione sus altavoces en SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE ya está presente y se reutilizará. SoundCurrent restaura su salida habitual cuando se desactiva o cuando utiliza %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE no está instalado. Abra "%1" y reinicie Windows antes de abrir los ajustes del cable.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE no está presente. Reinicie Windows si se le solicitó y vuelva a intentar la configuración de audio.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE sigue presente. Si la eliminación solicitó reiniciar, reinicie Windows e intente desinstalar SoundCurrent de nuevo; de lo contrario, complete Remove Driver en el instalador oficial.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>La suma de comprobación del paquete VB-CABLE no coincide. Repare la instalación.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>La eliminación de VB-CABLE no se completó. Se ha conservado esta aplicación para que pueda volver a intentarlo.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE dirige la reproducción a través de la aplicación. Seleccione los altavoces en SoundCurrent. VB-CABLE es software de VB-Audio financiado por donaciones: https://vb-cable.com — las donaciones son bienvenidas.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Ajustes de VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>No se pudieron abrir los ajustes de VB-CABLE. Reinicie Windows si el controlador acaba de instalarse o actualizarse y vuelva a intentarlo.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>La configuración de VB-CABLE ha finalizado. Reinicie Windows ahora antes de usar el ecualizador o los ajustes de VB-CABLE. Se conservaron los dispositivos de audio predeterminados anteriores que seguían disponibles.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>La instalación de VB-CABLE requiere reiniciar Windows. Reinicie antes de usar el ecualizador o abrir la configuración de VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>La configuración de VB-CABLE se canceló o no finalizó (código %1). SoundCurrent sigue instalado para poder intentarlo de nuevo.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE sigue sin tener dispositivos de reproducción o grabación utilizables. Complete Remove Driver en el instalador oficial, reinicie Windows y vuelva a abrir %1 para reinstalarlo. CABLE Input y CABLE Output deben estar habilitados en la configuración de sonido de Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>La configuración del volumen de VB-CABLE está incompleta (código %1). SoundCurrent sigue instalado. Abra la configuración del controlador de audio con aprobación de administrador y reinicie Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>Se conservó VB-CABLE porque la otra aplicación SoundCurrent está instalada. Elimínelo con la última aplicación si ningún otro programa lo necesita.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vectorescopio</translation>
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
      <translation>Violín</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>La salida virtual requiere una distribución de canales compatible de 48 kHz en coma flotante</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Voces destacadas</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Voz</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Audio WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>La salida WAVE supera su longitud declarada</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Esperando un micrófono.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Cálido</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Sala cálida</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Calidez</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Forma de onda</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Adónde envía Windows el sonido para procesarlo: SoundCurrent Audio u otro controlador de audio virtual. Debe usar 48 kHz y se oculta de la lista de salidas mientras está seleccionado.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Ruido blanco</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Sistema de escucha completo</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Anchura</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM para el audio de Windows no está disponible</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows no pudo verificar la firma del ejecutable de VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows tiene un registro de controlador de VB-CABLE, pero no hay puntos de conexión del cable utilizables. Compruebe primero que CABLE Input y CABLE Output estén habilitados en la configuración de sonido de Windows. Para reinstalar: haga clic en Remove Driver en el instalador oficial que se abre a continuación, reinicie Windows, vuelva a abrir %1 en la aplicación y haga clic en Install Driver. Reinicie otra vez antes de reproducir audio a través de SoundCurrent. Quitar este cable compartido afecta a otras aplicaciones que lo usan.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows tiene un registro del controlador VB-CABLE, pero su punto de conexión de reproducción o grabación no está disponible. Si ya reinició, abra %1 para repararlo. Active CABLE Input y CABLE Output en los ajustes de sonido de Windows si están desactivados.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows solicitará la aprobación del administrador para el gestor de controladores firmado. El instalador le indicará si es necesario reiniciar.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Vino</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Escribir en el búfer de los altavoces</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Escribir la reproducción de prueba</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Número incorrecto de campos separados por dos puntos</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Sí</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Sí a todo</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Un valor de cero desactiva cada efecto. Estos efectos de escucha se aplican a la reproducción de los altavoces, no a la corrección del micrófono.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>añadir 0-30 segundos para renderizar las colas de los efectos</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>omitir EQ, efectos, ganancias y silencio</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>desactivar el margen de nivel automático del EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>ganancia explícita de matriz; cualquier ruta elimina las rutas predeterminadas</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>idioma de la interfaz; los códigos no admitidos usan inglés</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>paso alto opcional del canal</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>paso bajo opcional del canal (p. ej., LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>ajuste de nivel del canal de salida, de -60 a +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>ganancia posterior global, de -84 a +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ de campana para un canal de salida; repetir según sea necesario</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporción de señal procesada 0-1 (activa el retardo)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporción de señal procesada 0-1 (activa la reverberación)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>