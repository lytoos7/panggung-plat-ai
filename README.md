# Panggung Plat AI

Skill untuk membuat video cerita kelas dokumenter dari **plat ilustrasi hasil generate AI** yang dihidupkan kamera virtual, tanpa model video AI berbayar dan tanpa menggambar vektor dengan kode.

## Tiga format resmi

| Format | Panggung | Keluaran | Untuk |
| --- | --- | --- | --- |
| 9:16 | 540x960 | 1080x1920 | Reels, Shorts, TikTok |
| 16:9 | 960x540 | 1920x1080 | YouTube panjang, Facebook lanskap |
| 1:1 | 720x720 | 1080x1080 | Feed Instagram/Facebook |

Yang berubah antar format hanya ukuran panggung, kata komposisi pada prompt plat, dan tata letak teks (tabel lengkap ada di SKILL.md). Resep kamera, ketukan visual, dan audionya sama.

![Pratinjau hasil](pratinjau.mp4)

## Idenya

Hasil video AI yang terlihat mahal hampir tidak pernah digambar dengan kode. Visualnya berasal dari ilustrasi yang digenerate AI, lalu keahlian pembuatnya ada pada penyusunan: gerak kamera di atas plat, lapisan tipografi yang disiplin, dan ketukan visual yang mengikuti narasi.

Skill ini membakukan metode itu menjadi alur yang bisa diulang:

1. Pilihan produksi, ditanyakan di awal dalam satu kali tanya: genre cerita (sejarah, dokumenter alam dan sains, legenda, biografi tokoh, hewan, misteri, bencana, perang, budaya, teknologi, atau topik bebas), bahasa narasi (Indonesia, Inggris, atau Melayu Malaysia), dan format (9:16, 16:9, atau 1:1). Setelah genre dipilih, skill membuatkan 10 pilihan judul viral dalam bahasa terpilih dan pemakai memilih satu.
2. Riset fakta terverifikasi dan naskah berstruktur viral (klaim ekstrem di 3 detik pertama, tangga penasaran, pertanyaan debat di akhir), lalu susun paket narasi `narasi.md`: Style Instructions induk siap tempel ke Google AI Studio plus segmen per kalimat dengan catatan gaya, angka dieja kata, dan kata tekanan berhuruf besar.
3. Generate aset: satu aset karakter sebagai acuan konsistensi, lalu plat adegan per segmen sesuai format yang dipilih. Tokoh selalu sesuai isi cerita, tidak ada presenter generik.
4. Potong tokoh dengan U²-Net bila perlu tampil di atas plat lain, dengan aturan anti tokoh ganda.
5. Susun satu komposisi HTML deterministik `renderFrame(t)`: plat digerakkan tabel kunci kamera, scrim keterbacaan, partikel deterministik, hook banting kata per kata, chip fakta yang lebarnya mengikuti teks, tipografi uraian istilah, subtitle karaoke (teks naskah, waktu narasi), dan kartu debat bermerek akun tayang.
6. Tangkap bingkai demi bingkai dengan Puppeteer (JPG q88, bisa dilanjutkan), rakit ke ukuran keluaran formatnya, normalisasi audio ke −14 LUFS / TP −1,5 dBTP, QC bingkai diam di setiap ketukan, lalu hapus folder frames.

Aturan kerasnya lahir dari kegagalan nyata: tokoh digambar tangan dengan kode vektor ditolak mentah-mentah oleh penonton pertama skill ini, tokoh 3D juga ditolak, dan teks yang meluber dari pilnya serta merek akun yang tertukar semuanya pernah terjadi. Semuanya kini tertulis sebagai larangan di SKILL.md.

## Isi repo

- `SKILL.md` — skill lengkapnya (format SKILL.md: salin folder ini ke direktori skills agen AI kamu, misalnya `~/.claude/skills/` atau folder custom skills, lalu agen akan memakainya saat kamu meminta video cerita vertikal).
- `contoh/` — satu episode utuh yang lolos penilaian: komposisi `index.html`, skrip tangkap `capture.cjs`, aset plat dan potongan tokoh, fon, `subtitles.json`, dan `narasi.md` (paket narasi siap tempel AI Studio untuk episode itu). Merek "Nusantara Untold" di dalam contoh adalah nama kanal episode contohnya; di videomu, wordmark dan kartu debat selalu memakai nama kanalmu sendiri, yang ditanyakan skill di awal sebagai variabel `[NAMA KANAL]`.
- `pratinjau.mp4` — hasil akhir episode contoh pada kualitas pratinjau (720x1280). Versi produksinya dirender pada 1080x1920.
- `pratinjau-16x9.mp4` — episode yang sama dirender ulang dalam format 16:9 (pratinjau 1280x720, produksi 1920x1080), sebagai bukti format lanskap: plat digenerate ulang lanskap dengan subjek di kanan, tata letak mengikuti tabel format di SKILL.md.

Episode contoh: **Sultan Indragiri** untuk seri Nusantara Untold. Narasi pada contoh memakai TTS lokal untuk keperluan demo; produksi memakai suara final seri masing-masing sesuai aturan di SKILL.md.

## Menjalankan contoh

```bash
cd contoh
python3 -m http.server 8945   # sajikan komposisi
node capture.cjs              # tangkap 1.590 bingkai ke frames/
ffmpeg -framerate 30 -i frames/f%04d.jpg -i narasi.wav \
  -vf "scale=1080:1920:flags=lanczos" -c:v libx264 -crf 23 \   # skala disesuaikan format: 1080x1920, 1920x1080, atau 1080x1080
  -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac hasil.mp4
```

Kebutuhan: Node.js dengan Puppeteer + Chrome lokal, FFmpeg, dan fon pada folder `fonts/` (Montserrat dan Inter, lisensi OFL).

## Lisensi

MIT, lihat `LICENSE`. Aset ilustrasi pada `contoh/assets/` digenerate dengan AI untuk episode contoh ini dan ikut dilisensikan MIT sebagai bagian dari repo.
