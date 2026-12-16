<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="id" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (sedang dipilih)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (model asli; bukan SS-CS5M2)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (pilihan dipulihkan)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [kustom]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> dan </translation>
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
      <translation> · tidak ada mikrofon USB terdeteksi</translation>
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

Detail teknis:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Direktori tidak ditemukan.
Pastikan nama direktori sudah benar.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Berkas tidak ditemukan.
Pastikan nama berkas sudah benar.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Aplikasi tetap terbuka; pengaturan Anda dipertahankan.</translation>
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
Impor ke pustaka Anda?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: terukur %2%3 dB; disarankan %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: sinyal %2, latar belakang %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: terlalu pelan untuk diukur</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 sudah ada.
Apakah Anda ingin menggantinya?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 terputus. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>Operasi gagal: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 sudah berjalan atau kunci instansinya tidak tersedia</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 sedang berjalan. Keluar dari program tersebut sebelum menggunakan SoundCurrent.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>Penyiapan %1 belum selesai. Aplikasi %2 sendiri sudah terinstal. Gunakan %3 di menu Mulai untuk mencoba lagi; lihat detail penyiapan untuk mengetahui alasannya.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>Penyiapan %1 belum selesai. Coba lagi melalui pintasan di menu Mulai.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>'%1' dilindungi dari penulisan.
Apakah Anda tetap ingin menghapusnya?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>.1-10 seconds (default 1.5)</source>
      <extracomment>Reverb decay parameter in seconds inclusive .1–10, default 1.5; used in feedback decay calculation. Numeric examples keep CLI decimal dots.</extracomment>
      <translation>.1-10 detik (default: 1.5)</translation>
    </message>
    <message>
      <source>0-.95 (default .4)</source>
      <extracomment>Reverb damping coefficient inclusive 0–.95, default .4; larger value damps high-frequency recirculation more. Not damping in dB or delay feedback.</extracomment>
      <translation>0-.95 (default: .4)</translation>
    </message>
    <message>
      <source>0-0.9 (default .35)</source>
      <extracomment>Delay feedback fraction inclusive 0–0.9, default .35. Numeric examples retain decimal dot accepted by from_chars, independent of regional decimal comma.</extracomment>
      <translation>0-0.9 (default: .35)</translation>
    </message>
    <message>
      <source>1-2000 ms (default 250)</source>
      <extracomment>Delay duration in milliseconds, inclusive 1–2000, default 250. Preserve numeric CLI syntax and ms.</extracomment>
      <translation>1-2000 ms (default: 250)</translation>
    </message>
    <message>
      <source>1-256 output channels (default: input count)</source>
      <extracomment>CLI output channel count is inclusive 1–256, default equal to input WAVE channel count. Preserve the literal numeric range 1-256. Not input device selection.</extracomment>
      <translation>1-256 kanal keluaran (default: jumlah kanal masukan)</translation>
    </message>
    <message>
      <source>16 channels</source>
      <translation>16 kanal</translation>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Komponen tidak dapat dikurangkan dua kali atau dari dirinya sendiri.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Respons rantai terukur diperlukan; filter koreksi tidak dapat dikurangkan.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Respons komponen terukur diperlukan; filter koreksi tidak dapat dikurangkan.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Diperlukan direktori runtime pribadi pengguna</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Hentikan</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Warna aksen</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akustik</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Aktif / pasif / tidak diketahui</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Tambahkan profil JSON ke pustaka tersimpan.</translation>
    </message>
    <message>
      <source>Add filter</source>
      <translation>Tambah filter</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Tambah titik</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>Sesuaikan keluaran dari -60 hingga +12 dB setelah EQ. Gain yang lebih tinggi dapat menyebabkan clipping.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Sesuaikan pita nada ini berdasarkan profil suara alami</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>Equalizer yang dapat disesuaikan untuk seluruh sistem dengan PipeWire</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Lanjutan</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Kontrol peningkatan suara lanjutan</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Air</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Semua merek</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Semua peralatan</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Semua keluarga produk</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Semua berkas (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Semua produsen</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Semua jenis speaker</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Semua subjenis</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Izinkan keluaran fisik sebagai sumber pemutaran</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>Hapus juga VB-CABLE (memakai penghapus resminya; perlu mulai ulang)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Amber</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Detail amplifier</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Amplifier</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Amplifier / receiver</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Profil model amplifier</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Detail profil amplifier</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Profil amplifier memerlukan pengukuran listrik dengan beban speaker, masukan, dan pengaturan nada yang diketahui. Impor berkas koreksi hasil pengukuran; kurva amplifier tidak diasumsikan dari spesifikasi pemasaran.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Amplitudo</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Pembaruan aplikasi telah diinstal. Gunakan Keluar lalu buka kembali untuk memuatnya; menutup jendela ini membuat versi lama tetap berjalan.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analisis &amp;&amp; kalibrasi</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Laju sampel analisis</translation>
    </message>
    <message>
      <source>Another SoundCurrent Studio sink is already running</source>
      <translation>Sink SoundCurrent Studio lain sudah berjalan</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Aplikasi SoundCurrent lain atau penyiapan driver audio sedang berjalan. Tutup program tersebut sebelum membuka aplikasi ini.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Equalizer SoundCurrent lain sedang berjalan. Keluar dari EQ atau Studio sebelum membuka aplikasi lainnya.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Filter mikrofon SoundCurrent lain sedang berjalan</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Ada jalur equalizer lain: %1. Tutup sebelum menggunakan SoundCurrent.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Tampilan</translation>
    </message>
    <message>
      <source>Application mixer</source>
      <translation>Mixer aplikasi</translation>
    </message>
    <message>
      <source>Application streams are unavailable. PipeWire's PulseAudio compatibility service and pactl are required.</source>
      <translation>Stream aplikasi tidak tersedia. Layanan kompatibilitas PulseAudio milik PipeWire dan pactl diperlukan.</translation>
    </message>
    <message>
      <source>Application streams on the current output device. These controls change the operating system's per-application volumes.</source>
      <translation>Stream aplikasi pada perangkat keluaran saat ini. Kontrol ini mengubah volume setiap aplikasi pada sistem operasi.</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Pembaruan aplikasi</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Pembaruan aplikasi</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Diterapkan</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Terapkan</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Terapkan koreksi amplifier?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Terapkan perubahan</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Terapkan hanya jika kondisi ini sesuai dengan sistem Anda.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Terapkan profil</translation>
    </message>
    <message>
      <source>Apply settings</source>
      <translation>Terapkan pengaturan</translation>
      <extracomment>Apply staged/offline Studio configuration to live playback; a channel-count change may restart the route. Ordinary live effects already apply immediately. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Terapkan EQ yang disarankan</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>Apakah Anda yakin ingin menghapus '%1'?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Tombol panah mengatur titik yang dipilih; Delete menghapusnya.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Jembatan audio tidak berhasil dimulai</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Penyanggaan audio</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Penyiapan driver audio</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Penyiapan driver audio selesai. Mulai ulang Windows sebelum menggunakan SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Penyiapan driver audio tidak selesai: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Kesalahan audio: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Pembantu pemulihan audio</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Program pembantu pemulihan rute audio tidak dapat dimulai. Perbaiki atau instal ulang SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Penyiapan audio</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Penyiapan audio tidak dapat diselesaikan</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Penyiapan audio gagal. Mulai ulang Windows jika VB-CABLE baru diinstal, lalu coba lagi.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Penyiapan audio tidak ditemukan. Perbaiki atau instal ulang SoundCurrent.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Penyiapan audio sedang berjalan. Pemrosesan dijeda; aplikasi tetap terbuka.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Headroom otomatis %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Otomatis</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Otomatis (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Otomatis (ikuti perangkat yang terhubung)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Otomatis (ikuti mikrofon yang terhubung)</translation>
    </message>
    <message>
      <source>Automatic EQ headroom</source>
      <translation>Headroom EQ otomatis</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Perutean audio otomatis tidak tersedia</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Rentang otomatis</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Sesuaikan suara mikrofon yang terhubung secara otomatis; klik untuk melewati EQ mikrofon</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Rata-rata</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Spektrum rata-rata</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Kembali</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Warna latar</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Keseimbangan</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Posisi keseimbangan</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Seimbang</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>Gain pita %1</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Pita</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Batang di samping slider menunjukkan perkiraan level setelah EQ. Teks puncak merah memperingatkan kemungkinan clipping.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Penguatan bas</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Pengurangan bas</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Penguatan bas</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Penguatan bas menambah bobot pada frekuensi rendah; presence menambah detail pada frekuensi tinggi; lebar stereo memperlebar citra stereo; gema ruangan menambah pantulan ruangan; kompresi meratakan level dan menaikkan bagian yang lebih pelan di bawah batas puncak. Efek ini dapat menaikkan level keluaran.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Frekuensi bas</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Gitar bas</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Hitam</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Biru</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Speaker rak</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Suara seperti di dalam kotak</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Merek</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Merek, keluarga produk, dan model wajib diisi (masing-masing maksimal 120 karakter).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Cerah</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Cokelat</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Derau cokelat</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Jelajahi semua profil peralatan / editor</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Merah marun</translation>
    </message>
    <message>
      <source>Bypass Studio processing</source>
      <translation>Lewati pemrosesan Studio</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Paket kabel melebihi kapasitas buffer tangkapan</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Titik akhir perekaman kabel virtual tidak mendukung audio stereo floating-point 48 kHz dalam mode bersama</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Sinyal uji kalibrasi</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Level nada kalibrasi</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Kalibrasi berfungsi dengan tampilan grafik. Pilih tampilan selain Penyetem.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>Batal</translation>
    </message>
    <message>
      <source>Cancel render</source>
      <translation>Batalkan rendering</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Tidak dapat memperoleh pengaman sesi bersama SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot connect PipeWire streams</source>
      <translation>Tidak dapat menghubungkan aliran PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire loop</source>
      <translation>Tidak dapat membuat loop PipeWire</translation>
    </message>
    <message>
      <source>Cannot create PipeWire streams</source>
      <translation>Tidak dapat membuat aliran PipeWire</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Tidak dapat membuat folder profil amplifier.</translation>
    </message>
    <message>
      <source>Cannot create output WAVE file</source>
      <translation>Tidak dapat membuat berkas keluaran WAVE</translation>
      <extracomment>Owned offline WAVE writer file-creation failure, including staging output. Does not assert missing disk space or permission denial. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot create output staging directory</source>
      <translation>Tidak dapat membuat direktori penampungan keluaran sementara</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Tidak dapat membuat folder profil.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Tidak dapat membuat pengaman sesi bersama SoundCurrent.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Tidak dapat membuat direktori pengaturan pengguna</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Tidak dapat menyelesaikan pemeriksaan equalizer yang berjalan; SoundCurrent tidak akan mengaktifkan pemrosesan.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Tidak dapat menyelesaikan penyimpanan profil amplifier.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Tidak dapat menyelesaikan penyimpanan pustaka profil.</translation>
    </message>
    <message>
      <source>Cannot finish saving setup.</source>
      <translation>Tidak dapat menyelesaikan penyimpanan konfigurasi.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Tidak dapat memeriksa equalizer yang berjalan; SoundCurrent tidak akan mengaktifkan pemrosesan.</translation>
    </message>
    <message>
      <source>Cannot open input WAVE file</source>
      <translation>Tidak dapat membuka berkas masukan WAVE</translation>
      <extracomment>Owned offline-render input-file opening failure. WAVE is the file format, not an acoustic wave. Does not assert the cause is missing media or permissions. Preserve WAVE literally. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot protect output staging directory</source>
      <extracomment>POSIX permissions could not be restricted to owner-only on the renderer staging directory. Local temporary files, not encryption or network security. Windows branch does not emit this diagnostic.</extracomment>
      <translation>Direktori keluaran sementara tidak dapat dilindungi</translation>
    </message>
    <message>
      <source>Cannot publish output: %1; choose a new name on a filesystem supporting hard links</source>
      <extracomment>Local atomic no-overwrite hard-link publication failed. %1 is the filesystem error detail and must be preserved verbatim. Publication means moving the completed render into its requested local filename, not Internet sharing. Hard links are filesystem links, not symbolic links.</extracomment>
      <translation>Keluaran tidak dapat dipublikasikan: %1; pilih nama baru pada sistem berkas yang mendukung tautan keras</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Tidak dapat membaca pustaka profil.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Tidak dapat membaca profil atau berkas melebihi 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Tidak dapat membaca respons atau berkas melebihi 1 MiB.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Tidak dapat menyimpan profil amplifier.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Tidak dapat menyimpan pustaka profil.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Tidak dapat menyimpan profil.</translation>
    </message>
    <message>
      <source>Cannot save setup</source>
      <translation>Tidak dapat menyimpan konfigurasi</translation>
    </message>
    <message>
      <source>Cannot seek to WAVE audio</source>
      <translation>Tidak dapat berpindah ke posisi data audio WAVE</translation>
      <extracomment>Owned WAVE file-stream seek failure when positioning the read cursor at the audio-data offset. Not device discovery or searching for a song. Preserve WAVE file-format identifier. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Tidak dapat memulai pengukuran: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Byte rekaman: %1, byte derau: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Tangkap referensi</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Selo</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Tengah</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center channel</source>
      <translation>Tengah</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Speaker tengah</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Mengubah titik akhir audio default</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Beralih ke tampilan detail</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Beralih ke tampilan daftar</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes apply immediately</source>
      <translation>Perubahan langsung diterapkan</translation>
      <extracomment>Studio is in live-editing mode. Effect/mixer changes update the configured engine immediately, audible when playback is enabled. The staged Apply settings button is hidden in this mode. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Perubahan langsung berlaku. Gelap adalah tampilan asli SoundCurrent. Ikuti sistem beralih antara Gelap dan Terang sesuai pengaturan sistem, dan memakai Kontras tinggi saat aktif. Warna aksen apa pun bisa dipakai dengan tema apa pun, dan disesuaikan bila perlu agar teks tetap terbaca.</translation>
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
      <translation>Jumlah konfigurasi kanal tidak sesuai dengan mesin</translation>
    </message>
    <message>
      <source>Channel gain in half dB steps</source>
      <translation>Gain kanal dengan langkah 0,5 dB</translation>
    </message>
    <message>
      <source>Channel indexes are one-based and must exist</source>
      <extracomment>Standalone CLI channel numbers start at 1; zero, fractions and numbers beyond the available channel count are rejected. This does not change internal zero-based indexes or routing.</extracomment>
      <translation>Indeks kanal dimulai dari 1 dan harus menunjuk kanal yang ada</translation>
    </message>
    <message>
      <source>Channel indexes start at 1. Existing output files are never overwritten.</source>
      <extracomment>CLI channel numbers are one-based. Existing output file protection is unconditional: the renderer refuses overwriting, including races at publication. No option to overwrite is implied.</extracomment>
      <translation>Indeks kanal dimulai dari 1. Berkas keluaran yang sudah ada tidak pernah ditimpa.</translation>
    </message>
    <message>
      <source>Channel meters</source>
      <translation>Meter kanal</translation>
      <extracomment>Command opening a modeless dialog containing channel meters and room balance. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Channel mixer</source>
      <translation>Mixer kanal</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanal</translation>
    </message>
    <message>
      <source>Channels and routing</source>
      <translation>Kanal dan perutean</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Periksa pembaruan</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>Memeriksa %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Memeriksa pembaruan yang dipublikasikan…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Memeriksa rilis yang dipublikasikan dan penginstal yang diunduh. Pembaruan tidak diinstal secara otomatis.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Pilih</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Pilih nama yang berbeda dari preset bawaan.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Pilih sumber pemutaran</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Pilih tepat satu tindakan pengaturan audio.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Pilih folder pembaruan…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Kromatik</translation>
    </message>
    <message>
      <source>Chunk extends beyond RIFF bounds</source>
      <translation>Blok data melampaui batas RIFF</translation>
      <extracomment>Owned file-parser validation: a binary chunk payload length extends beyond the declared RIFF extent. Not an audio clip region or buffer overload. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Speaker bioskop</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Kejernihan</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Klasik</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Suara jernih</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Hapus koreksi peralatan yang diimpor</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Klik untuk mengaktifkan atau menonaktifkan equalizer</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Risiko clipping · perkiraan puncak %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Tutup</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>Tutup dialog; pertahankan koreksi yang diterapkan.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Speaker kolom</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Respons gabungan speaker/penguat/mikrofon/ruangan; bukan pengukuran terpisah satu perangkat. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Kompresi</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Attack kompresor</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Rasio kompresor</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Release kompresor</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Ambang kompresor</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Kondisi</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Hubungkan perangkat keluaran dan mikrofon sebelum mengukur.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Hubungkan audio</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Speaker dengan lebar berkas konstan</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Salin</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>EQ koreksi</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Filter koreksi:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Profil koreksi (*.json)</translation>
    </message>
    <message>
      <source>Could not allocate effect state</source>
      <translation>Tidak dapat mengalokasikan memori status efek</translation>
    </message>
    <message>
      <source>Could not close WAVE output</source>
      <translation>Tidak dapat menutup berkas keluaran WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: closing output file stream reported an error. Not closing the GUI or stopping an audio device. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Tidak dapat membuat folder uji privat</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Tidak dapat membuat folder konfigurasi mikrofon</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Tidak dapat membuat folder preset.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Tidak dapat membuat sapuan frekuensi berlevel rendah</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Tidak dapat membuat nada uji</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>Tidak dapat membuat soket aktivasi lokal untuk %1: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Tidak dapat menghapus direktori.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Tidak dapat menyelesaikan penyimpanan preset.</translation>
    </message>
    <message>
      <source>Could not flush WAVE output</source>
      <translation>Tidak dapat mengosongkan buffer keluaran WAVE</translation>
      <extracomment>Owned WaveWriter finalization failure: flushing buffered file writes failed. Not clearing effects, deleting audio or changing speaker output. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Tidak dapat menginisialisasi COM audio Windows</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Tidak dapat membuka bentuk gelombang uji</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Tidak dapat memutar audio uji berlevel rendah</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Tidak dapat memutar audio uji melalui keluaran yang dipilih</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Tidak dapat membaca volume keluaran</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>Tidak dapat menjalankan %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Tidak dapat menyimpan preset.</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Tidak dapat memulai penyiapan audio: %1. Aplikasi tetap terbuka.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Tidak dapat memulai perekaman mikrofon</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Tidak dapat memulai filter mikrofon</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Tidak dapat memulai pengaman volume keluaran</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Tidak dapat memulai pemantauan pemutaran</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Tidak dapat memulai pengukuran.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Tidak dapat memperbarui pengaturan mulai otomatis.</translation>
    </message>
    <message>
      <source>Could not write WAVE audio</source>
      <translation>Tidak dapat menulis data audio WAVE</translation>
      <extracomment>Owned WaveWriter failure writing sample data into an output file. Not speaker playback or microphone recording. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write WAVE header</source>
      <translation>Tidak dapat menulis header WAVE</translation>
      <extracomment>Owned WaveWriter failure writing binary format/header metadata to output file. Header is not a UI title. Preserve WAVE identifier. Does not assert a particular disk failure cause. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Tidak dapat menulis sapuan frekuensi</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Tidak dapat menulis konfigurasi mikrofon</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Tidak dapat menulis nada uji</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Menghitung titik akhir audio</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Buat folder baru</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Buat profil koreksi baru.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Buat profil mikrofon</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Buat folder baru</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Buat profil</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>EQ saat ini dipertahankan.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Kustom</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>Warna aksen kustom, sebagai #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Latar kustom</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>Warna latar kustom, sebagai #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Warna kustom</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>Salinan khusus dari %1</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Potong</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Damping</source>
      <translation>Redaman</translation>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dance</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Gelap</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Tanggal diubah</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Decay</source>
      <translation>Waktu peluruhan</translation>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Bas dalam</translation>
    </message>
    <message>
      <source>Delay / echo</source>
      <translation>Delay / gema</translation>
    </message>
    <message>
      <source>Delay settings are outside the supported range</source>
      <translation>Pengaturan delay berada di luar rentang yang didukung</translation>
    </message>
    <message>
      <source>Delay time</source>
      <translation>Waktu delay</translation>
    </message>
    <message>
      <source>Delay wet mix</source>
      <translation>Campuran wet delay</translation>
    </message>
    <message>
      <source>Delay wet mix percent</source>
      <translation>Persentase campuran wet delay</translation>
    </message>
    <message>
      <source>Delay wet mix · %1%</source>
      <translation>Campuran wet delay · %1%</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Hapus</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Hapus profil kustom tersimpan ini.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Denim</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Metadata derivasi melebihi 32 KiB.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Metadata derivasi memerlukan profil perkiraan.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Tampilan detail</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Direktori</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Direktori:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Nonaktifkan akses mikrofon</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Buang perubahan</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Batas atas tampilan</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Sensitivitas tampilan</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Donasi</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Klik dua kali tempat kosong pada grafik untuk menambahkan band di sana.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>Mengunduh pembaruan %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>Mengunduh pembaruan %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Mengunduh penginstal dari rilis GitHub aplikasi ini, memeriksa tanda tangan rilis dan checksum SHA-256, lalu bertanya sebelum menginstal.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Seret titik kurva atau sesuaikan pita yang dipilih di bawah.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Seret titik untuk membentuk koreksi. Klik dua kali untuk menambahkan titik.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Menyelesaikan pemutaran uji</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Koreksi yang digambar adalah penyesuaian pendengaran, bukan pengukuran perangkat.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Drive</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Penyiapan driver gagal (kode %1). Tidak ada pengaturan keamanan Windows yang diubah.</translation>
    </message>
    <message>
      <source>Dry</source>
      <translation>Dry</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Koneksi audio Studio duplikat</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Senja</translation>
    </message>
    <message>
      <source>Echo and space</source>
      <translation>Gema dan ruang</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Edit / simpan salinan</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Edit salinan; biarkan aslinya tetap utuh.</translation>
    </message>
    <message>
      <source>Effect preset</source>
      <translation>Preset efek</translation>
    </message>
    <message>
      <source>Effect tail</source>
      <translation>Sisa gema efek</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Efek</translation>
    </message>
    <message>
      <source>Effects exceed the preview's 128 MiB state budget</source>
      <translation>Efek melampaui anggaran memori status pratinjau sebesar 128 MiB</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektronik</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Peningkatan suara di luar rentang yang didukung</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Mendaftar perangkat audio</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Mendaftar titik akhir</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Equalizer</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Halaman equalizer dan konfigurasi</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Konflik antar-equalizer</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Kurva equalizer. Pilih atau seret titik untuk menyesuaikan frekuensi dan gain.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Equalizer nonaktif. Windows memilih keluaran fisik secara langsung.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Equalizer nonaktif. Audio Anda menggunakan keluaran normalnya.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Equalizer masih berjalan. Gunakan ikon tray untuk membuka kembali atau keluar.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Equalizer nonaktif</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Equalizer aktif</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Aktifkan atau nonaktifkan equalizer</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Merek peralatan</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Keluarga produk peralatan</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Kategori peralatan harus berupa speaker, mikrofon, atau amplifier.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Profil peralatan (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Editor profil peralatan</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Profil peralatan (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Profil peralatan menurut merek, keluarga produk, dan model</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Profil peralatan — merek / keluarga produk / model</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Sumber daya peralatan tidak ditemukan.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Subjenis peralatan</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Jenis peralatan</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espreso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Perkirakan profil</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>Perkiraan level keluaran di sekitar pita %1</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>Perkiraan keluaran di sekitar %1: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Perkiraan puncak keluaran dan risiko clipping</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Perkiraan level keluaran keseluruhan</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Perkiraan puncak keluaran keseluruhan: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Perkiraan puncak %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Perkiraan puncak: EQ nonaktif</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Perkiraan puncak: menunggu audio</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Perkiraan level setelah EQ di sekitar frekuensi ini</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Perkiraan puncak keluaran setelah EQ, termasuk gain pasca-EQ dan keseimbangan</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Profil perkiraan</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Skema 4 memerlukan status profil perkiraan.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Profil perkiraan memerlukan metadata derivasi.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Profil perkiraan memerlukan metode dan keterbatasan.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Respons perkiraan melebihi rentang yang didukung.</translation>
    </message>
    <message>
      <source>Excessive number of RIFF chunks</source>
      <translation>Jumlah blok RIFF terlalu banyak</translation>
      <extracomment>Owned RIFF parser resource limit: more than 4096 binary chunks. Chunk means container data block, not track, clip or channel. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Exit SoundCurrent Studio and restore normal audio</source>
      <translation>Keluar dari SoundCurrent Studio dan pulihkan audio normal</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Bahasa uji dengan teks diperpanjang</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Ekspansi / kompresi</translation>
      <extracomment>Signed audio dynamics control: left of zero applies downward expansion below threshold; zero is neutral; right of zero compresses above threshold and adds makeup gain. Expansion refers to dynamic range, not spatial/stereo widening. Terminology translations remain unverified by native speakers.</extracomment>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>Diperlukan profil peralatan JSON. Impor teks respons menggunakan tombol impor respons.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Setiap baris data harus memuat frekuensi dalam Hz dan respons pengukuran relatif dalam dB.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Ekspor</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>Ekspor JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Ekspor profil</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Ekspor profil yang dipilih ke berkas JSON.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>Ukuran FFT</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>Langkah kaki FPS</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Keluarga produk</translation>
    </message>
    <message>
      <source>Feedback</source>
      <translation>Umpan balik</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Berkas</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Nama berkas:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Berkas</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Jenis berkas:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Q filter</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter type</source>
      <translation>Jenis filter</translation>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Nilai filter harus berupa angka.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Filter melampaui batas frekuensi, gain, atau Q.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Cari direktori</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Datar</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Speaker berdiri di lantai</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Folder</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Ikuti sistem</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Hutan</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>Maju</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Bingkai: %1 · FFT: %2 ms · Resolusi: %3 · Jendela: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Bekukan tampilan</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frekuensi</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frekuensi Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Skala frekuensi</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Peningkatan suara L/R depan (mendukung mono); kanal lain mempertahankan efek Studio masing-masing. Nilai nol melewati setiap peningkatan.</translation>
    </message>
    <message>
      <source>Front left</source>
      <translation>Depan kiri</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Front right</source>
      <translation>Depan kanan</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Gain</translation>
    </message>
    <message>
      <source>Gain / polarity</source>
      <translation>Gain / polaritas</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Gain dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Game</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Kembali</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>Maju</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Buka direktori induk</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Emas</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafit</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Abu-abu</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Hijau</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Kisi</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Gitar</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Headphone</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Heather</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Bantuan</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Sembunyikan kontrol lanjutan</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Kontras tinggi</translation>
    </message>
    <message>
      <source>High pass</source>
      <translation>High-pass</translation>
    </message>
    <message>
      <source>High shelf</source>
      <translation>High-shelf</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Filter shelving frekuensi tinggi</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Panjang riwayat</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Berapa desibel yang ditampilkan grafik di bawah tepi atasnya. Naikkan untuk melihat lantai derau. Ctrl+roda tetikus pada grafik juga mengubahnya.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Saya memahami bahwa pengaruh ruangan, mikrofon, pakaian, dan penempatan yang tidak diketahui tetap ada dalam perkiraan ini.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Es</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Abaikan</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>Impor</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>Impor JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Impor, buat, dan edit profil peralatan</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Impor profil peralatan</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Impor koreksi amplifier hasil pengukuran</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Impor profil hasil pengukuran</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Impor profil?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Impor respons pengukuran relatif</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Impor teks respons</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>%1 diimpor; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Speaker tanam dinding</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Sertakan rilis pratinjau</translation>
    </message>
    <message>
      <source>Incomplete WAVE output</source>
      <translation>Keluaran WAVE tidak lengkap</translation>
      <extracomment>Owned WaveWriter finalization validation: written frame count differs from the declared output frame count. Not merely a quiet or short musical passage. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Menginisialisasi penangkapan audio</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Menginisialisasi perekaman mikrofon</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Menginisialisasi keluaran speaker</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Menginisialisasi pemutaran uji</translation>
    </message>
    <message>
      <source>Input WAVE file</source>
      <translation>Berkas WAVE masukan</translation>
    </message>
    <message>
      <source>Input channel</source>
      <translation>Kanal masukan</translation>
    </message>
    <message>
      <source>Input gain</source>
      <translation>Gain masukan</translation>
      <extracomment>DSP gain before EQ, dynamics, delay and reverb. Not microphone input gain or OS recording level. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Input has more channels than the Studio layout; choose a matching or larger layout</source>
      <translation>Masukan memiliki lebih banyak kanal daripada tata letak Studio; pilih tata letak dengan jumlah kanal yang sama atau lebih besar</translation>
    </message>
    <message>
      <source>Input is too short for RIFF/WAVE</source>
      <translation>Berkas masukan terlalu pendek untuk RIFF/WAVE</translation>
      <extracomment>Owned parser minimum byte-length check before reading 12-byte RIFF/WAVE header. Not recording duration or speaker response. Preserve RIFF/WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Input: PCM16/24/32 or float32 RIFF/WAVE. Output: float32 extensible WAVE.</source>
      <extracomment>Input accepts PCM integer 16/24/32 or IEEE float32 in little-endian RIFF/WAVE. Output is float32 WAVE_FORMAT_EXTENSIBLE. Preserve PCM16/24/32, float32 (twice), RIFF/WAVE and WAVE format identifiers.</extracomment>
      <translation>Masukan: PCM16/24/32 atau float32 RIFF/WAVE. Keluaran: float32 dalam WAVE yang dapat diperluas.</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Instal SoundCurrent Audio melalui pengaturan driver audio, lalu buka kembali aplikasi untuk mengaktifkan rute mikrofon.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>Instal VB-CABLE jika belum terpasang (persetujuan administrator)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Instal paket baru di atas versi ini — tidak perlu menghapus instalasi. Preset dan profil dipertahankan. Simpan pekerjaan Anda, gunakan Keluar (menutup jendela membuat aplikasi tetap berjalan), instal pembaruan, lalu buka kembali.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>Instal atau perbarui %1. Anda tidak perlu menghapus versi lama. Pengaturan, preset, dan profil perangkat Anda akan dipertahankan.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Instal atau perbarui driver SoundCurrent Audio bersama</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Instal pembaruan</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Versi terinstal: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Instrumen</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Bahasa antarmuka</translation>
    </message>
    <message>
      <source>Invalid EQ band</source>
      <translation>Band EQ tidak valid</translation>
    </message>
    <message>
      <source>Invalid RIFF size</source>
      <translation>Ukuran RIFF tidak valid</translation>
      <extracomment>Owned file-parser validation: declared RIFF extent is too small or exceeds actual file length. Not sample rate or channel count. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Jumlah kanal Studio tidak valid</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Nama kanal Studio atau daftar filter tidak valid</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Jumlah kanal dalam profil Studio tidak valid</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Koneksi audio Studio tidak valid</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid Studio routing matrix</source>
      <translation>Matriks perutean Studio tidak valid</translation>
    </message>
    <message>
      <source>Invalid Studio settings</source>
      <translation>Pengaturan Studio tidak valid</translation>
    </message>
    <message>
      <source>Invalid WAVE frame alignment or byte rate</source>
      <translation>Penyelarasan bingkai atau laju byte WAVE tidak valid</translation>
      <extracomment>Owned WAVE file metadata check: block alignment must equal channel count times bytes per sample, and byte rate must equal sample rate times block alignment. Not latency, visual frame alignment or clock sync. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid WAVE read buffer</source>
      <translation>Buffer pembacaan WAVE tidak valid</translation>
      <extracomment>Owned WaveReader buffer validation: destination sample count is not a multiple of file channel count. Not a playback device buffer or memory allocation failure. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Pengaturan analisis tidak valid. Jendela FFT harus paling lama 250 ms dan frekuensi harus berada dalam pita audio yang ditangkap.</translation>
    </message>
    <message>
      <source>Invalid audio route: loopback requires a separate render source</source>
      <translation>Rute audio tidak valid: perekaman loopback memerlukan sumber pemutaran terpisah</translation>
      <extracomment>Owned Windows routing diagnostic displayed at the desktop boundary. Loopback captures a render source; it must not capture the processed destination, which would feed audio back into itself. No change to routing IDs or backend strings. Contextual AI translation only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Proses yang meminta pengaturan audio tidak valid.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Audio kalibrasi tidak valid</translation>
    </message>
    <message>
      <source>Invalid channel gain or too many EQ bands</source>
      <translation>Gain kanal tidak valid atau terlalu banyak band EQ</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Jumlah parameter peningkatan suara tidak valid</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Jenis data parameter peningkatan suara tidak valid</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement settings</source>
      <translation>Pengaturan peningkatan suara tidak valid</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Pengaturan equalizer tidak valid</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Subjenis peralatan atau jenis daya tidak valid</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Jenis peralatan perkiraan tidak valid.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Status profil perkiraan tidak valid.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Jenis filter tidak valid</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Filter tidak valid.</translation>
    </message>
    <message>
      <source>Invalid finite numeric argument</source>
      <translation>Argumen numerik terhingga tidak valid</translation>
      <extracomment>Owned CLI from_chars numeric parser rejects invalid syntax, partial parses, NaN and infinity. Finite means mathematically finite, not final. Numeric option remains locale-independent machine syntax. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid float WAVE format</source>
      <translation>Format WAVE titik mengambang tidak valid</translation>
      <extracomment>Owned extensible WAVE floating-point validation: valid-bit field must be 32 for supported float samples. Float means floating-point numbers, not floating playback position. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid input gain</source>
      <translation>Gain masukan tidak valid</translation>
      <extracomment>DSP input gain must be finite and between -60 and +24 dB. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Profil amplifier hasil pengukuran tidak valid. Diperlukan model, sumber pengukuran HTTPS, kondisi pengukuran, dan 1–16 filter PK/LS/HS dalam batas yang ditentukan. Lihat format profil di README.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Penyesuaian mikrofon tidak valid</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Respons pengukuran tidak valid atau tidak berurutan.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Data respons tidak valid atau tidak berurutan.</translation>
    </message>
    <message>
      <source>Invalid output WAVE format</source>
      <translation>Format keluaran WAVE tidak valid</translation>
      <extracomment>Owned WaveWriter output format validation before file creation. Not an input file parsing error. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid output speaker mask</source>
      <translation>Mask kanal speaker keluaran tidak valid</translation>
      <extracomment>Owned WAVE writer validation of output speaker-position bitmask against output channel count. Metadata error, not disconnected speakers or balance. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Invalid processing buffer</source>
      <extracomment>AudioEngine reported an invalid interleaved sample buffer size relative to its channel count. Internal memory buffer, not an effect preset or playback device.</extracomment>
      <translation>Buffer pemrosesan tidak valid</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Pustaka profil tidak valid.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>Respons dari pactl tidak valid</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Titik respons tidak valid.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Indeks kanal atau koefisien pencampuran tidak valid</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Nilai numerik koneksi audio tidak valid</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid routing buffer</source>
      <extracomment>ChannelRouter rejected interleaved input/output sample spans with incompatible sizes. Internal memory buffer, not physical routing hardware or network buffering.</extracomment>
      <translation>Buffer perutean tidak valid</translation>
    </message>
    <message>
      <source>Invalid routing matrix</source>
      <extracomment>ChannelRouter rejected the supplied matrix dimensions or finite weight values. Mathematical audio mixing/routing matrix, not a visual grid.</extracomment>
      <translation>Matriks perutean tidak valid</translation>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Jumlah filter koreksi speaker tidak valid</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Jenis filter speaker tidak valid</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Identitas speaker tidak valid</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Format campuran speaker tidak valid</translation>
    </message>
    <message>
      <source>Invalid valid-bit count</source>
      <translation>Jumlah bit valid tidak sah</translation>
      <extracomment>Owned extensible WAVE metadata check: valid bits per sample must be greater than zero and not exceed stored bits per sample. Not file length, bitrate or successful packet count. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Jazz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Pertahankan EQ saat ini</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Sumber pemutaran sebelumnya tetap digunakan.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Respons komponen yang diketahui</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Pengaturan bahasa dan wilayah</translation>
    </message>
    <message>
      <source>Large hall</source>
      <translation>Aula besar</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lavender</translation>
    </message>
    <message>
      <source>Layout</source>
      <translation>Tata letak</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Kiri</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Keseimbangan kiri dan kanan</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Interval pembaruan indikator level</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Pembaruan level</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Pustaka melebihi 16 MiB.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Terang</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Pembatas</translation>
      <extracomment>Audio peak-level limiter enable, independent of compression/expansion. In Studio it links all output channels after output gain. Not a speed/rate limiter. Native review unverified.</extracomment>
    </message>
    <message>
      <source>Linear</source>
      <translation>Linear</translation>
    </message>
    <message>
      <source>Linear route gain (negative = invert)</source>
      <translation>Gain jalur linear (negatif = balik polaritas)</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Mengambil daftar titik akhir audio</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Daftar lokasi dan markah</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Tampilan daftar</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Preset mendengarkan</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Live</translation>
    </message>
    <message>
      <source>Live layout differs from staged layout</source>
      <translation>Tata letak aktif berbeda dari tata letak yang disiapkan</translation>
      <extracomment>The live processing stream has a different channel count from the staged/editing layout. Do not assign its peaks to the draft speakers. Use matching live layout or silent test. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Muat prasetel</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>Kunci EQ</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Kunci pengaturan equalizer</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritmik</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Cari di:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Kompensasi loudness</translation>
    </message>
    <message>
      <source>Low pass</source>
      <translation>Low-pass</translation>
    </message>
    <message>
      <source>Low shelf</source>
      <translation>Low-shelf</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Filter shelving frekuensi rendah</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Penguatan kompensasi</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Kelola profil</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolin</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Produsen</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>Frekuensi maksimum</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>Batas maksimal 32 profil amplifier tercapai.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>Lebar stereo maksimum</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Ukur</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Ukur dengan mikrofon bagaimana speaker dan ruangan mengubah suara, lalu pratinjau saran koreksi EQ pemutaran.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Ukur respons speaker, ruangan, dan mikrofon</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Rantai yang diukur</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Posisi dengar yang diukur</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Koreksi model hasil pengukuran ditambahkan ke EQ mendengarkan Anda. Anda tetap dapat menambah bas atau menyesuaikan pita mana pun. Batas gain konservatif diterapkan; pengaruh ruangan dan amplifier memerlukan pengukuran sistem.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Respons terukur</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Respons terukur, jika tersedia. Skala vertikal dalam dB relatif.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Respons terukur harus bertumpang tindih setidaknya dua oktaf.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Kondisi pengukuran wajib diisi.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Kondisi pengukuran: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Data pengukuran tidak lengkap.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Pengukuran gagal. Coba tingkatkan level uji atau dekatkan mikrofon.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Pengukuran gagal: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Pengukuran dihentikan.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Pengukuran: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Meters show live playback</source>
      <translation>Meter menampilkan pemutaran saat ini</translation>
      <extracomment>Meters display the actual current processing output, including when effects edits are staged/offline. Not generated test signals. Native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Gain mikrofon</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Mikrofon</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>Penyesuaian %1 mikrofon</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>EQ mikrofon nonaktif.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Akses mikrofon dinonaktifkan.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Jembatan audio mikrofon tidak berhasil dimulai</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Perekaman mikrofon berhenti selama pemutaran</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Perekaman mikrofon berhenti selama pengujian</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Kesalahan mikrofon: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Filter mikrofon tidak muncul</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Filter mikrofon menghilang</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Penyesuaian gain mikrofon</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Perangkat masukan mikrofon</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Pemrosesan rekaman mikrofon macet</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Rekaman mikrofon mengalami clipping. Kurangi gain atau penguatan mikrofon, lalu ulangi pengukuran.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Respons mikrofon</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Jalur mikrofon</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Waktu tunggu untuk memulai mikrofon habis</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Tengah malam</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>Frekuensi minimum</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Mint</translation>
    </message>
    <message>
      <source>Missing RIFF padding byte</source>
      <translation>Byte pengisi RIFF tidak ada</translation>
      <extracomment>Owned RIFF parser validation: the alignment padding byte after an odd-length binary chunk is outside declared extent. Not audio silence, delay or padded samples. Preserve RIFF identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing option value</source>
      <translation>Nilai opsi tidak ada</translation>
      <extracomment>Owned CLI parser error: an option requiring a following argument has no value. Not an unavailable UI choice or lost saved setting. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing or incomplete WAVE audio</source>
      <translation>Data audio WAVE tidak ada atau tidak lengkap</translation>
      <extracomment>Owned WaveReader validation: format/data chunk is missing or data length is not a whole number of frames. Not missing microphone, silent samples or absent speaker sound. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Missing, duplicate or oversized WAVE format</source>
      <translation>Metadata format WAVE tidak ada, terduplikasi, atau terlalu besar</translation>
      <extracomment>Owned WaveReader fmt-chunk validation: no duplicate format chunk and payload size must be 16..4096 bytes. Format means binary metadata, not file extension or project type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Mix</source>
      <translation>Campuran</translation>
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
      <translation>Lumut</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Geser ke kanan untuk penyesuaian yang lebih lebar.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Geser ke L atau R untuk mengurangi level kanal sebaliknya; posisi tengah mempertahankan keduanya pada level penuh</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Film</translation>
    </message>
    <message>
      <source>Multiple WAVE data chunks are unsupported</source>
      <translation>Beberapa blok data WAVE tidak didukung</translation>
      <extracomment>Owned WaveReader support limitation: a second binary data chunk was encountered. Not multichannel audio, multiple tracks or multiple selected files. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Mode musik</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Bisukan</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Peralatan saya</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Nama</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>EQ mikrofon alami</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>EQ mikrofon alami aktif · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Aktifkan atau nonaktifkan equalizer mikrofon alami</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Biru dongker</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Folder baru</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Profil baru</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>New rendered WAVE file</source>
      <translation>Berkas WAVE hasil rendering baru</translation>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Mendengarkan malam hari</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Tidak</translation>
    </message>
    <message>
      <source>No active application audio streams.</source>
      <translation>Tidak ada stream audio aplikasi yang aktif.</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Rute audio tidak ditemukan</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Tidak ada koreksi peralatan yang diimpor dipilih.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Tidak ada koreksi amplifier hasil pengukuran yang dipilih. Spesifikasi rentang frekuensi untuk pemasaran tidak cukup untuk menghasilkan kurva koreksi.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Tidak ada mikrofon terhubung.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Tidak ada koreksi model yang dipilih. EQ mendengarkan Anda berfungsi normal.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Tidak ditemukan rilis terbaru yang dipublikasikan. Penginstal yang diunduh juga diperiksa.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Tidak ada perangkat keluaran tersedia.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Tidak ada perangkat keluaran terhubung.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Tidak ada sumber pemutaran yang dipilih, jadi %1 digunakan. Anda dapat mengubahnya di Sumber pemutaran.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Tidak untuk Semua</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Tidak ada — gunakan EQ saya sendiri</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Data referensi pita lebar tidak mencukupi.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Kisi nada</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Sedang diputar: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Format angka dan tanggal</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Jumlah pita equalizer</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Samudra</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Oktaf</translation>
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
      <translation>Pengeditan offline — pertahankan pemutaran saat ini</translation>
    </message>
    <message>
      <source>Offline editing. Current playback keeps its last live Studio setup.</source>
      <translation>Pengeditan offline. Pemutaran saat ini mempertahankan konfigurasi Studio waktu nyata terakhirnya.</translation>
    </message>
    <message>
      <source>Offline rendering and silent meter tests support all channels.</source>
      <translation>Rendering offline dan uji meter tanpa suara mendukung semua kanal.</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Speaker segala arah</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Aktif · Memutar melalui %1</translation>
    </message>
    <message>
      <source>Only PCM16/24/32 or float32 WAVE is supported</source>
      <translation>Hanya WAVE PCM16/24/32 atau float32 yang didukung</translation>
      <extracomment>Owned WAVE reader supports signed integer PCM 16/24/32-bit or 32-bit floating-point samples. Preserve PCM16/24/32, float32 and WAVE literally; numbers are bits per sample, not sample rates or channel counts. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only little-endian RIFF/WAVE is supported</source>
      <translation>Hanya RIFF/WAVE dengan urutan byte little-endian yang didukung</translation>
      <extracomment>Owned WAVE reader format support: RIFF/WAVE little-endian byte order only; big-endian RIFX is not supported. Little-endian is byte ordering, not audio phase or low frequencies. Preserve RIFF/WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Hanya satu aplikasi SoundCurrent yang dimulai saat masuk. Mengaktifkan opsi ini menggantikan pengaturan mulai otomatis aplikasi lainnya. Aplikasi dimulai di latar belakang jika ikon tray tersedia.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Buka</translation>
    </message>
    <message>
      <source>Open Studio setup</source>
      <translation>Buka konfigurasi Studio</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Buka panel kontrol VB-Audio untuk latensi kabel dan laju sampel internal. Mengubahnya saat audio berjalan dapat mengganggu pemutaran.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>Buka panel kontrol VB-CABLE</translation>
    </message>
    <message>
      <source>Open a saved complete setup (.scall) for Studio and EQ</source>
      <translation>Buka pengaturan lengkap tersimpan (.scall) untuk Studio dan EQ</translation>
    </message>
    <message>
      <source>Open all</source>
      <translation>Buka semua</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Membuka aliran audio</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Membuka aliran penangkapan kabel virtual</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Membuka titik akhir perekaman kabel virtual</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Membuka titik akhir</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Membuka antarmuka volume titik akhir</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Membuka antarmuka pembaca mikrofon</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Buka unduhan rilis</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Membuka titik akhir speaker</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Membuka aliran pemutaran speaker</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Membuka antarmuka penulis pemutaran uji</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Buka respons perkiraan dan koreksi di editor. Belum ada yang disimpan atau diterapkan.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Buka folder pembaruan</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>Membuka penginstal %1...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Oranye</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Speaker luar ruangan</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output already exists; select a new filename</source>
      <translation>Keluaran sudah ada; pilih nama berkas baru</translation>
    </message>
    <message>
      <source>Output device</source>
      <translation>Perangkat keluaran</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Perangkat keluaran tidak lagi tersedia</translation>
    </message>
    <message>
      <source>Output exceeds the RIFF/WAVE 4 GiB limit</source>
      <translation>Keluaran melampaui batas RIFF/WAVE sebesar 4 GiB</translation>
      <extracomment>Owned WaveWriter size validation: output payload plus RIFF header must fit supported 32-bit RIFF size. Preserve RIFF/WAVE and 4 GiB literally; GiB is binary size, not GB. Does not mean insufficient RAM or free disk space. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Output gain</source>
      <translation>Gain keluaran</translation>
      <extracomment>DSP post gain after Studio EQ/effects, before the independent limiter. This is separate from OS System volume. Unverified native review.</extracomment>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Keluaran tidak memiliki kanal volume</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Output, buffering, tampilan, bahasa, startup, dan pembaruan</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Keluaran keseluruhan</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Biru muda</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Hijau muda</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Palet</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Speaker panel</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Kertas</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Direktori induk</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Tempel</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak</source>
      <translation>Puncak</translation>
    </message>
    <message>
      <source>Peak before clipping: %1; clipped samples: %2; invalid samples: %3</source>
      <extracomment>Successful standalone render statistics. %1 linear absolute peak before hard clipping (not dB); %2 individual clipped samples across channels; %3 invalid/nonfinite input or processing samples. Numbers and processing stay unchanged; labels may avoid plural inflection.</extracomment>
      <translation>Puncak sebelum clipping: %1; sampel terpotong: %2; sampel tidak valid: %3</translation>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Batas puncak</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Tahan puncak</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Penanda puncak</translation>
    </message>
    <message>
      <source>Peaking</source>
      <translation>Peaking</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Filter berbentuk lonceng</translation>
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
      <translation>Merah muda</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Derau merah muda</translation>
    </message>
    <message>
      <source>PipeWire live streams support at most 64 channels; use offline rendering for larger layouts</source>
      <translation>Aliran PipeWire waktu nyata mendukung paling banyak 64 kanal; gunakan rendering offline untuk tata letak kanal yang lebih besar</translation>
    </message>
    <message>
      <source>PipeWire stream failed</source>
      <translation>Aliran PipeWire gagal</translation>
      <extracomment>Fallback owned diagnostic when PipeWire enters stream error state without provider detail. Audio stream failure, not internet streaming. Translate at desktop boundary; real provider detail preserved.</extracomment>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Putar audio uji berlevel rendah dan tinjau perubahan EQ pemutaran yang disarankan</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Pemutaran</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Monitor pemutaran</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Sumber pemutaran</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Perangkat sumber pemutaran</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>Memutar sapuan logaritmik dari 20 Hz hingga 25 kHz</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Memutar derau cokelat selama sekitar %1 detik</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Memutar derau merah muda selama sekitar %1 detik</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Memutar audio uji berlevel rendah. Hentikan jika terasa tidak nyaman.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Memutar derau putih selama sekitar %1 detik</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Hubungkan mikrofon Anda untuk memilih profil mikrofon</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Plum</translation>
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
      <translation>Speaker PA portabel</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Gain pasca-EQ</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Gain setelah ekualisasi</translation>
    </message>
    <message>
      <source>Post gain must be finite and within -84 to +24 dB</source>
      <translation>Gain keluaran harus berupa nilai berhingga dan berada antara -84 dan +24 dB</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Nilai gain pasca-EQ dalam desibel</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Presence</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Frekuensi presence</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Nama preset:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Cegah perubahan pada preset, pita EQ, gain pasca-EQ, dan keseimbangan</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Pratinjau</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Pratinjau bersifat sementara. Menutup editor mengembalikan koreksi sebelumnya.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Detail profil</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Profil melebihi batas 1 MiB.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Pustaka profil melebihi 16 MiB.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Metadata profil terlalu panjang.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profil harus dapat dibaca dan berukuran kurang dari 64 KiB.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profil langsung diterapkan saat dipilih.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profil memerlukan 1–32 filter koreksi.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Sumber pengukuran yang dipublikasikan: &lt;a href="https://www.spinorama.org/"&gt;Pengukuran speaker / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Kalibrasi Dayton berdasarkan nomor seri&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;Kalibrasi miniDSP berdasarkan nomor seri&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Grafik mikrofon Neumann&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;Grafik respons AT2020&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Pengukuran amplifier&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Profil yang dipublikasikan memerlukan sumber pengukuran HTTPS.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Rilis yang dipublikasikan tidak dapat diperiksa. Gunakan Buka unduhan rilis; penginstal yang diunduh tetap terdeteksi secara lokal.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Respons yang dipublikasikan dan kurva koreksi yang dapat diedit</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Pembaruan %1 yang dipublikasikan tersedia. Buka unduhan rilis, lalu instal di atas versi ini dan buka kembali.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Pembaruan terbitan %1 tersedia. Gunakan Instal pembaruan untuk mengunduh, memverifikasi, dan menginstalnya.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Bas menghentak</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Ungu</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Sapuan logaritmik berlevel rendah</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Keluar</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Keluar dari %1 sebelum menghapus instalasinya.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Keluar dari %1 sebelum memperbarui. Menutup jendela membuat aplikasi tetap berjalan. Tidak perlu menghapus instalasi.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent Studio</source>
      <translation>Keluar dari SoundCurrent Studio</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Keluar dari semua aplikasi SoundCurrent yang berjalan sebelum mengubah driver bersama. Menghapus satu aplikasi mempertahankan driver jika aplikasi lain masih menggunakannya.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Tutup semua equalizer yang berjalan sebelum memasang driver. Saat aplikasi SoundCurrent terakhir dihapus, program penghapusnya menawarkan penghapusan VB-CABLE. Perangkat lunak lain mungkin juga memerlukan kabel tersebut. Kabel A/B tambahan tidak disertakan.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Keluar dari aplikasi</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Tutup aplikasi SoundCurrent yang sedang berjalan dan tunggu pemulihan audio selesai sebelum mengubah driver audio bersama.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>Sebelum mengubah VB-CABLE, tutup yang berikut ini: %1.</translation>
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
      <translation>Membaca titik akhir audio</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Membaca ID titik akhir audio</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Membaca nama titik akhir audio</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Membaca properti titik akhir audio</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Membaca audio kabel virtual</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Mengambil antarmuka penangkapan kabel virtual</translation>
    </message>
    <message>
      <source>Read cable channel layout</source>
      <translation>Membaca tata letak kanal kabel virtual</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Membaca ukuran paket kabel virtual</translation>
    </message>
    <message>
      <source>Read cable speaker mask</source>
      <translation>Membaca mask speaker kabel virtual</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Membaca ID keluaran default</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Membaca titik akhir keluaran default</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Membaca format pencampuran mikrofon</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Membaca ukuran paket mikrofon</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Membaca nilai sampel mikrofon</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Membaca ukuran paket kabel virtual berikutnya</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Membaca paket mikrofon berikutnya</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Membaca tingkat keterisian buffer keluaran</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Membaca level keluaran</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Membaca status pembisuan keluaran</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Membaca level speaker</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Membaca format pencampuran speaker</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Membaca status pembisuan speaker</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Mengambil antarmuka pemutaran speaker</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Membaca volume speaker</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Membaca jumlah frame audio dalam buffer pemutaran uji</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Membaca format pencampuran keluaran virtual</translation>
    </message>
    <message>
      <source>Rear left</source>
      <translation>Belakang kiri</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Rear right</source>
      <translation>Belakang kanan</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Lokasi terbaru</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Merah</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Ulangi</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Ulangi perubahan equalizer terakhir yang diurungkan</translation>
    </message>
    <message>
      <source>Redo the last undone change on the selected page (%1)</source>
      <translation>Ulangi perubahan terakhir yang diurungkan pada halaman yang dipilih (%1)</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Perbandingan referensi mencakup sumber suara, ruangan, dan mikrofon referensi. Ini bukan pengukuran mikrofon secara terpisah atau tersertifikasi.</translation>
    </message>
    <message>
      <source>Refresh applications</source>
      <translation>Segarkan aplikasi</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Perbarui daftar perangkat</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Pengukuran relatif mencakup respons speaker, ruangan, dan mikrofon. Perubahan yang diusulkan dibatasi hingga 3 dB per frekuensi yang diukur.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Melepas paket audio kabel virtual</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Melepas paket mikrofon</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Melepas buffer speaker</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Melepas buffer pemutaran uji</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Ingatkan saat pembaruan tersedia atau perlu memulai ulang</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>Hapus VB-CABLE?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Hapus titik</translation>
    </message>
    <message>
      <source>Remove selected</source>
      <translation>Hapus yang dipilih</translation>
    </message>
    <message>
      <source>Remove selected route</source>
      <translation>Hapus jalur yang dipilih</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Hapus juga driver VB-CABLE bersama? Pengguna lain, aplikasi perekaman atau alat suara mungkin membutuhkannya. Konfirmasikan untuk membuka penghapus resmi, lalu klik Remove Driver. Tolak untuk mempertahankan kabel dan hanya menghapus SoundCurrent.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Ubah nama</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Render audio file…</source>
      <translation>Render berkas audio…</translation>
    </message>
    <message>
      <source>Render cancelled; no output file published</source>
      <translation>Rendering dibatalkan; tidak ada berkas keluaran yang diterbitkan</translation>
    </message>
    <message>
      <source>Render: %1</source>
      <translation>Render: %1</translation>
    </message>
    <message>
      <source>Rendered %1 -&gt; %2 channels, %3 frames at %4 Hz.</source>
      <extracomment>Successful standalone offline render. %1 input channels, %2 output channels, %3 audio frame count (not per-channel samples), %4 sample rate. Keep Hz and -&gt; identifiers. Count-label wording is allowed to avoid number-dependent noun inflection.</extracomment>
      <translation>Render selesai: kanal %1 -&gt; %2, bingkai %3 pada %4 Hz.</translation>
    </message>
    <message>
      <source>Rendered %1 channels. Clipped samples: %2. %3</source>
      <translation>Kanal dirender: %1. Sampel yang mengalami clipping: %2. %3</translation>
    </message>
    <message>
      <source>Rendering…</source>
      <translation>Merender…</translation>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Perbaiki instalasi VB-CABLE yang tidak lengkap</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Atur ulang</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Atur ulang warna aksen</translation>
    </message>
    <message>
      <source>Reset all</source>
      <translation>Atur ulang semua</translation>
    </message>
    <message>
      <source>Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone.</source>
      <translation>Atur ulang semua pengaturan aplikasi dan keluar? Profil peralatan khusus serta berkas yang disimpan akan dipertahankan. Tindakan ini tidak dapat dibatalkan.</translation>
    </message>
    <message>
      <source>Reset all routing</source>
      <translation>Atur ulang semua perutean</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Atur ulang peningkatan suara</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Atur ulang nada mikrofon</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Atur ulang ke datar</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Data respons (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Respons melebihi 4096 titik.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Frekuensi respons harus berurutan naik, dengan nilai berhingga dalam batas yang ditentukan.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Respons tidak memiliki rentang audio yang dapat digunakan.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Impor respons</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Respons memerlukan 2–4096 titik hasil pengukuran.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>Mulai ulang Windows sebelum menggunakan VB-CABLE. Penyiapan audio selesai, tetapi driver dan pengaturannya memerlukan mulai ulang sistem.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Mulai ulang Windows sebelum menggunakan equalizer atau pengaturan VB-CABLE. Perubahan driver audio memerlukan mulai ulang sistem.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Mulai ulang sekarang dengan bahasa dan format yang dipilih. Audio berhenti sebentar saat aplikasi dimulai ulang.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Pulihkan Default</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Pulihkan pengaturan EQ yang Anda urungkan (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Pulihkan pengaturan EQ sebelumnya (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Coba lagi</translation>
    </message>
    <message>
      <source>Reverb</source>
      <translation>Reverb</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Redaman gema</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Peluruhan gema</translation>
    </message>
    <message>
      <source>Reverb settings are outside the supported range</source>
      <translation>Pengaturan reverb berada di luar rentang yang didukung</translation>
    </message>
    <message>
      <source>Reverb wet mix</source>
      <translation>Campuran wet reverb</translation>
    </message>
    <message>
      <source>Reverb wet mix percent</source>
      <translation>Persentase campuran wet reverb</translation>
    </message>
    <message>
      <source>Reverb wet mix · %1%</source>
      <translation>Campuran wet reverb · %1%</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Tinjau profil perkiraan</translation>
    </message>
    <message>
      <source>Rhythmic echo</source>
      <translation>Gema berirama</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Kanan</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Bahasa uji kanan ke kiri</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Gema ruangan</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Mawar</translation>
    </message>
    <message>
      <source>Route gain must be between -120 and +12 dB</source>
      <extracomment>Standalone --route OUT:IN:DB matrix entry gain, inclusive -120 to +12 dB; machine numeric syntax and dB identifier unchanged. Not post gain or channel trim, whose ranges differ.</extracomment>
      <translation>Gain rute harus antara -120 dan +12 dB</translation>
    </message>
    <message>
      <source>Routes into selected output channel</source>
      <translation>Jalur menuju kanal keluaran yang dipilih</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Sage</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Pasir</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Simpan</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Simpan Semua</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>Simpan preset EQ</translation>
    </message>
    <message>
      <source>Save Studio setup</source>
      <translation>Simpan konfigurasi Studio</translation>
    </message>
    <message>
      <source>Save all as…</source>
      <translation>Simpan semua sebagai…</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Simpan sebagai</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Simpan salinan</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Simpan gambar</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Simpan profil yang diubah?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Simpan preset</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Simpan profil</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Simpan profil respons sistem</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Simpan pekerjaan Anda dan keluar dari aplikasi yang berjalan sebelum melanjutkan. Menutup jendelanya membuat aplikasi tetap berjalan di latar belakang.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>Preset “%1” disimpan.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Kecepatan gulir</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Cari merek, keluarga produk, model, atau kondisi pengukuran</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Kabel virtual kedua untuk EQ mikrofon</translation>
    </message>
    <message>
      <source>Select a filter to update, or remove filters before adding more</source>
      <translation>Pilih filter untuk diperbarui, atau hapus filter sebelum menambah lagi</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Pilih semua</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>Pilih pita %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Pilih satu hingga delapan respons komponen yang diketahui.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Pilih pita ini untuk mengedit frekuensi, gain, dan Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Perangkat audio yang dipilih tidak tersedia</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Pita yang dipilih</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Q filter pita yang dipilih</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Frekuensi pita yang dipilih</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Gain pita yang dipilih</translation>
    </message>
    <message>
      <source>Selected channel</source>
      <translation>Kanal yang dipilih</translation>
    </message>
    <message>
      <source>Selected channel EQ filters</source>
      <translation>Filter EQ kanal yang dipilih</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Perangkat keluaran yang dipilih tidak lagi tersedia</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Keluaran yang dipilih dicabut. Beralih ke keluaran otomatis.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Speaker yang dipilih terputus</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Nada terpisah berlevel rendah</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Mengatur level speaker ke maksimum untuk equalizer</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Mengatur level keluaran</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Mengatur status pembisuan keluaran</translation>
    </message>
    <message>
      <source>Set route</source>
      <translation>Atur jalur</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>Siapkan %1 untuk %2.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Menyiapkan driver %1 bersama...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Pengaturan</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Pengaturan &amp;&amp; kalibrasi</translation>
    </message>
    <message>
      <source>Settings were reset.</source>
      <translation>Pengaturan telah diatur ulang.</translation>
    </message>
    <message>
      <source>Setup cannot be read or exceeds 8 MiB</source>
      <translation>Konfigurasi tidak dapat dibaca atau melebihi 8 MiB</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Penginstal tidak dapat memeriksa driver. Anda dapat mencoba lagi melalui %1 di aplikasi atau menu Mulai.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Penginstal membuka program instalasi VB-Audio yang ditandatangani secara digital. Klik Install Driver, lalu mulai ulang Windows sebelum menggunakan equalizer atau pengaturan VB-CABLE.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>EQ bersama dan EQ kanal melebihi 96 filter; hapus beberapa filter kanal</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Penghapusan driver audio bersama belum selesai. Aplikasi ini dipertahankan agar Anda dapat mencoba lagi. Keluar dari semua aplikasi SoundCurrent yang berjalan, lalu coba hapus instalasi lagi.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Pintasan</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Interval lebih pendek memperbarui level lebih sering dan menggunakan lebih banyak CPU; pasokan audio dapat membatasi laju aktual</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>Tampilkan kurva respons EQ</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Tampilkan garis penahan puncak yang turun pada setiap level frekuensi</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Tampilkan kontrol lanjutan</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Tampilkan kord</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Tampilkan tanggal diubah</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show earlier commands</source>
      <translation>Tampilkan perintah sebelumnya</translation>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Tampilkan berkas tersembunyi</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show more commands</source>
      <translation>Tampilkan perintah lainnya</translation>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Tampilkan yang sedang diputar</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Tampilkan penanda puncak pada level frekuensi</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Tampilkan nada pelan</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Tampilkan hanya profil kustom tersimpan.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Tampilkan ukuran</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Tampilkan jenis</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Side left</source>
      <translation>Samping kiri</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Side right</source>
      <translation>Samping kanan</translation>
      <extracomment>Generated audio channel display name only, backed by explicit saved role provenance. Direction is the loudspeaker/channel position from the listener perspective. Center is the center audio channel, not a UI alignment or political meaning. Mono is single-channel audio. Generic channel placeholder is a regional one-based index. Never translate arbitrary saved/custom names.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Bilah sisi</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Ukuran</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Menentukan ukuran buffer penangkapan</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Menentukan ukuran buffer keluaran</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Menentukan ukuran buffer pemutaran uji</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Langit</translation>
    </message>
    <message>
      <source>Slapback echo</source>
      <translation>Gema slapback</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Batu tulis</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Speaker kecil</translation>
    </message>
    <message>
      <source>Small room</source>
      <translation>Ruangan kecil</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Penyangga yang lebih kecil mengurangi jeda tetapi dapat menimbulkan bunyi berderak. Otomatis mempertahankan bawaan Linux dan meminta 40 ms di Windows. Perangkat dapat menyesuaikan permintaan. Terapkan memulai ulang audio aktif sebentar.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Treble lembut</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>Solo</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Peningkatan suara</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio sudah ada. Jika penyiapan driver tetap diaktifkan, penginstal akan mendaftarkan aplikasi ini dan menjaga driver bersama tetap tersedia untuk aplikasi SoundCurrent lainnya.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio siap. Buka aplikasi dan pilih speaker atau headphone Anda.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio menyediakan jalur mikrofon sendiri saat diinstal. Dengan VB-CABLE, EQ mikrofon dan speaker secara bersamaan memerlukan kabel kedua (A atau B) yang diinstal terpisah. Pilih kabel tersebut di aplikasi perekaman. Opsi Otomatis mengutamakan jalur SoundCurrent jika tersedia.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio mengarahkan pemutaran melalui aplikasi. Pilih speaker atau headphone fisik Anda di dalam aplikasi. Driver perangkat kerasnya dipertahankan.</translation>
    </message>
    <message>
      <source>SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.</source>
      <translation>SoundCurrent EQ sudah memproses pemutaran. Keluar dari aplikasi tersebut sebelum mengaktifkan SoundCurrent Studio.</translation>
    </message>
    <message>
      <source>SoundCurrent Studio offline renderer (no audio device required)</source>
      <extracomment>Standalone renderer works on files without opening an audio device or live stream. Offline means non-live rendering, not a requirement to disconnect from the Internet. Preserve product name SoundCurrent Studio.</extracomment>
      <translation>Perender offline SoundCurrent Studio (tidak memerlukan perangkat audio)</translation>
    </message>
    <message>
      <source>SoundCurrent complete setup (*.scall)</source>
      <translation>Penyiapan lengkap SoundCurrent (*.scall)</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent memerlukan titik akhir audio virtual untuk mengarahkan pemutaran Anda dan tidak memasangnya sendiri. Pasang driver audio virtual dari situs web pembuatnya, lalu mulai ulang Windows.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>Pengukuran SoundCurrent dengan sapuan frekuensi atau nada; relatif terhadap median; EQ mikrofon dilewati. EQ pemutaran mungkin disertakan.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Bilah suara</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Sumber</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Sumber: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Speaker</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Kalibrasi speaker &amp;&amp; ruangan</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Pemeriksaan speaker + ruangan</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Pengukuran speaker dan ruangan</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Filter speaker berada di luar batas konservatif</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Produsen speaker</translation>
    </message>
    <message>
      <source>Speaker mask does not match channel count</source>
      <translation>Mask kanal speaker tidak sesuai dengan jumlah kanal</translation>
      <extracomment>Owned extensible WAVE metadata validation: nonzero speaker-position bitmask must have one set bit per audio channel. Mask means bitmask, not physical speaker covering or EQ curve. Not a hardware fault. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Profil model speaker</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Detail profil speaker</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Sumber daya profil speaker tidak ditemukan</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Jenis speaker</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Koreksi model speaker/amplifier</translation>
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
      <translation>Spinorama AutoEQ: gain koreksi dibatasi hingga %1 dan Q hingga %2. Boost di bawah %3 dihilangkan. Preset mendengarkan Anda ditambahkan secara terpisah.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Memulai penangkapan audio kabel virtual</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Memulai perekaman mikrofon</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Mulai dengan volume rendah. Naikkan hanya jika mikrofon tidak dapat menangkap nada.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Memulai keluaran speaker</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Memulai pemutaran uji</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Mulai saat saya masuk</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Mulai otomatis</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Baja</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Turunkan nilai</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Naikkan nilai</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Lebar stereo</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Batu</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Hentikan kalibrasi mikrofon sebelum mengubah driver audio.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Hentikan nada</translation>
    </message>
    <message>
      <source>Studio channel count</source>
      <translation>Jumlah kanal Studio</translation>
    </message>
    <message>
      <source>Studio channel output levels</source>
      <translation>Level keluaran kanal Studio</translation>
    </message>
    <message>
      <source>Studio channels &amp;&amp; effects</source>
      <translation>Kanal &amp;&amp; efek Studio</translation>
    </message>
    <message>
      <source>Studio effect preset</source>
      <translation>Preset efek Studio</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Profil Studio berisi kolom boolean yang tidak valid</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Profil Studio berisi kolom numerik yang tidak valid</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Studio selected channel</source>
      <translation>Kanal Studio yang dipilih</translation>
    </message>
    <message>
      <source>Studio settings ready. Enable playback on the Equalizer tab.</source>
      <translation>Pengaturan Studio siap. Aktifkan pemutaran pada tab Equalizer.</translation>
    </message>
    <message>
      <source>Studio setup (*.scstudio)</source>
      <translation>Konfigurasi Studio (*.scstudio)</translation>
    </message>
    <message>
      <source>Studio setup loaded for offline review. Uncheck offline editing to use it live.</source>
      <translation>Konfigurasi Studio dimuat untuk peninjauan offline. Hapus centang pengeditan offline untuk menggunakannya secara live.</translation>
    </message>
    <message>
      <source>Studio setup saved.</source>
      <translation>Konfigurasi Studio disimpan.</translation>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Kurangi respons terukur yang diketahui dari respons rantai, lalu tinjau koreksi perkiraan.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>EQ yang disarankan diterapkan. Gunakan Simpan preset untuk mempertahankannya.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Perubahan EQ pemutaran yang disarankan</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Speaker surround</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Warna aksen sistem</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Editor profil respons sistem dibuka. Profil yang disimpan tersedia di pustaka peralatan.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Volume sistem</translation>
      <extracomment>Operating-system default playback endpoint volume. The app slider and keyboard media-volume keys adjust the same endpoint; this is distinct from advanced processing gain. Native review unverified.</extracomment>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>Dialog TV</translation>
    </message>
    <message>
      <source>Tail must be between 0 and 30 seconds</source>
      <extracomment>Standalone CLI --tail appends this many seconds of zero input after the source to render delay/reverb decay. Inclusive range 0–30 seconds; not animal anatomy, input duration or reverb decay parameter. Audio processing and flag syntax stay invariant.</extracomment>
      <translation>Durasi ekor efek harus antara 0 dan 30 detik</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Hijau kebiruan</translation>
    </message>
    <message>
      <source>Test channel meters with a silent generated signal</source>
      <translation>Uji meter kanal dengan sinyal tanpa suara yang dihasilkan</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Level uji</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Level uji berada di luar rentang yang diizinkan</translation>
    </message>
    <message>
      <source>Test mode</source>
      <translation>Mode uji</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Tempat itu terlalu dekat dengan band yang ada. Seret band itu sebagai gantinya.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>Paket VB-CABLE tidak ditemukan. Perbaiki instalasi SoundCurrent.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Prosesor audio berhenti secara tak terduga.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Pembantu pemeriksaan kesiapan audio tidak ditemukan. Perbaiki instalasi SoundCurrent.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Pustaka kustom menampung hingga 256 profil.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>Penginstal yang diunduh berubah setelah diverifikasi. Tidak ada yang diinstal.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>Penginstal yang diunduh tidak cocok dengan checksum yang diterbitkan untuk rilis dan telah dihapus. Tidak ada yang diinstal.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>Penginstal yang diunduh memiliki tanda tangan digital yang tidak valid dan telah dihapus. Tidak ada yang diinstal.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Pengelola driver tidak ditandatangani. Pasang rilis SoundCurrent yang ditandatangani.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Paket driver tidak lengkap atau Windows tidak dapat memverifikasi tanda tangannya.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Equalizer sudah memiliki jumlah band terbanyak (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Instalasi VB-CABLE yang tidak lengkap telah dihapus. Mulai ulang Windows, buka %1 lagi, klik Install Driver, lalu mulai ulang sekali lagi.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Penginstal tidak dapat dijalankan. Buka folder pembaruan dan jalankan setelah Anda keluar.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Program bantu pengaturan yang mempertahankan rute audio tidak ditemukan.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Pengelola driver bersama tidak ditemukan. Perbaiki instalasi aplikasi.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Pembaruan tidak dapat disimpan di folder pembaruan. Tidak ada yang diinstal.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Pembaruan tidak dapat diverifikasi karena checksum yang diterbitkan tidak ada. Tidak ada yang diinstal.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Unduhan pembaruan tidak selesai. Tidak ada yang diinstal.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Respons pembaruan tidak valid. Tidak ada penginstal yang dibuka.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Tanda tangan rilis pembaruan tidak ada atau tidak valid. Tidak ada yang diinstal.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Tema</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Bawaan tema</translation>
    </message>
    <message>
      <source>This Studio layout has more channels than the output device. Use offline editing or select a compatible device.</source>
      <translation>Tata letak Studio ini memiliki lebih banyak kanal daripada perangkat keluaran. Gunakan pengeditan offline atau pilih perangkat yang kompatibel.</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Ini mengimpor RESPONS hasil pengukuran, bukan gain EQ yang sudah dibalik. Pastikan jenis peralatan. SPL absolut perlu dinormalisasi sebelum diimpor.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Ini adalah respons sisa perkiraan, bukan pengukuran peralatan tersertifikasi. Pengaruh ruangan, mikrofon, pakaian, penempatan, atau antarmuka yang tidak diketahui tetap disertakan. Kurva terbitan mungkin tidak sesuai dengan sistem Anda. Jangan koreksi pembatalan dalam atau frekuensi yang tidak diukur.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Profil ini telah berubah. Simpan salinan kustom sebelum meninggalkan editor?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Waktu tunggu sink equalizer habis: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Audio uji yang mencapai mikrofon terlalu lemah. Dekatkan mikrofon atau naikkan level uji sedikit.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Terlalu banyak filter pada kanal Studio</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Terlalu banyak koneksi audio Studio</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Speaker PA untuk tur</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Penanda transien</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Cakupan terjemahan: %1 dari %2 pesan. Terjemahan yang belum tersedia menggunakan bahasa Inggris. Paket bahasa belum diverifikasi dan menunggu peninjauan penutur asli.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Detail treble</translation>
    </message>
    <message>
      <source>Trim</source>
      <translation>Trim</translation>
    </message>
    <message>
      <source>Trim · %1 dB</source>
      <translation>Trim · %1 dB</translation>
    </message>
    <message>
      <source>Truncated WAVE file</source>
      <translation>Berkas WAVE terpotong</translation>
      <extracomment>Owned WAVE binary read failure: expected bytes cannot be read completely. Does not mean musical trim/crop or an intentionally shortened clip. WAVE denotes the file format. Contextual AI translation; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated chunk header</source>
      <translation>Header blok data terpotong</translation>
      <extracomment>Owned RIFF parser validation: fewer than eight bytes remain for a chunk header. Header means binary metadata, not a UI title. Not an intentionally trimmed audio clip. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Truncated extensible WAVE format</source>
      <translation>Struktur format WAVE yang dapat diperluas terpotong</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE header validation: extension structure lacks declared fields or length. Extensible is the format variant, not ability to lengthen music. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Penala</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Nonaktifkan equalizer</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Aktifkan equalizer</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Ubah data respons terukur menjadi kurva koreksi.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Aktifkan equalizer atau EQ mikrofon sebelum pratinjau.</translation>
    </message>
    <message>
      <source>Turn playback off before applying a new live channel layout</source>
      <translation>Matikan pemutaran sebelum menerapkan tata letak kanal baru untuk pemrosesan waktu nyata</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Jenis</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukulele</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Peralatan belum diklasifikasikan</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Urungkan</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Urungkan perubahan equalizer terakhir</translation>
    </message>
    <message>
      <source>Undo the last change on the selected page (Ctrl+Z)</source>
      <translation>Urungkan perubahan terakhir pada halaman yang dipilih (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Copot pemasangan</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Tidak diketahui</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unknown application</source>
      <translation>Aplikasi tidak dikenal</translation>
    </message>
    <message>
      <source>Unknown option: %1</source>
      <extracomment>Standalone CLI diagnostic for an unrecognized command-line flag. %1 is the exact option spelling supplied by the caller; preserve it verbatim and do not translate/reparse it. Not a missing option value or unknown equipment model.</extracomment>
      <translation>Opsi tidak dikenal: %1</translation>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>Buka kunci EQ</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Buka kunci kontrol dan selesaikan pengukuran sebelum mengedit profil.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Membatalkan pembisuan speaker untuk equalizer</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Format profil Studio tidak didukung</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported WAVE rate or channel count</source>
      <translation>Laju sampel atau jumlah kanal WAVE tidak didukung</translation>
      <extracomment>Owned WaveReader file-format support limit: channel count must be 1..maxChannels and sample rate 8000..384000 Hz. Rate means sample rate, not bitrate or playback speed. Not live device capability. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported cable channel count</source>
      <translation>Jumlah kanal kabel tidak didukung</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Skema profil peralatan tidak didukung (diperlukan 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Skema profil peralatan tidak didukung (diharapkan 2/3/4).</translation>
    </message>
    <message>
      <source>Unsupported extensible WAVE subtype</source>
      <translation>Subtipe WAVE yang dapat diperluas tidak didukung</translation>
      <extracomment>Owned WAVE_FORMAT_EXTENSIBLE subtype identifier validation: GUID tail is unsupported. Not a physical speaker model or plugin type. Preserve WAVE. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Jenis filter tidak didukung.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Tata letak kanal mikrofon tidak didukung</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Format rekaman tidak didukung</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Tata letak kanal speaker atau laju sampel tidak didukung</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Format sampel campuran speaker tidak didukung</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Skema profil speaker tidak didukung</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Perbarui</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>Pembaruan %1 telah diunduh dan diverifikasi: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>Pembaruan %1 telah diunduh: %2. Keluar, instal di atas aplikasi yang ada, lalu buka kembali.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>Pembaruan %1 ditandatangani dengan kunci rilis SoundCurrent dan cocok dengan checksum yang diterbitkan.

%2 akan keluar dan penginstal akan terbuka. Instal sekarang?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Folder unduhan pembaruan</translation>
    </message>
    <message>
      <source>Update selected</source>
      <translation>Perbarui yang dipilih</translation>
    </message>
    <message>
      <source>Usage: %1 [options]</source>
      <extracomment>CLI usage line. %1 is invariant executable name, required flags and example filenames. Translate only the surrounding usage/options words; flags and filenames remain literal.</extracomment>
      <translation>Penggunaan: %1 [opsi]</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Gunakan ruangan yang tenang. Speaker, ruangan, dan mikrofon diukur bersama; hasil mencakup respons mikrofon.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Gunakan pengukuran impor seluruh rantai. Pilih hanya respons terukur komponen dalam rantai tersebut. Filter koreksi tidak pernah dikurangkan.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Gunakan bahasa sistem</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Gunakan pengaturan wilayah sistem</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Gunakan profil yang dipilih untuk perangkat ini.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Untuk digunakan tanpa driver audio virtual: pilih keluaran cadangan yang tidak tersambung ke apa pun dan disetel ke 48 kHz. Apa pun yang dicolokkan ke sana juga memutar suara yang belum diproses.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Respons frekuensi relatif yang diimpor pengguna; tentukan arah / nomor seri mikrofon atau kondisi pengukuran speaker sebelum digunakan.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Profil buatan pengguna</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE terdaftar sebagai driver, tetapi tidak memiliki titik akhir audio yang dapat digunakan. Penginstal menawarkan perbaikan: hapus driver, mulai ulang, instal kembali, lalu mulai ulang sekali lagi.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE sudah terpasang. Jika baru saja dipasang atau diperbarui, mulai ulang Windows sebelum menggunakan equalizer atau pengaturan VB-CABLE. Jika tidak, pilih speaker Anda di SoundCurrent.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE sudah ada dan akan digunakan kembali. SoundCurrent memulihkan keluaran normal saat dinonaktifkan atau saat Anda menggunakan %1.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE belum terpasang. Buka "%1", lalu mulai ulang Windows sebelum membuka pengaturan kabel.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE tidak ditemukan. Mulai ulang Windows jika diminta, lalu coba penyiapan audio lagi.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE masih ada. Jika penghapusan meminta mulai ulang, mulai ulang Windows dan coba hapus SoundCurrent lagi; jika tidak, selesaikan Remove Driver di penyiapan resmi.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>Checksum paket VB-CABLE tidak cocok. Perbaiki instalasi.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>Penghapusan VB-CABLE belum selesai. Aplikasi ini dipertahankan agar Anda dapat mencoba lagi.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE mengarahkan pemutaran melalui aplikasi. Pilih speaker di SoundCurrent. VB-CABLE adalah perangkat lunak VB-Audio yang didukung donasi: https://vb-cable.com — donasi diterima dengan senang hati.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>Pengaturan VB-CABLE</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>Pengaturan VB-CABLE tidak dapat dibuka. Mulai ulang Windows jika driver baru saja dipasang atau diperbarui, lalu coba lagi.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>Penyiapan VB-CABLE selesai. Mulai ulang Windows sekarang sebelum menggunakan equalizer atau pengaturan VB-CABLE. Perangkat audio default sebelumnya dipertahankan jika masih tersedia.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>Penyiapan VB-CABLE memerlukan mulai ulang Windows. Mulai ulang sebelum menggunakan equalizer atau membuka pengaturan VB-CABLE.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>Penyiapan VB-CABLE dibatalkan atau tidak selesai (kode %1). SoundCurrent tetap terpasang agar Anda dapat mencoba lagi.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE masih tidak memiliki perangkat pemutaran atau perekaman yang dapat digunakan. Selesaikan Remove Driver di penginstal resmi, mulai ulang Windows, lalu buka kembali %1 untuk menginstal ulang driver. CABLE Input dan CABLE Output harus diaktifkan dalam pengaturan suara Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>Konfigurasi volume VB-CABLE belum selesai (kode %1). SoundCurrent tetap terpasang. Buka pengaturan driver audio dengan persetujuan administrator, lalu mulai ulang Windows.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>VB-CABLE dipertahankan karena aplikasi SoundCurrent lainnya terpasang. Hapus bersama aplikasi terakhir jika tidak ada perangkat lunak lain yang membutuhkannya.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vektorskop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Tampilan</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Viola</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Biola</translation>
    </message>
    <message>
      <source>Virtual output requires a supported 48 kHz float channel layout</source>
      <translation>Output virtual memerlukan tata letak kanal 48 kHz floating-point yang didukung</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Fokus vokal</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Suara</translation>
    </message>
    <message>
      <source>WAVE audio (*.wav)</source>
      <translation>Audio WAVE (*.wav)</translation>
    </message>
    <message>
      <source>WAVE output exceeds its declared length</source>
      <translation>Keluaran WAVE melampaui panjang yang dinyatakan</translation>
      <extracomment>Owned WaveWriter frame-count validation: attempted sample writes exceed the frame count declared for the output. Not exceeding volume, clipping threshold or speaker capability. Preserve WAVE identifier. Contextual AI review; native verification unverified.</extracomment>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Menunggu mikrofon.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Hangat</translation>
    </message>
    <message>
      <source>Warm hall</source>
      <translation>Aula hangat</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Kehangatan</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Bentuk gelombang</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Tempat Windows mengirim suara untuk diproses: SoundCurrent Audio atau driver audio virtual lain. Driver itu harus memakai 48 kHz dan disembunyikan dari daftar output selama dipilih.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Derau putih</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Seluruh sistem dengar</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Lebar</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>COM audio Windows tidak tersedia</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows tidak dapat memverifikasi tanda tangan berkas yang dapat dijalankan milik VB-Audio.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows memiliki catatan driver VB-CABLE, tetapi tidak ada titik akhir kabel yang dapat digunakan. Periksa dahulu bahwa CABLE Input dan CABLE Output diaktifkan dalam pengaturan suara Windows. Untuk menginstal ulang: klik Remove Driver pada penginstal resmi yang akan terbuka berikutnya, mulai ulang Windows, lalu buka %1 lagi di aplikasi dan klik Install Driver. Mulai ulang sekali lagi sebelum memutar audio melalui SoundCurrent. Menghapus kabel bersama ini memengaruhi aplikasi lain yang menggunakannya.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows memiliki catatan driver VB-CABLE, tetapi titik akhir pemutaran atau perekamannya tidak tersedia. Jika sudah memulai ulang, buka %1 untuk memperbaikinya. Aktifkan CABLE Input dan CABLE Output di pengaturan suara Windows jika dinonaktifkan.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows akan meminta persetujuan administrator untuk pengelola driver yang ditandatangani. Penginstal akan memberi tahu jika perlu memulai ulang.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Anggur</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Menulis ke buffer speaker</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Menulis audio uji untuk pemutaran</translation>
    </message>
    <message>
      <source>Wrong number of colon-separated fields</source>
      <extracomment>Standalone CLI colon-delimited numeric option has an exact required field count (EQ: 4, filters/routes: 3, gain: 2). Colon syntax remains unchanged; this is not a CSV delimiter preference.</extracomment>
      <translation>Jumlah bidang yang dipisahkan dengan titik dua salah</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Ya</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Ya untuk Semua</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Nilai nol menonaktifkan setiap efek. Efek mendengarkan ini berlaku untuk pemutaran speaker, bukan koreksi mikrofon.</translation>
    </message>
    <message>
      <source>append 0-30 seconds to render effect tails</source>
      <extracomment>Append 0–30 seconds of zero input after source audio so delay/reverb tails can decay into the export. Does not extend input media or change reverb decay itself. Preserve 0-30.</extracomment>
      <translation>tambahkan 0-30 detik untuk merender ekor efek</translation>
    </message>
    <message>
      <source>bypass EQ, effects, gains and mute</source>
      <extracomment>Bypass engine EQ, delay/reverb/enhancements, channel/global gain and channel mute. Routing matrix still applies; final clipping and invalid-sample protection still apply. No device-routing bypass is implied.</extracomment>
      <translation>lewati EQ, efek, gain, dan mute</translation>
    </message>
    <message>
      <source>disable automatic EQ headroom</source>
      <extracomment>Disable automatic per-channel EQ gain compensation/headroom. Does not disable final clipping or invalid-sample protection.</extracomment>
      <translation>nonaktifkan headroom EQ otomatis</translation>
    </message>
    <message>
      <source>explicit matrix gain; using any route clears defaults</source>
      <extracomment>CLI --route OUT:IN:DB: when any explicit route exists the matrix starts at zero; only specified routes remain. Clearing defaults does not restore identity or automatic routing.</extracomment>
      <translation>gain matriks eksplisit; rute apa pun menghapus rute default</translation>
    </message>
    <message>
      <source>interface language; unsupported tags use English</source>
      <extracomment>CLI --language: selects interface catalog, normalizes tag case/separators and uses supported base language where available. Unresolved tags fall back to English. Does not change audio or numeric argument syntax.</extracomment>
      <translation>bahasa antarmuka; tag yang tidak didukung menggunakan bahasa Inggris</translation>
    </message>
    <message>
      <source>optional channel high-pass</source>
      <extracomment>CLI high-pass output-channel filter attenuates low frequencies, passing high frequencies. Optional means absent unless specified. Not treble boost.</extracomment>
      <translation>filter high-pass kanal opsional</translation>
    </message>
    <message>
      <source>optional channel low-pass (e.g. LFE)</source>
      <extracomment>CLI low-pass output-channel filter attenuates high frequencies, passing low frequencies; LFE is only an example channel use, not an automatic speaker role. Preserve LFE identifier.</extracomment>
      <translation>filter low-pass kanal opsional (mis. LFE)</translation>
    </message>
    <message>
      <source>output channel trim, -60 to +24 dB</source>
      <extracomment>Per-output-channel gain/trim, inclusive -60 to +24 dB. Preserve signs, bounds and dB; this is not the wider global post-gain range.</extracomment>
      <translation>penyesuaian level kanal keluaran, -60 hingga +24 dB</translation>
    </message>
    <message>
      <source>overall post gain, -84 to +24 dB</source>
      <extracomment>Global post-gain control, inclusive -84 to +24 dB, applied to all channels. Preserve signs, bounds and dB; do not substitute the narrower channel trim range.</extracomment>
      <translation>gain keseluruhan setelah pemrosesan, -84 hingga +24 dB</translation>
    </message>
    <message>
      <source>peaking EQ for one output channel; repeat as needed</source>
      <extracomment>CLI --eq CH:HZ:DB:Q adds one peaking/bell filter to an output channel, repeatable within 64 filters per channel. Not peak detection or a shelf filter. CLI flag and argument tokens remain unchanged.</extracomment>
      <translation>EQ peaking untuk satu kanal keluaran; ulangi sesuai kebutuhan</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables delay)</source>
      <extracomment>Delay wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks delay enabled even if zero mix is inaudible. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporsi sinyal terproses 0-1 (mengaktifkan delay)</translation>
    </message>
    <message>
      <source>wet fraction 0-1 (enables reverb)</source>
      <extracomment>Reverb wet/processed-signal mix fraction inclusive 0–1; zero dry, one wet. Setting the option marks reverb enabled. Wet is audio mixing, not humidity.</extracomment>
      <translation>proporsi sinyal terproses 0-1 (mengaktifkan reverb)</translation>
    </message>
    <message>
      <source>−∞ dBFS</source>
      <translation>−∞ dBFS</translation>
    </message>
  </context>
</TS>