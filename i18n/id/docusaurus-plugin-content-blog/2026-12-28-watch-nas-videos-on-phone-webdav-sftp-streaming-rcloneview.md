---
slug: watch-nas-videos-on-phone-webdav-sftp-streaming-rcloneview
title: "Tonton Video dari NAS di Ponsel Lewat WebDAV atau SFTP — Tanpa Mengunduh, Tanpa Server Media"
authors:
  - alex
description: "Tonton video dari NAS di ponsel lewat WebDAV atau SFTP dengan RcloneView Mobile: tambahkan NAS, buka folder, dan streaming MKV atau MP4 tanpa mengunduh."
keywords:
  - 'Tonton video dari NAS di ponsel lewat WebDAV atau SFTP'
  - 'streaming video NAS ke iPhone'
  - 'streaming video NAS ke Android'
  - 'pemutar video WebDAV untuk ponsel'
  - 'pemutar video SFTP iPhone Android'
  - 'putar MKV dari Synology NAS di ponsel'
  - 'streaming video NAS tanpa Plex'
  - 'aplikasi streaming WebDAV Synology'
  - 'streaming RcloneView Mobile'
tags:
  - RcloneView
  - mobile
  - nas
  - webdav
  - sftp
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Tonton Video dari NAS di Ponsel Lewat WebDAV atau SFTP — Tanpa Mengunduh, Tanpa Server Media

:::tip[Jawaban singkat]

- Aktifkan WebDAV atau SFTP di NAS, tambahkan ke RcloneView Mobile, buka foldernya, lalu ketuk video. **Streaming** (PLUS) memutarnya tanpa menyimpan file ke ponsel Anda.
- Empat langkah. Siapkan alamat, port, nama pengguna, dan kata sandi NAS. Tidak ada tambahan yang perlu dipasang di NAS selain layanan WebDAV atau SFTP miliknya sendiri.
- Menambahkan dan menjelajahi NAS gratis; memutar tanpa mengunduh memerlukan PLUS. Dapatkan aplikasinya dari [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) atau [App Store](https://apps.apple.com/app/id6773249753).

:::

Film dan video keluarga Anda ada di NAS, dan Plex atau Jellyfin menayangkannya ke TV. Namun beberapa file tidak pernah masuk ke pustaka: klip yang Anda salin semalam, rekaman drone, satu folder rekaman mentah. Anda ingin mengetuk salah satunya di ponsel dan langsung menontonnya, tanpa memindai pustaka atau menyalin 8 GB lebih dulu.

<!-- truncate -->

## Sebelum mulai

- iPhone dengan iOS 15.0 atau yang lebih baru, atau ponsel Android dengan Android 7.0 atau yang lebih baru.
- Lisensi untuk Streaming (PLUS). Tanpa lisensi, aplikasi menawarkan **Download and open** sebagai gantinya.
- Pengguna NAS yang bisa membaca folder video. Untuk menonton, akses hanya-baca sudah cukup.
- Sekitar sepuluh menit, sebagian besar di sisi NAS.

Ini adalah pemutar file, bukan klien Plex atau Jellyfin: aplikasi memutar file yang Anda ketuk dan tidak menampilkan poster atau daftar tontonan. Server media bisa tetap berjalan di sampingnya.

## WebDAV atau SFTP: pilih satu

Keduanya bisa, dan Anda hanya perlu satu. Port di bawah adalah default Synology, per Desember 2026.

| | WebDAV | SFTP |
|---|---|---|
| Cara mengaktifkan (Synology) | Pasang dan buka WebDAV Server, lalu **Settings** > **HTTP/HTTPS** > **Enable HTTPS** ([Synology](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server)) | **Control Panel** > **File Services** > **FTP** > **Enable SFTP service** ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp)) |
| Port default | 5006 (HTTPS), 5005 (HTTP) | 22 |
| Yang Anda masukkan | Alamat lengkap beserta port | Host, port, pengguna, kata sandi |
| Pilih ini jika | NAS memiliki nama host dengan sertifikat yang valid | Anda terhubung lewat alamat IP di rumah, atau tidak punya sertifikat |

SMB adalah pilihan ketiga jika layanan itulah yang sudah berjalan: di jalurnya, nama share ditulis lebih dulu ([rclone SMB](https://rclone.org/smb/)).

## Siapkan

### Langkah 1 — Aktifkan PLUS

1. Buka **Settings** dan ketuk kotak di bawah **Account**.
2. Di iPhone, pilih Plus Yearly atau Plus Lifetime sebagai pembelian dalam aplikasi. Di Android, masukkan kunci lisensi, atau gunakan impor QR dari RcloneView Desktop.

Sekarang Anda seharusnya melihat lencana **PLUS** di kotak itu.

### Langkah 2 — Tambahkan NAS

1. Di **Home**, buka pemilih **Add a cloud**. Di sana tercantum 68 cloud yang didukung aplikasi; ketik `WebDAV` atau `SFTP` di kotak pencarian.
2. Masukkan **Remote name** yang mudah Anda kenali, misalnya `My NAS`.
3. Untuk WebDAV, isi **Url** dengan `https://`, nama NAS, dan port, misalnya `https://nas.example.com:5006`, lalu **User** dan **Pass**.
4. Untuk SFTP, masukkan alamat NAS di kolom `host` milik rclone, misalnya `192.168.1.20`, lalu `user`, `port`, dan `pass` ([rclone SFTP](https://rclone.org/sftp/)).
5. Ketuk **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formulir Add WebDAV RcloneView Mobile yang diisi dengan Remote name My NAS, contoh Url, dan User demo, kolom Pass masih kosong, dengan tombol Save and verify di bagian bawah" class="img-phone img-center" />

Sekarang NAS seharusnya terlihat di **Home** di bawah "My clouds".

Jika NAS Anda sudah terdaftar di RcloneView Desktop, Anda tidak perlu mengetik. Klik **Send to Mobile** di sana, pindai QR dengan ponsel, dan masukkan PIN 6 digit sebelum kode kedaluwarsa setelah 60 detik.

### Langkah 3 — Ketuk videonya

1. Buka NAS dan masuk ke foldernya, misalnya `Videos`.
2. Ketuk sebuah file. MP4, MOV, M4V, MKV, AVI, WebM, TS, M2TS, WMV, FLV, dan 3GP didukung.

Sekarang Anda seharusnya melihat gambarnya, dengan folder dan ukuran file di bawahnya.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile memutar video drone Autumn bog from above.mkv dari folder Videos pada remote bernama Home NAS WebDAV, dengan bilah pencarian, kecepatan 1.0x, serta tombol Subtitles, Audio, kunci, dan layar penuh" class="img-phone img-center" />

Tangkapan layar ini memakai server demo. Kontrol di bawah gambar:

- **Speed**: tombol bertuliskan `1.0×`.
- **Subtitles**: gunakan file subtitle bersama video.
- **Audio**: ganti trek jika file memiliki lebih dari satu bahasa.
- **Lock controls** dan **Full screen**: dua tombol terakhir.

Tutup film di tengah jalan dan ketuk lagi nanti: aplikasi menawarkan "Resume from" beserta waktunya, atau "Start over".

### Langkah 4 — Tentukan apa yang terjadi dengan data seluler

1. Buka **Settings** dan gulir ke **Streaming**.
2. Nyalakan **Play only on Wi-Fi** untuk mencegah video memakai paket data Anda. Selama opsi ini mati, aplikasi bertanya sebelum memutar lewat data seluler.
3. Biarkan **Auto-play next item** menyala untuk serial, atau matikan agar berhenti setelah setiap file.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Settings RcloneView Mobile dengan bagian Streaming yang menampilkan Play only on Wi-Fi mati, Auto-play next item menyala, dan Clear resume history" class="img-phone img-center" />

Sekarang aturan pemutaran yang Anda inginkan sudah siap sebelum Anda meninggalkan rumah.

## Periksa apakah berhasil

1. Putar video selama satu menit, lalu seret bilah pencarian ke tengah. Pemutaran seharusnya berlanjut dari sana.
2. Keluar dari video dan buka lagi. "Resume from" seharusnya menampilkan waktu saat Anda berhenti.
3. Lihat **Download location** (**Files app > RcloneView** di iPhone, Download/RcloneView di Android). Film itu seharusnya tidak ada di sana: media yang di-streaming hanya tersimpan di memori.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Menonton di luar rumah

Alamat seperti `192.168.1.20` hanya ada di dalam jaringan rumah Anda. Untuk memutar dari tempat lain, NAS memerlukan alamat yang bisa dijangkau dari luar. [Panduan akses eksternal](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) Synology membahas nama host DDNS, penerusan port, dan pengaturan keamanan yang menyertainya. Untuk ini gunakan WebDAV melalui HTTPS atau SFTP, bukan HTTP biasa, dan masukkan nama host itu saat menambahkan NAS. Kecepatan unggah koneksi rumah Anda kemudian membatasi apa yang bisa diputar dengan lancar.

## iPhone dan Android

| | iPhone | Android |
|---|---|---|
| Mendapatkan PLUS | Pembelian dalam aplikasi | Kunci lisensi, atau impor QR dari RcloneView Desktop |
| Tempat **Download** menyimpan | Files app > RcloneView | Download/RcloneView |

Di keduanya, gambar berhenti saat Anda meninggalkan aplikasi dan audio tetap berjalan.

## Jika gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| **Save and verify** gagal pada WebDAV meski kata sandinya benar | Alamat `https://` berupa IP, atau sertifikatnya untuk nama lain; rclone memeriksa sertifikat sekaligus nama host ([dokumentasi rclone](https://rclone.org/docs/#no-check-certificate)) | Gunakan nama host pada sertifikat, atau tambahkan NAS lewat SFTP |
| "Streaming is a PLUS feature" | Tidak ada lisensi PLUS di ponsel ini | Aktifkan (Langkah 1), atau ketuk **Download and open** |
| "This format isn't supported" | Pemutar tidak bisa menangani codec itu | Ketuk **Download and open in another app** |
| Video diputar, tetapi tidak bisa melompat maju | Server tidak melaporkan ukuran file | Tambahkan NAS yang sama lewat protokol lainnya |
| Berfungsi di sofa, tetapi tidak di kereta | Alamat jaringan rumah, atau **Play only on Wi-Fi** menyala | Lihat "Menonton di luar rumah" dan Langkah 4 |

## FAQ

**Apakah video melewati server Anda?** Tidak. Ponsel terhubung langsung ke NAS Anda, tanpa server perantara dan tanpa akun.

**Bisakah saya menyimpan film untuk penerbangan?** Ya. Ketuk **Download** di bawah pemutar atau di menu file. Ini gratis dan memerlukan ruang di ponsel; streaming sendiri tidak menyimpan salinan offline.

## Apa yang gratis dan apa yang perlu PLUS

- Menambahkan NAS lewat WebDAV, SFTP, atau SMB: gratis.
- Menjelajah, **Download**, dan membuka file di aplikasi lain: gratis.
- Streaming video, musik, dan foto: PLUS.

Di iPhone, PLUS adalah pembelian dalam aplikasi. Di Android, aktifkan dengan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Remote NAS yang sama juga memutar musik Anda: [Putar FLAC dari Dropbox atau NAS di Ponsel](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview) membahas album dan kontrol layar kunci. Jika Anda memakai RcloneView Desktop, satu QR mengimpor semua remote-nya ke ponsel, dan satu lisensi PLUS mencakup kedua aplikasi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [Synology: WebDAV Server](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: Akses Eksternal](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) · [rclone: SFTP](https://rclone.org/sftp/)

---

**Panduan Terkait:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Putar FLAC dari Dropbox atau NAS di Ponsel](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)
- [Unggah foto dan file dari ponsel ke NAS atau bucket S3](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Mount rclone untuk Plex dan Jellyfin tanpa tersendat](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
