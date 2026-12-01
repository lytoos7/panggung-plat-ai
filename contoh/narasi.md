# Paket Narasi — Sultan Indragiri (Nusantara Untold)

Berkas ini adalah paket narasi siap tempel untuk episode contoh. Tempel Style Instructions induk ke kolom Style instructions di Google AI Studio (Gemini Speech, suara Charon), lalu generate satu per satu segmen di bawahnya dengan blok yang sama. Unduh tiap segmen sebagai WAV berurutan (seg01.wav, seg02.wav, ...) dan sambung dengan jeda 0,28 detik.

## Style Instructions induk

```
Kamu adalah narator dokumenter sejarah berbahasa Indonesia dengan suara Charon.
Bacakan teks dengan logat Indonesia yang penuh dan jelas, tanpa aksen atau lilt Inggris sama sekali.
Suara tegas, jernih, dan penuh tenaga dari awal sampai akhir. DILARANG berbisik, mendesah, atau melemah di bagian mana pun.
Tempo sedang cenderung cepat, tanpa jeda mati. Beri tekanan pada kata yang ditulis HURUF BESAR.
Alur emosi mengikuti struktur cerita: kalimat pertama dihantam penuh tenaga, ketegangan naik bertahap, klimaks di puncak paling keras, dan pertanyaan penutup disampaikan hangat mengundang jawaban.
Baca semua angka dan tahun persis seperti tertulis, karena sudah dieja dengan kata.
Ucapkan nama asing dan nama tempat dengan pelafalan Indonesia yang wajar.
```

## Segmen

| Segmen | Teks baca | Catatan gaya |
| --- | --- | --- |
| S01 | Nama Indragiri Hilir menyimpan kisah sultan yang dijemput dengan RAKIT. | Hantam penuh tenaga, tekan RAKIT |
| S02 | Dulu, tanah ini adalah Kerajaan KERITANG, pecahan SRIWIJAYA. | Mantap, membuka latar |
| S03 | Tahun seribu lima ratus delapan, Datuk Patih menjemput NARA SINGA KEDUA dari Melaka. | Naik, rasa penasaran |
| S04 | Ia dijemput pulang dengan RAKIT KULIM menyusuri Sungai Indragiri. | Mengalir, tekan RAKIT KULIM |
| S05 | Ia lalu mendirikan KESULTANAN INDRAGIRI, bergelar Sultan Alauddin Iskandar Syah. | Tegas, berwibawa |
| S06 | Ibu kota dipindah ke PEKAN TUA, dan berdirilah ISTANA MAHLIGAI di tepi sungai. | Bangga, beri bobot pada ISTANA MAHLIGAI |
| S07 | Dialah sultan PERTAMA yang menetap dan memerintah dari tanah Indragiri. | Penegasan, tekan PERTAMA |
| S08 | Nama Indragiri dari Sanskerta: INDRA dan GIRI, gunung Dewa Indra. | Jelas per kata, seperti menguraikan |
| S09 | Wilayah HILIR sungai inilah yang kini bernama Indragiri Hilir. | Menyimpulkan, mantap |
| S10 | Menurutmu, kisah Rakit Kulim pantas jadi MONUMEN di Tembilahan tidak? Tulis di komentar! | Hangat mengundang, nada naik di akhir pertanyaan |

Catatan: video contoh di repo ini memakai TTS lokal untuk keperluan demo. Untuk produksi, pakai paket ini di AI Studio dan jalankan QC suara sesuai SKILL.md (cek spektrum, cek ujung segmen, catat batas waktu tiap segmen).
