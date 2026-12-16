<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="fi" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (valittuna nyt)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (alkuperäinen malli; ei SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (palautettu valinta)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [oma]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> ja </translation>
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
      <translation> · USB-mikrofonia ei havaittu</translation>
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

Tekniset tiedot:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Kansiota ei löydy.
Varmista oikea kansion nimi.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Tiedostoa ei löydy.
Varmista oikea tiedoston nimi.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Sovellus pysyy auki; asetuksesi on säilytetty.</translation>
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
Tuodaanko kirjastoon?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: mitattu %2%3 dB; ehdotettu %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: signaali %2, tausta %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: liian hiljainen mitattavaksi</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 on jo olemassa.
Korvataanko se?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 irrotettu. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Toiminto epäonnistui: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 on jo käynnissä tai sen instanssilukko ei ole käytettävissä</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 on käynnissä. Sulje se ennen SoundCurrentin käyttöä.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>%1-asennus ei valmistunut. Itse %2 on asennettu. Yritä uudelleen valitsemalla %3 Käynnistä-valikosta; syy löytyy asennuksen tiedoista.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>%1-asennus ei valmistunut. Yritä uudelleen Käynnistä-valikon pikakuvakkeella.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>”%1” on kirjoitussuojattu.
Haluatko silti poistaa sen?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 sekuntia (oletus: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (oletus: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (oletus: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (oletus: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 lähtökanavaa (oletus: tulokanavien määrä)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 kanavaa</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Komponenttia ei voi vähentää kahdesti tai itsestään.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Mitattu ketjuvaste vaaditaan; korjaussuodattimia ei voi vähentää.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Mitattu komponenttivaste vaaditaan; korjaussuodattimia ei voi vähentää.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Tarvitaan käyttäjän yksityinen ajonaikainen hakemisto</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Keskeytä</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Korostusväri</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akustinen</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Aktiivinen / passiivinen / tuntematon</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Lisää JSON-profiili tallennettuun kirjastoon.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Lisää suodatin</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Lisää piste</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Säädä lähtötasoa välillä -60…+12 dB taajuuskorjaimen jälkeen. Suurempi vahvistus voi aiheuttaa leikkautumista.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Säädä tätä taajuuskaistaa luonnollisen puheprofiilin ympärillä</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Säädettävä koko järjestelmän taajuuskorjain PipeWirelle</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Lisäasetukset</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Äänenparannuksen lisäsäätimet</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Ilmavuus</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Kaikki tuotemerkit</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Kaikki laitteet</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Kaikki tuoteperheet</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Kaikki tiedostot (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Kaikki valmistajat</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Kaikki kaiutintyypit</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Kaikki alatyypit</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Salli todellinen lähtö toiston lähteeksi</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Poista myös VB-CABLE (käyttää sen virallista poistotyökalua; vaatii uudelleenkäynnistyksen)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Meripihka</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Vahvistimen tiedot</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Vahvistin</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Vahvistin / viritinvahvistin</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Vahvistinmallin profiili</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Vahvistinprofiilin tiedot</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Vahvistinprofiilit edellyttävät sähköisiä mittauksia tunnetulla kaiutinkuormalla, tulolla ja äänensävyn asetuksilla. Tuo mitattu korjaustiedosto; vahvistimen vastekäyriä ei päätellä markkinointitiedoista.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitudi</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Sovelluspäivitys on asennettu. Ota se käyttöön valitsemalla Lopeta ja avaamalla sovellus uudelleen; tämän ikkunan sulkeminen jättää vanhan version käyntiin.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analyysi &amp;&amp; kalibrointi</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Analyysin näytteenottotaajuus</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Toinen SoundCurrent Studio -ääninielu on jo käynnissä</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Toinen SoundCurrent-sovellus tai ääniajurin asennus on käynnissä. Lopeta se ennen tämän sovelluksen avaamista.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Toinen SoundCurrent-taajuuskorjain on käynnissä. Lopeta EQ tai Studio ennen toisen sovelluksen avaamista.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Toinen SoundCurrent-mikrofonisuodatin on käynnissä</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Toinen taajuuskorjainreitti on käytössä: %1. Lopeta se ennen SoundCurrentin käyttöä.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Ulkoasu</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Sovellusmikseri</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Sovellusvirtoja ei ole käytettävissä. PipeWiren PulseAudio-yhteensopivuuspalvelu ja pactl vaaditaan.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Nykyisen ulostulolaitteen sovellusvirrat. Näillä säätimillä muutetaan käyttöjärjestelmän sovelluskohtaisia äänenvoimakkuuksia.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Sovelluspäivitys</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Sovelluspäivitykset</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Otettu käyttöön</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Käytä</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Otetaanko vahvistimen korjaus käyttöön?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Ota muutokset käyttöön</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Käytä vain, jos nämä olosuhteet vastaavat järjestelmääsi.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Käytä profiilia</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Ota asetukset käyttöön</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Käytä ehdotettua taajuuskorjausta</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Haluatko varmasti poistaa kohteen ”%1”?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Nuolinäppäimet säätävät valittua pistettä; Delete poistaa sen.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Äänisilta ei käynnistynyt</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Äänen puskurointi</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Ääniajurin asennus</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Ääniohjaimen asennus on valmis. Käynnistä Windows uudelleen ennen SoundCurrentin käyttöä.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Ääniohjaimen asennusta ei suoritettu loppuun: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Äänivirhe: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Äänen palautuksen apuohjelma</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Äänireitin palautusapuohjelmaa ei voitu käynnistää. Korjaa SoundCurrent tai asenna se uudelleen.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Ääniasetukset</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Ääniasetusten määritystä ei voitu viimeistellä</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Ääniasetusten määritys epäonnistui. Käynnistä Windows uudelleen, jos VB-CABLE asennettiin juuri, ja yritä uudelleen.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Ääniasetusten määritysohjelma puuttuu. Korjaa SoundCurrent tai asenna se uudelleen.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Ääniasetusten määritys on käynnissä. Käsittely on keskeytetty; sovellus pysyy auki.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Automaattinen tasovara %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Automaattinen</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Automaattinen (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Automaattinen (seuraa liitettyjä laitteita)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Automaattinen (seuraa liitettyjä mikrofoneja)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Automaattinen taajuuskorjaimen tasovara</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Automaattinen äänen reititys ei ole käytettävissä</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Automaattinen alue</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Muokkaa liitetyn mikrofonin ääntä automaattisesti; ohita mikrofonin taajuuskorjaus napsauttamalla</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Keskiarvo</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Keskiarvoistettu spektri</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Takaisin</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Taustaväri</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Tasapaino</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Tasapainon asento</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Tasapainoinen</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Kaistan %1 vahvistus</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Kaistat</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Liukusäätimien vieressä olevat palkit näyttävät arvioidut tasot taajuuskorjauksen jälkeen. Punainen huipputasoteksti varoittaa mahdollisesta leikkautumisesta.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Bassokorostus</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Bassovaimennus</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Bassonvahvistus</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Bassonvahvistus lisää painoa matalille taajuuksille; läsnäolo lisää yksityiskohtia korkeille taajuuksille; stereoleveys laajentaa stereokuvaa; huonekaiku lisää huoneen heijastuksia; kompressio tasoittaa tasoja ja nostaa hiljaisempia jaksoja huippukaton alla. Ne voivat nostaa lähtötasoa.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Bassotaajuus</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Bassokitara</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Musta</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Sininen</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Jalustakaiutin</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Laatikkomaisuus</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Tuotemerkki</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Tuotemerkki, tuoteperhe ja malli vaaditaan (kukin enintään 120 merkkiä).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Kirkas</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Ruskea</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Ruskea kohina</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Selaa kaikkia laiteprofiileja / muokkaa</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Viininpunainen</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Ohita Studio-käsittely</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Kaapelipaketti ylittää tallennuspuskurin kapasiteetin</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Virtuaalikaapelin tallennuspäätepiste ei tue 48 kHz:n stereoa liukulukumuodossa jaetussa tilassa</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Kalibroinnin testisignaali</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Kalibrointiäänen taso</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Kalibrointi toimii kaavionäkymissä. Valitse jokin muu näkymä kuin Viritin.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Peruuta</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Peruuta renderöinti</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Jaettua SoundCurrent-istuntolukkoa ei voida saada käyttöön.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>PipeWire-virtoja ei voi yhdistää</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>PipeWire-silmukkaa ei voi luoda</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>PipeWire-virtoja ei voi luoda</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Vahvistinprofiilien kansiota ei voida luoda.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>WAVE-tulostiedostoa ei voi luoda</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Väliaikaista lähtökansiota ei voida luoda</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Profiilikansiota ei voida luoda.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Jaettua SoundCurrent-istuntolukkoa ei voida luoda.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Käyttäjän asetushakemistoa ei voi luoda</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Käynnissä olevien taajuuskorjainten tarkistusta ei voida viimeistellä; SoundCurrent ei ota käsittelyä käyttöön.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Vahvistinprofiilin tallennusta ei voida viimeistellä.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Profiilikirjaston tallennusta ei voida viimeistellä.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Kokoonpanon tallennusta ei voida viimeistellä.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Käynnissä olevia taajuuskorjaimia ei voida tarkistaa; SoundCurrent ei ota käsittelyä käyttöön.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>WAVE-syötetiedostoa ei voi avata</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Väliaikaista tulostushakemistoa ei voi suojata</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Tulostiedostoa ei voi julkaista: %1; valitse uusi nimi tiedostojärjestelmässä, joka tukee kovia linkkejä</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Profiilikirjastoa ei voida lukea.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Profiilia ei voida lukea tai tiedosto on suurempi kuin 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Taajuusvastetta ei voida lukea tai tiedosto on suurempi kuin 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Vahvistinprofiilia ei voida tallentaa.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Profiilikirjastoa ei voida tallentaa.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Profiilia ei voida tallentaa.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Kokoonpanoa ei voida tallentaa</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>WAVE-äänidatan sijaintiin ei voi siirtyä</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Mittausta ei voida aloittaa: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Tallennetut tavut: %1, kohinatavut: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Tallenna vertailu</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Sello</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Keskellä</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Keski</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Keskikaiutin</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Oletusäänipäätepisteen vaihtaminen</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Vaihda yksityiskohtaiseen näkymään</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Vaihda listanäkymään</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Muutokset tulevat voimaan heti</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Muutokset tulevat voimaan heti. Tumma on SoundCurrentin alkuperäinen ulkoasu. Järjestelmän mukaan vaihtaa Tumman ja Vaalean välillä järjestelmäasetuksen mukaan ja käyttää Suurta kontrastia, kun se on käytössä. Mitä tahansa korostusväriä voi käyttää minkä tahansa teeman kanssa, ja sitä säädetään tarvittaessa, jotta teksti pysyy luettavana.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Kanava</translation>
    </message>
    <message>
      <source>Channel %1</source>
      <translation>Kanava %1</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Channel configuration count does not match engine</source>
      <translation>Kanavakokoonpanojen määrä ei vastaa moottoria</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Kanavavahvistus puolen dB:n askelin</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Kanavaindeksit alkavat numerosta 1 ja niiden on viitattava olemassa oleviin kanaviin</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Kanavaindeksit alkavat numerosta 1. Olemassa olevia tulostiedostoja ei koskaan korvata.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Kanavamittarit</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Kanavamikseri</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanavat</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Kanavat ja reititys</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Tarkista päivitykset</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Tarkistetaan %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Tarkistetaan julkaistuja päivityksiä…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Tarkistaa julkaistut versiot ja ladatut asennusohjelmat. Päivityksiä ei asenneta automaattisesti.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Valitse</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Valitse nimi, joka ei kuulu sisäänrakennetulle esiasetukselle.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Valitse toistolähde</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Valitse vain yksi ääniasetustoiminto.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Valitse päivityskansio…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Kromaattinen</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Datalohko ylittää RIFF-rajat</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Elokuvateatterikaiutin</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Selkeys</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Klassinen</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Selkeä puhe</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Poista tuodut laitekorjaukset</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Ota taajuuskorjain käyttöön tai pois käytöstä napsauttamalla</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Leikkautumisriski · arvioitu huipputaso %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Sulje</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Sulje valintaikkuna; säilytä käytössä oleva korjaus.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Pylväskaiutin</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Kaiuttimien/vahvistimen/mikrofonin/huoneen yhteisvaste; ei yksittäisen laitteen erillinen mittaus. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Kompressio</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Kompressorin attack</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Kompressorin suhde</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Kompressorin release</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Kompressorin kynnys</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Olosuhteet</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Liitä lähtölaite ja mikrofoni ennen mittausta.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Äänen yhdistäminen</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Kaiutin, jonka keilanleveys on vakio</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Kopioi</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Korjaus-EQ</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Korjaussuodattimet:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Korjausprofiili (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Tehostetilan muistia ei voitu varata</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>WAVE-tulostiedostoa ei voitu sulkea</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Yksityistä testikansiota ei voitu luoda</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Mikrofonin asetuskansiota ei voitu luoda</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Esiasetuskansiota ei voitu luoda.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Hiljaista taajuuspyyhkäisyä ei voitu luoda</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Testiääntä ei voitu luoda</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Paikallista aktivointisokettia ei voitu luoda sovellukselle %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Kansion poistaminen epäonnistui.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Esiasetuksen tallennusta ei voitu viimeistellä.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>WAVE-tulostuspuskuria ei voitu tyhjentää</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Windows-äänen COM-alustusta ei voitu tehdä</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Testiaaltomuotoa ei voitu avata</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Hiljaista testiääntä ei voitu toistaa</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Testiääntä ei voitu toistaa valitun lähtölaitteen kautta</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Lähtövoimakkuutta ei voitu lukea</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Ohjelmaa %1 ei voitu suorittaa</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Esiasetusta ei voitu tallentaa.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Ääniasetusten määritystä ei voitu käynnistää: %1. Sovellus pysyy auki.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Mikrofonitallennusta ei voitu aloittaa</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Mikrofonisuodatinta ei voitu käynnistää</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Lähtövoimakkuuden turvavalvontaa ei voitu käynnistää</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Toiston valvontaa ei voitu käynnistää</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Mittausta ei voitu aloittaa.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Käynnistysasetuksia ei voitu päivittää.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>WAVE-äänidataa ei voitu kirjoittaa</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>WAVE-otsaketta ei voitu kirjoittaa</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Taajuuspyyhkäisyä ei voitu kirjoittaa</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Mikrofonin asetuksia ei voitu kirjoittaa</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Testiääntä ei voitu kirjoittaa</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Äänipäätepisteiden laskeminen</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Luo uusi kansio</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Luo uusi korjausprofiili.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Luo mikrofoniprofiili</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Uusi kansio</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Luo profiili</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Nykyinen taajuuskorjaus säilytettiin.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Oma</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Mukautettu korostusväri muodossa #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Oma tausta</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Oma taustaväri muodossa #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Mukautettu väri</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Mukautettu kopio profiilista %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Leikkaa</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Vaimennus</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Tanssi</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Tumma</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Muutosaika</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Vaimenemisaika</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Syvä basso</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Viive / kaiku</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Viiveasetukset ovat tuetun alueen ulkopuolella</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Viiveaika</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Viive-efektin osuus</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Viive-efektin osuus prosentteina</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Viive-efektin osuus · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Poista</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Poista tämä tallennettu mukautettu profiili.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Farkku</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Johtamisen metatiedot ylittävät 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Johtamisen metatiedot edellyttävät arvioitua profiilia.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Yksityiskohtainen näkymä</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Kansiot</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Kansio:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Poista mikrofonin käyttö käytöstä</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Hylkää</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Näytön yläraja</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Näytön herkkyys</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Lahjoita</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Lisää kaista kaksoisnapsauttamalla kaavion tyhjää kohtaa.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Ladataan päivitystä %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Ladataan päivitystä %1… %2 %</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Lataa asennusohjelman tämän sovelluksen GitHub-julkaisusta, tarkistaa julkaisun allekirjoituksen ja SHA-256-tarkistussummat ja kysyy ennen asennusta.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Vedä käyrän pisteitä tai säädä valittua kaistaa alla.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Muotoile korjausta vetämällä pisteitä. Lisää piste kaksoisnapsauttamalla.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Testitoiston loppuun saattaminen</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Piirretyt korjaukset ovat kuuntelusäätöjä, eivät laitemittauksia.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Asema</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Ohjaimen asennus epäonnistui (koodi %1). Windowsin suojausasetuksia ei muutettu.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Käsittelemätön</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Päällekkäinen Studio-ääniyhteys</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Hämärä</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Kaiku ja tila</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Muokkaa / tallenna kopio</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Muokkaa kopiota; säilytä alkuperäinen ennallaan.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Efektiesiasetus</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Efektin jälkisoitto</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Efektit</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Tehosteet ylittävät esikuuntelun tilamuistin 128 MiB:n rajan</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektroninen</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Äänenparannukset tuettujen alueiden ulkopuolella</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Äänilaitteiden luetteleminen</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Päätepisteiden luetteleminen</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Taajuuskorjain</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Taajuuskorjaimen ja asetusten sivut</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Taajuuskorjainten ristiriita</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Taajuuskorjaimen käyrä. Valitse piste tai vedä sitä säätääksesi taajuutta ja vahvistusta.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Taajuuskorjain on pois käytöstä. Windows valitsi fyysisen lähtölaitteen suoraan.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Taajuuskorjain on pois käytöstä. Ääni käyttää tavallista lähtölaitettaan.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Taajuuskorjain on edelleen käynnissä. Avaa se uudelleen tai lopeta ilmaisinalueen kuvakkeesta.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Taajuuskorjain pois</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Taajuuskorjain päällä</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Taajuuskorjain päällä tai pois</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Laitteen tuotemerkki</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Laitteen tuoteperhe</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Laitetyypin on oltava kaiutin, mikrofoni tai vahvistin.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Laiteprofiili (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Laiteprofiilin muokkain</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Laiteprofiilit (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Laiteprofiilit tuotemerkin, tuoteperheen ja mallin mukaan</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Laiteprofiilit — tuotemerkki / tuoteperhe / malli</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Laiteresurssi puuttuu.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Laitteen alatyyppi</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Laitetyyppi</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Arvioi profiili</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Arvioitu lähtötaso kaistan %1 lähellä</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Arvioitu lähtötaso taajuuden %1 lähellä: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Arvioitu lähtöhuippu ja leikkautumisriski</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Arvioitu kokonaislähtötaso</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Arvioitu kokonaislähtöhuippu: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Arvioitu huipputaso %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Arvioitu huipputaso: taajuuskorjain pois</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Arvioitu huipputaso: odotetaan ääntä</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Arvioitu taso taajuuskorjauksen jälkeen tämän taajuuden lähellä</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Arvioitu lähtöhuippu taajuuskorjauksen jälkeen, mukaan lukien jälkivahvistus ja tasapaino</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Arvioitu profiili</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Skeema 4 edellyttää arvioidun profiilin tilaa.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Arvioidut profiilit edellyttävät johtamisen metatietoja.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Arvioidut profiilit edellyttävät menetelmää ja rajoituksia.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Arvioitu vaste ylittää tuetun alueen.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Liikaa RIFF-datalohkoja</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Lopeta SoundCurrent Studio ja palauta tavallinen ääni</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Laajennettu testikieli</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Laajennus / kompressio</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Odotettiin JSON-laiteprofiilia. Tuo taajuusvasteteksti taajuusvasteen tuontipainikkeella.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Jokaisella tietorivillä odotettiin taajuutta hertseinä ja suhteellista mitattua taajuusvastetta desibeleinä.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Vie</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Vie JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Vie profiili</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Vie valittu profiili JSON-tiedostoon.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>FFT-koko</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Askeleet FPS-peleissä</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Tuoteperhe</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Takaisinkytkentä</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Tiedosto</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Tiedostonimi:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Tiedostot</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Tiedostotyyppi:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Suodattimen laatutekijä Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Suodatintyyppi</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Suodattimen arvojen on oltava numeroita.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Suodattimet ylittävät taajuuden, vahvistuksen tai Q:n rajat.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Etsi kansio</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Tasainen</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Lattiakaiutin</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Kansio</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Järjestelmän mukaan</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Metsä</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Eteenpäin</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Kehykset: %1 · FFT: %2 ms · Erottelukyky: %3 · Ikkuna: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Pysäytä näyttö</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Taajuus</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Taajuus Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Taajuusasteikko</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Etukanavien V/O-parannukset (mono tuettu); muut kanavat säilyttävät omat Studio-efektinsä. Nolla ohittaa kunkin parannuksen.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Etuvasen</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Etuoikea</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Vahvistus</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Vahvistus / napaisuus</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Vahvistus dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Pelaaminen</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Siirry takaisin</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Siirry eteenpäin</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Siirry yläkansioon</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Kulta</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafiitti</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Harmaa</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Vihreä</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Ruudukko</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Kitara</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Kuulokkeet</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Kanerva</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Ohje</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Piilota lisäsäätimet</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Suuri kontrasti</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>Ylipäästösuodatin</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>Ylähyllysuodatin</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Korkeiden taajuuksien hyllysuodatin</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Historian pituus</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Kuinka monta desibeliä kaavio näyttää yläreunansa alapuolella. Kasvata arvoa nähdäksesi kohinatason. Myös Ctrl+hiiren rulla kaavion päällä muuttaa sitä.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Ymmärrän, että huoneen, mikrofonin, vaatteiden ja sijoittelun tuntemattomat vaikutukset jäävät arvioon.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Jää</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Ohita</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Tuo</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Tuo JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Tuo, luo ja muokkaa laiteprofiileja</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Tuo laiteprofiili</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Tuo mitattu vahvistinkorjaus</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Tuo mitattu profiili</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Tuodaanko profiili?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Tuo suhteellinen mitattu taajuusvaste</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Tuo taajuusvasteteksti</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>Tuotu %1; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Seinään upotettava kaiutin</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Sisällytä esiversiot</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Puutteellinen WAVE-tuloste</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Äänen kaappauksen alustaminen</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Mikrofonitallennuksen alustaminen</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Kaiutinulostulon alustaminen</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Testitoiston alustaminen</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>WAVE-tulotiedosto</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Tulokanava</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Tulovahvistus</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Tulossa on enemmän kanavia kuin Studio-kokoonpanossa; valitse vastaava tai suurempi kokoonpano</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Syötetiedosto on liian lyhyt RIFF/WAVE-muodolle</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Tulo: PCM16/24/32 tai float32 RIFF/WAVE. Lähtö: float32 laajennettavassa WAVE-muodossa.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Asenna SoundCurrent Audio ääniohjaimen asennustoiminnolla ja avaa sitten sovellus uudelleen mikrofonin äänireitin ottamiseksi käyttöön.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Asenna VB-CABLE, jos se puuttuu (järjestelmänvalvojan hyväksyntä)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Asenna uudet paketit tämän version päälle — poistamista ei tarvita. Esiasetukset ja profiilit säilytetään. Tallenna työsi, valitse Lopeta (ikkunan sulkeminen jättää sovelluksen käyntiin), asenna päivitys ja avaa uudelleen.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Asenna tai päivitä %1. Vanhemman version asennusta ei tarvitse poistaa. Asetuksesi, esiasetuksesi ja laiteprofiilisi säilytetään.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Asenna tai päivitä jaettu SoundCurrent Audio -ajuri</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Asenna päivitys</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Asennettu versio: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Soitin</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Käyttöliittymän kieli</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Virheellinen EQ-kaista</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Virheellinen RIFF-koko</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Virheellinen Studio-kanavien määrä</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Virheellinen Studio-kanavan nimi tai suodatinluettelo</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Virheellinen kanavien määrä Studio-profiilissa</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Virheellinen Studio-ääniyhteys</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Virheellinen Studion reititysmatriisi</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Virheelliset Studio-asetukset</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Virheellinen WAVE-kehysten kohdistus tai tavunopeus</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Virheellinen WAVE-lukupuskuri</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Virheelliset analyysiasetukset. FFT-ikkuna saa olla enintään 250 ms, ja taajuuksien on oltava tallennetun äänikaistan sisällä.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Virheellinen äänireititys: loopback-kaappaus vaatii erillisen toistolähteen</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Ääniasetuksia pyytävä prosessi on virheellinen.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Virheellinen kalibrointiääni</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Virheellinen kanavavahvistus tai liian monta EQ-kaistaa</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Virheellinen äänenparannusparametrien määrä</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Virheellinen äänenparannusparametrin tietotyyppi</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Virheelliset äänenparannusasetukset</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Virheelliset taajuuskorjaimen asetukset</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Virheellinen laitteen alatyyppi tai aktiivinen/passiivinen-tyyppi</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Virheellinen arvioidun laitteen tyyppi.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Virheellinen arvioidun profiilin tila.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Virheellinen suodatintyyppi</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Virheellinen suodatin.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Virheellinen äärellinen numeroargumentti</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Virheellinen WAVE-liukulukumuoto</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Virheellinen tulovahvistus</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Virheellinen mitattu vahvistinprofiili. Vaatii mallin, HTTPS-mittauslähteen, olosuhteet ja 1–16 rajoissa olevaa PK/LS/HS-suodatinta. Katso profiilimuoto README-tiedostosta.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Virheellinen mikrofonin säätö</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Virheellinen tai järjestämätön mitattu taajuusvaste.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Virheelliset tai järjestämättömät taajuusvastetiedot.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Virheellinen WAVE-tulostusmuoto</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Virheellinen tulosteen kaiutinkanavamaski</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Virheellinen käsittelypuskuri</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Virheellinen profiilikirjasto.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Virheellinen vastaus pactl-ohjelmalta</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Virheellinen taajuusvastepiste.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Virheelliset kanavaindeksit tai miksauskerroin</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Virheellinen ääniyhteyden numeroarvo</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Virheellinen reitityspuskuri</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Virheellinen reititysmatriisi</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Virheellinen kaiutinkorjaussuodattimien määrä</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Virheellinen kaiutinsuodatintyyppi</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Virheellinen kaiuttimen tunniste</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Virheellinen kaiuttimien miksausmuoto</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Virheellinen kelvollisten bittien määrä</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Säilytä nykyinen taajuuskorjaus</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Edellinen toistolähde säilytettiin.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Tunnetut komponenttivasteet</translation>
    </message>
    <message>
      <source>L</source>
      <translation>V</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Kieli ja alueasetukset</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Suuri sali</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Laventeli</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Kokoonpano</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Vasen</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Vasen/oikea-tasapaino</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Tasoilmaisimien päivitysväli</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Tasojen päivitys</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Kirjasto on suurempi kuin 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Vaalea</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Rajoitin</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Lineaarinen</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Reitin lineaarinen vahvistus (negatiivinen = käännä napaisuus)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Äänipäätepisteluettelon hakeminen</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Sijaintien ja kirjanmerkkien lista</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Listanäkymä</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Kuunteluesiasetus</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Reaaliaikainen</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Aktiivinen asettelu eroaa valmistellusta asettelusta</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Lataa esiasetus</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Lukitse taajuuskorjain</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Lukitse taajuuskorjaimen asetukset</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritminen</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Lähde:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Loudness-korjaus</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Alipäästösuodatin</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Alahyllysuodatin</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Matalien taajuuksien hyllysuodatin</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Korjausvahvistus</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Hallitse profiileja</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandoliini</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Valmistaja</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Enimmäistaajuus</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>32 vahvistinprofiilin enimmäismäärä on saavutettu.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Stereokuvan enimmäisleveys</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Mittaa</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Mittaa mikrofonilla, miten kaiuttimet ja huone muuttavat ääntä, ja esikatsele ehdotetut toiston EQ-korjaukset.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Mittaa kaiuttimen, huoneen ja mikrofonin taajuusvaste</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Mitattu ketju</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Mitattu kuuntelupaikka</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Mitattu mallikorjaus lisätään kuuntelun taajuuskorjaukseen. Voit silti lisätä bassoa tai säätää mitä tahansa kaistaa. Sisältää varovaiset vahvistusrajat; huoneen ja vahvistimen vaikutukset edellyttävät järjestelmämittausta.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Mitattu vaste</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Mitattu vaste, jos saatavilla. Pystyasteikko on suhteellisina desibeleinä.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Mitattujen vasteiden on oltava päällekkäisiä vähintään kaksi oktaavia.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Mittausolosuhteet vaaditaan.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Mittausolosuhteet: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Mittaustiedot olivat puutteelliset.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Mittaus epäonnistui. Kokeile korkeampaa testitasoa tai siirrä mikrofoni lähemmäs.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Mittaus epäonnistui: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Mittaus pysäytettiin.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Mittaus: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metalli</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Mittarit näyttävät nykyisen toiston</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Mikrofonivahvistus</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Mikrofoni</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Mikrofonin %1 säätö</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Mikrofonin taajuuskorjaus on pois käytöstä.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Mikrofonin käyttö on poistettu käytöstä.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Mikrofonin äänisilta ei käynnistynyt</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Mikrofonitallennus pysähtyi toiston aikana</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Mikrofonitallennus pysähtyi testin aikana</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Mikrofonivirhe: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Mikrofonisuodatin ei ilmestynyt</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Mikrofonisuodatin katosi</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Mikrofonivahvistuksen säätö</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Mikrofonin tulolaite</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Mikrofonitallennuksen käsittely on jumittunut</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Mikrofonitallennus leikkautuu. Pienennä mikrofonivahvistusta tai korostusta ja toista mittaus.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Mikrofonin vaste</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Mikrofonireitti</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Mikrofonin käynnistys aikakatkaistiin</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Keskiyö</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Vähimmäistaajuus</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Minttu</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>RIFF-täytetavu puuttuu</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Valinnan arvo puuttuu</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Puuttuva tai puutteellinen WAVE-äänidata</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Puuttuvat, päällekkäiset tai liian suuret WAVE-muototiedot</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Miksaus</translation>
    </message>
    <message>
      <source>Mixer</source>
      <translation>Mikseri</translation>
      <extracomment>Portable Studio output-channel mixer with channel trim, mute and solo; not an OS per-application session mixer. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Model</source>
      <translation>Malli</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>Mono</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Moss</source>
      <translation>Sammal</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Siirrä oikealle leventääksesi säätöä.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Siirrä kohti V- tai O-puolta vaimentaaksesi vastakkaista kanavaa; keskellä molemmat säilyvät täydellä tasolla</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Elokuvat</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Useita WAVE-datalohkoja ei tueta</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Musiikkitila</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Mykistä</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Omat laitteet</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Nimi</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>Luonnollinen mikrofonin taajuuskorjaus</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Luonnollinen mikrofonin taajuuskorjaus päällä · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Luonnollinen mikrofonin taajuuskorjain päällä tai pois</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Laivastonsininen</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Uusi kansio</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Uusi profiili</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Uusi renderöity WAVE-tiedosto</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Yökuuntelu</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Ei</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Ei aktiivisia sovellusten äänivirtoja.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Äänireittiä ei löytynyt</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Tuotua laitekorjausta ei ole valittu.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Mitattua vahvistinkorjausta ei ole valittu. Markkinoinnissa ilmoitetut taajuusalueet eivät riitä korjauskäyrän määrittämiseen.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Mikrofonia ei ole liitetty.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Mallikorjausta ei ole valittu. Kuuntelun taajuuskorjaus toimii normaalisti.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Uudempaa julkaistua versiota ei löytynyt. Myös ladatut asennusohjelmat tarkistetaan.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Lähtölaitetta ei ole saatavilla.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Lähtölaitetta ei ole liitetty.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Toistolähdettä ei ollut valittu, joten käytössä on %1. Voit vaihtaa sen kohdassa Toistolähde.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Ei kaikkiin</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Ei mitään — käytä omaa taajuuskorjausta</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Laajakaistaista vertailudataa ei ole riittävästi.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Nuottiruudukko</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Nyt soi: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Lukujen ja päivämäärien muoto</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Taajuuskorjaimen kaistojen määrä</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Valtameri</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Oktaavi</translation>
    </message>
    <message>
      <source>Offline</source>
      <translation>Offline</translation>
    </message>
    <message>
      <source>Offline WAVE rendering</source>
      <translation>Offline-WAVE-renderöinti</translation>
    </message>
    <message>
      <source>Offline editing — keep current playback unchanged</source>
      <translation>Offline-muokkaus — säilytä nykyinen toisto ennallaan</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Offline-muokkaus. Nykyinen toisto säilyttää viimeisimmän reaaliaikaisen Studio-kokoonpanonsa.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Offline-renderöinti ja äänettömät mittaritestit tukevat kaikkia kanavia.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Ympärisäteilevä kaiutin</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Päällä · Toisto laitteen %1 kautta</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Vain PCM16/24/32- tai float32-WAVE on tuettu</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Vain little-endian-tavujärjestyksen RIFF/WAVE on tuettu</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Vain yksi SoundCurrent-sovellus käynnistyy kirjautumisen yhteydessä. Tämän käyttöönotto korvaa toisen sovelluksen käynnistysasetuksen. Sovellus käynnistyy taustalla, kun ilmaisinalueen kuvake on saatavilla.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Avaa</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Avaa Studio-kokoonpano</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Avaa VB-Audion ohjauspaneeli kaapelin viivettä ja sisäistä näytteenottotaajuutta varten. Niiden muuttaminen äänen ollessa käytössä voi keskeyttää toiston.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Avaa VB-CABLE-ohjauspaneeli</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Avaa tallennettu täydellinen asetuskokonaisuus (.scall) Studiolle ja EQ:lle</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Avaa kaikki</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Äänivirran avaaminen</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Virtuaalikaapelin kaappausvirran avaaminen</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Virtuaalikaapelin tallennuspäätepisteen avaaminen</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Päätepisteen avaaminen</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Päätepisteen äänenvoimakkuusrajapinnan avaaminen</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Mikrofonin lukurajapinnan avaaminen</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Avaa versiolataukset</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Kaiutinpäätepisteen avaaminen</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Kaiuttimien toistovirran avaaminen</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Testitoiston kirjoitusrajapinnan avaaminen</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Avaa arvioitu vaste ja korjaus editorissa. Mitään ei vielä tallenneta tai oteta käyttöön.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Avaa päivityskansio</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Avataan %1-asennusohjelma...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Oranssi</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Ulkokaiutin</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Lähtötiedosto on jo olemassa; valitse uusi tiedostonimi</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Lähtölaite</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Lähtölaite ei ole enää saatavilla</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Tuloste ylittää RIFF/WAVE-muodon 4 GiB:n rajan</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Lähtövahvistus</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Lähdössä ei ole äänenvoimakkuuskanavia</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Lähtö, puskurointi, ulkoasu, kieli, käynnistys ja päivitykset</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Kokonaislähtö</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Vaaleansininen</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Vaaleanvihreä</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Väripaletti</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Paneelikaiutin</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Paperi</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Yläkansio</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Liitä</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Huipputaso</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Huippu ennen leikkautumista: %1; leikkautuneet näytteet: %2; virheelliset näytteet: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Huippukatto</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Huipun pito</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Huippumerkit</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Kellosuodatin</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Kellokäyräsuodatin</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Fosfori</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Piano</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Vaaleanpunainen</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Vaaleanpunainen kohina</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Reaaliaikaiset PipeWire-virrat tukevat enintään 64 kanavaa; käytä offline-renderöintiä suuremmille kanava-asetteluille</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>PipeWire-virta epäonnistui</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Toista hiljaista testiääntä ja esikatsele ehdotettuja toiston taajuuskorjausmuutoksia</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Toisto</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Toiston tarkkailu</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Toistolähde</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Toistolähteen laite</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Toistetaan logaritminen pyyhkäisy 20 Hz:stä 25 kHz:iin</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Toistetaan ruskeaa kohinaa noin %1 sekuntia</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Toistetaan vaaleanpunaista kohinaa noin %1 sekuntia</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Toistetaan hiljaista testiääntä. Pysäytä, jos ääni tuntuu epämukavalta.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Toistetaan valkoista kohinaa noin %1 sekuntia</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Liitä mikrofoni valitaksesi mikrofoniprofiilin</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Luumu</translation>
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
      <translation>Kannettava PA-kaiutin</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Jälkivahvistus</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Vahvistus taajuuskorjauksen jälkeen</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Ulostulovahvistuksen on oltava äärellinen ja välillä -84–+24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Jälkivahvistus desibeleinä</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Läsnäolo</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Läsnäolotaajuus</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Esiasetuksen nimi:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Estä esiasetusten, taajuuskorjauskaistojen, jälkivahvistuksen ja tasapainon muutokset</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Esikuuntelu</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Esikuuntelu on tilapäinen. Editorin sulkeminen palauttaa aiemman korjauksen.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profiili</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Profiilin tiedot</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Profiili ylittää 1 MiB:n rajan.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Profiilikirjasto ylittää 16 MiB:n rajan.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Profiilin metatiedot ovat liian pitkät.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profiilin on oltava luettavissa ja alle 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profiilit otetaan käyttöön heti valinnan jälkeen.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profiilit tarvitsevat 1–32 korjaussuodatinta.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Julkaistut mittauslähteet: &lt;a href="https://www.spinorama.org/"&gt;Kaiutinmittaukset / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton-kalibrointi sarjanumeron mukaan&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP-kalibrointi sarjanumeron mukaan&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann-mikrofonikäyrät&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020-taajuusvastekäyrä&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Vahvistinmittaukset&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Julkaistut profiilit tarvitsevat HTTPS-mittauslähteen.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Julkaistuja versioita ei voitu tarkistaa. Käytä Avaa versiolataukset -toimintoa; ladatut asennusohjelmat tunnistetaan silti paikallisesti.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Julkaistu taajuusvaste ja muokattavat korjauskäyrät</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Julkaistu päivitys %1 on saatavilla. Avaa versiolataukset, asenna tämän version päälle ja avaa uudelleen.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Julkaistu päivitys %1 on saatavilla. Lataa, tarkista ja asenna se valinnalla Asenna päivitys.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Iskevä basso</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Violetti</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Hiljainen logaritminen pyyhkäisy</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Lopeta</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Lopeta %1 ennen sen asennuksen poistamista.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Lopeta %1 ennen päivitystä. Ikkunan sulkeminen jättää sovelluksen käyntiin. Asennusta ei tarvitse poistaa.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Lopeta SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Sulje kaikki käynnissä olevat SoundCurrent-sovellukset ennen jaetun ajurin muuttamista. Yhden sovelluksen poistaminen säilyttää ajurin, jos toinen sovellus käyttää sitä edelleen.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Sulje kaikki käynnissä olevat taajuuskorjaimet ennen ohjaimen asennusta. Kun viimeinen SoundCurrent-sovellus poistetaan, sen poisto-ohjelma tarjoaa VB-CABLE-ohjaimen poistamista. Muutkin ohjelmat saattavat tarvita kaapelia. Ylimääräiset A/B-kaapelit eivät sisälly pakettiin.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Lopeta sovellus</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Sulje käynnissä olevat SoundCurrent-sovellukset ja odota äänen palautuksen valmistumista ennen jaetun ääniohjaimen muuttamista.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Sulje seuraavat ennen VB-CABLEn muuttamista: %1.</translation>
    </message>
    <message>
      <source>R</source>
      <translation>O</translation>
    </message>
    <message>
      <source>R&amp;B</source>
      <translation>R&amp;B</translation>
    </message>
    <message>
      <source>Read audio endpoint</source>
      <translation>Äänipäätepisteen lukeminen</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Äänipäätepisteen tunnisteen lukeminen</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Äänipäätepisteen nimen lukeminen</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Äänipäätepisteen ominaisuuksien lukeminen</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Virtuaalikaapelin äänen lukeminen</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Virtuaalikaapelin kaappausrajapinnan hakeminen</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Virtuaalikaapelin kanava-asettelun lukeminen</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Virtuaalikaapelin pakettikoon lukeminen</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Virtuaalikaapelin kaiutinmaskin lukeminen</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Oletusulostulon tunnisteen lukeminen</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Oletusulostulon päätepisteen lukeminen</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Mikrofonin miksausmuodon lukeminen</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Mikrofonin pakettikoon lukeminen</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Mikrofonin ääninäytteiden lukeminen</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Virtuaalikaapelin seuraavan paketin koon lukeminen</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Seuraavan mikrofonipaketin lukeminen</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Ulostulopuskurin täyttöasteen lukeminen</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Ulostulotason lukeminen</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Ulostulon mykistystilan lukeminen</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Kaiutintason lukeminen</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Kaiuttimien miksausmuodon lukeminen</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Kaiuttimien mykistystilan lukeminen</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Kaiuttimien toistorajapinnan hakeminen</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Kaiuttimien äänenvoimakkuuden lukeminen</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Puskuroitujen testitoiston äänikehysten määrän lukeminen</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Virtuaaliulostulon miksausmuodon lukeminen</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Takavasen</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Takaoikea</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Viimeaikaiset sijainnit</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Punainen</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Tee uudelleen</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Tee uudelleen viimeisin kumottu taajuuskorjausmuutos</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Tee uudelleen valitun sivun viimeisin kumottu muutos (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Vertailut sisältävät äänilähteen, huoneen ja vertailumikrofonin vaikutukset. Ne eivät ole erillinen tai sertifioitu mikrofonimittaus.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Päivitä sovellukset</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Päivitä laitteet</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Suhteelliset mittaukset sisältävät kaiuttimen, huoneen ja mikrofonin taajuusvasteen. Ehdotetut muutokset rajoitetaan 3 dB:iin mitattua taajuutta kohden.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Virtuaalikaapelin äänipaketin vapauttaminen</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Mikrofonipaketin vapauttaminen</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Kaiutinpuskurin vapauttaminen</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Testitoistopuskurin vapauttaminen</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Muistuta saatavilla olevista päivityksistä tai tarvittavasta uudelleenkäynnistyksestä</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Poistetaanko VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Poista piste</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Poista valittu</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Poista valittu reitti</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Poistetaanko myös jaettu VB-CABLE-ohjain? Muut käyttäjät, tallennussovellukset tai puhetyökalut saattavat tarvita sitä. Vahvista avataksesi virallisen poisto-ohjelman ja napsauta sitten Remove Driver. Kieltäydy säilyttääksesi kaapelin ja poistaaksesi vain SoundCurrentin.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Muuta nimeä</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Renderöi äänitiedosto…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Renderöinti peruutettiin; lähtötiedostoa ei julkaistu</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Renderöinti: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Renderöity: kanavat %1 -&gt; %2, kehykset %3, näytteenottotaajuus %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Renderöityjä kanavia: %1. Leikkautuneita näytteitä: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Renderöidään…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Korjaa puutteellinen VB-CABLE-asennus</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Palauta</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Palauta korostusväri</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Palauta kaikki</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Palautetaanko kaikki sovelluksen asetukset ja lopetetaanko? Mukautetut laiteprofiilit ja tallennetut tiedostot säilytetään. Tätä ei voi kumota.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Palauta kaikki reititykset</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Palauta äänenparannukset</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Palauta mikrofonin äänensävy</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Palauta tasaiseksi</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Taajuusvastetiedot (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Taajuusvaste ylittää 4096 pistettä.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Taajuuksien on oltava kasvavia ja arvojen äärellisiä sekä rajojen sisällä.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Taajuusvasteessa ei ole käyttökelpoista äänitaajuusaluetta.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Taajuusvasteen tuonti</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Taajuusvaste tarvitsee 2–4096 mitattua pistettä.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Käynnistä Windows uudelleen ennen VB-CABLEn käyttöä. Ääniasetukset on tehty, mutta ohjain ja sen asetukset vaativat järjestelmän uudelleenkäynnistyksen.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Käynnistä Windows uudelleen ennen taajuuskorjaimen tai VB-CABLE-asetusten käyttöä. Ääniajurien muutokset edellyttävät järjestelmän uudelleenkäynnistystä.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Käynnistä nyt uudelleen valitulla kielellä ja valituilla muodoilla. Ääni katkeaa hetkeksi sovelluksen uudelleenkäynnistyksen ajaksi.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Palauta oletukset</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Palauta kumoamasi taajuuskorjausasetus (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Palauta edellinen taajuuskorjausasetus (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Yritä uudelleen</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Kaikunta</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Kaiun vaimennus</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Kaiun häipymisaika</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Kaikuasetukset ovat tuetun alueen ulkopuolella</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Kaikuntaefektin osuus</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Kaikuntaefektin osuus prosentteina</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Kaikuntaefektin osuus · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Tarkista arvioitu profiili</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Rytminen kaiku</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Oikea</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Oikealta vasemmalle kirjoitettavan kielen testi</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Huonekaiku</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Ruusu</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Reitin vahvistuksen on oltava välillä -120 ja +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Reitit valittuun lähtökanavaan</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Salvia</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Hiekka</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Tallenna</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Tallenna kaikki</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Tallenna taajuuskorjausesiasetus</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Tallenna Studio-kokoonpano</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Tallenna kaikki nimellä…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Tallenna nimellä</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Tallenna kopio</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Tallenna kuva</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Tallennetaanko muutettu profiili?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Tallenna esiasetus</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Tallenna profiili</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Tallenna järjestelmän taajuusvasteprofiili</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Tallenna työsi ja lopeta käynnissä oleva sovellus ennen jatkamista. Ikkunan sulkeminen jättää sovelluksen käyntiin taustalle.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Esiasetus ”%1” tallennettiin.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Vieritysnopeus</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Hae tuotemerkkiä, tuoteperhettä, mallia tai mittausolosuhteita</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Toinen virtuaalikaapeli mikrofonin taajuuskorjaukseen</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Valitse päivitettävä suodatin tai poista suodattimia ennen uusien lisäämistä</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Valitse kaikki</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Valitse kaista %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Valitse yhdestä kahdeksaan tunnettua komponenttivastetta.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Valitse tämä kaista muokataksesi taajuutta, vahvistusta ja Q:ta</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Valittu äänilaite ei ole saatavilla</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Valittu kaista</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Valitun kaistan suodattimen Q</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Valitun kaistan taajuus</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Valitun kaistan vahvistus</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Valittu kanava</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Valitun kanavan taajuuskorjaussuodattimet</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Valittu lähtölaite ei ole enää saatavilla</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Valittu lähtölaite irrotettiin. Vaihdettiin automaattiseen lähtöön.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Valitut kaiuttimet on irrotettu</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Erilliset hiljaiset äänet</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Kaiutintason asettaminen täydeksi taajuuskorjainta varten</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Ulostulotason asettaminen</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Ulostulon mykistystilan asettaminen</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Aseta reitti</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Määritä %1 sovellukselle %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Määritetään jaettua %1-ohjainta...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Asetukset</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Asetukset &amp;&amp; kalibrointi</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Asetukset palautettiin.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Kokoonpanoa ei voida lukea tai se ylittää 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Asennusohjelma ei voinut tarkistaa ajuria. Voit yrittää uudelleen sovelluksen tai Käynnistä-valikon toiminnolla %1.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Asennusohjelma avaa VB-Audion allekirjoitetun asennusohjelman. Napsauta Install Driver ja käynnistä Windows uudelleen ennen taajuuskorjaimen tai VB-CABLE-asetusten käyttöä.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Yhteinen EQ ja kanavan EQ ylittävät 96 suodatinta; poista joitakin kanavan suodattimia</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Jaetun ääniohjaimen poisto ei valmistunut. Tämä sovellus säilytettiin, jotta voit yrittää uudelleen. Lopeta kaikki käynnissä olevat SoundCurrent-sovellukset ja yritä poistaa asennus uudelleen.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Pikakuvake</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Lyhyemmät välit päivittävät tasoja useammin ja käyttävät enemmän CPU:ta; äänen toimitus voi rajoittaa todellista päivitysnopeutta</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Näytä EQ:n vastekäyrä</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Näytä laskeva huipputasoa säilyttävä viiva jokaisella taajuustasolla</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Näytä lisäsäätimet</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Näytä soinnut</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Näytä muokkauspäivä</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Näytä edelliset komennot</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Näytä piilotiedostot</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Näytä lisää komentoja</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Näytä, mitä soi</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Näytä huippumerkit taajuustasoilla</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Näytä hiljaiset sävelet</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Näytä vain tallennetut mukautetut profiilit.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Näytä koko</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Näytä tyyppi</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Sivuvasen</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Sivuoikea</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Sivupalkki</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Koko</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Kaappauspuskurin koon määrittäminen</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Ulostulopuskurin koon määrittäminen</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Testitoistopuskurin koon määrittäminen</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Taivas</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Slapback-kaiku</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Liuske</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Pienet kaiuttimet</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Pieni huone</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Pienemmät puskurit vähentävät viivettä mutta voivat aiheuttaa rätinää. Automaattinen säilyttää Linuxin oletukset ja pyytää Windowsissa 40 ms. Laitteet voivat muuttaa pyyntöä. Käytä käynnistää aktiivisen äänen hetkeksi uudelleen.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Pehmeä diskantti</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Äänenparannukset</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio on jo olemassa. Jos ajurin määritys pysyy käytössä, asennusohjelma rekisteröi tämän sovelluksen ja pitää jaetun ajurin toisen SoundCurrent-sovelluksen käytettävissä.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio on valmis. Avaa sovellus ja valitse kaiuttimet tai kuulokkeet.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio tarjoaa oman mikrofonireitin, kun se on asennettu. VB-CABLE edellyttää erikseen asennettua toista kaapelia (A tai B) mikrofonin ja kaiuttimien samanaikaiseen taajuuskorjaukseen. Valitse tämä kaapeli tallennussovelluksissa. Automaattinen tila suosii SoundCurrent-reittiä, kun se on saatavilla.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio reitittää toiston sovelluksen kautta. Valitse fyysiset kaiuttimet tai kuulokkeet sovelluksessa. Niiden laiteajurit säilytetään.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ käsittelee jo toistoa. Lopeta se ennen SoundCurrent Studion käyttöönottoa.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>SoundCurrent Studio offline-renderöijä (äänilaitetta ei tarvita)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Täydellinen SoundCurrent-kokoonpano (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent tarvitsee virtuaalisen äänipäätepisteen toiston ohjaamiseen, eikä se asenna sellaista. Asenna virtuaalinen äänilaiteohjain valmistajan verkkosivustolta ja käynnistä sitten Windows uudelleen.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>SoundCurrent-mittaus taajuuspyyhkäisyllä tai sävelillä; suhteessa mediaaniin; mikrofonin EQ ohitettu. Toiston EQ voi sisältyä mittaukseen.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Äänipalkki</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Lähde</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Lähde: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Kaiutin</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Kaiuttimen &amp;&amp; huoneen kalibrointi</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Kaiuttimen ja huoneen tarkistus</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Kaiuttimen ja huoneen mittaus</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Kaiutinsuodatin on varovaisten rajojen ulkopuolella</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Kaiutinvalmistaja</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Kaiutinkanavamaski ei vastaa kanavien määrää</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Kaiutinmallin profiili</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Kaiutinprofiilin tiedot</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Kaiutinprofiilin resurssi puuttuu</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Kaiutintyyppi</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Kaiuttimen/vahvistimen mallikorjaus</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Spektrogrammi</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Spektri</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: korjauksen vahvistus rajataan arvoon %1 ja Q arvoon %2. Taajuuden %3 alapuoliset korostukset jätetään pois. Kuunteluesiasetuksesi lisätään erikseen.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Virtuaalikaapelin äänen kaappauksen käynnistäminen</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Mikrofonitallennuksen käynnistäminen</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Aloita hiljaa. Nosta tasoa vain, jos mikrofoni ei havaitse ääniä.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Kaiutinulostulon käynnistäminen</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Testitoiston käynnistäminen</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Käynnistä kirjautuessani</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Käynnistys</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Teräs</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Pienennä arvoa</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Suurenna arvoa</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Stereoleveys</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Kivi</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Pysäytä mikrofonikalibrointi ennen ääniajurin vaihtamista.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Pysäytä äänet</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Studio-kanavien määrä</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Studio-kanavien lähtötasot</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Studio-kanavat &amp;&amp; efektit</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Studio-efektiesiasetus</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Studio-profiili sisältää virheellisen totuusarvokentän</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Studio-profiili sisältää virheellisen numerokentän</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Valittu Studio-kanava</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Studion asetukset ovat valmiit. Ota toisto käyttöön Taajuuskorjain-välilehdellä.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Studio-kokoonpano (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Studio-kokoonpano ladattiin offline-tarkastelua varten. Poista offline-muokkauksen valinta käyttääksesi sitä reaaliaikaisesti.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Studio-kokoonpano tallennettiin.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Vähennä tunnetut mitatut vasteet ketjun vasteesta ja tarkista arvioitu korjaus.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Ehdotettu taajuuskorjaus otettiin käyttöön. Säilytä se valitsemalla Tallenna esiasetus.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Ehdotetut muutokset toiston taajuuskorjaukseen</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Surround-kaiutin</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Järjestelmän korostusväri</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Järjestelmän taajuusvasteprofiilin muokkain avattiin. Tallennetut profiilit ovat saatavilla laitekirjastossa.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Järjestelmän äänenvoimakkuus</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>TV-dialogi</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Efektien jälkisoinnin keston on oltava 0–30 sekuntia</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Sinivihreä</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Testaa kanavamittareita äänettömällä luodulla signaalilla</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Testitaso</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Testitaso on sallitun alueen ulkopuolella</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Testitila</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Kohta on liian lähellä olemassa olevaa kaistaa. Vedä sen sijaan sitä kaistaa.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>VB-CABLE-paketti puuttuu. Korjaa SoundCurrent-asennus.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Ääniprosessori pysähtyi odottamatta.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Äänen valmiuden tarkistuksen apuohjelma puuttuu. Korjaa SoundCurrentin asennus.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Oma kirjasto sisältää enintään 256 profiilia.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Ladattu asennusohjelma muuttui tarkistuksen jälkeen. Mitään ei asennettu.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Ladattu asennusohjelma ei vastaa julkaisun julkaistua tarkistussummaa, ja se poistettiin. Mitään ei asennettu.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Ladatun asennusohjelman digitaalinen allekirjoitus on virheellinen, ja se poistettiin. Mitään ei asennettu.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Ohjainten hallintaohjelmaa ei ole allekirjoitettu. Asenna allekirjoitettu SoundCurrent-julkaisu.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Ohjainpaketti on puutteellinen tai Windows ei voi vahvistaa sen allekirjoitusta.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Taajuuskorjaimessa on jo enimmäismäärä kaistoja (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Puutteellinen VB-CABLE-asennus poistettiin. Käynnistä Windows uudelleen, avaa %1 uudelleen, napsauta Install Driver ja käynnistä sitten uudelleen vielä kerran.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Asennusohjelmaa ei voitu käynnistää. Avaa päivityskansio ja suorita se, kun olet sulkenut sovelluksen.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Äänireitityksen säilyttävä asennusapuri puuttuu.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Jaettu ohjainten hallintaohjelma puuttuu. Korjaa sovelluksen asennus.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Päivitystä ei voitu tallentaa päivityskansioon. Mitään ei asennettu.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Päivitystä ei voitu tarkistaa, koska julkaistu tarkistussumma puuttuu. Mitään ei asennettu.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Päivityksen lataus ei valmistunut. Mitään ei asennettu.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Päivitysvastaus oli virheellinen. Asennusohjelmaa ei avattu.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Päivityksen julkaisuallekirjoitus puuttuu tai on virheellinen. Mitään ei asennettu.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Teema</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Teeman oletus</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Tässä Studio-kokoonpanossa on enemmän kanavia kuin lähtölaitteessa. Käytä offline-muokkausta tai valitse yhteensopiva laite.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Tämä tuo mitatun TAAJUUSVASTEEN, ei valmiiksi käännettyjä taajuuskorjausvahvistuksia. Vahvista laitetyyppi. Absoluuttinen äänenpainetaso on normalisoitava ennen tuontia.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Tämä on arvioitu jäännösvaste, ei sertifioitu laitemittaus. Huoneen, mikrofonin, vaatteiden, sijoittelun ja ääniliitännän tuntemattomat vaikutukset jäävät mukaan. Julkaistut käyrät eivät ehkä vastaa laitteistoasi. Älä korjaa syviä kumoutumia tai mittaamattomia taajuuksia.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Tätä profiilia on muutettu. Tallennetaanko oma kopio ennen poistumista?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Taajuuskorjaimen ääninielun odotus aikakatkaistiin: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Mikrofoniin päätyi liian vähän testiääntä. Siirrä sitä lähemmäs tai nosta testitasoa hieman.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Liian monta suodatinta Studio-kanavassa</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Liian monta Studio-ääniyhteyttä</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Kiertueiden PA-kaiutin</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Transienttimerkit</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Käännöskattavuus: %1/%2 viestiä. Puuttuvat käännökset näytetään englanniksi. Kielipaketit ovat varmentamattomia ja odottavat äidinkielisten puhujien tarkistusta.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Diskantin yksityiskohdat</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Tasosäätö</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Tasosäätö · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Katkennut WAVE-tiedosto</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Katkennut datalohkon otsake</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Katkennut laajennettavan WAVE-muodon rakenne</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Viritin</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Poista taajuuskorjain käytöstä</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Ota taajuuskorjain käyttöön</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Muunna mitattu vastedata korjauskäyräksi.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Kytke taajuuskorjain tai mikrofonin EQ päälle ennen esikuuntelua.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Poista toisto käytöstä ennen uuden kanava-asettelun käyttöönottoa reaaliaikaisessa käsittelyssä</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Tyyppi</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukulele</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Luokittelematon laite</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Kumoa</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Kumoa viimeisin taajuuskorjausmuutos</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Kumoa valitun sivun viimeisin muutos (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Poista asennus</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Tuntematon</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Tuntematon sovellus</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Tuntematon valitsin: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Avaa taajuuskorjaimen lukitus</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Avaa säädinten lukitus ja viimeistele mittaus ennen profiilien muokkaamista.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Kaiuttimien mykistyksen poistaminen taajuuskorjainta varten</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Studio-profiilin muotoa ei tueta</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>WAVE-näytteenottotaajuutta tai kanavamäärää ei tueta</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Kaapelin kanavamäärää ei tueta</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Laiteprofiilin skeemaa ei tueta (odotettu: 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Laitteen profiiliskeemaa ei tueta (odotettu 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Laajennettavan WAVE-muodon alatyyppiä ei tueta</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Suodatintyyppiä ei tueta.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Mikrofonin kanavakokoonpanoa ei tueta</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Tallennusmuotoa ei tueta</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Kaiuttimien kanava-asettelua tai näytteenottotaajuutta ei tueta</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Kaiutinmiksauksen näytemuotoa ei tueta</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Kaiutinprofiilin skeemaa ei tueta</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Päivitä</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Päivitys %1 on ladattu ja tarkistettu: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Päivitys %1 on ladattu: %2. Lopeta, asenna nykyisen sovelluksen päälle ja avaa uudelleen.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Päivitys %1 on allekirjoitettu SoundCurrentin julkaisuavaimella ja vastaa julkaistuja tarkistussummia.

%2 suljetaan ja asennusohjelma avataan. Asennetaanko nyt?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Päivitysten latauskansio</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Päivitä valittu</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Käyttö: %1 [valitsimet]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Käytä hiljaista huonetta. Mittaa kaiuttimet, huoneen ja mikrofonin yhdessä; tulokset sisältävät mikrofonin taajuusvasteen.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Käytä koko ketjun tuotua mittausta. Valitse vain ketjun komponenttien mitatut vasteet. Korjaussuodattimia ei koskaan vähennetä.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Käytä järjestelmän kieltä</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Käytä järjestelmän alueasetuksia</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Käytä valittua profiilia tälle laitteelle.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Käyttö ilman virtuaalista ääniajuria: valitse vapaa lähtö, johon ei ole kytketty mitään ja jonka taajuus on 48 kHz. Kaikki siihen kytketty toistaa myös käsittelemättömän äänen.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Käyttäjän tuoma suhteellinen taajuusvaste; ilmoita mikrofonin suunta / sarjanumero tai kaiuttimen mittausolosuhteet ennen käyttöä.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Käyttäjän luoma profiili</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE on rekisteröity ohjaimeksi, mutta sillä ei ole käytettäviä äänen päätepisteitä. Asennusohjelma tarjoaa korjausta: poista ohjain, käynnistä tietokone uudelleen, asenna ohjain uudelleen ja käynnistä tietokone vielä kerran uudelleen.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE on jo asennettu. Jos se on juuri asennettu tai päivitetty, käynnistä Windows uudelleen ennen taajuuskorjaimen tai VB-CABLEn asetusten käyttöä. Muussa tapauksessa valitse kaiuttimet SoundCurrentissa.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE on jo olemassa ja sitä käytetään uudelleen. SoundCurrent palauttaa tavallisen lähtösi, kun taajuuskorjain kytketään pois päältä tai valitset %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLEa ei ole asennettu. Avaa "%1" ja käynnistä Windows uudelleen ennen kaapelin asetusten avaamista.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE puuttuu. Käynnistä Windows uudelleen, jos sitä pyydettiin, ja yritä ääniasetusten tekemistä uudelleen.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE on edelleen olemassa. Jos poistaminen pyysi uudelleenkäynnistystä, käynnistä Windows uudelleen ja yritä SoundCurrentin poistamista uudelleen; muussa tapauksessa suorita Remove Driver loppuun virallisessa asennusohjelmassa.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>VB-CABLE-paketin tarkistussumma ei täsmää. Korjaa asennus.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>VB-CABLE-ohjaimen poisto ei valmistunut. Tämä sovellus säilytettiin, jotta voit yrittää uudelleen.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE reitittää toiston sovelluksen kautta. Valitse kaiuttimet SoundCurrent-sovelluksessa. VB-CABLE on VB-Audion lahjoituksilla tuettu ohjelmisto: https://vb-cable.com — lahjoitukset ovat tervetulleita.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>VB-CABLE-asetukset</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>VB-CABLEn asetuksia ei voitu avata. Käynnistä Windows uudelleen, jos ohjain on juuri asennettu tai päivitetty, ja yritä uudelleen.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>VB-CABLEn asennus on valmis. Käynnistä Windows nyt uudelleen ennen taajuuskorjaimen tai VB-CABLEn asetusten käyttöä. Aiemmat oletusäänilaitteet säilytettiin, jos ne olivat edelleen käytettävissä.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>VB-CABLEn määritys edellyttää Windowsin uudelleenkäynnistystä. Käynnistä uudelleen ennen taajuuskorjaimen käyttöä tai VB-CABLEn asetusten avaamista.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>VB-CABLE-asennus peruutettiin tai sitä ei suoritettu loppuun (koodi %1). SoundCurrent jää asennetuksi uutta yritystä varten.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLElla ei edelleenkään ole käyttökelpoisia toisto- tai tallennuslaitteita. Suorita Remove Driver loppuun virallisessa asennusohjelmassa, käynnistä Windows uudelleen ja avaa %1 uudelleen ajurin asentamista varten. CABLE Input ja CABLE Output on otettava käyttöön Windowsin ääniasetuksissa.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>VB-CABLE-äänenvoimakkuuden määritys on kesken (koodi %1). SoundCurrent pysyy asennettuna. Avaa ääniohjaimen määritys järjestelmänvalvojan hyväksynnällä ja käynnistä Windows uudelleen.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE säilytettiin, koska toinen SoundCurrent-sovellus on asennettu. Poista se viimeisen sovelluksen kanssa, jos muut ohjelmistot eivät tarvitse sitä.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vektoriskooppi</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Näkymä</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Alttoviulu</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Viulu</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Virtuaalilähtö vaatii tuetun 48 kHz:n kanava-asettelun liukulukumuodossa</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Laulupainotus</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Ääni</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>WAVE-ääni (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>WAVE-tuloste ylittää ilmoitetun pituutensa</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Odotetaan mikrofonia.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Lämmin</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Lämmin sali</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Lämpö</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Aaltomuoto</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Minne Windows lähettää äänen käsiteltäväksi: SoundCurrent Audio tai jokin muu virtuaalinen ääniohjain. Sen on käytettävä 48 kHz:ä, ja se piilotetaan lähtöluettelosta valittuna ollessaan.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Valkoinen kohina</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Koko kuuntelujärjestelmä</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Leveys</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>Windows-äänen COM ei ole käytettävissä</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows ei voinut vahvistaa VB-Audion suoritettavan tiedoston allekirjoitusta.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windowsissa on VB-CABLE-ohjaimen rekisterimerkintä, mutta kaapelilla ei ole käytettäviä päätepisteitä. Tarkista ensin, että CABLE Input ja CABLE Output ovat käytössä Windowsin ääniasetuksissa. Asenna uudelleen napsauttamalla Remove Driver seuraavaksi avautuvassa virallisessa asennusohjelmassa, käynnistä Windows uudelleen, avaa sitten %1 sovelluksessa uudelleen ja napsauta Install Driver. Käynnistä tietokone vielä kerran uudelleen ennen äänen toistamista SoundCurrent-sovelluksen kautta. Tämän jaetun kaapelin poistaminen vaikuttaa muihin sitä käyttäviin sovelluksiin.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windowsissa on VB-CABLE-ohjaimen merkintä, mutta toiston tai tallennuksen päätepiste ei ole käytettävissä. Jos olet jo käynnistänyt uudelleen, avaa %1 korjausta varten. Ota CABLE Input ja CABLE Output käyttöön Windowsin ääniasetuksissa, jos ne on poistettu käytöstä.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows pyytää järjestelmänvalvojan hyväksyntää allekirjoitetulle ajurien hallintaohjelmalle. Asennusohjelma ilmoittaa, tarvitaanko uudelleenkäynnistys.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Viini</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Kaiutinpuskuriin kirjoittaminen</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Testiäänen kirjoittaminen toistoa varten</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Väärä määrä kaksoispisteillä erotettuja kenttiä</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Kyllä</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Kyllä kaikkiin</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Nolla poistaa kunkin efektin käytöstä. Nämä kuunteluefektit vaikuttavat kaiutintoistoon, eivät mikrofonikorjaukseen.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>lisää 0-30 sekuntia efektien jälkisoinnin renderöintiin</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>ohita EQ, efektit, vahvistukset ja mykistys</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>poista automaattinen EQ-tasovara käytöstä</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>eksplisiittinen matriisivahvistus; mikä tahansa reitti poistaa oletusreitit</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>käyttöliittymän kieli; tuntemattomilla kielitunnisteilla käytetään englantia</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>valinnainen kanavan ylipäästösuodin</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>valinnainen kanavan alipäästösuodin (esim. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>lähtökanavan tasonsäätö, -60 – +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>kokonaisvahvistus käsittelyn jälkeen, -84 – +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>peaking-EQ yhdelle lähtökanavalle; toista tarvittaessa</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>käsitellyn signaalin osuus 0-1 (ottaa viiveen käyttöön)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>käsitellyn signaalin osuus 0-1 (ottaa kaiun käyttöön)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>