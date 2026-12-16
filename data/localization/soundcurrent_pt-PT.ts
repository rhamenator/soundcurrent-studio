<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="pt_PT" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (atualmente selecionado)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (modelo original; não SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (seleção restaurada)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [personalizado]</translation>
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
      <translation> · nenhum microfone USB detetado</translation>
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

Detalhes técnicos:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Pasta não encontrada.
Verifique se o nome da pasta está correto.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Ficheiro não encontrado.
Verifique se o nome do ficheiro está correto.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
A aplicação permanece aberta; as suas definições foram mantidas.</translation>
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
Importar para a sua biblioteca?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: nível medido %2%3 dB; correção sugerida %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: sinal %2, ruído de fundo %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: nível demasiado baixo para medir</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 já existe.
Pretende substituí-lo?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 desligado. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Falha na operação: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 já está em execução ou o bloqueio da instância não está disponível</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 está em execução. Encerre-o antes de utilizar o SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>A instalação do %1 não foi concluída. O %2 está instalado. Utilize %3 no menu Iniciar para tentar novamente; consulte os detalhes da instalação para saber o motivo.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>A instalação do %1 não foi concluída. Tente novamente através do atalho no menu Iniciar.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' está protegido contra escrita.
Pretende eliminá-lo mesmo assim?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 segundos (predefinição: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (predefinição: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (predefinição: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (predefinição: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 canais de saída (predefinição: número de canais de entrada)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 canais</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Um componente não pode ser subtraído duas vezes nem de si próprio.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>É necessária uma resposta medida da cadeia; não se podem subtrair filtros corretivos.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>É necessária uma resposta medida do componente; não se podem subtrair filtros corretivos.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>É necessária uma pasta privada de execução do utilizador</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Interromper</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Cor de destaque</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Acústico</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Ativo / passivo / desconhecido</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Adicionar um perfil JSON à biblioteca guardada.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Adicionar filtro</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Adicionar ponto</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Ajuste a saída de -60 a +12 dB após a equalização. Um ganho superior pode causar saturação.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Ajustar esta banda tonal em relação ao perfil de voz natural</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Equalizador ajustável para todo o sistema com PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Avançado</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Controlos avançados de efeitos</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Ar</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Todas as marcas</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Todos os equipamentos</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Todas as séries</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Todos os ficheiros (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Todos os fabricantes</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Todos os tipos de coluna</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Todos os subtipos</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Permitir uma saída real como fonte de reprodução</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Remover também o VB-CABLE (usa o removedor oficial; é necessário reiniciar)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Âmbar</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Detalhes do amplificador</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Amplificador</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Amplificador / recetor</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Perfil do modelo de amplificador</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Detalhes do perfil do amplificador</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Os perfis de amplificador requerem medições elétricas com carga da coluna, entrada e definições de tonalidade conhecidas. Importe um ficheiro de correção medida; não são deduzidas curvas do amplificador a partir de especificações comerciais.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitude</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Foi instalada uma atualização da aplicação. Use Sair e volte a abri-la para a carregar; fechar esta janela mantém a versão anterior em execução.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Análise &amp;&amp; calibração</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Taxa de amostragem da análise</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Já está em execução outro dispositivo de saída SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Está em execução outra aplicação SoundCurrent ou uma configuração de controlador de áudio. Feche-a antes de abrir esta aplicação.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Está em execução outro equalizador SoundCurrent. Saia do EQ ou Studio antes de abrir a outra aplicação.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Está em execução outro filtro de microfone SoundCurrent</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Existe outro percurso de equalização: %1. Feche-o antes de usar o SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Aspeto</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Misturador de aplicações</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Os fluxos das aplicações não estão disponíveis. São necessários o serviço de compatibilidade PulseAudio do PipeWire e o pactl.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Fluxos das aplicações no dispositivo de saída atual. Estes controlos alteram os volumes por aplicação do sistema operativo.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Atualização da aplicação</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Atualizações da aplicação</translation>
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
      <translation>Aplicar a correção do amplificador?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Aplicar alterações</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Aplique apenas se estas condições corresponderem ao seu sistema.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Aplicar perfil</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Aplicar definições</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Aplicar equalização sugerida</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Tem a certeza de que pretende eliminar '%1'?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>As setas ajustam o ponto selecionado; Delete remove-o.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>A ponte de áudio não iniciou</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Armazenamento de áudio em memória intermédia</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Configuração do controlador de áudio</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>A configuração do controlador de áudio foi concluída. Reinicie o Windows antes de utilizar o SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>A configuração do controlador de áudio não foi concluída: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Erro de áudio: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Assistente de recuperação do áudio</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Não foi possível iniciar o auxiliar de recuperação da rota de áudio. Repare ou reinstale o SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Configuração de áudio</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Não foi possível concluir a configuração de áudio</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>A configuração de áudio falhou. Se o VB-CABLE acabou de ser instalado, reinicie o Windows e tente novamente.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>O programa de configuração de áudio não está disponível. Repare ou reinstale o SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>A configuração de áudio está em execução. O processamento está em pausa; a aplicação permanece aberta.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Margem automática %1 dB</translation>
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
      <translation>Automático (seguir dispositivos ligados)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automático (seguir microfones ligados)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Margem automática do equalizador</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Encaminhamento automático de áudio indisponível</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Intervalo automático</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Ajustar automaticamente o som de um microfone ligado; clique para ignorar a equalização do microfone</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Média</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Espectro médio</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Anterior</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Cor de fundo</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Balanço</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Posição do balanço</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Equilibrado</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Ganho da banda %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Bandas</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>As barras junto aos controlos deslizantes mostram os níveis estimados após a equalização. Os valores de pico a vermelho alertam para possível saturação.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Reforço de graves</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Redução de graves</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Realce de graves</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>O realce de graves acrescenta peso às frequências baixas; a presença acrescenta detalhe às frequências altas; a largura estéreo alarga a imagem estéreo; a reverberação de sala acrescenta reflexões da sala; a compressão nivela os níveis e eleva as passagens mais baixas sob um teto de pico. Podem aumentar o nível de saída.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Frequência dos graves</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Baixo elétrico</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Preto</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Azul</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Coluna de prateleira</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Som de caixa</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Marca</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>A marca, a série e o modelo são obrigatórios (máximo de 120 caracteres cada).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Brilhante</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Castanho</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Ruído castanho</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Explorar todos os perfis de equipamento / editor</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Bordéus</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Ignorar processamento do Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>O pacote do cabo excede a capacidade do buffer de captura</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>O ponto de extremidade de gravação do cabo virtual não suporta áudio estéreo de vírgula flutuante a 48 kHz em modo partilhado</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Sinal de teste de calibração</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Nível do tom de calibração</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>A calibração funciona com as vistas de gráfico. Escolha uma vista diferente do Afinador.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Cancelar</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Cancelar renderização</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Não é possível adquirir o bloqueio de sessão partilhado do SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Não foi possível ligar os fluxos PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Não foi possível criar o ciclo PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Não foi possível criar os fluxos PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Não é possível criar a pasta de perfis de amplificador.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Não é possível criar o ficheiro WAVE de saída</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Não é possível criar a pasta temporária de saída</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Não é possível criar a pasta de perfis.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Não é possível criar o bloqueio de sessão partilhado do SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Não é possível criar a pasta de definições do utilizador</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Não é possível concluir a verificação dos equalizadores em execução; o SoundCurrent não ativará o processamento.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Não é possível concluir a gravação do perfil de amplificador.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Não é possível concluir a gravação da biblioteca de perfis.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Não é possível concluir a gravação da configuração.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Não é possível verificar os equalizadores em execução; o SoundCurrent não ativará o processamento.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Não é possível abrir o ficheiro WAVE de entrada</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Não é possível proteger a pasta temporária de saída</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Não é possível publicar a saída: %1; escolha um novo nome num sistema de ficheiros que suporte ligações físicas</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Não é possível ler a biblioteca de perfis.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Não é possível ler o perfil ou o ficheiro excede 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Não é possível ler a resposta ou o ficheiro excede 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Não é possível guardar o perfil de amplificador.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Não é possível guardar a biblioteca de perfis.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Não é possível guardar o perfil.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Não é possível guardar a configuração</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Não é possível posicionar a leitura nos dados de áudio WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Não é possível iniciar a medição: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Bytes capturados: %1, bytes de ruído: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Capturar referência</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Violoncelo</translation>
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
      <translation>Coluna central</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Alterar o dispositivo de áudio predefinido</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Mudar para a vista detalhada</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Mudar para a vista de lista</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>As alterações são aplicadas imediatamente</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>As alterações têm efeito imediato. Escuro é o aspeto original do SoundCurrent. Seguir o sistema alterna entre Escuro e Claro de acordo com a definição do sistema e usa Contraste elevado quando está ativado. Qualquer cor de destaque pode ser usada com qualquer tema e é ajustada quando necessário para que o texto continue legível.</translation>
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
      <translation>O número de configurações de canais não corresponde ao motor</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Ganho do canal em passos de meio dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Os índices dos canais começam em 1 e devem corresponder a canais existentes</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Os índices dos canais começam em 1. Os ficheiros de saída existentes nunca são substituídos.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Medidores dos canais</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Misturador de canais</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Canais</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Canais e percursos</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Procurar atualizações</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>A verificar %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>A procurar atualizações publicadas…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Verifica versões publicadas e instaladores descarregados. Nenhuma atualização é instalada automaticamente.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Escolher</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Escolha um nome diferente dos nomes dos predefinidos integrados.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Escolha uma origem de reprodução</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Escolha uma única ação de configuração de áudio.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Escolher pasta de atualizações…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Cromático</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>O bloco ultrapassa os limites RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Coluna de cinema</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Clareza</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Clássica</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Voz clara</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Remover correções de equipamento importadas</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Clique para ativar ou desativar o equalizador</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Risco de saturação · pico estimado %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Fechar</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Fechar a janela e manter a correção aplicada.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Coluna de sonorização em coluna</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Resposta combinada de colunas/amplificador/microfone/sala; não é uma medição isolada de um equipamento. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Compressão</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Ataque do compressor</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Razão do compressor</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Libertação do compressor</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Limiar do compressor</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Condições</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Ligue uma saída e um microfone antes de medir.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Ligar o áudio</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Coluna com largura de feixe constante</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Copiar</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>EQ de correção</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Filtros de correção:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Perfil de correção (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Não foi possível alocar a memória de estado dos efeitos</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Não foi possível fechar o ficheiro WAVE de saída</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Não foi possível criar uma pasta de teste privada</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Não foi possível criar a pasta de configuração do microfone</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Não foi possível criar a pasta de predefinidos.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Não foi possível criar o varrimento de frequência a baixo volume</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Não foi possível criar o tom de teste</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Não foi possível criar o socket de ativação local para %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Não foi possível eliminar a pasta.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Não foi possível concluir a gravação do predefinido.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Não foi possível descarregar a memória intermédia de saída WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Não foi possível inicializar o COM para áudio do Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Não foi possível abrir a forma de onda de teste</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Não foi possível reproduzir o áudio de teste a baixo volume</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Não foi possível reproduzir o áudio de teste através da saída selecionada</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Não foi possível ler o volume de saída</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Não foi possível executar %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Não foi possível guardar o predefinido.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Não foi possível iniciar a configuração de áudio: %1. A aplicação permanece aberta.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Não foi possível iniciar a captura do microfone</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Não foi possível iniciar o filtro do microfone</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Não foi possível iniciar a proteção do volume de saída</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Não foi possível iniciar a monitorização da reprodução</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Não foi possível iniciar a medição.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Não foi possível atualizar as definições de arranque.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Não foi possível escrever os dados de áudio WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Não foi possível escrever o cabeçalho WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Não foi possível escrever o varrimento de frequência</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Não foi possível escrever a configuração do microfone</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Não foi possível escrever o tom de teste</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Contar os dispositivos de áudio</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Criar uma nova pasta</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Criar um novo perfil de correção.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Criar perfil de microfone</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Criar nova pasta</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Criar perfil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Equalização atual mantida.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Personalizado</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Cor de destaque personalizada, como #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Fundo personalizado</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Cor de fundo personalizada, como #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Cor personalizada</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Cópia personalizada de %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Cortar</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Amortecimento</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dança</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Escuro</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Data de modificação</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Decaimento</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Graves profundos</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Atraso / eco</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>As definições de atraso estão fora do intervalo suportado</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Tempo de atraso</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Mistura do sinal com atraso</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Percentagem do sinal com atraso</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Sinal com atraso · %1%</translation>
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
      <translation>Ganga</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Os metadados da derivação excedem 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Os metadados da derivação requerem um perfil estimado.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Vista detalhada</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Pastas</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Pasta:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Desativar acesso ao microfone</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Descartar</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Limite superior da visualização</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Sensibilidade da visualização</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Doar</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Faça duplo clique num ponto vazio do gráfico para adicionar aí uma banda.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>A transferir a atualização %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>A transferir a atualização %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Transfere o instalador da versão do GitHub desta aplicação, verifica a assinatura da versão e as somas SHA-256 e pergunta antes de instalar.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Arraste os pontos da curva ou ajuste a banda selecionada abaixo.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Arraste os pontos para definir a correção. Faça duplo clique para adicionar um ponto.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Esvaziar o buffer de reprodução de teste</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>As correções desenhadas são ajustes de audição, não medições do equipamento.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Unidade</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>A configuração do controlador falhou (código %1). Não foram alteradas definições de segurança do Windows.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Sem efeito</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Ligação de áudio do Studio duplicada</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Crepúsculo</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Eco e espaço</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Editar / guardar cópia</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Editar uma cópia sem alterar o original.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Predefinido de efeitos</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Cauda do efeito</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Efeitos</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Os efeitos excedem o limite de 128 MiB de memória de estado da pré-visualização</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Eletrónica</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Melhorias sonoras fora dos intervalos suportados</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Enumerar os dispositivos de áudio</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Enumerar os dispositivos</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Equalizador</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Páginas de equalizador e configuração</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Conflito entre equalizadores</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Curva do equalizador. Selecione um ponto ou arraste-o para ajustar a frequência e o ganho.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>O equalizador está desativado. O Windows selecionou diretamente a saída física.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>O equalizador está desativado. O áudio usa a sua saída normal.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>O equalizador continua em execução. Use o ícone na área de notificação para voltar a abrir ou sair.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Equalizador desativado</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Equalizador ativado</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Ativar ou desativar equalizador</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Marca do equipamento</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Série do equipamento</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>O tipo de equipamento deve ser coluna, microfone ou amplificador.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Perfil de equipamento (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Editor de perfis de equipamento</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Perfis de equipamento (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Perfis de equipamento por marca, série e modelo</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Perfis de equipamento — marca / série / modelo</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Recurso de equipamento em falta.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Subtipo de equipamento</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Tipo de equipamento</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Expresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Estimar perfil</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Nível de saída estimado perto da banda %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Saída estimada perto de %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Pico de saída estimado e risco de saturação</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Nível geral de saída estimado</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Pico geral de saída estimado: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Pico estimado %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Pico estimado: equalizador desativado</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Pico estimado: à espera de áudio</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Nível estimado após a equalização perto desta frequência</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Pico de saída estimado após a equalização, incluindo ganho final e balanço</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Perfil estimado</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>O esquema 4 requer o estado de perfil estimado.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Perfis estimados requerem metadados da derivação.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Perfis estimados requerem método e limitações.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>A resposta estimada excede o intervalo suportado.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Número excessivo de blocos RIFF</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Sair do SoundCurrent Studio e restaurar o áudio normal</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Idioma de teste com texto expandido</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Expansão / compressão</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Era esperado um perfil de equipamento JSON. Importe texto de resposta com o botão de importação de resposta.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Eram esperadas a frequência em Hz e a resposta relativa medida em dB em cada linha de dados.</translation>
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
      <translation>Exportar o perfil selecionado para um ficheiro JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Tamanho da FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Passos em jogos FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Série</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Realimentação</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Ficheiro</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Nome do ficheiro:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Ficheiros</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Ficheiros do tipo:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Fator Q do filtro</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Tipo de filtro</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Os valores dos filtros devem ser números.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Os filtros excedem os limites de frequência, ganho ou Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Procurar pasta</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Plano</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Coluna de chão</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Pasta</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Seguir o sistema</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Floresta</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Seguinte</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Quadros: %1 · FFT: %2 ms · Resolução: %3 · Janela: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Congelar visualização</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frequência</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frequência Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Escala de frequência</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Efeitos nos canais frontais E/D (mono suportado); os restantes canais mantêm os próprios efeitos do Studio. Um valor zero ignora cada efeito.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Frontal esquerdo</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Frontal direito</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Ganho</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Ganho / polaridade</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Ganho dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Jogos</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Recuar</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Avançar</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Ir para a pasta superior</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Dourado</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafite</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Cinzento</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Verde</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Grelha</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Guitarra</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Auscultadores</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Urze</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Ajuda</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Ocultar controlos avançados</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Contraste elevado</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Passa-alto</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Prateleira de agudos</translation>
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
      <translation>Duração do histórico</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Quantos decibéis o gráfico mostra abaixo do topo. Aumente-o para ver o ruído de fundo. Ctrl+roda do rato sobre o gráfico também o altera.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Compreendo que os efeitos desconhecidos da sala, microfone, roupa e posicionamento permanecem nesta estimativa.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Gelo</translation>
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
      <translation>Importar, criar e editar perfis de equipamento</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Importar perfil de equipamento</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Importar correção medida do amplificador</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Importar perfil medido</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Importar o perfil?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Importar resposta relativa medida</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Importar texto de resposta</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>%1 importado; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Coluna de embutir na parede</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Incluir versões de pré-lançamento</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Saída WAVE incompleta</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Inicializar a captura de áudio</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Inicializar a gravação do microfone</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Inicializar a saída das colunas</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Inicializar a reprodução de teste</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Ficheiro WAVE de entrada</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Canal de entrada</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Ganho de entrada</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>A entrada tem mais canais do que a disposição do Studio; escolha uma disposição igual ou maior</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>O ficheiro de entrada é demasiado curto para RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Entrada: PCM16/24/32 ou float32 RIFF/WAVE. Saída: float32 em WAVE extensível.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Instale o SoundCurrent Audio através da configuração do controlador de áudio e reabra a aplicação para ativar o encaminhamento do microfone.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Instalar o VB-CABLE se estiver em falta (autorização de administrador)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Instale os novos pacotes sobre esta versão; não é necessário desinstalar. Os predefinidos e perfis são mantidos. Guarde o trabalho, use Sair (fechar a janela mantém a aplicação em execução), instale a atualização e volte a abrir.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Instale ou atualize o %1. Não é necessário desinstalar uma versão anterior. As suas definições, predefinições e perfis de equipamento serão mantidos.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Instalar ou atualizar o controlador partilhado SoundCurrent Audio</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Instalar atualização</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Versão instalada: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrumento</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Idioma da interface</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Banda de EQ inválida</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Tamanho RIFF inválido</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Número de canais do Studio inválido</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Nome do canal do Studio ou lista de filtros inválidos</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Número de canais do perfil do Studio inválido</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Ligação de áudio do Studio inválida</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Matriz de encaminhamento do Studio inválida</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Definições do Studio inválidas</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Alinhamento de quadros ou taxa de bytes WAVE inválidos</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Memória intermédia de leitura WAVE inválida</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Definições de análise inválidas. A janela FFT deve ter no máximo 250 ms e as frequências devem ficar dentro da banda de áudio capturada.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Encaminhamento de áudio inválido: a captura de retorno requer uma fonte de reprodução separada</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Processo requerente da configuração de áudio inválido.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Áudio de calibração inválido</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Ganho de canal inválido ou demasiadas bandas de EQ</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Número de parâmetros de melhoria sonora inválido</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Tipo de dados de um parâmetro de melhoria sonora inválido</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Definições de melhoria do som inválidas</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Definições do equalizador inválidas</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Subtipo de equipamento ou tipo de alimentação inválido</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Tipo de equipamento estimado inválido.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Estado de perfil estimado inválido.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Tipo de filtro inválido</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Filtro inválido.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Argumento numérico finito inválido</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Formato WAVE de vírgula flutuante inválido</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Ganho de entrada inválido</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Perfil medido do amplificador inválido. Requer modelo, fonte de medição HTTPS, condições e 1–16 filtros PK/LS/HS dentro dos limites. Consulte o formato do perfil no README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Ajuste do microfone inválido</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Resposta medida inválida ou desordenada.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Dados de resposta inválidos ou desordenados.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Formato WAVE de saída inválido</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Máscara de canais dos altifalantes de saída inválida</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Memória intermédia de processamento inválida</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Biblioteca de perfis inválida.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Resposta do pactl inválida</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Ponto de resposta inválido.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Índices de canais ou coeficiente de mistura inválidos</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Valor numérico de ligação de áudio inválido</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Memória intermédia de encaminhamento inválida</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Matriz de encaminhamento inválida</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Número de filtros de correção de coluna inválido</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Tipo de filtro de coluna inválido</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Identidade da coluna inválida</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Formato de mistura das colunas inválido</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Número de bits válidos incorreto</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Manter equalização atual</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>A origem de reprodução anterior foi mantida.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Respostas conhecidas dos componentes</translation>
    </message>
    <message>
      <source>L</source>
      <translation>E</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Idioma e definições regionais</translation>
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
      <translation>Disposição de canais</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Esquerda</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Balanço esquerda-direita</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Intervalo de atualização do indicador de nível</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Atualização de níveis</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>A biblioteca excede 16 MiB.</translation>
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
      <translation>Linear</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Ganho linear do percurso (negativo = inverter)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Listar os dispositivos de áudio</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Lista de locais e marcadores</translation>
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
      <translation>Predefinido de escuta</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Ao vivo</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>A disposição ativa difere da disposição preparada</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Carregar predefinição</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Bloquear equalizador</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Bloquear definições do equalizador</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logarítmica</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Procurar em:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Compensação loudness</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Passa-baixo</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Prateleira de graves</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Filtro shelving de graves</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Ganho de compensação</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Gerir perfis</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Bandolim</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Fabricante</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Frequência máxima</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Foi atingido o máximo de 32 perfis de amplificador.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Largura estéreo máxima</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Medir</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Meça com um microfone como as colunas e a sala alteram o som e pré-visualize as correções de EQ de reprodução sugeridas.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Medir a resposta de colunas, sala e microfone</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Cadeia medida</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Posição de audição medida</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>A correção medida do modelo é adicionada à sua equalização de escuta. Pode continuar a acrescentar graves ou ajustar qualquer banda. Inclui limites de ganho conservadores; os efeitos da sala e do amplificador requerem uma medição do sistema.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Resposta medida</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Resposta medida, quando fornecida. A escala vertical está em dB relativos.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>As respostas medidas têm de se sobrepor em pelo menos duas oitavas.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>As condições de medição são obrigatórias.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Condições de medição: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Os dados de medição estavam incompletos.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>A medição falhou. Experimente um nível de teste mais alto ou aproxime o microfone.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>A medição falhou: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Medição interrompida.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Medição: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Os medidores mostram a reprodução atual</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Ganho do microfone</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Microfone</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Ajuste %1 do microfone</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>A equalização do microfone está desativada.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>O acesso ao microfone está desativado.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>A ponte de áudio do microfone não iniciou</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>A captura do microfone parou durante a reprodução</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>A captura do microfone parou durante o teste</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Erro do microfone: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>O filtro do microfone não apareceu</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>O filtro do microfone desapareceu</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Ajuste do ganho do microfone</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Dispositivo de entrada do microfone</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>O processamento da gravação do microfone bloqueou</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>A gravação do microfone está a saturar. Reduza o ganho ou o reforço do microfone e repita a medição.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Resposta do microfone</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Percurso do microfone</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>O tempo de espera para iniciar o microfone expirou</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Meia-noite</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Frequência mínima</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Menta</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Byte de preenchimento RIFF em falta</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Valor da opção em falta</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Dados de áudio WAVE em falta ou incompletos</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Metadados de formato WAVE em falta, duplicados ou demasiado grandes</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Mistura</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Misturador</translation>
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
      <translation>Mova para a direita para alargar o ajuste.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Mova para E ou D para reduzir o canal oposto; o centro mantém ambos no nível máximo</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Filmes</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Não são suportados vários blocos de dados WAVE</translation>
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
      <translation>O meu equipamento</translation>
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
      <translation>Equalização natural do microfone</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Equalização natural do microfone ativada · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Ativar ou desativar equalização natural do microfone</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Azul-marinho</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Nova pasta</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Novo perfil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Novo ficheiro WAVE renderizado</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Escuta noturna</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Não</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Não existem fluxos de áudio de aplicações ativos.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Nenhuma rota de áudio encontrada</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Nenhuma correção de equipamento importada selecionada.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Nenhuma correção medida do amplificador selecionada. As especificações comerciais do intervalo de frequência não são suficientes para deduzir uma curva de correção.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Nenhum microfone ligado.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Nenhuma correção de modelo selecionada. A sua equalização de escuta funciona normalmente.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Não foi encontrada uma versão publicada mais recente. Os instaladores descarregados também são verificados.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Nenhum dispositivo de saída disponível.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Nenhum dispositivo de saída ligado.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Não foi escolhida uma origem de reprodução, pelo que está a ser utilizado %1. Pode alterá-la em Origem de reprodução.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Não a tudo</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Nenhum — usar a minha equalização</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Dados de referência de banda larga insuficientes.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Grelha de notas</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>A reproduzir: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Formato de números e datas</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Número de bandas do equalizador</translation>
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
      <translation>Oitava</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Offline</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Renderização WAVE offline</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Edição offline — manter a reprodução atual inalterada</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Edição offline. A reprodução atual mantém a última configuração Studio em tempo real.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>A renderização offline e os testes silenciosos dos medidores suportam todos os canais.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Coluna omnidirecional</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Ativado · A reproduzir através de %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Só é suportado WAVE PCM16/24/32 ou float32</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Só é suportado RIFF/WAVE com ordem de bytes little-endian</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Só uma aplicação SoundCurrent inicia com a sessão. Ativar esta opção substitui a definição de arranque da outra aplicação. Inicia em segundo plano quando está disponível um ícone na área de notificação.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Abrir</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Abrir configuração do Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Abrir o painel de controlo do VB-Audio para a latência do cabo e a frequência de amostragem interna. Alterar estes valores durante a reprodução pode interrompê-la.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Abrir painel de controlo do VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Abrir uma configuração completa guardada (.scall) para o Studio e o EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Abrir tudo</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Abrir o fluxo de áudio</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Abrir o fluxo de captura do cabo</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Abrir o dispositivo de gravação do cabo</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Abrir o dispositivo</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Abrir o controlo de volume do dispositivo</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Abrir a interface de leitura do microfone</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Abrir transferências de versões</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Abrir o dispositivo das colunas</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Abrir o fluxo de saída das colunas</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Abrir a interface de escrita da reprodução de teste</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Abrir a resposta estimada e a correção no editor. Ainda nada é guardado ou aplicado.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Abrir pasta de atualizações</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>A abrir a instalação do %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Laranja</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Coluna de exterior</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>A saída já existe; escolha um novo nome de ficheiro</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Dispositivo de saída</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>O dispositivo de saída já não está disponível</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>A saída excede o limite RIFF/WAVE de 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Ganho de saída</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>A saída não tem canais de volume</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Saída, memória intermédia, aspeto, idioma, arranque e atualizações</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Saída geral</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Azul-claro</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Verde-claro</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Paleta</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Coluna de painel</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Papel</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Pasta superior</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Colar</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Pico</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Pico antes da saturação: %1; amostras saturadas: %2; amostras inválidas: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Teto de pico</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Retenção de picos</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Marcadores de pico</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Campânula</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Filtro em sino</translation>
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
      <translation>Cor-de-rosa</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Ruído rosa</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Os fluxos PipeWire em tempo real suportam no máximo 64 canais; utilize a renderização offline para configurações maiores</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>O fluxo PipeWire falhou</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Reproduzir áudio de teste a baixo volume e pré-visualizar alterações sugeridas à equalização de reprodução</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Reprodução</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Monitor de reprodução</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Origem de reprodução</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Dispositivo de origem de reprodução</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>A reproduzir um varrimento logarítmico de 20 Hz a 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>A reproduzir ruído castanho durante cerca de %1 segundos</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>A reproduzir ruído rosa durante cerca de %1 segundos</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>A reproduzir áudio de teste a baixo volume. Pare se for desconfortável.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>A reproduzir ruído branco durante cerca de %1 segundos</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Ligue o microfone para selecionar um perfil de microfone</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Ameixa</translation>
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
      <translation>Coluna de sonorização portátil</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Ganho final</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Ganho após a equalização</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>O ganho de saída tem de ser finito e estar entre -84 e +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Valor do ganho final em decibéis</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Presença</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Frequência de presença</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Nome do predefinido:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Impedir alterações a predefinidos, bandas EQ, ganho final e balanço</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Pré-visualizar</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>A pré-visualização é temporária. Fechar o editor restaura a correção anterior.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Perfil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Detalhes do perfil</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>O perfil excede o limite de 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>A biblioteca de perfis excede 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Os metadados do perfil são demasiado longos.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>O perfil deve ser legível e inferior a 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Os perfis são aplicados imediatamente ao serem selecionados.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Os perfis precisam de 1–32 filtros de correção.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Fontes de medições publicadas: &lt;a href="https://www.spinorama.org/"&gt;Medições de colunas / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Calibração Dayton por número de série&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Calibração miniDSP por número de série&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Gráficos de microfones Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Gráfico de resposta AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Medições de amplificadores&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Os perfis publicados precisam de uma fonte de medição HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Não foi possível verificar as versões publicadas. Use Abrir transferências de versões; os instaladores descarregados continuam a ser detetados localmente.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Resposta publicada e curvas de correção editáveis</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Está disponível a atualização publicada %1. Abra as transferências de versões, instale sobre esta versão e volte a abrir.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>A atualização publicada %1 está disponível. Utilize Instalar atualização para a transferir, verificar e instalar.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Graves incisivos</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Roxo</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Varrimento logarítmico a baixo volume</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Sair</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Saia de %1 antes de desinstalar a aplicação.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Saia de %1 antes de atualizar. Fechar a janela mantém a aplicação em execução. Não é necessário desinstalá-la.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Sair do SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Saia de qualquer aplicação SoundCurrent em execução antes de alterar o controlador partilhado. Ao desinstalar uma aplicação, o controlador é mantido se a outra ainda o utilizar.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Feche todos os equalizadores em execução antes de instalar o controlador. Ao remover a última aplicação SoundCurrent, o respetivo desinstalador propõe remover o VB-CABLE. Outros programas também podem precisar do cabo. Os cabos A/B adicionais não estão incluídos.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Sair da aplicação</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Feche as aplicações SoundCurrent em execução e aguarde a conclusão da recuperação do áudio antes de alterar o controlador de áudio partilhado.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Antes de alterar o VB-CABLE, feche o seguinte: %1.</translation>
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
      <translation>Ler o dispositivo de áudio</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Ler o identificador do dispositivo de áudio</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Ler o nome do dispositivo de áudio</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Ler as propriedades do dispositivo de áudio</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Ler o áudio do cabo</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Ler a interface de captura do cabo</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Ler a disposição de canais do cabo</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Ler o tamanho do pacote do cabo</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Ler a máscara de colunas do cabo</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Ler o identificador da saída predefinida</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Ler o dispositivo de saída predefinido</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Ler o formato de mistura do microfone</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Ler o tamanho do pacote do microfone</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Ler as amostras do microfone</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Ler o tamanho do próximo pacote do cabo</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Ler o próximo pacote do microfone</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Ler o nível de preenchimento do buffer de saída</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Ler o nível de saída</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Ler o estado de silêncio da saída</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Ler o nível das colunas</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Ler o formato de mistura das colunas</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Ler o estado de silêncio das colunas</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Ler a interface de saída das colunas</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Ler o volume das colunas</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Ler o nível de preenchimento do buffer de reprodução de teste</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Ler o formato de mistura da saída virtual</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Traseiro esquerdo</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Traseiro direito</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Locais recentes</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Vermelho</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Refazer</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Refazer última alteração anulada do equalizador</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Refazer a última alteração anulada na página selecionada (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>As comparações com a referência incluem a fonte sonora, a sala e o microfone de referência. Não constituem uma medição isolada ou certificada do microfone.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Atualizar aplicações</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Atualizar dispositivos</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>As medições relativas incluem a resposta das colunas, da sala e do microfone. As alterações propostas estão limitadas a 3 dB por frequência medida.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Libertar o áudio do cabo</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Libertar o pacote do microfone</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Libertar o buffer das colunas</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Libertar o buffer de reprodução de teste</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Avisar quando houver atualizações disponíveis ou for necessário reiniciar</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Remover o VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Remover ponto</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Remover seleção</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Remover percurso selecionado</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Remover também o controlador VB-CABLE partilhado? Outros utilizadores, aplicações de gravação ou ferramentas de voz podem precisar dele. Confirme para abrir o programa de remoção oficial e clique em Remove Driver. Recuse para manter o cabo e desinstalar apenas o SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Mudar o nome</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Renderizar ficheiro de áudio…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Renderização cancelada; nenhum ficheiro de saída publicado</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Renderização: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Renderizado: canais %1 -&gt; %2, quadros %3 a %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Renderizados %1 canais. Amostras saturadas: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>A renderizar…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Reparar a instalação incompleta do VB-CABLE</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Repor</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Repor cor de destaque</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Repor tudo</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Repor todas as definições da aplicação e sair? Os perfis personalizados de equipamento e os ficheiros guardados serão mantidos. Esta ação não pode ser anulada.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Repor todos os percursos</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Repor efeitos</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Repor tonalidade do microfone</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Repor resposta plana</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Dados de resposta (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>A resposta excede 4096 pontos.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>As frequências da resposta devem ser crescentes, com valores finitos dentro dos limites.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>A resposta não tem um intervalo de áudio utilizável.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Importação de resposta</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>A resposta precisa de 2–4096 pontos medidos.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Reinicie o Windows antes de utilizar o VB-CABLE. A configuração do áudio foi concluída, mas o controlador e as suas definições exigem um reinício do sistema.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Reinicie o Windows antes de usar o equalizador ou as definições do VB-CABLE. As alterações ao controlador de áudio requerem um reinício do sistema.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Reiniciar agora com o idioma e os formatos selecionados. O áudio é interrompido brevemente enquanto a aplicação reinicia.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Restaurar predefinições</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Restaurar a definição EQ que anulou (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Restaurar a definição EQ anterior (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Tentar novamente</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Reverberação</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Amortecimento da reverberação</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Decaimento da reverberação</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>As definições de reverberação estão fora do intervalo suportado</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Mistura do sinal reverberado</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Percentagem do sinal reverberado</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Sinal reverberado · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Rever perfil estimado</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Eco rítmico</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Direita</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Idioma de teste da direita para a esquerda</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Reverberação de sala</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Rosa</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>O ganho da rota deve estar entre -120 e +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Percursos para o canal de saída selecionado</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Salva</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Areia</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Guardar</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Guardar tudo</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Guardar predefinido EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Guardar configuração do Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Guardar tudo como…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Guardar como</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Guardar cópia</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Guardar imagem</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Guardar o perfil modificado?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Guardar predefinido</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Guardar perfil</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Guardar perfil de resposta do sistema</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Guarde o seu trabalho e saia da aplicação em execução antes de continuar. Fechar a janela mantém a aplicação em execução em segundo plano.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Predefinido «%1» guardado.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Velocidade de deslocamento</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Procurar marca, série, modelo ou condições de medição</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Segundo cabo virtual para equalização do microfone</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Selecione um filtro para atualizar ou remova filtros antes de adicionar mais</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Selecionar tudo</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Selecionar banda %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Selecione entre uma e oito respostas conhecidas de componentes.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Selecione esta banda para editar frequência, ganho e Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>O dispositivo de áudio selecionado não está disponível</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Banda selecionada</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Fator Q do filtro da banda selecionada</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frequência da banda selecionada</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Ganho da banda selecionada</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Canal selecionado</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Filtros EQ do canal selecionado</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>O dispositivo de saída selecionado já não está disponível</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>A saída selecionada foi desligada. Mudou para a saída automática.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>As colunas selecionadas estão desligadas</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Tons separados a baixo volume</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Definir o nível máximo das colunas para o EQ</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Definir o nível de saída</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Definir o estado de silêncio da saída</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Definir percurso</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Configurar %1 para %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>A configurar o controlador partilhado %1...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Definições</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Definições &amp;&amp; calibração</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>As definições foram repostas.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Não é possível ler a configuração ou excede 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>O instalador não conseguiu verificar o controlador. Pode tentar novamente com %1 na aplicação ou no menu Iniciar.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>O instalador abre o programa de instalação assinado da VB-Audio. Clique em Install Driver e reinicie o Windows antes de utilizar o equalizador ou as definições do VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>O EQ partilhado e o EQ do canal excedem 96 filtros; remova alguns filtros do canal</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>A remoção do controlador de áudio partilhado não foi concluída. Esta aplicação foi mantida para poder tentar novamente. Saia de todas as aplicações SoundCurrent em execução e tente novamente a desinstalação.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Atalho</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Intervalos mais curtos atualizam os níveis com maior frequência e usam mais CPU; a entrega de áudio pode limitar a frequência real</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Mostrar curva de resposta do EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Mostrar uma linha de retenção de pico descendente em cada nível de frequência</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Mostrar controlos avançados</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Mostrar acordes</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Mostrar data de modificação</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Mostrar comandos anteriores</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Mostrar ficheiros ocultos</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Mostrar mais comandos</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Mostrar o que está a reproduzir</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Mostrar marcadores de pico nos níveis de frequência</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Mostrar notas baixas</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Mostrar apenas perfis personalizados guardados.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Mostrar tamanho</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Mostrar tipo</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Lateral esquerdo</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Lateral direito</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Barra lateral</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Tamanho</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Determinar o tamanho do buffer de captura</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Determinar o tamanho do buffer de saída</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Determinar o tamanho do buffer de reprodução de teste</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Céu</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Eco curto</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Ardósia</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Colunas pequenas</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Sala pequena</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Memórias intermédias menores reduzem o atraso, mas podem causar estalidos. Automático mantém os valores de Linux e pede 40 ms no Windows. Os dispositivos podem ajustar o pedido. Aplicar reinicia brevemente o áudio ativo.</translation>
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
      <translation>Efeitos sonoros</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>O SoundCurrent Audio já está presente. Se a configuração do controlador continuar ativada, o instalador registará esta aplicação e manterá o controlador partilhado disponível para a outra aplicação SoundCurrent.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>O SoundCurrent Audio está pronto. Abra a aplicação e escolha as suas colunas ou auscultadores.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>O SoundCurrent Audio fornece o próprio percurso de microfone quando instalado. Com o VB-CABLE, a equalização simultânea de microfone e colunas requer um segundo cabo instalado separadamente (A ou B). Selecione esse cabo nas aplicações de gravação. O modo automático prefere o percurso SoundCurrent quando disponível.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>O SoundCurrent Audio encaminha a reprodução através da aplicação. Escolha as suas colunas ou auscultadores físicos na aplicação. Os respetivos controladores de hardware são mantidos.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>O SoundCurrent EQ já está a processar a reprodução. Saia antes de ativar o SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Renderizador offline do SoundCurrent Studio (não requer dispositivo de áudio)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Configuração completa do SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>O SoundCurrent precisa de um ponto final de áudio virtual para encaminhar a sua reprodução e não instala nenhum. Instale um controlador de áudio virtual a partir do site do respetivo fabricante e reinicie o Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Medição SoundCurrent com varrimento ou tons; relativa à mediana; equalização do microfone ignorada. Pode incluir a equalização de reprodução.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Barra de som</translation>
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
      <translation>Coluna</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Calibração de colunas &amp;&amp; sala</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Verificação de colunas + sala</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Medição de colunas e sala</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>O filtro de coluna está fora dos limites conservadores</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Fabricante da coluna</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>A máscara de canais dos altifalantes não corresponde ao número de canais</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Perfil do modelo de coluna</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Detalhes do perfil de coluna</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>O recurso de perfil de coluna está em falta</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Tipo de coluna</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Correção do modelo de coluna/amplificador</translation>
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
      <translation>Spinorama AutoEQ: o ganho de correção é limitado a %1 e Q a %2. Os reforços abaixo de %3 são omitidos. A sua predefinição de audição é adicionada separadamente.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Iniciar a captura do cabo</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Iniciar a gravação do microfone</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Comece a baixo volume. Aumente apenas se o microfone não conseguir captar os tons.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Iniciar a saída das colunas</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Iniciar a reprodução de teste</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Iniciar quando inicio sessão</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Arranque</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Aço</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Diminuir o valor</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Aumentar o valor</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Estéreo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Largura estéreo</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Pedra</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Pare a calibração do microfone antes de alterar o controlador de áudio.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Parar tons</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Número de canais do Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Níveis de saída dos canais do Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Canais &amp;&amp; efeitos do Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Predefinido de efeitos do Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>O perfil do Studio contém um campo booleano inválido</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>O perfil do Studio contém um campo numérico inválido</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Canal selecionado do Studio</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Definições Studio prontas. Ative a reprodução no separador Equalizador.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Configuração do Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Configuração do Studio carregada para revisão offline. Desmarque a edição offline para a usar ao vivo.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Configuração do Studio guardada.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Subtrair as respostas medidas conhecidas da resposta da cadeia e rever a correção estimada.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Equalização sugerida aplicada. Use Guardar predefinido para a manter.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Alterações sugeridas à equalização de reprodução</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Coluna surround</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Cor de destaque do sistema</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Editor do perfil de resposta do sistema aberto. Os perfis guardados estão disponíveis na biblioteca de equipamentos.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Volume do sistema</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Diálogos de TV</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>A duração da cauda dos efeitos deve estar entre 0 e 30 segundos</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Verde-azulado</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Testar medidores de canais com um sinal gerado silencioso</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Nível de teste</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>O nível de teste está fora do intervalo permitido</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Modo de teste</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Esse ponto está demasiado perto de uma banda existente. Arraste antes essa banda.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Falta o pacote VB-CABLE. Repare a instalação do SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>O processador de áudio parou inesperadamente.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>O assistente de verificação de disponibilidade do áudio está em falta. Repare a instalação do SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>A biblioteca personalizada contém até 256 perfis.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>O instalador transferido foi alterado depois de ser verificado. Nada foi instalado.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>O instalador transferido não corresponde à soma de verificação publicada com a versão e foi eliminado. Nada foi instalado.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>O instalador transferido tem uma assinatura digital inválida e foi eliminado. Nada foi instalado.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>O gestor de controladores não está assinado. Instale uma versão assinada do SoundCurrent.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>O pacote do controlador está incompleto ou o Windows não consegue verificar a sua assinatura.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>O equalizador já tem o número máximo de bandas (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>A instalação incompleta do VB-CABLE foi removida. Reinicie o Windows, abra %1 novamente, clique em Install Driver e reinicie mais uma vez.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Não foi possível iniciar o instalador. Abra a pasta de atualizações e execute-o depois de sair.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Falta o assistente de configuração que preserva o encaminhamento de áudio.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>O gestor de controladores partilhado está em falta. Repare a instalação da aplicação.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Não foi possível guardar a atualização na pasta de atualizações. Nada foi instalado.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Não foi possível verificar a atualização porque falta a soma de verificação publicada. Nada foi instalado.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>A transferência da atualização não terminou. Nada foi instalado.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>A resposta de atualização era inválida. Nenhum instalador foi aberto.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>A assinatura da versão da atualização está em falta ou é inválida. Nada foi instalado.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Tema</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Predefinição do tema</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Esta disposição do Studio tem mais canais do que o dispositivo de saída. Use a edição offline ou selecione um dispositivo compatível.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Isto importa a RESPOSTA medida, não ganhos EQ já invertidos. Confirme o tipo de equipamento. O nível de pressão sonora absoluto requer normalização antes da importação.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Esta é uma resposta residual estimada, não uma medição certificada do equipamento. Inclui efeitos desconhecidos da sala, microfone, roupa, posicionamento ou interface. As curvas publicadas podem não corresponder à instalação. Não corrija cancelamentos profundos nem frequências não medidas.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Este perfil foi alterado. Guardar uma cópia personalizada antes de sair?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Tempo de espera excedido para o dispositivo de saída do equalizador: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Chegou demasiado pouco áudio de teste ao microfone. Aproxime-o ou aumente ligeiramente o nível de teste.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Demasiados filtros num canal do Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Demasiadas ligações de áudio do Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Coluna de sonorização para digressões</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Marcadores de transientes</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Cobertura da tradução: %1 de %2 mensagens. As traduções em falta usam inglês. Os pacotes de idioma não estão verificados e aguardam revisão por falantes nativos.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Detalhe dos agudos</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Ajuste de ganho</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Ajuste de ganho · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Ficheiro WAVE truncado</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Cabeçalho de bloco truncado</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Estrutura de formato WAVE extensível truncada</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Afinador</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Desativar equalizador</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Ativar equalizador</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Converter os dados de resposta medidos numa curva de correção.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Ative o equalizador ou o EQ do microfone antes da pré-visualização.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Desative a reprodução antes de aplicar uma nova configuração de canais em tempo real</translation>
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
      <translation>Equipamento não classificado</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Desfazer</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Desfazer última alteração do equalizador</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Anular a última alteração na página selecionada (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Desinstalar</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Desconhecido</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Aplicação desconhecida</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Opção desconhecida: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Desbloquear equalizador</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Desbloqueie os controlos e termine a medição antes de editar perfis.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Reativar o som das colunas para o EQ</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Formato de perfil do Studio não suportado</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Frequência de amostragem ou número de canais WAVE não suportados</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Número de canais do cabo não suportado</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Esquema de perfil de equipamento não suportado (esperado 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Esquema de perfil não suportado (esperado 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Subtipo WAVE extensível não suportado</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Tipo de filtro não suportado.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Disposição de canais do microfone não suportada</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Formato de gravação não suportado</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Disposição de canais das colunas ou frequência de amostragem não suportada</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Formato das amostras da mistura das colunas não suportado</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Esquema de perfil de coluna não suportado</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Atualizar</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>A atualização %1 foi transferida e verificada: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>A atualização %1 foi descarregada: %2. Saia, instale sobre a aplicação existente e volte a abrir.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>A atualização %1 está assinada com a chave de versões do SoundCurrent e corresponde às somas de verificação publicadas.

%2 será fechado e o instalador será aberto. Instalar agora?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Pasta de transferências de atualizações</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Atualizar seleção</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Utilização: %1 [opções]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Use uma sala silenciosa. Mede colunas, sala e microfone em conjunto; os resultados incluem a resposta do microfone.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Use uma medição importada da cadeia completa. Selecione apenas respostas medidas dos componentes dessa cadeia. Os filtros corretivos nunca são subtraídos.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Usar idioma do sistema</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Usar definições regionais do sistema</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Utilizar o perfil selecionado para este equipamento.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Utilização sem controlador de áudio virtual: escolha uma saída livre sem nada ligado, definida para 48 kHz. Tudo o que for ligado a ela também reproduz o som não processado.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Resposta em frequência relativa importada pelo utilizador; indique a orientação / o número de série do microfone ou as condições de medição da coluna antes de utilizar.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Perfil criado pelo utilizador</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE tem um registo de controlador, mas não tem pontos de ligação de áudio utilizáveis. O instalador propõe uma reparação: remover o controlador, reiniciar, reinstalar e reiniciar novamente.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>O VB-CABLE já está instalado. Se acabou de ser instalado ou atualizado, reinicie o Windows antes de utilizar o equalizador ou as definições do VB-CABLE. Caso contrário, selecione as suas colunas no SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>O VB-CABLE já está presente e será reutilizado. O SoundCurrent repõe a saída habitual quando é desligado ou quando utiliza %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>O VB-CABLE não está instalado. Abra "%1" e reinicie o Windows antes de abrir as definições do cabo.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>O VB-CABLE não está presente. Reinicie o Windows se tal tiver sido solicitado e tente novamente a configuração do áudio.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>O VB-CABLE continua presente. Se a remoção solicitou um reinício, reinicie o Windows e tente desinstalar o SoundCurrent novamente; caso contrário, conclua Remove Driver no programa de instalação oficial.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>A soma de verificação do pacote VB-CABLE não corresponde. Repare a instalação.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>A remoção do VB-CABLE não foi concluída. Esta aplicação foi mantida para poder tentar novamente.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE encaminha a reprodução através da aplicação. Escolha os altifalantes no SoundCurrent. VB-CABLE é software da VB-Audio apoiado por donativos: https://vb-cable.com — os donativos são bem-vindos.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Definições do VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Não foi possível abrir as definições do VB-CABLE. Reinicie o Windows se o controlador acabou de ser instalado ou atualizado e tente novamente.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>A configuração do VB-CABLE foi concluída. Reinicie o Windows agora antes de utilizar o equalizador ou as definições do VB-CABLE. Os seus dispositivos de áudio predefinidos anteriores foram preservados quando ainda estavam disponíveis.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>A instalação do VB-CABLE exige reiniciar o Windows. Reinicie antes de utilizar o equalizador ou abrir as definições do VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>A configuração do VB-CABLE foi cancelada ou não foi concluída (código %1). O SoundCurrent continua instalado para permitir uma nova tentativa.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>O VB-CABLE continua sem dispositivos de reprodução ou gravação utilizáveis. Conclua Remove Driver no instalador oficial, reinicie o Windows e volte a abrir %1 para reinstalar o controlador. CABLE Input e CABLE Output têm de estar ativados nas definições de som do Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>A configuração de volume do VB-CABLE está incompleta (código %1). O SoundCurrent permanece instalado. Abra a configuração do controlador de áudio com aprovação de administrador e reinicie o Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>O VB-CABLE foi mantido porque a outra aplicação SoundCurrent está instalada. Remova-o com a última aplicação se nenhum outro software precisar dele.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vetorscópio</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Vista</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Viola de arco</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Violino</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>A saída virtual requer uma disposição de canais suportada a 48 kHz em vírgula flutuante</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Vozes em destaque</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Voz</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Áudio WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>A saída WAVE excede o comprimento declarado</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>À espera de um microfone.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Quente</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Sala quente</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Calor</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Forma de onda</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Para onde o Windows envia o som para processamento: SoundCurrent Audio ou outro controlador de áudio virtual. Tem de utilizar 48 kHz e fica oculto na lista de saídas enquanto estiver selecionado.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Ruído branco</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Sistema de audição completo</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Largura</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM para áudio do Windows indisponível</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>O Windows não conseguiu verificar a assinatura do executável VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>O Windows tem um registo do controlador VB-CABLE, mas não há pontos de ligação do cabo utilizáveis. Verifique primeiro se CABLE Input e CABLE Output estão ativados nas definições de som do Windows. Para reinstalar: clique em Remove Driver no instalador oficial que abre a seguir, reinicie o Windows, volte a abrir %1 na aplicação e clique em Install Driver. Reinicie mais uma vez antes de reproduzir áudio através do SoundCurrent. Remover este cabo partilhado afeta outras aplicações que o utilizam.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>O Windows tem um registo do controlador VB-CABLE, mas o ponto de extremidade de reprodução ou gravação está indisponível. Se já reiniciou, abra %1 para o reparar. Ative CABLE Input e CABLE Output nas definições de som do Windows se estiverem desativados.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>O Windows pedirá autorização de administrador para o gestor de controladores assinado. O instalador indicará se é necessário reiniciar.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Vinho</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Escrever no buffer das colunas</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Escrever a reprodução de teste</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Número incorreto de campos separados por dois pontos</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Sim</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Sim a tudo</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Zero desativa cada efeito. Estes efeitos de escuta aplicam-se à reprodução das colunas, não à correção do microfone.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>acrescentar 0-30 segundos para renderizar as caudas dos efeitos</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>ignorar EQ, efeitos, ganhos e silenciamento</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>desativar a margem de nível automática do EQ</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>ganho explícito da matriz; qualquer rota elimina as rotas predefinidas</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>idioma da interface; os códigos não suportados usam inglês</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>passa-alto opcional do canal</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>passa-baixo opcional do canal (por ex., LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>ajuste de nível do canal de saída, de -60 a +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>ganho global após processamento, de -84 a +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ em campânula para um canal de saída; repetir conforme necessário</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporção do sinal processado 0-1 (ativa o delay)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporção do sinal processado 0-1 (ativa a reverberação)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>