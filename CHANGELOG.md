# Catatan Perubahan

## v1.0.0 (1 Desember 2026)

Rilis publik pertama.

- Metode inti: plat ilustrasi hasil generate AI digerakkan kamera virtual di dalam satu komposisi HTML deterministik `renderFrame(t)`, ditangkap bingkai demi bingkai dengan Puppeteer (JPG q88, bisa dilanjutkan), dirakit dengan FFmpeg, audio dinormalisasi ke −14 LUFS / TP −1,5 dBTP.
- Tiga format resmi, masing-masing terbukti dengan video pratinjau: 9:16 (1080x1920), 16:9 (1920x1080), dan 1:1 (1080x1080).
- Langkah 0, pilihan produksi yang ditanyakan di awal: menu 10 genre cerita atau topik bebas, pembuat 10 judul viral, pilihan bahasa narasi (Indonesia, Inggris, Melayu Malaysia) dengan blok Style Instructions baku per bahasa, pilihan format, dan isian nama kanal sebagai variabel merek `[NAMA KANAL]`.
- Paket narasi `narasi.md` siap tempel ke Google AI Studio: Style Instructions induk plus segmen per kalimat dengan catatan gaya, semua angka dieja dengan kata, kata tekanan berhuruf besar, dan QC spektrum suara.
- Aturan keras dari kegagalan nyata: visual tidak pernah digambar vektor dengan kode, tokoh selalu dari isi cerita (tanpa presenter generik), proporsi dewasa (gaya chibi dilarang), teks wajib muat panelnya, merek mengikuti kanal tayang.
- Contoh utuh: episode Sultan Indragiri dalam tiga format, lengkap dengan komposisi, skrip tangkap, aset, fon, subtitle, dan paket narasinya.
