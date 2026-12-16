---
slug: play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview
title: "Putar FLAC dari Dropbox atau NAS di Ponsel Tanpa Mengunduh — dengan RcloneView Mobile"
authors:
  - alex
description: "Putar FLAC dari Dropbox atau NAS di ponsel tanpa mengunduh: RcloneView Mobile melakukan streaming musik langsung dari cloud, dengan kontrol di layar kunci."
keywords:
  - putar FLAC dari Dropbox atau NAS di ponsel tanpa mengunduh
  - streaming FLAC dari Dropbox di iPhone
  - streaming FLAC dari NAS di Android
  - pemutar musik cloud FLAC
  - putar musik dari WebDAV di ponsel
  - aplikasi streaming musik Synology NAS
  - RcloneView Mobile streaming
  - putar musik lossless dari penyimpanan cloud
  - aplikasi pemutar musik Dropbox
tags:
  - RcloneView
  - mobile
  - dropbox
  - nas
  - webdav
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Putar FLAC dari Dropbox atau NAS di Ponsel Tanpa Mengunduh — dengan RcloneView Mobile

:::tip[Jawaban singkat]

- RcloneView Mobile memutar FLAC, MP3, M4A, AAC, OGG, Opus, dan WAV langsung dari Dropbox atau NAS Anda (melalui WebDAV) dengan **Streaming** (PLUS). Tidak ada yang disimpan di ponsel, dan pemutaran terus berjalan di layar kunci.
- Empat langkah: aktifkan PLUS, tambahkan Dropbox atau NAS, buka folder musik, ketuk sebuah lagu. Siapkan login Dropbox Anda atau alamat, pengguna, dan kata sandi NAS.
- Menambahkan cloud dan menjelajahinya gratis. Streaming adalah PLUS: pembelian dalam aplikasi di iPhone; di Android, kunci lisensi atau impor QR dari RcloneView Desktop.

:::

CD hasil rip Anda tersimpan sebagai file FLAC di Dropbox atau di Synology di rumah, beberapa ratus gigabyte yang tidak akan pernah muat di ponsel. Anda ingin memilih album di kereta dan memutarnya, tanpa mengunduh setiap file terlebih dahulu lalu menghapusnya untuk mendapatkan kembali ruang.

<!-- truncate -->

## Sebelum mulai

- iPhone dengan iOS 15.0 atau lebih baru, atau ponsel Android dengan Android 7.0 atau lebih baru.
- **RcloneView: Photo Backup** (nama RcloneView Mobile di toko aplikasi) dari Google Play atau App Store.
- Lisensi PLUS: Streaming (PLUS) memerlukannya, dan aplikasi tidak memiliki uji coba dalam aplikasi.
- Untuk Dropbox: login Dropbox Anda.
- Untuk NAS: alamat WebDAV, pengguna, dan kata sandi. Di Synology, itu adalah paket WebDAV Server; port HTTPS default-nya 5006 ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), per Desember 2026).
- Musik Anda dalam folder per artis atau album. Aplikasi tidak memiliki pencarian di dalam cloud, jadi Anda akan menelusuri hingga ke album.

## Siapkan

### Langkah 1 — Aktifkan PLUS

1. Buka **Settings** di aplikasi dan masuk ke License Management.
2. Di iPhone, beli "Plus Yearly" atau "Plus Lifetime" di aplikasi. Di Android, gunakan **Register license** dengan email Anda dan kunci 16 karakter, atau **Import QR from desktop** jika RcloneView Desktop di komputer Anda sudah memiliki PLUS.

Sekarang Anda melihat lisensi Anda di area akun **Settings**, bukan "Using RcloneView for free".

### Langkah 2 — Tambahkan Dropbox atau NAS Anda

1. Di layar orientasi ketuk **Add manually**, atau buka pemilih **Add a cloud** dari tab **Home** nanti.
2. Untuk Dropbox, pilih dari daftar atau ketik `Dropbox` di kotak pencarian, lalu masuk. Login terbuka di browser di dalam aplikasi.
3. Untuk NAS, pilih **WebDAV** di bawah "Frequently used". Masukkan **Remote name** seperti `Home NAS`, **Url** (misalnya `https://192.168.1.20:5006`, alamat NAS Anda dan port WebDAV), **User**, dan **Pass**, lalu ketuk **Save and verify** ([rclone WebDAV](https://rclone.org/webdav/)).

Sekarang Anda melihat remote baru di bawah "My clouds" pada tab **Home**.

Sudah menggunakan Dropbox atau NAS di RcloneView Desktop? Pilih **Import** sebagai gantinya: di komputer klik **Send to Mobile**, lalu di aplikasi ketuk **Start QR Scan** dan masukkan PIN 6 digit. QR kedaluwarsa setelah 60 detik, dan lisensi PLUS desktop ikut terbawa.

### Langkah 3 — Buka folder musik Anda

1. Di tab **Home**, ketuk remote tersebut.
2. Ketuk hingga ke folder album, misalnya `Music` › `Artist` › `Album`. Beralih antara daftar dan kisi, dan urutkan berdasarkan **Name** untuk menjaga urutan lagu.

Sekarang Anda melihat file `.flac` album beserta ukurannya.

<img src="/support/images/en/captures/ios/file-browser-nas-root-ios-dark-01.png" alt="Penjelajah file RcloneView Mobile di root remote NAS WebDAV bernama Home NAS WebDAV, menampilkan lima folder: Documents, Encrypted, Music, Photos, dan Videos" class="img-phone img-center" />

Remote di tangkapan layar adalah server WebDAV demo bernama Home NAS WebDAV; daftar Anda menampilkan folder NAS atau Dropbox Anda sendiri.

### Langkah 4 — Ketuk lagu dan putar

1. Ketuk file FLAC pertama. Pemutaran dimulai sementara rclone mengambil file dari cloud; tidak ada yang ditulis ke penyimpanan ponsel Anda.
2. Gunakan **Next track**, **Shuffle**, atau **Repeat** (semua atau satu) untuk memutar sisa folder.
3. Kunci ponsel. Audio terus diputar, dan kontrol layar kunci / Now Playing dapat menjeda dan melewati lagu.

Sekarang Anda mendengar album dan melihat lagu di layar kunci.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Atur streaming untuk data seluler

1. Buka **Settings** dan gulir ke **Streaming**.
2. Aktifkan **Play only on Wi-Fi** jika album FLAC lewat data seluler akan menghabiskan paket Anda. Jika dibiarkan mati, aplikasi akan menampilkan peringatan data seluler sebagai gantinya.
3. Biarkan **Auto-play next item** menyala agar folder diputar sampai habis.
4. **Clear resume history** menghapus posisi pemutaran yang tersimpan.

Sekarang Anda melihat tiga opsi Streaming dengan pilihan Anda.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Layar Settings RcloneView Mobile dengan PLUS Lifetime License di area akun, Appearance, Language, Clear cache 0 B, Download location Files app > RcloneView, dan bagian Streaming dengan Play only on Wi-Fi mati, Auto-play next item menyala, dan Clear resume history" class="img-phone img-center" />

File FLAC lebih besar daripada MP3, jadi album lossless menggunakan lebih banyak data per menit. NAS yang dijangkau melalui alamat rumah seperti `192.168.1.20` hanya dapat melakukan streaming di Wi-Fi rumah Anda.

## Periksa apakah berhasil

1. Putar satu lagu sampai selesai, lalu lompat ke lagu berikutnya dengan **Next track**.
2. Kunci ponsel dan jeda dari layar kunci, lalu lanjutkan.
3. Putar album kedua dari folder lain untuk memastikan seluruh perpustakaan dapat dijangkau.

## iPhone dan Android

| | iPhone | Android |
|---|---|---|
| Mendapatkan PLUS | Pembelian dalam aplikasi, kunci lisensi, atau impor QR | Kunci lisensi, atau impor QR dari RcloneView Desktop (tanpa pembelian dalam aplikasi) |
| Audio di latar belakang | Terus diputar dengan kontrol layar kunci | Terus diputar dengan kontrol layar kunci |
| Tempat **Download** menyimpan file | Files app > RcloneView | Download/RcloneView |

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| "Streaming is a PLUS feature" | Tidak ada lisensi PLUS di ponsel ini | Aktifkan PLUS (Langkah 1), atau gunakan **Download and open** |
| "This format isn't supported" | Codec file tidak didukung pemutar | Ketuk **Download and open in another app** |
| NAS tidak terbuka saat di luar rumah | **Url** WebDAV adalah alamat jaringan rumah | Putar dari NAS di Wi-Fi rumah, atau simpan album perjalanan di Dropbox |
| Dropbox meminta Anda login lagi | Login telah kedaluwarsa | Ketuk **Re-authenticate** pada remote |
| Tidak ada yang diputar dengan data seluler | **Play only on Wi-Fi** menyala | Matikan di **Settings** › **Streaming** |

## FAQ

**Bisakah saya mendengarkan secara offline di pesawat?** Streaming tidak menyimpan file dalam cache untuk penggunaan offline. Sebelum berangkat, buka menu ⋯ setiap file dan ketuk **Download**, yang menyimpan salinan ke ponsel (Gratis).

**Apakah aplikasi membaca file saya dari server Bdrive?** Tidak. Aplikasi berkomunikasi langsung dengan Dropbox atau NAS Anda; tidak ada server perantara dan tidak ada akun.

**Bisakah saya melakukan streaming video dari NAS yang sama?** Ya. Streaming (PLUS) juga memutar MP4, MKV, MOV, dan format video lainnya, serta menampilkan foto tanpa mengunduhnya.

## Apa yang gratis dan apa yang perlu PLUS

- Menambahkan Dropbox atau NAS, dan impor QR dari desktop: Gratis.
- Menjelajahi folder, **Download**, tab **Transfers**: Gratis.
- Streaming musik, video, dan foto: PLUS.

iPhone: beli PLUS sebagai pembelian dalam aplikasi. Android: aktifkan dengan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah album bisa diputar, aplikasi yang sama dapat mencadangkan rol kamera Anda ke NAS dengan Media Backup (PLUS): [Cadangkan Foto Android ke Synology NAS Secara Otomatis](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview).

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [rclone WebDAV](https://rclone.org/webdav/) · [rclone Dropbox](https://rclone.org/dropbox/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Panduan Terkait:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Cadangkan Foto Android ke Synology NAS Secara Otomatis (Tanpa Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [rclone Mount untuk Plex dan Jellyfin Tanpa Tersendat: Mount Media Streaming](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
