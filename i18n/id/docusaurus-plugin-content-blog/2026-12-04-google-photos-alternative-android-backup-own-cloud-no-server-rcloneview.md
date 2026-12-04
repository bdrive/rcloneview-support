---
slug: google-photos-alternative-android-backup-own-cloud-no-server-rcloneview
title: "Alternatif Google Photos tanpa server: cadangkan foto Android ke cloud milik Anda — Backblaze B2, OneDrive, atau NAS Anda"
authors:
  - alex
description: "Alternatif Google Photos tanpa server: RcloneView Mobile mencadangkan foto dan video Android secara otomatis ke Backblaze B2, OneDrive, atau NAS Synology Anda."
keywords:
  - alternatif Google Photos tanpa server
  - cadangkan foto Android ke cloud sendiri
  - pencadangan foto Android ke Backblaze B2
  - pencadangan foto Android ke NAS Synology
  - cadangkan foto Android ke OneDrive
  - pencadangan foto self-hosted tanpa Docker
  - aplikasi pencadangan foto otomatis Android
  - RcloneView Mobile Media Backup
  - periksa integritas cadangan foto
  - RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - android
  - backup
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Alternatif Google Photos tanpa server: cadangkan foto Android ke cloud milik Anda — Backblaze B2, OneDrive, atau NAS Anda

:::tip[Jawaban singkat]

- Pasang RcloneView Mobile, tambahkan Backblaze B2, OneDrive, atau NAS Anda, lalu aktifkan **Media Backup** (PLUS): foto dan video baru maupun yang sudah ada di ponsel diunggah ke folder pilihan Anda. Tidak ada yang perlu di-hosting, tanpa Docker, tanpa akun.
- Tujuh langkah di aplikasi. Siapkan info masuk atau kunci cloud Anda, dan jalankan pertama kali saat terhubung Wi-Fi.
- Menambahkan cloud dan menjelajah file gratis. Media Backup, Check backup integrity, dan Free up space adalah PLUS (Android: kunci lisensi, atau impor QR dari RcloneView Desktop).
- **Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Ponsel Anda terus mengingatkan bahwa penyimpanan Google penuh, dan jalan keluar yang biasa adalah galeri self-hosted seperti Immich, yang memerlukan server yang Anda pasang dan jaga tetap berjalan. Anda menginginkan sesuatu yang lebih sederhana: setiap foto dan video di ponsel Android Anda tersalin otomatis ke penyimpanan yang sudah Anda kendalikan, entah bucket Backblaze B2, paket OneDrive yang memang Anda bayar, atau NAS Synology di lemari.

<!-- truncate -->

## Sebelum mulai

- Ponsel Android dengan Android 7.0 atau lebih baru. Free up space (PLUS), langkah terakhir yang opsional, memerlukan Android 11+.
- Satu tujuan beserta info masuknya:
  - **Backblaze B2:** Application Key ID dan Application Key ([cara mendapatkannya](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
  - **OneDrive:** akun Microsoft Anda; proses masuk berlangsung di browser di dalam aplikasi.
  - **NAS Synology:** SFTP atau WebDAV diaktifkan, ditambah pengguna dan kata sandi ([pengaturan SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- Lisensi PLUS: Media Backup (PLUS) memerlukannya, dan RcloneView Mobile tidak punya uji coba di dalam aplikasi.
- Wi-Fi dan ponsel yang terisi daya untuk proses pertama, yang mengunggah semua yang sudah ada di ponsel.

Yang tidak dilakukan: ini mencadangkan foto dan video yang tersimpan di ponsel Anda. Foto yang hanya ada di Google Photos tidak disentuh, dan aplikasi pihak ketiga tidak bisa mengeluarkannya lewat API Google: sejak 31 Maret 2025 Google Photos Library API hanya mengelola media yang diunggah oleh aplikasi yang terhubung itu sendiri (per Desember 2026, [pengumuman Google](https://developers.google.com/photos/support/updates)). Untuk mengekspornya, gunakan Google Takeout ([panduan Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)). Panduan ini tidak menghubungkan remote Google Photos.

## Penyiapan

### Langkah 1 — Pasang aplikasi dan aktifkan PLUS

1. Pasang **RcloneView: Photo Backup** dari Google Play.
2. Aktifkan PLUS. Di Android tidak ada pembelian di dalam aplikasi: gunakan **Register license** (email ditambah kunci 16 karakter), atau **Import QR from desktop** jika RcloneView Desktop sudah memiliki lisensi PLUS Anda.

Sekarang Anda seharusnya melihat status lisensi di **Settings**.

### Langkah 2 — Tambahkan cloud Anda

1. Di layar pengenalan, pilih **Add manually** (atau **Import** jika remote Anda sudah ada di RcloneView Desktop).
2. Di "Add a cloud", ketik penyedia di kotak pencarian, misalnya "B2", "OneDrive", atau "SFTP".
3. Isi formulir: B2 meminta pasangan kunci; OneDrive membuka halaman masuk; SFTP atau WebDAV meminta alamat NAS, pengguna, dan kata sandi.

Sekarang Anda seharusnya melihat cloud di bawah "My clouds" pada tab **Home**. Buka sekali dan jelajahi sebuah folder untuk memastikan proses masuk berhasil. Kredensial disimpan di Android Keystore.

### Langkah 3 — Buka Media Backup dan izinkan akses foto

1. Ketuk tab **Media Backup**.
2. Ikuti pengenalan dan berikan akses ke foto dan video saat Android meminta.

Sekarang Anda seharusnya melihat penyiapan dimulai di "Where do we back up?". Media Backup membaca file asli dengan data lokasi tetap utuh.

### Langkah 4 — Pilih tujuan pencadangan

1. Di "Where do we back up?", pilih cloud dari Langkah 2.
2. Tetapkan folder cadangan, misalnya `media-backup`, dan periksa pratinjau jalurnya.

Sekarang Anda seharusnya melihat cloud yang dipilih disorot dan jalur tujuan lengkap di bawahnya.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup: Where do we back up? dengan Home NAS WebDAV terpilih, SFTP Server, S3 Archive, dan Encrypted NAS tercantum, serta media-backup sebagai folder cadangan dengan pratinjau jalur" class="img-phone img-center" />

Satu ponsel mencadangkan ke satu tujuan. Jika Anda menginginkan salinan kedua, cadangkan ke satu cloud di sini lalu salin lagi dari sana, misalnya dengan job Sync antar-cloud (PLUS) di tab **Sync** aplikasi.

### Langkah 5 — Pilih tata letak folder

1. Di "Folder layout", pilih **Year / Month folders** (default), **Year / Month / Day folders**, atau **Flat folder**.

Sekarang Anda seharusnya melihat tata letak yang dipilih di ringkasan. Year / Month membuat NAS atau bucket B2 tetap mudah dijelajahi bertahun-tahun kemudian.

### Langkah 6 — Atur aturan pencadangan

1. Di "Backup rules", biarkan **Only on Wi-Fi** aktif (default) kecuali Anda punya data seluler tanpa batas.
2. Pertahankan **Minimum battery** di 30% atau naikkan.
3. Pilih yang disertakan: **Photos** dan **Videos** aktif; tangkapan layar nonaktif secara default.

Sekarang Anda seharusnya melihat ringkasan aturan sebelum langkah terakhir.

### Langkah 7 — Mulai pencadangan

1. Ketuk **Start backup**.
2. Tunggu selama "Looking through your media" memindai pustaka, lalu unggahan dimulai.

Sekarang Anda seharusnya melihat hitungan progres yang berakhir dengan item selesai, nol tertunda, dan nol galat.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup selesai: DONE 48/48 items, dengan Done 48, Pending 0, dan Errors 0, aturan pencadangan, serta kartu Check backup integrity" class="img-phone img-center" />

File diunggah dalam format aslinya. HEIC tetap HEIC, dan pasangan RAW+JPG keduanya disimpan. Aplikasi tidak pernah menghapus file di cloud.

## Tetap berjalan di Android

Android menjalankan Media Backup sebagai layanan latar depan, sehingga tetap bekerja saat aplikasi ditutup. Penghemat baterai dari produsen ponsel tetap bisa menghentikannya. Buka pengaturan baterai aplikasi dan atur penggunaan baterai ke **Unrestricted**, pengaturan yang disarankan aplikasi itu sendiri. Jika unggahan macet selama sehari, aplikasi mengingatkan Anda dengan "Backup hasn't progressed for a day".

## Periksa apakah berhasil

1. Di tab **Media Backup**, temukan "Check backup integrity" (PLUS), yang membandingkan media di ponsel dengan salinan di cloud, lalu ketuk **Run check now**.
2. Tunggu hasilnya.

Sekarang Anda seharusnya melihat "All items verified" beserta jumlahnya. Jika hasilnya "Missing files detected", pemeriksaan akan mengunggah ulang item yang hilang untuk Anda. Aktifkan **Monthly auto check** agar ini berjalan sendiri.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="RcloneView Mobile setelah Check backup integrity: snackbar di bagian bawah bertuliskan All items verified (48)" class="img-phone img-center" />

Anda juga bisa membuka cloud dari tab **Home** dan menjelajahi folder `Year/Month` untuk melihat file-filenya.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone dan Android

| | Android | iPhone |
|---|---|---|
| Pencadangan di latar belakang | Layanan latar depan; atur penggunaan baterai ke "Unrestricted" | iOS menentukan kapan aplikasi boleh berjalan, jadi sebagian besar unggahan terjadi saat aplikasi terbuka |
| Free up space | Android 11+ | Tersedia |
| Mendapatkan PLUS | Kunci lisensi, atau impor QR dari desktop | Pembelian dalam aplikasi, kunci lisensi, atau impor QR |

## Lebih jauh: kosongkan ruang ponsel

Setelah cadangan terverifikasi, **Free up space** hanya menghapus dari ponsel item yang cocok dengan salinan cloud-nya ("Only items that match their cloud copy are removed"). Ketuk **Start check**, tinjau daftarnya, lalu ketuk `Remove {count} ({size})`. Setiap item diperiksa ulang dengan cloud terlebih dahulu, dan di Android foto yang dihapus tetap berada di tempat sampah sistem dan **Trash** aplikasi selama 30 hari. Salinan di cloud tidak pernah disentuh. Fitur ini tidak tersedia jika Google Photos menjadi tujuan.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Pencadangan berhenti saat layar mati | Penghemat baterai membatasi aplikasi | Atur penggunaan baterai ke **Unrestricted** |
| "Backup hasn't progressed for a day" | Tidak ada Wi-Fi, atau baterai di bawah batas minimum | Sambungkan ke Wi-Fi dan isi daya, atau sesuaikan **Backup rules** |
| Sebuah item menampilkan alasan kegagalan | Sesi masuk kedaluwarsa atau tujuan tidak dapat dijangkau | Ketuk **Retry**; jika sesi masuk kedaluwarsa, autentikasi ulang cloud |
| "Media backup is a PLUS feature" | Tidak ada lisensi PLUS di ponsel ini | **Register license**, atau impor QR dari RcloneView Desktop |
| "Missing files detected" | Sebagian unggahan tidak pernah sampai ke cloud | Biarkan pemeriksaan integritas mengunggahnya ulang, lalu jalankan lagi |

## FAQ

**Apakah saya memerlukan server?** Tidak. Immich memerlukan server; RcloneView Mobile berkomunikasi langsung dengan cloud atau NAS Anda — bekerja dengan 68 cloud — tanpa server perantara dan tanpa akun.

**Apakah ini memindahkan yang sudah ada di Google Photos?** Tidak. Ini mencadangkan media di ponsel, baik yang baru maupun yang sudah ada. Untuk foto yang hanya ada di Google Photos, gunakan Google Takeout.

**Bisakah saya melewati beberapa foto?** Bisa: tandai item dengan **Exclude from backup** dan item tersebut muncul di filter "Excluded".

## Apa yang gratis dan apa yang perlu PLUS

- Menambahkan cloud, impor QR dari desktop, menjelajah, dan transfer: gratis.
- Media Backup: PLUS.
- Check backup integrity: PLUS (bagian dari Media Backup).
- Free up space: PLUS (Android 11+ di Android).

iPhone: beli PLUS melalui pembelian dalam aplikasi. Android: aktifkan dengan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Sudah memakai RcloneView di komputer? Impor semua remote Anda dari RcloneView Desktop dengan satu QR (**Send to Mobile**) alih-alih mengetik kunci di ponsel, dan satu lisensi PLUS mencakup kedua aplikasi. Untuk gambaran yang juga mencakup streaming dan sinkronisasi, baca [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel Anda](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Panduan Terkait:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel Anda dengan cloud sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Cara Mencadangkan Google Photos ke Drive Eksternal atau NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Synology → Cloud dengan Mudah: Pencadangan Off-Site & Sinkronisasi dengan RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
