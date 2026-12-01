---
name: panggung-plat-ai
description: Buat video cerita dari plat ilustrasi hasil generate AI yang digerakkan kamera virtual, lengkap dengan pilihan genre cerita, pilihan bahasa narasi (Indonesia, Inggris, Melayu), pilihan format (9:16, 16:9, 1:1) yang ditanyakan sebelum produksi, pembuat judul viral, dan paket narasi siap tempel ke Google AI Studio. Pakai skill ini saat user meminta video cerita bergaya ilustrasi sinematik datar, episode sejarah/dokumenter/legenda/fakta dengan tokoh dari ceritanya sendiri, atau video kelas dokumenter (vertikal, lanskap, atau persegi) tanpa model video AI berbayar dan tanpa menggambar vektor tangan.
---

# Panggung Plat AI

Video cerita yang seluruh visualnya adalah **ilustrasi hasil generate AI** kelas dokumenter, dalam tiga format resmi: **9:16** (Reels, Shorts, TikTok), **16:9** (YouTube panjang, Facebook lanskap), dan **1:1** (feed Instagram/Facebook). Plat adegan digerakkan kamera virtual (push-in lambat, geser, silang pudar), tokoh cerita tampil di dalam platnya atau sebagai potongan bersih di atas plat, lalu dilapisi sistem tipografi profesional: hook banting kata per kata, chip fakta, tipografi uraian, subtitle karaoke, dan kartu debat. Semua dirender lokal dari satu komposisi HTML deterministik `renderFrame(t)`, jadi hasilnya konsisten, bisa diulang persis, dan tidak ada biaya per klip.

Bedakan dari jalur lain:
- Panggung 3D = tokoh 3D ber-rig. Ditolak user 1 Des 2026 ("jelek hasilnya kalau 3d"). Bukan ini.
- Gambar vektor tangan (SVG/Canvas digambar dari kode) = DITOLAK user 1 Des 2026 ("masih jelek, masih jauh dari kata bagus"). **Jangan pernah menggambar tokoh atau latar dengan kode.** Kelas visual yang diterima user selalu berasal dari ilustrasi generate AI.
- MiniMax H3 = video AI bergerak fotorealistik, lambat dan tergantung sesi GPU. Jalur ini adalah ilustrasi diam yang dihidupkan kamera dan lapisan, bukan video bergerak.

## Aturan keras

1. **Semua visual dari generate AI.** Tokoh, latar, dan properti berasal dari gambar yang digenerate, bukan digambar kode. Kode hanya menyusun, menggerakkan kamera, dan melapisi teks.
2. **Tokoh sesuai isi cerita.** Cerita tentang raja memakai tokoh rajanya, cerita tentang hewan memakai hewannya. Presenter generik (robot, maskot, orang acak) DILARANG. Tokoh dan latar diambil dari subjek cerita itu sendiri.
3. **Proporsi dewasa, gaya ilustrasi sinematik datar.** Figur manusia berproporsi dewasa seperti ilustrasi dokumenter premium. Gaya chibi atau maskot kepala besar DILARANG TOTAL.
4. **Teks muat panel.** Lebar pil/chip mengikuti teksnya (lebar otomatis + bantalan simetris) atau ukuran huruf menyusut otomatis sampai muat. QC wajib memeriksa setiap label.
5. **Merek mengikuti akun tayang.** Wordmark di dalam video dan kartu penutup memakai merek akun/seri tempat video itu tayang, tidak pernah menyalin merek dari seri lain. Nama kanal adalah isian pemakai di Langkah 0 (variabel `[NAMA KANAL]`), bukan bawaan dari contoh; contoh memakai Nusantara Untold hanya karena itu kanal episode contohnya.
6. **Tanpa em dash** di semua teks yang ditulis (naskah, caption, dokumen).
7. **Konsistensi tokoh antar plat.** Deskripsi tokoh (pakaian, warna, aksesori, ciri wajah) ditulis PERSIS sama di semua prompt generate satu episode. Satu aset karakter latar polos dibuat lebih dulu sebagai acuan gaya dan rujukan deskripsi.

## Format dan tata letak

Format dipilih pemakai di Langkah 0 sebelum produksi dimulai; bagian ini adalah tabel acuannya. Metode ini tidak terikat satu rasio. Yang berubah antar format hanyalah ukuran panggung, kata komposisi pada prompt plat, dan tata letak teks. Resep kamera, ketukan visual, dan audio sama persis.

| Format | Panggung | Keluaran | Kata prompt plat | Untuk |
| --- | --- | --- | --- | --- |
| 9:16 | 540x960 | 1080x1920 | "vertical 9:16 composition" | Reels, Shorts, TikTok |
| 16:9 | 960x540 | 1920x1080 | "horizontal 16:9 composition" | YouTube panjang, FB lanskap |
| 1:1 | 720x720 | 1080x1080 | "square 1:1 composition" | Feed Instagram/Facebook |

Ukuran teks acuan per format (px pada ukuran panggung):

| Elemen | 9:16 | 16:9 | 1:1 |
| --- | --- | --- | --- |
| Hook | 59 | 54 | 56 |
| Chip fakta | 18,5 | 20 | 19 |
| Subtitle | 24,5, lebar 83% | 26, lebar 62% | 25, lebar 84% |
| Judul kartu debat | 30, kartu 79% | 30, kartu maks 560 px | 29, kartu 78% |
| Wordmark | 18,5 | 20 | 19 |

Tata letak per format:

- **9:16**: seperti contoh acuan. Wordmark tengah atas, hook tengah atas, subtitle bawah tengah, kartu debat di tengah.
- **16:9**: wordmark di kiri atas. Hook maksimal 2 baris, rata kiri di sepertiga kiri atas atau tengah atas; pilih satu dan konsisten sepanjang episode. Tipografi uraian menempati sepertiga kiri dan subjek plat di kanan, jadi minta itu sejak prompt ("main subject on the right third of the frame"). Subtitle bawah tengah dengan lebar 62%, jangan melebar sampai tepi layar. Kartu debat di tengah, lebar maksimal 560 px.
- **1:1**: mengikuti 9:16, dengan jarak subtitle dari tepi bawah diperkecil karena ruang vertikal lebih sempit. Perhatian potongan persegi: plat potret yang dipotong menjadi persegi menaikkan subjek ke zona hook, dan wajah tokoh bisa tertutup teks hook. Perbaikannya bukan mengecilkan tokoh, melainkan menurunkan jendela plat pada adegan itu dengan `object-position` per elemen plat (misalnya `50% 30%` pada plat sungai episode contoh), bukan global, agar adegan lain yang komposisinya sudah pas tidak ikut bergeser. QC bingkai hook wajib memeriksa wajah subjek terlihat utuh.

Prinsip ganti format: semua posisi elemen dinyatakan relatif terhadap panggung (persen), jadi satu komposisi diganti formatnya cukup dengan mengganti ukuran panggung, tabel ukuran teks, dan kata komposisi pada prompt plat. Logika ketukan tidak ditulis ulang.

## Alur produksi

### 0. Pilihan produksi: genre, bahasa, dan format

Skill ini dimulai dari pilihan, bukan langsung produksi. Ada **tiga pilihan dan satu isian yang ditanyakan di awal, dalam satu kali tanya**: genre cerita, bahasa narasi, format video, dan nama kanal pemakai. Jangan langsung membuat video sebelum semuanya jelas. Bila pemakai sudah menyebut salah satunya, jangan tanyakan lagi yang itu; tanyakan hanya yang belum disebut.

**Menu genre.** Bila pemakai belum menyebut topik, tawarkan pilihan genre berikut dan minta ia memilih satu (atau menyebut topik bebasnya sendiri).

| Genre | Isi khas |
| --- | --- |
| Sejarah | Kerajaan, kekaisaran, kota hilang, harta karun, peristiwa besar |
| Dokumenter alam dan sains | Fenomena ekstrem, rekor bumi, cuaca, luar angkasa, penemuan |
| Legenda dan mitos | Cerita rakyat, makhluk legendaris, kutukan, tempat keramat |
| Biografi tokoh | Raja, penemu, pahlawan, penjahat legendaris |
| Hewan dan satwa liar | Kemampuan ekstrem, predator, hewan paling unik |
| Misteri tak terpecahkan | Kasus hilang, kode rahasia, tempat terlarang |
| Bencana terkenal | Letusan, gempa, kapal karam, kecelakaan bersejarah |
| Perang dan kepahlawanan | Pertempuran, strategi gila, pengorbanan |
| Budaya dan tradisi unik | Suku terpencil, ritual, festival ekstrem |
| Teknologi dan penemuan | Mesin pertama, eksperimen nekat, yang mengubah dunia |

**Pembuat judul.** Begitu genre dipilih, buat **10 pilihan judul** untuk genre itu, ditulis dalam bahasa narasi yang dipilih, lalu minta pemakai memilih satu. Bila pemakai berkata "pilihkan", ambil judul terkuat menurut aturan ini:
- Judul lahir dari klaim paling ekstrem yang BISA diverifikasi faktanya di langkah riset. Judul yang faktanya tidak terbukti wajib dibuang, semenarik apa pun bunyinya.
- Celah penasaran: judul menjanjikan kejutan tanpa membocorkan putaran akhirnya.
- Panjang 6 sampai 12 kata, bahasa percakapan, tanpa huruf kapital semua.
- Angka hanya bila nyata (tahun, ukuran, jumlah), karena angka nyata menaikkan kepercayaan.
- Tandai 3 judul rekomendasi terkuat dengan alasan satu baris tiap judul.

Contoh pola untuk genre Dokumenter alam dan sains (pola judulnya yang ditiru, faktanya tetap wajib diverifikasi per topik):
- "Katak Ini Membeku Jadi Es, Lalu Hidup Lagi di Musim Semi"
- "Sungai Ini Mendidih dan Membunuh Apa Pun yang Masuk"
- "Pohon Ini Sudah Hidup 5.000 Tahun dan Masih Tumbuh"
- "Di Tempat Ini, Hujan Tidak Turun Selama Ratusan Tahun"
- "Hewan Ini Tidak Bisa Mati Karena Tua"

**Menu bahasa narasi.** Pemakai memilih satu dari tiga bahasa. Bahasa ini menentukan bahasa judul, naskah, Style Instructions, dan subtitle sekaligus.

| Bahasa | Untuk | Catatan |
| --- | --- | --- |
| Indonesia | Penonton Indonesia | Ejaan angka: "seribu lima ratus delapan" |
| Inggris (English) | Penonton internasional | Ejaan angka: "one thousand five hundred eight" |
| Melayu (Malaysia) | Penonton Malaysia | Bahasa Melayu baku Malaysia, bukan Indonesia; ejaan angka memakai "lapan": "seribu lima ratus lapan" |

Setiap bahasa punya blok Style Instructions bakunya sendiri di langkah 2. Jangan menerjemahkan blok Indonesia kata per kata untuk bahasa lain; pakai blok baku bahasa itu, karena arahan logat dan sebutannya berbeda.

**Menu format.** Pemakai memilih satu format sebelum produksi dimulai: **9:16** (Reels, Shorts, TikTok), **16:9** (YouTube panjang, Facebook lanskap), atau **1:1** (feed Instagram/Facebook). Acuan ukuran panggung dan tata letaknya ada di bagian Format dan tata letak. Bila pemakai menyebut platform tujuannya, format yang cocok boleh langsung dipakai dan cukup dikonfirmasi, tidak perlu ditanyakan ulang.

**Isian nama kanal (merek di video).** Wordmark di pojok video, merek di kartu debat, dan kartu penutup memakai **nama kanal atau seri milik pemakai sendiri**, yang ditanyakan di awal dan diperlakukan sebagai variabel `[NAMA KANAL]` di seluruh komposisi. DILARANG memakai nama kanal dari contoh mana pun: "Nusantara Untold" yang muncul di contoh skill ini adalah nama kanal episode contohnya, bukan bawaan skill dan bukan untuk ditiru. Bila pemakai belum punya nama kanal, minta ia menentukannya sekarang; video tidak boleh terbit dengan merek kanal orang lain.

**Lewati yang sudah jelas.** Bila pemakai datang dengan topik, bahasa, format, atau nama kanal yang sudah disebut, jangan tawarkan menu untuk yang sudah jelas itu. Nilai bawaan bila pemakai tidak menjawab: bahasa Indonesia dan format 9:16. Genre atau topik tidak punya nilai bawaan; wajib dipilih atau disebut pemakai. Nama kanal juga tidak punya nilai bawaan; wajib dari pemakai.

Setelah judul dipilih, alur berlanjut seperti biasa: riset memverifikasi judul itu (bila tidak terbukti, kembali ke daftar judul dan pilih cadangan), naskah ditulis dalam bahasa terpilih, dan paket narasi `narasi.md` dihasilkan agar pemakai bisa memasukkan narasinya secara manual di Google AI Studio.

### 1. Riset dan naskah
- Verifikasi fakta dari minimal dua sumber yang bisa dicek (jurnal, ensiklopedia, media tepercaya). Klaim dari satu sumber lokal yang lemah jangan dipakai.
- Struktur viral terkunci: klaim paling ekstrem di 3 detik pertama tanpa pembuka, tangga rasa penasaran, putaran di akhir, tutup pertanyaan debat yang memancing komentar.
- Naskah dipecah per kalimat; satu kalimat adalah satu unit narasi dan satu unit subtitle. Frasa angka tahun dipecah menjadi kalimat pendek tersendiri.
- Durasi mengikuti seri: 60 detik (60 dtk, ±105 kata), 52 detik (±95 kata), 35 sampai 45 detik (±80 kata).

### 2. Paket narasi (naskah + gaya, siap tempel ke AI Studio)

Skill ini tidak berhenti di naskah. Setiap episode WAJIB menghasilkan satu berkas paket narasi `narasi.md` yang siap ditempel ke Google AI Studio (Gemini Speech) atau alat TTS sejenis, tanpa penyuntingan tambahan. Isinya dua bagian:

**A. Style Instructions induk.** Satu blok teks yang ditempel apa adanya ke kolom Style instructions di AI Studio dan berlaku untuk semua segmen episode itu. Blok baku tersedia dalam tiga bahasa; pakai yang sesuai bahasa narasi terpilih di Langkah 0 dan sesuaikan nama suara di baris pertamanya.

Blok Indonesia:

```
Kamu adalah narator dokumenter berbahasa Indonesia dengan suara Charon.
Bacakan teks dengan logat Indonesia yang penuh dan jelas, tanpa aksen atau lilt Inggris sama sekali.
Suara tegas, jernih, dan penuh tenaga dari awal sampai akhir. DILARANG berbisik, mendesah, atau melemah di bagian mana pun.
Tempo sedang cenderung cepat, tanpa jeda mati. Beri tekanan pada kata yang ditulis HURUF BESAR.
Alur emosi mengikuti struktur cerita: kalimat pertama dihantam penuh tenaga, ketegangan naik bertahap, klimaks di puncak paling keras, dan pertanyaan penutup disampaikan hangat mengundang jawaban.
Baca semua angka dan tahun persis seperti tertulis, karena sudah dieja dengan kata.
Ucapkan nama asing dan nama tempat dengan pelafalan Indonesia yang wajar.
```

Blok Inggris (English):

```
You are an English-language documentary narrator with the voice Charon.
Read the text in clear, natural documentary English with confident delivery.
Keep your voice strong, clear, and full of energy from start to finish. NEVER whisper, sigh, or fade out anywhere.
Use a medium-fast pace with no dead air. Stress the words written in CAPITAL LETTERS.
Follow the emotional arc of the story: hit the first sentence with full power, build tension step by step, peak at the climax, and deliver the closing question warmly, inviting an answer.
Read all numbers and years exactly as written, because they are spelled out in words.
Pronounce foreign names and place names naturally for an English-speaking audience.
```

Blok Melayu (Malaysia):

```
Anda ialah pencerita dokumentari berbahasa Melayu dengan suara Charon.
Bacakan teks dalam Bahasa Melayu baku Malaysia yang jelas dan penuh, tanpa logat Indonesia dan tanpa aksen Inggeris.
Suara tegas, jelas, dan bertenaga dari awal hingga akhir. DILARANG berbisik, mendesah, atau melemah di mana-mana bahagian.
Tempo sederhana cenderung pantas, tanpa jeda mati. Beri tekanan pada perkataan yang ditulis dengan HURUF BESAR.
Ikut alur emosi cerita: ayat pertama dihentak dengan penuh tenaga, ketegangan naik berperingkat, klimaks paling kuat, dan soalan penutup disampaikan dengan mesra untuk mengundang jawapan.
Baca semua nombor dan tahun tepat seperti tertulis, kerana sudah dieja dengan perkataan.
Sebut nama asing dan nama tempat dengan sebutan Melayu yang wajar.
```

Aturan blok induk:
- Larangan berbisik ditulis eksplisit. Pelajaran produksi nyata: arahan seperti "nyaris berbisik" pernah membuat keluaran benar-benar berbisik dan harus digenerate ulang.
- Satu blok induk untuk seluruh episode agar warna suara konsisten. Perubahan emosi per segmen ditulis sebagai catatan gaya per segmen (bagian B), bukan dengan mengganti blok induk.

**B. Segmen narasi.** Daftar segmen, satu segmen = satu kalimat = satu kali generate di AI Studio. Tiap segmen memuat nomor, teks baca persis, dan catatan gaya segmen itu (misalnya: "hantam, tekan kata RAKIT", "naik, makin penasaran", "puncak, paling keras", "hangat, ajak menjawab"). Aturan teks segmen:
- Teks segmen adalah SATU-SATUNYA sumber kebenaran: teks subtitle menyalin persis dari sini.
- Semua angka, tahun, dan jumlah DIEJA dengan kata ("seribu lima ratus delapan", bukan "1508"), karena TTS keliru membaca angka mentah.
- Kata yang ditekan ditulis HURUF BESAR di dalam teks segmen, dan blok induk memerintahkan penekanan itu.
- Unduh hasil tiap segmen sebagai WAV bernama berurutan (seg01.wav, seg02.wav, dan seterusnya), lalu sambung dengan jeda tetap 0,28 detik antar segmen.

**C. QC suara.** Setelah semua segmen jadi: cek spektrum wajib (pita rendah lebih dari 10 dB di bawah rata-rata keseluruhan, atau rata-rata di bawah −20 dB, berarti segmen itu DITOLAK dan digenerate ulang; jangan ditambal EQ). Dengarkan ujung tiap segmen untuk memastikan tidak ada kata terpotong. Catat batas waktu tiap segmen (detik mulai dan selesai), karena semua ketukan visual komposisi diturunkan dari batas ini.

Untuk demo atau contoh, TTS lokal boleh menggantikan paket ini, tapi WAJIB dinyatakan terbuka ke user bahwa itu bukan suara produksi.

### 3. Generate aset (urutan wajib)
1. **Aset karakter**: tokoh utama satu badan penuh, latar polos satu warna gelap kontras, gaya "flat cinematic storybook illustration", komposisi vertikal. Ini acuan konsistensi.
2. **Plat adegan**: satu plat per segmen adegan (biasanya 2 sampai 4 plat per episode), vertikal 9:16, "no text". Plat boleh memuat tokohnya langsung di dalam adegan (paling aman untuk konsistensi dan paling sinematik).
3. **Potongan tokoh (opsional)**: potong aset karakter dengan U²-Net bila tokoh perlu tampil di atas plat lain (mis. adegan uraian nama). PERINGATAN tokoh ganda: jangan tampilkan potongan di atas plat yang sudah memuat tokoh yang sama; pilih salah satu.

Pola prompt plat (Bahasa Inggris memberi hasil terbaik):

```
Flat cinematic storybook illustration, [kata komposisi format dari tabel Format] composition:
[adegan konkret: siapa, di mana, sedang apa], [cahaya/waktu: dusk, blue hour],
[suasana], rich detailed painterly illustration in the style of a premium
animated history documentary, no text.
```

Pola prompt karakter: deskripsi tokoh lengkap (pakaian + warna + aksesori + ciri) + "standing tall facing forward, full body, alone centered on a plain solid dark [warna] background, dramatic warm rim lighting".

### 4. Komposisi (satu file index.html)
Lapisan dari bawah ke atas:
1. **Plat** `<img>` memenuhi panggung (ukuran per format, lihat tabel Format), `object-fit: cover`.
2. **Scrim** atas dan bawah (gradasi gelap transparan) agar teks selalu terbaca di atas plat terang.
3. **Kanvas partikel** deterministik (kunang-kunang, debu, percik) sebagai fungsi murni dari t.
4. **Peredup** untuk adegan tipografi (opacity mengikuti jendela adegannya).
5. **Potongan tokoh** (bila dipakai) dengan bayangan tanah elips radial.
6. **Lapisan teks**: wordmark (teksnya selalu `[NAMA KANAL]` dari Langkah 0), chip fakta, hook, tipografi uraian, kartu debat, subtitle.

Gerak kamera plat memakai **tabel kunci** per plat: daftar `{t, s, x, y}` (waktu, skala, geser), diinterpolasi halus (smoothstep) di `renderFrame(t)`. `transform-origin` per plat diarahkan ke subjeknya (mis. `50% 64%` untuk tokoh di tengah bawah). Push-in lambat 1,04 ke 1,17 selama satu segmen terasa sinematik; perpindahan plat memakai silang pudar 0,8 detik. Filter CSS pada plat per bingkai DILARANG (lambat dan tidak perlu); perlakuan gambar dibakar ke berkas asetnya sejak awal.

Sistem teks:
- **Hook**: tiga baris, muncul banting satu per satu (skala 0,3 ke 1, back.out) pada 0,12 / 0,46 / 0,84 detik, hilang di akhir kalimat pertama. Satu baris boleh berupa bilah warna aksen.
- **Chip fakta**: pil gelap tepi aksen, lebar mengikuti teks, muncul tepat pada ketukan faktanya, maksimal 4 per episode.
- **Tipografi uraian**: untuk memecah istilah/nama (mis. kata asal + arti, tampil bergantian), huruf Montserrat 900 besar, arti berhuruf kapital berjarak, diakhiri pil kesimpulan.
- **Subtitle karaoke**: teks dari NASKAH, waktu dari batas kalimat yang dibagi per kata berbobot panjang kata. Kata yang sedang diucapkan berwarna aksen; kata yang belum diucapkan disembunyikan (opacity 0) agar mata mengikuti suara. Kotak gelap di bawah, selalu di dalam panggung.
- **Kartu debat**: muncul di kalimat terakhir, pertanyaan debat + ajakan komentar + merek seri. Tidak ditimpa elemen lain.

Semua ketukan (hook, chip, uraian, kartu) diturunkan dari batas kalimat narasi, bukan ditebak.

### 5. Tangkap dan rakit
- Sajikan folder proyek lewat HTTP lokal, tangkap dengan Puppeteer: untuk tiap bingkai panggil `renderFrame(t)`, tunggu 1x requestAnimationFrame, simpan JPG kualitas 88 pada ukuran panggung formatnya. Skrip tangkap WAJIB bisa dilanjutkan (bingkai yang sudah ada dilewati).
- Plat foto/ilustrasi membuat tangkapan ±4x lebih lambat dari komposisi vektor (acuan: 1.590 bingkai ±200 detik). Itu normal, bukan macet.
- Rakit: naikkan ke ukuran keluaran formatnya (1080x1920, 1920x1080, atau 1080x1080; lanczos + unsharp ringan), H.264. CRF 19 pada plat kaya detail menghasilkan berkas sangat besar (acuan 73 MB per 53 detik); pakai CRF 23 (acuan 36,7 MB) kecuali ada alasan khusus.
- Audio: loudnorm dua tahap ke −14 LUFS, TP ≤ −1,5 dBTP. Tahap 1 ukur, tahap 2 terapkan linear dengan nilai terukur, lalu pangkas −0,3 dB. Verifikasi hasil akhir dengan pengukuran ulang.

### 6. QC dan bersih-bersih
- Ambil bingkai diam di setiap ketukan (hook, tiap chip, uraian, klimaks, debat) dan PERIKSA dengan mata: tokoh sesuai cerita, tidak ada tokoh ganda, setiap teks muat panelnya, merek benar, subtitle terbaca.
- Setelah MP4 final terverifikasi, HAPUS folder `frames/` episode itu (bisa dibuat ulang dari kodenya kapan pun).

## Batasan jujur

- Platnya diam: gerak berasal dari kamera, silang pudar, partikel, dan tipografi. Untuk adegan yang menuntut gerak tokoh sungguhan (berjalan, bertarung), jalur ini kalah dari video AI; pilih topik dan adegan yang kuat secara komposisi.
- Konsistensi wajah tokoh antar plat bergantung pada kedisiplinan prompt; plat yang memuat tokohnya langsung di dalam adegan memberi hasil paling aman.
- Jangan janjikan fotorealisme. Kelasnya adalah ilustrasi dokumenter premium.

## Contoh acuan

Folder `contoh/` di repo skill ini berisi satu episode utuh yang lolos penilaian user (Sultan Indragiri, seri Nusantara Untold): komposisi, skrip tangkap, aset plat, dan berkas subtitle. `pratinjau.mp4` adalah hasil akhirnya pada kualitas pratinjau.
