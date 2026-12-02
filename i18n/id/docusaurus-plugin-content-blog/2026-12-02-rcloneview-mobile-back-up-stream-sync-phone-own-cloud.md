---
slug: rcloneview-mobile-back-up-stream-sync-phone-own-cloud
title: "RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel Anda dengan cloud milik sendiri"
authors:
  - kai
description: "RcloneView Mobile mencadangkan foto ponsel, melakukan streaming media, dan menyinkronkan folder dengan Google Drive, OneDrive, Amazon S3, atau NAS Anda — 68 cloud, tanpa perlu akun."
keywords:
  - RcloneView Mobile
  - cadangkan ponsel ke cloud milik sendiri
  - pencadangan foto ponsel ke Google Drive
  - streaming video dari cloud di ponsel
  - sinkronkan ponsel dengan Amazon S3
  - pencadangan ponsel ke Synology NAS
  - aplikasi rclone untuk Android dan iPhone
  - RcloneView Photo Backup
  - impor remote rclone ke ponsel
tags:
  - RcloneView
  - mobile
  - android
  - ios
  - backup
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel Anda dengan cloud milik sendiri

> Simpan foto, video, dan folder ponsel Anda di penyimpanan yang sudah Anda bayar dan kendalikan sendiri — tanpa perintah dan tanpa akun baru.

Sebagian besar aplikasi pencadangan ponsel mendorong Anda ke cloud milik mereka sendiri. RcloneView Mobile bekerja sebaliknya: aplikasi ini berkomunikasi langsung dengan 68 cloud, termasuk Google Drive, OneDrive, Amazon S3, dan NAS Anda sendiri, tanpa server perantara dan tanpa masuk akun. Jika Anda belum pernah menyiapkan pencadangan cloud, panduan ini menunjukkan apa yang dilakukan aplikasi dan cara menjalankan pencadangan pertama Anda dalam beberapa menit.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

<!-- truncate -->

## Hubungkan Cloud Anda dengan Dua Cara

Kedua opsi gratis. **Add manually** membuka pemilih "Add a cloud", yang dikelompokkan menjadi Frequently used, Object Storage, File Servers, Cloud Drives, dan Wrappers. Google Drive dan OneDrive masuk melalui browser; Amazon S3 meminta kunci akses Anda; Synology NAS dapat ditambahkan dari File Servers, misalnya melalui SFTP atau WebDAV.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile di iPhone: pemilih Add a cloud dengan grup Frequently used dan Object Storage" class="img-phone img-center" />

**Import from Desktop** lebih cepat jika Anda sudah menggunakan RcloneView di komputer. Pilih **Send to Mobile** di desktop, pindai kode QR dengan "Start QR Scan", lalu masukkan PIN 6 digit. QR dienkripsi dan kedaluwarsa setelah 60 detik, dan tidak ada yang melewati server. Kredensial tetap tersimpan di iOS Keychain atau Android Keystore.

<img src="/support/images/en/captures/ios/qr-import-desktop-ios-dark-01.png" alt="RcloneView Mobile di iPhone: langkah Import from Desktop dengan tombol Start QR Scan" class="img-phone img-center" />

Di versi gratis, Anda dapat menjelajah, mengunggah, mengunduh, mengganti nama, dan menghapus file di setiap cloud yang terhubung.

## Cadangkan Foto dan Video Secara Otomatis

**Media Backup** (PLUS) mengunggah foto dan video baru maupun yang sudah ada ke satu folder cloud pilihan Anda. Penyiapan menanyakan "Where do we back up?", lalu tata letak folder — "Year / Month folders" adalah bawaannya. File tetap dalam format aslinya (HEIC tidak dikonversi), dan aplikasi tidak pernah menghapus file di cloud.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Media Backup RcloneView Mobile di iPhone: memilih tempat mencadangkan foto dan video" class="img-phone img-center" />

Pengaturan bawaan melindungi paket data Anda: "Only on Wi-Fi" aktif dan "Minimum battery" adalah 30%. Di Android, pencadangan berjalan sebagai layanan latar depan; di iPhone, iOS yang menentukan kapan aplikasi boleh bekerja di latar belakang, sehingga sebagian besar pengunggahan terjadi saat aplikasi terbuka. Setelah item diverifikasi di cloud, **Free up space** (PLUS, Android 11+ di Android) hanya menghapus salinan yang cocok dari ponsel Anda.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Aturan pencadangan RcloneView Mobile di iPhone: Only on Wi-Fi dan baterai minimum 30%" class="img-phone img-center" />

## Streaming Tanpa Mengunduh

**Streaming** (PLUS) memutar video, musik, dan foto langsung dari cloud — video liburan di OneDrive atau folder musik di S3 — tanpa menyimpan file ke ponsel. Titik lanjut putar, subtitel, dan audio latar belakang sudah termasuk.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile di iPhone memutar video langsung dari NAS, dengan kontrol subtitel dan audio" class="img-phone img-center" />

## Jaga Folder Tetap Sinkron

**Sync tab** (PLUS) menjalankan pekerjaan folder antar-cloud atau antara ponsel dan cloud. Pilih **Backup** (tujuan tidak pernah dihapus) atau **Sync** (tujuan disamakan dengan sumber), dan periksa "Preview changes" sebelum menjalankan pertama kali. Jadwal dapat menggunakan "Notify me", yang mengirim pengingat yang Anda ketuk untuk menjalankan. "Run automatically" memulai pekerjaan dengan sendirinya: di Android pada waktu yang ditetapkan; di iPhone, iOS yang menentukan kapan dijalankan, dan jika tidak dapat berjalan dalam satu jam, Anda menerima notifikasi yang diketuk untuk menjalankannya.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile di iPhone: memilih Manual only, Notify me, atau Run automatically untuk pekerjaan Sync" class="img-phone img-center" />

## Memulai

1. **Instal RcloneView: Photo Backup** dari [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) atau [App Store](https://apps.apple.com/app/id6773249753).
2. Tambahkan cloud Anda secara manual, atau impor setiap remote dari RcloneView Desktop dengan satu QR — satu lisensi PLUS mencakup kedua aplikasi.
3. Aktifkan PLUS: di Android dengan kunci lisensi atau impor QR dari desktop; di iPhone juga bisa di dalam aplikasi.
4. Buka Media Backup, pilih folder tujuan, dan mulai pencadangan pertama Anda.

Kenangan di ponsel Anda tersimpan di cloud pilihan Anda, tertata sesuai keinginan Anda.

---

**Panduan Terkait:**

- [Cara Mencadangkan Google Photos ke Drive Eksternal atau NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Cara Mencadangkan, Memigrasikan, dan Mengelola Konfigurasi Rclone dengan RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [Gunakan rclone di Synology NAS dengan GUI: Tanpa SSH](https://rcloneview.com/support/blog/rcloneview-synology-rclone-gui)

<CloudSupportGrid />
