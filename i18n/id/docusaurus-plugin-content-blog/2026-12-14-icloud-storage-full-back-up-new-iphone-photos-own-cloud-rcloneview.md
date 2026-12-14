---
slug: icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview
title: "Penyimpanan iCloud Penuh? Cadangkan Foto iPhone Baru ke Cloud Anda Sendiri — Google Drive, OneDrive, atau Backblaze B2"
authors:
  - kai
description: "Penyimpanan iCloud penuh? Tetap cadangkan foto iPhone baru ke Google Drive, OneDrive, atau Backblaze B2 dengan RcloneView Mobile alih-alih membeli ruang iCloud tambahan."
keywords:
  - penyimpanan iCloud penuh cadangkan foto iPhone baru ke cloud sendiri
  - penyimpanan iCloud penuh foto tidak terunggah
  - cadangkan foto iPhone ke Google Drive alih-alih iCloud
  - cadangkan foto iPhone ke OneDrive secara otomatis
  - pencadangan foto iPhone ke Backblaze B2
  - alternatif membeli penyimpanan iCloud tambahan
  - RcloneView Mobile Media Backup iPhone
  - kosongkan ruang iCloud dan iPhone setelah pencadangan
  - pencadangan foto iPhone tanpa iCloud+
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Penyimpanan iCloud Penuh? Cadangkan Foto iPhone Baru ke Cloud Anda Sendiri — Google Drive, OneDrive, atau Backblaze B2

:::tip[Jawaban singkat]

- Saat iCloud penuh, foto baru berhenti terunggah ke Foto iCloud. Arahkan **Media Backup** (PLUS) di RcloneView Mobile ke cloud yang sudah Anda miliki, seperti Google Drive, OneDrive, atau bucket Backblaze B2, dan setiap foto serta video baru akan masuk ke sana.
- Enam langkah di iPhone, tanpa komputer dan tanpa terminal. Nanti, **Delete backed-up photos from phone** (PLUS) dapat menghapus hanya foto yang cocok dengan salinannya di cloud.
- Kedua fitur memerlukan PLUS (tanpa uji coba di dalam aplikasi). Dapatkan aplikasinya: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

iPhone Anda terus mengingatkan bahwa penyimpanan iCloud penuh, dan Anda tidak mau menambah langganan bulanan lagi hanya untuk foto. Padahal Anda sudah membayar ruang penyimpanan di tempat lain: OneDrive dari paket Microsoft 365, Google Drive yang masih ada sisa ruang, atau bucket Backblaze B2. Tujuannya sederhana: mulai sekarang foto baru harus masuk ke cloud itu dengan aman, tanpa komputer di tengahnya.

<!-- truncate -->

## Mengapa foto baru berisiko saat ini

Per Desember 2026, halaman Apple [Mengelola penyimpanan iCloud](https://support.apple.com/en-us/108922) menyatakan bahwa saat penyimpanan iCloud habis, perangkat tidak lagi dicadangkan ke iCloud dan foto serta video baru tidak lagi terunggah ke Foto iCloud. Setiap foto yang Anda ambil hari ini hanya ada di ponsel sampai ada hal lain yang menyalinnya.

RcloneView Mobile mengisi celah itu. Ini adalah aplikasi berbasis rclone yang berkomunikasi langsung dengan 68 cloud, tanpa server perantara dan tanpa akun yang perlu dibuat. Artikel ini menyiapkan pencadangan foto dan video di iPhone Anda mulai sekarang. Artikel ini tidak mengekspor pustaka yang sudah hanya ada di iCloud.

## Sebelum memulai

- iPhone dengan iOS 15.0 atau yang lebih baru, Wi-Fi, dan pengisi daya. Proses pertama mengunggah semua yang ada di ponsel, jadi butuh waktu.
- Satu tujuan dengan ruang kosong:
  - **Google Drive** atau **OneDrive**: Anda masuk di halaman yang terbuka di dalam aplikasi.
  - **Backblaze B2**: Anda memerlukan Application Key ID dan Application Key dari akun Backblaze Anda; [panduan Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) kami menunjukkan tempat membuatnya.
- Lisensi PLUS: pembelian dalam aplikasi di iPhone, kunci lisensi yang sudah Anda miliki, atau lisensi yang ikut saat Anda mengimpor dari RcloneView Desktop.

## Siapkan

### Langkah 1 — Instal aplikasi dan aktifkan PLUS

1. Instal **RcloneView: Photo Backup** dari App Store.
2. Beli **Plus Yearly** atau **Plus Lifetime** di aplikasi, atau daftarkan kunci lisensi yang sudah Anda miliki.

Sekarang Anda seharusnya melihat jenis lisensi Anda di area akun **Settings**, bukan "Using RcloneView for free".

### Langkah 2 — Hubungkan cloud yang akan menyimpan foto

1. Di tab **Home**, pilih **Add manually** dan cari cloud Anda ("Search — S3, SFTP, Drive…").
2. Untuk Google Drive atau OneDrive, masuk dan izinkan akses. Untuk Backblaze B2, tempelkan key ID dan application key.
3. Sudah disiapkan di komputer? Di RcloneView Desktop klik **Send to Mobile**, lalu di iPhone ketuk **Import from Desktop** → **Start QR Scan** dan ketik PIN 6 digit. Lisensi PLUS desktop ikut terbawa saat impor.

Sekarang Anda seharusnya melihat cloud itu di bawah "My clouds". Buka sekali untuk memastikan foldernya termuat.

Catatan untuk Google Drive: aplikasi masuk dengan klien Google bersama milik rclone, dan per Desember 2026 [dokumentasi Google Drive rclone](https://rclone.org/drive/#making-your-own-client-id) menyatakan bahwa klien bersama itu akan dihentikan, jadi jangan berharap proses masuk Google tetap berlaku dalam jangka panjang. OneDrive atau B2 menghindari masalah itu.

### Langkah 3 — Buka Media Backup

1. Ketuk tab **Media Backup** (PLUS).
2. Baca layar pertama, lalu ketuk **Start backup** dan izinkan akses foto.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="Tab Media Backup RcloneView Mobile di iPhone: Keep your photos and videos safe, dengan kartu untuk cloud apa pun, unggahan hanya lewat Wi-Fi dan tidak pernah menghapus file cloud, serta tombol Start backup" class="img-phone img-center" />

Jika Anda hanya memberikan akses terbatas, aplikasi menampilkan "Only the photos you selected will be backed up"; ketuk **Change selection** untuk menambahkan lebih banyak.

### Langkah 4 — Pilih ke mana foto dikirim

1. Di bawah "Where do we back up?", ketuk cloud dari Langkah 2.
2. Masukkan folder cadangan, misalnya `media-backup` atau `Photos/iPhone`.
3. Periksa pratinjau jalur di bagian bawah, lalu lanjutkan.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Layar Where do we back up? di RcloneView Mobile yang menampilkan cloud terhubung dengan satu yang dipilih, folder cadangan media-backup, dan pratinjau jalur tujuan" class="img-phone img-center" />

Anda seharusnya melihat cloud Anda sendiri di daftar ini; tangkapan layar menampilkan server demo. Satu job pencadangan berarti satu tujuan, jadi pilih cloud yang paling Anda percayai.

### Langkah 5 — Atur susunan folder dan aturan

1. Di bawah "Folder layout", pertahankan **Year / Month folders** (default) agar setiap bulan memiliki foldernya sendiri.
2. Di bawah "Backup rules", biarkan **Only on Wi-Fi** aktif dan **Minimum battery** di 30% kecuali Anda punya alasan untuk mengubahnya.
3. Foto dan video disertakan. Aktifkan tangkapan layar hanya jika Anda juga menginginkannya.
4. Ketuk **Start backup**.

Sekarang Anda seharusnya melihat "Looking through your media", lalu hitungan yang naik seiring file terunggah. File HEIC tiba sebagai HEIC, tanpa konversi. Untuk Live Photo, hanya gambar diamnya yang diunggah.

### Langkah 6 — Biarkan proses pertama selesai

Di iPhone, iOS yang menentukan kapan aplikasi boleh bekerja di latar belakang, jadi pencadangan latar belakang hanya terjadi sesekali. Biarkan RcloneView Mobile terbuka sambil diisi daya selama unggahan pertama; setelah itu, foto baru menyusul setiap kali aplikasi mendapat waktu.

Saat hitungan berhenti naik, gulir ke pengaturan pencadangan dan ketuk **Run check now**. Anda seharusnya melihat "All items verified (\{count\})". "Missing files detected" berarti pemeriksaan menemukan item yang belum ada di cloud dan mengunggahnya lagi: biarkan aplikasi terbuka di Wi-Fi dan ulangi pemeriksaan nanti.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Kosongkan ruang di iCloud dan iPhone

Pencadangan saja sudah menghilangkan risikonya, tetapi tidak mengembalikan ruang iCloud. Jika Foto iCloud aktif, [halaman penyimpanan](https://support.apple.com/en-us/108922) Apple menyatakan bahwa menghapus foto di satu perangkat akan menghapusnya di semua perangkat yang masuk dengan Akun Apple yang sama, dan item di "Baru Dihapus" tidak dihitung dalam penyimpanan iCloud. Karena itu langkah berikutnya mengosongkan ruang di iCloud dan di ponsel sekaligus, jadi tanyakan dulu kepada siapa pun yang berbagi Akun Apple tersebut.

1. Di pengaturan pencadangan, ketuk **Delete backed-up photos from phone** (PLUS).
2. Ketuk **Start check**. Setiap item dibandingkan dengan salinannya di cloud, dan hanya yang benar-benar cocok yang ditawarkan.
3. Tinjau hasil dan alasan item yang tidak disertakan, lalu ketuk `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Hasil pemeriksaan RcloneView Mobile di iPhone: 48 item dapat dihapus, sekitar 136 MB, foto dikelompokkan per bulan dan semuanya dipilih, serta tombol Remove 48 (136 MB)" class="img-phone img-center" />

Perhatikan "Original is only in iCloud". Versi asli lengkap foto-foto itu tidak ada di iPhone, jadi aplikasi tidak menyentuhnya. Item yang dihapus biasanya menunggu di album "Baru Dihapus" pada app Foto selama 30 hari, dan salinan di cloud tidak pernah disentuh. Ada satu pengecualian dari halaman Apple yang sama: selama Anda melebihi batas penyimpanan iCloud, foto dan video yang Anda hapus langsung dihapus dan tidak masuk ke "Baru Dihapus", jadi baca layar hasil dengan cermat sebelum mengetuk Remove.

## iPhone dan Android

| | iPhone | Android |
|---|---|---|
| Pencadangan latar belakang | Oportunistis: iOS memilih waktunya | Layanan latar depan yang terus berjalan |
| Delete backed-up photos from phone | Tersedia | Android 11 atau yang lebih baru |
| Mengaktifkan PLUS | Pembelian dalam aplikasi, kunci lisensi, atau impor QR dari Desktop | Kunci lisensi, atau impor QR dari RcloneView Desktop |

## Saat gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| "Media backup is a PLUS feature" | PLUS tidak aktif di iPhone ini | Beli di aplikasi, daftarkan kunci, atau impor dari Desktop |
| Hitungan hampir tidak bergerak semalaman | Aplikasi ditutup, jadi iOS hanya menjalankannya sebentar | Buka aplikasi sambil diisi daya dan terhubung Wi-Fi |
| "Backup hasn't progressed for a day" | Menunggu Wi-Fi atau baterai, atau item terus gagal | Periksa aturan pencadangan, baca alasan yang ditampilkan, ketuk **Retry** |
| Google Drive meminta Anda masuk lagi | Proses masuk Google kedaluwarsa | Ketuk **Re-authenticate** pada cloud tersebut |
| Sebagian besar foto menampilkan "Original is only in iCloud" | Versi asli lengkap ada di iCloud, bukan di iPhone | Wajar: foto-foto itu tetap di ponsel dan di iCloud |

## FAQ

**Apakah ini akan menyalin pustaka iCloud lama saya ke Google Drive?** Tidak. Ini mencadangkan foto dan video yang ada di iPhone. Item yang versi aslinya hanya ada di iCloud tidak dihapus pada langkah pembersihan.

**Bisakah saya mencadangkan ke Google Drive dan OneDrive sekaligus?** Tidak: satu job pencadangan berarti satu tujuan. Pilih satu cloud untuk Media Backup.

## Apa yang gratis dan apa yang perlu PLUS

- Menambahkan Google Drive, OneDrive, atau Backblaze B2, menjelajah, mengunggah, dan mengunduh file: Gratis
- Impor dari Desktop melalui QR: Gratis
- Media Backup dengan pemeriksaan integritas: PLUS
- Delete backed-up photos from phone: PLUS

Di iPhone Anda membeli PLUS di aplikasi; di Android Anda mengaktifkannya dengan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah pencadangan berjalan, baca [Kosongkan Penyimpanan iPhone Tanpa Kehilangan Foto](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview) untuk melihat langkah pembersihan lebih dekat. Jika Anda juga memakai RcloneView Desktop, Anda dapat mengimpor semua remote-nya dengan satu QR, dan satu lisensi PLUS mencakup kedua aplikasi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [Dukungan Apple — Mengelola penyimpanan iCloud di perangkat Apple Anda](https://support.apple.com/en-us/108922) · [rclone: Google Drive — Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)

---

**Panduan Terkait:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Kosongkan Penyimpanan iPhone Tanpa Kehilangan Foto: Hapus Hanya yang Terverifikasi di Cloud Anda](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Pencadangan 3-2-1 di Rumah: NAS Ditambah Satu Cloud, Disiapkan dari Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
