---
slug: android-auto-sync-phone-folder-to-cloud-schedule-rcloneview
title: "Sinkronkan Folder Android ke Cloud Secara Otomatis Sesuai Jadwal — OneDrive, Google Drive, atau NAS Anda"
authors:
  - steve
description: "Sinkronkan folder Android ke cloud secara otomatis sesuai jadwal: siapkan job harian atau mingguan di RcloneView Mobile ke OneDrive, Google Drive, atau NAS Anda."
keywords:
  - Sinkronkan folder Android ke cloud secara otomatis sesuai jadwal
  - sinkronisasi folder Android ke cloud
  - sinkronisasi otomatis folder Android ke OneDrive
  - sinkronisasi otomatis folder Android ke Google Drive
  - sinkronkan folder ponsel ke Synology NAS
  - sinkronisasi folder terjadwal Android
  - pencadangan folder Android otomatis harian
  - rclone sync di Android
  - izin Alarm dan pengingat Android
  - job sinkronisasi RcloneView Mobile
tags:
  - RcloneView
  - android
  - mobile
  - cloud-sync
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sinkronkan Folder Android ke Cloud Secara Otomatis Sesuai Jadwal — OneDrive, Google Drive, atau NAS Anda

:::tip[Jawaban singkat]

- Di RcloneView Mobile, buat job Sync (PLUS) dari folder di **My device** ke cloud Anda, lalu atur **When to run?** ke **Run automatically** (PLUS), harian atau mingguan pada jam yang Anda pilih.
- Enam langkah. Android harus mengizinkan tiga hal: "All files access", "Alarms & reminders", dan penggunaan baterai yang bukan "Restricted".
- Menghubungkan cloud dan mengunggah file secara manual gratis. Job Sync dan jadwalnya memerlukan PLUS.
- Dapatkan aplikasinya: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)

:::

Rekaman suara, struk hasil pindaian, atau hasil ekspor aplikasi menumpuk di satu folder di ponsel Android Anda. Pencadangan galeri mengabaikannya karena bukan foto. Anda ingin folder itu masuk ke cloud Anda sendiri setiap malam, tanpa menjalankan server dan tanpa harus mengingatnya.

<!-- truncate -->

## Sebelum memulai

- Ponsel Android dengan Android 7.0 atau lebih baru, dan RcloneView Mobile 1.2.0 atau lebih baru.
- Akun OneDrive atau Google Drive, atau NAS yang menyediakan SMB, SFTP, atau WebDAV.
- Lisensi PLUS. Ini lisensi yang sama dengan lisensi RcloneView Desktop.
- Nama folder, misalnya `Recordings` atau `Documents/Receipts`.
- Jam saat ponsel biasanya menyala, berada di rumah, dan sedang diisi daya. Contoh di sini memakai 22:00.

Untuk rol kamera, gunakan Media Backup (PLUS). Fitur itu dibuat untuk foto dan video serta tidak memerlukan job folder: [Cadangkan Foto Android ke OneDrive](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview).

## Penyiapan

### Langkah 1 — Pasang aplikasi dan aktifkan PLUS

1. Pasang **RcloneView: Photo Backup** dari [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile). Itulah nama RcloneView Mobile di toko aplikasi.
2. Buka **Settings**, lalu License Management, dan ketuk **Register license**. Masukkan email Anda dan kunci 16 karakter.
3. Jika RcloneView Desktop sudah memiliki PLUS, gunakan **Import QR from desktop**. Lisensi dan koneksi cloud Anda masuk bersamaan, dan Anda bisa melewati Langkah 2.

Sekarang Anda akan melihat status lisensi di **Settings**.

### Langkah 2 — Tambahkan cloud

1. Di tab **Home**, ketuk **+** untuk membuka **Add a cloud**.
2. Pilih tujuan folder:
   - **OneDrive atau Google Drive:** ketuk kartunya, beri nama, lalu masuk di halaman yang terbuka di dalam aplikasi.
   - **NAS:** di bawah "File Servers", ketuk SMB, SFTP, atau WebDAV, lalu masukkan alamat, pengguna, dan kata sandi. [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav) dan [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) menjelaskan arti setiap kolom.

Sekarang Anda akan melihat cloud di bawah "My clouds". Ketuk sekali untuk memastikan foldernya termuat.

### Langkah 3 — Beri aplikasi akses ke folder Anda

1. Di **Home**, ketuk **My device**.
2. Saat aplikasi meminta "All files access", lanjutkan ke halaman pengaturan Android dan aktifkan untuk RcloneView.
3. Kembali dan temukan folder Anda.

Sekarang Anda akan melihat penyimpanan bersama ponsel, termasuk folder seperti Documents dan Download. Tanpa izin ini, job tidak bisa membaca folder di ponsel.

## Buat job terjadwal

### Langkah 4 — Pilih sumber, tujuan, dan operasi

1. Buka tab **Sync** dan ketuk **+**. Layar **New Sync job** (PLUS) terbuka.
2. **Pilih sumber:** ketuk **My device** dan buka foldernya, misalnya `Recordings`.
3. **Pilih tujuan:** ketuk cloud Anda dan buka folder yang dibuat untuk job ini, misalnya `Phone/Recordings`.
4. **Pilih operasi:** pilih **Backup**.

Kedua operasi memperlakukan penghapusan secara berbeda:

| | Backup | Sync |
|---|---|---|
| File baru dan berubah di ponsel | Disalin ke cloud | Disalin ke cloud |
| File yang Anda hapus di ponsel | Tetap ada di cloud | **Dihapus dari cloud** |
| Pilih jika | Anda ingin mengosongkan ponsel nanti dan tetap menyimpan filenya | Folder cloud harus sama persis dengan ponsel |

Tidak ada yang mengawasi job otomatis, jadi **Backup** adalah pilihan yang lebih aman. Keduanya berjalan satu arah, dari sumber ke tujuan. Aplikasi ini tidak punya sinkronisasi dua arah.

### Langkah 5 — Atur jadwal

1. Di bawah **When to run?**, ketuk **Run automatically** (PLUS). "Notify me" hanya pengingat yang Anda ketuk untuk menjalankan.
2. Pilih **Daily** atau **Weekly**, lalu atur jamnya.
3. Ketuk **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="New Sync job di RcloneView Mobile, langkah 4 dari 5, When to run, dengan Manual only, Notify me, dan Run automatically; Run automatically dipilih dengan Daily dan 22:00" class="img-phone img-center" />

4. Di **Conditions + name**, masukkan nama job seperti `Recordings nightly`.
5. Biarkan **Wi-Fi only** aktif agar tidak memakai data seluler. Aktifkan **Only when charging** jika ponsel diisi daya pada jam itu.
6. Baca **Summary**: operasi, sumber, tujuan, dan jam. Ketuk **Create job**.

<img src="/support/images/en/captures/ios/sync-new-job-conditions-ios-dark-01.png" alt="RcloneView Mobile langkah 5 dari 5, Conditions + name, dengan nama job, Wi-Fi only aktif, Only when charging nonaktif, dan ringkasan yang menampilkan Backup dan Auto, Daily at 22:00" class="img-phone img-center" />

Sekarang Anda akan melihat job di tab **Sync**. Tangkapan layar diambil di iPhone dengan server demo sebagai sumber dan tujuan; di layar Anda akan tampil **My device** dan cloud Anda.

### Langkah 6 — Izinkan Android memulainya tepat waktu

Kedua pengaturan di bawah menentukan apakah job berjalan sendiri atau diam saja.

1. **Alarms & reminders.** Izinkan untuk RcloneView. Per Desember 2026, dokumentasi Android menempatkan tombolnya di [Settings > Apps > Special app access > Alarms & reminders](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms). Izin ini diperkenalkan di Android 12, dan sejak Android 14 nonaktif secara default untuk sebagian besar aplikasi yang baru dipasang. Tanpanya, Anda mendapat notifikasi dengan **Run**, bukan proses otomatis.
2. **Penggunaan baterai.** Buka pengaturan baterai aplikasi dan pastikan tidak disetel ke **Restricted**. Per Desember 2026, [dokumentasi Android](https://developer.android.com/topic/performance/background-optimization) menyatakan pengaturan ini "sepenuhnya mencegah aplikasi berjalan di latar belakang".

Nama menu berbeda-beda menurut produsen ponsel. Jika halaman tidak ditemukan, cari namanya di pengaturan ponsel.

## Periksa apakah berhasil

Jangan tunggu sampai 22:00 untuk mengetahuinya.

1. Di tab **Sync**, buka job dan gunakan **Preview changes**. Tab ADD, UPDATE, dan DELETE mencantumkan apa yang akan terjadi. Untuk **Backup**, DELETE seharusnya kosong.
2. Jalankan job sekarang. Anda bisa keluar dari aplikasi; job tetap berjalan.
3. Buka folder tujuan di **Home** dan cari file Anda.
4. Keesokan paginya, buka **Run history**. Proses semalam seharusnya tercantum di bawah Success, dan Anda seharusnya mendapat notifikasi berisi hasilnya.

<img src="/support/images/en/captures/ios/sync-jobs-list-ios-dark-01.png" alt="Tab Sync RcloneView Mobile dengan Next auto run pukul 22:00 dan dua job, satu bertanda Backup dengan Auto, Daily at 22:00 dan satu bertanda Sync dengan Manual" class="img-phone img-center" />

Kartu "Next auto run" di bagian atas tab **Sync** menunjukkan job mana yang dimulai berikutnya dan kapan.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Rencanakan sesuai batasannya

- **Proses yang terlewat tidak diganti.** Jika ponsel mati pada 22:00, job menunggu jadwal berikutnya. Jalankan secara manual jika Anda tidak bisa menunggu.
- **Enam jam sehari.** Per Desember 2026, [Android 15 dan yang lebih baru](https://developer.android.com/develop/background-work/services/fgs/timeout) mengizinkan transfer latar belakang semacam ini berjalan 6 jam dalam 24 jam. Setelah itu aplikasi melaporkan "Stopped at the system's daily limit (6 hours)". Lakukan penyalinan pertama yang sangat besar secara manual, selama beberapa malam jika perlu. File yang sudah sampai dan tidak berubah akan dilewati berikutnya.
- **Seluruh folder dikirim.** Tidak ada filter di ponsel, jadi arahkan job ke folder yang hanya berisi file yang Anda inginkan.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Notifikasi dengan **Run** muncul, tetapi tidak ada yang berjalan | "Alarms & reminders" tidak diizinkan | Aktifkan (Langkah 6) |
| Tidak terjadi apa-apa pada jam yang ditentukan | Penggunaan baterai "Restricted", atau ponsel mati | Ubah pengaturan baterai; jalankan job sekali secara manual |
| Folder sumber tidak bisa dibaca | "All files access" nonaktif | Aktifkan (Langkah 3) dan jalankan lagi |
| "Stopped at the system's daily limit (6 hours)" | Data terlalu banyak untuk satu hari | Jalankan lagi keesokan harinya, atau bagi folder menjadi dua job |
| Job NAS gagal saat jauh dari rumah | Alamat NAS hanya berfungsi di jaringan rumah Anda | Pilih jam saat Anda di rumah |
| "Re-authenticate" muncul di cloud | Login sudah kedaluwarsa | Ketuk dan masuk lagi |

## FAQ

**Apakah ini bekerja sama di iPhone?** Tidak. Di iPhone, iOS menentukan kapan job otomatis berjalan, jadi tidak ada jam yang pasti, dan jika tidak bisa berjalan dalam satu jam Anda mendapat notifikasi untuk diketuk. "My device" di sana hanyalah folder milik aplikasi itu sendiri.

**Bisakah satu job mengirim folder ke dua cloud?** Buat dua job dengan sumber yang sama, satu per cloud, dan beri jam yang berbeda.

**Apakah file saya melewati server Anda?** Tidak. Aplikasi berkomunikasi langsung dengan cloud atau NAS Anda, yang mana pun dari 68 cloud yang Anda pakai, dan tidak ada akun RcloneView.

## Apa yang gratis dan apa yang memerlukan PLUS

- Menambahkan cloud, secara manual atau lewat QR dari RcloneView Desktop: gratis.
- Menjelajahi **My device** dan cloud Anda, serta mengunggah secara manual: gratis.
- Tab **Transfers** dengan **Retry**: gratis.
- Job Sync, **Preview changes**, dan **Run automatically**: PLUS.
- Media Backup: PLUS.

Di Android, aktifkan PLUS dengan kunci lisensi, atau lewat impor QR dari RcloneView Desktop. Di iPhone, PLUS dibeli di dalam aplikasi. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Kini satu folder meninggalkan ponsel setiap malam. Lakukan hal yang sama untuk foto Anda dengan [Cadangkan Foto Android ke Synology NAS Secara Otomatis](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview). Jika Anda juga memakai RcloneView Desktop, satu QR mengimpor semua remote-nya ke ponsel, dan satu lisensi PLUS mencakup kedua aplikasi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [Android: Penjadwalan alarm persis ditolak secara default](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) · [Android: Pengoptimalan latar belakang](https://developer.android.com/topic/performance/background-optimization) · [Android: Batas waktu layanan latar depan](https://developer.android.com/develop/background-work/services/fgs/timeout)

---

**Panduan terkait:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [Integrasi Synology NAS yang Mudah dengan RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Cadangkan Foto Android ke Synology NAS Secara Otomatis (Tanpa Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [Unggah Foto dan File dari Ponsel ke NAS atau Bucket S3 (Gratis)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Copy, Sync, atau Move: Mana yang Menghapus File? (Dasar Pencadangan Cloud)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
