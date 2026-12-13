---
slug: free-up-iphone-storage-delete-only-verified-photos-rcloneview
title: "Kosongkan Penyimpanan iPhone Tanpa Kehilangan Foto: Hapus Hanya yang Sudah Terverifikasi di Cloud Anda — dengan RcloneView Mobile"
authors:
  - steve
description: "Kosongkan penyimpanan iPhone tanpa kehilangan foto: RcloneView Mobile mencadangkan ke OneDrive, Dropbox, atau S3, lalu hanya menghapus foto yang sudah dicocokkan dengan salinan cloud-nya."
keywords:
  - kosongkan penyimpanan iPhone tanpa kehilangan foto
  - hapus foto dari iPhone setelah pencadangan dengan aman
  - penyimpanan iPhone penuh pencadangan foto OneDrive
  - cadangkan foto iPhone ke Dropbox lalu hapus
  - verifikasi pencadangan foto sebelum menghapus di iPhone
  - RcloneView Mobile Free up space iPhone
  - pencadangan foto iPhone tanpa langganan iCloud
  - pencadangan foto keluarga di cloud sendiri
  - Baru Dihapus 30 hari pencadangan iPhone
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Kosongkan Penyimpanan iPhone Tanpa Kehilangan Foto: Hapus Hanya yang Sudah Terverifikasi di Cloud Anda — dengan RcloneView Mobile

:::tip[Jawaban singkat]

- Cadangkan rol kamera dengan **Media Backup** (PLUS) ke OneDrive, Dropbox, atau bucket S3, lalu jalankan **Delete backed-up photos from phone** (PLUS): fitur ini hanya menghapus item yang cocok dengan salinan cloud-nya dan mengirimnya ke "Baru Dihapus" selama 30 hari.
- Enam langkah di iPhone, tanpa komputer. Periksa dulu apakah Foto iCloud aktif: jika aktif, menghapus di iPhone juga menghapus di iCloud.
- Kedua fitur memerlukan PLUS: beli di aplikasi, atau bawa dari RcloneView Desktop. Dapatkan: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

iPhone menampilkan "Penyimpanan Hampir Penuh", dan hampir semuanya adalah foto anak-anak selama lima tahun: ulang tahun, langkah pertama, pentas sekolah dalam 4K. Anda ingin foto-foto itu berada di cloud yang sudah Anda bayar, seperti OneDrive dari paket Microsoft 365 keluarga atau Dropbox yang Anda pakai untuk kerja, lalu dihapus dari ponsel, tanpa kemungkinan foto yang terhapus ternyata tidak pernah diunggah.

<!-- truncate -->

## Sebelum memulai

- iPhone dengan iOS 15.0 atau lebih baru, dan pengisi daya. Pencadangan pertama mengunggah seluruh perpustakaan.
- Cloud dengan ruang untuk foto-foto tersebut. RcloneView Mobile terhubung langsung ke 68 cloud; panduan ini memakai OneDrive, Dropbox, atau bucket Amazon S3 sebagai contoh. Google Photos tidak bisa menjadi tujuan untuk tugas ini, karena Free up space (PLUS) tidak tersedia untuk tujuan Google Photos.
- Lisensi PLUS. Tidak ada uji coba di dalam aplikasi.
- **Pengaturan Foto iCloud Anda.** Apple menyatakan bahwa jika Foto iCloud aktif, foto yang dihapus di satu perangkat akan terhapus di semua perangkat yang masuk dengan Akun Apple yang sama, per Desember 2026 ([Dukungan Apple](https://support.apple.com/en-us/108922)). Itu tidak masalah jika cloud lain Anda kini menjadi rumah bagi foto-foto ini. Jika Anda ingin salinan iCloud tetap ada, jangan hapus apa pun sampai Anda memutuskan.

## Penyiapan

### Langkah 1 — Dapatkan PLUS di iPhone

1. Instal **RcloneView: Photo Backup** dari App Store.
2. Pilih satu cara untuk mengaktifkan PLUS: beli **Plus Yearly** atau **Plus Lifetime** sebagai pembelian dalam aplikasi, daftarkan kunci lisensi yang sudah ada, atau bawa lisensi lewat impor QR dari RcloneView Desktop (Langkah 2).

Sekarang Anda akan melihat lisensi Anda, bukan "Using RcloneView for free", di area akun pada **Settings**. Pernah membeli PLUS di iPhone lain? Gunakan **Restore Purchases**.

### Langkah 2 — Hubungkan cloud keluarga

1. Di tab **Home**, tambahkan cloud dengan **Add manually**: cari OneDrive atau Dropbox, lalu masuk di halaman yang terbuka di dalam aplikasi. Untuk bucket S3, isi access key, secret key, dan region.
2. Atau, jika cloud sudah disiapkan di komputer pada RcloneView Desktop, klik **Send to Mobile** di sana, lalu ketuk **Import from Desktop** → **Start QR Scan** di iPhone dan masukkan PIN 6 digit. QR berlaku selama 60 detik.

Sekarang Anda akan melihat cloud tersebut di bawah "My clouds". Ketuk sekali untuk memastikan foldernya terbuka.

### Langkah 3 — Mulai Media Backup

1. Buka tab **Media Backup** (PLUS) dan izinkan akses foto. Jika Anda memilih akses terbatas, aplikasi memberi tahu "Only the photos you selected will be backed up"; ketuk **Change selection** untuk memperluasnya.
2. Di "Where do we back up?", pilih cloud dan folder, misalnya `Family/iPhone-Mum`.
3. Biarkan tata letak folder bawaan, **Year / Month folders**.
4. Di "Backup rules", **Only on Wi-Fi** aktif dan **Minimum battery** 30% secara bawaan. Foto dan video disertakan; tangkapan layar tidak disertakan kecuali Anda mengaktifkannya.
5. Ketuk **Start backup**.

Sekarang Anda akan melihat "Looking through your media" lalu jumlah item terus bertambah. Foto HEIC diunggah sebagai HEIC, tanpa konversi. Untuk Live Photo, hanya gambar diamnya yang dicadangkan.

Di iPhone, iOS yang menentukan kapan aplikasi boleh bekerja di latar belakang, jadi sebagian besar unggahan terjadi saat aplikasi terbuka. Untuk proses pertama, biarkan aplikasi terbuka semalaman sambil diisi daya dan terhubung ke Wi-Fi.

### Langkah 4 — Pastikan setiap item sudah sampai di cloud

1. Di tab **Media Backup**, gulir ke bawah ke pengaturan pencadangan.
2. Ketuk **Run check now** di bawah pemeriksaan integritas. Fitur ini membandingkan foto di iPhone dengan salinan di cloud dan mengunggah yang belum ada.
3. Aktifkan **Monthly auto check** agar perbandingan berulang dengan sendirinya.

<img src="/support/images/en/captures/ios/backup-settings-ios-dark-02.png" alt="Pengaturan pencadangan RcloneView Mobile di iPhone: Folder structure disetel ke Year / Month, sakelar Monthly auto check, Run check now, Delete backed-up photos from phone, dan Disable backup" class="img-phone img-center" />

Sekarang Anda akan melihat "All items verified (\{count\})". Jika tertulis "Missing files detected", biarkan unggahan selesai lalu jalankan pemeriksaan lagi.

## Kosongkan ruang

### Langkah 5 — Jalankan pemeriksaan sebelum menghapus

1. Di daftar pengaturan yang sama, ketuk **Delete backed-up photos from phone**.
2. Baca layar awal: layar ini menyebutkan berapa banyak item tercadang yang akan diperiksa, bahwa setiap item dibandingkan dengan salinan cloud-nya, dan bahwa cloud tidak disentuh.
3. Ketuk **Start check**.

<img src="/support/images/en/captures/ios/free-up-space-intro-ios-dark-01.png" alt="Layar awal Delete backed-up photos from phone di RcloneView Mobile: 48 item tercadang akan diperiksa terhadap salinan cloud-nya, cloud tidak disentuh, item yang dihapus dapat dipulihkan selama 30 hari, dan tombol Start check" class="img-phone img-center" />

Di balik layar, setiap item diperiksa ulang terhadap cloud berdasarkan hash cloud, ukuran, dan checksum yang dicatat saat diunggah. Hanya yang benar-benar cocok yang ditawarkan.

### Langkah 6 — Tinjau, lalu hapus

1. Lihat ringkasannya: jumlah item dan ruang yang dipakainya, dikelompokkan per bulan.
2. Periksa item yang dikecualikan dan alasannya. "Original is only in iCloud" berarti versi asli lengkapnya tidak ada di iPhone, sehingga aplikasi tidak menawarkannya untuk dihapus. "Edited — the original wasn't backed up" membuat foto yang Anda edit tetap di ponsel. Live Photos dikecualikan secara bawaan; menyertakannya akan menghilangkan bagian geraknya.
3. Ketuk `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Hasil pemeriksaan di RcloneView Mobile: 48 item yang dapat dihapus, sekitar 136 MB, foto dikelompokkan per bulan dan semuanya terpilih, dengan tombol Remove 48 (136 MB)" class="img-phone img-center" />

## Periksa bahwa berhasil

1. Periksa lagi ruang kosong iPhone di aplikasi Pengaturan iOS.
2. Buka album **Baru Dihapus** di aplikasi Foto: item yang dihapus menunggu di sana selama 30 hari.
3. Di RcloneView Mobile, buka cloud pada tab **Home** dan masuk ke folder bulan ini. Semua salinan ada di sana; Free up space tidak pernah menghapus file cloud.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone dan Android

| | iPhone | Android |
|---|---|---|
| Free up space | Tersedia | Android 11 atau lebih baru |
| Ke mana item yang dihapus pergi | "Baru Dihapus" di Foto, 30 hari | Tempat sampah sistem ditambah **Trash** milik aplikasi, 30 hari |
| Pencadangan di latar belakang | Saat iOS mengizinkan; sebagian besar saat aplikasi terbuka | Terus berjalan sebagai layanan latar depan |
| Mendapatkan PLUS | Pembelian dalam aplikasi, kunci lisensi, atau impor QR dari Desktop | Kunci lisensi, atau impor QR dari RcloneView Desktop |

## Saat gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| "Media backup is a PLUS feature" | Tidak ada PLUS di iPhone ini | Beli di aplikasi, gunakan **Restore Purchases**, atau impor dari Desktop |
| Pencadangan hampir tidak bergerak semalaman | Aplikasi ditutup; iOS hanya sesekali menjalankannya di latar belakang | Biarkan terbuka sambil diisi daya dan terhubung ke Wi-Fi |
| "Backup hasn't progressed for a day" | Pencadangan menunggu Wi-Fi atau baterai, atau item terus gagal | Periksa aturan pencadangan dan baca alasan kegagalan, lalu ketuk **Retry** |
| Banyak foto tercantum sebagai "Original is only in iCloud" | Versi aslinya ada di iCloud, bukan di iPhone | Tidak ada yang perlu diperbaiki: foto ini tidak dihapus, jadi tidak ada yang hilang |
| Item yang ditawarkan lebih sedikit dari perkiraan | Sebagian belum cocok dengan salinan cloud-nya | **Run check now**, lalu **Start check** lagi |

## FAQ

**Apakah ini akan menghapus foto dari cloud saya?** Tidak. Pencadangan hanya menyalin, dan salinan cloud tidak pernah disentuh saat Anda mengosongkan ruang.

**iPhone pasangan saya memakai akun iCloud yang sama. Apa yang terjadi?** Jika Foto iCloud aktif, foto yang dihapus hilang dari semua perangkat di Akun Apple tersebut, jadi sepakati dulu.

**Bisakah saya memilih album tertentu saja?** Tidak ada pemilihan per album. Dengan akses foto terbatas, hanya foto yang Anda pilih yang dicadangkan.

## Apa yang gratis dan apa yang memerlukan PLUS

- Menambahkan OneDrive, Dropbox, atau S3, impor QR dari Desktop, menjelajah dan mengunduh: Gratis
- Media Backup dengan pemeriksaan integritas: PLUS
- Delete backed-up photos from phone (Free up space): PLUS

Di iPhone, PLUS adalah pembelian dalam aplikasi; di Android Anda mengaktifkannya dengan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Jaga juga keamanan salinan cloud: [Pencadangan 3-2-1 di Rumah](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) menunjukkan cara menaruh salinan kedua di NAS dari komputer Anda. Jika Anda juga memakai RcloneView Desktop, impor semua remote-nya dengan satu QR, dan satu lisensi PLUS mencakup kedua aplikasi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [Dukungan Apple — menghapus foto saat Foto iCloud aktif](https://support.apple.com/en-us/108922)

---

**Panduan Terkait:**

- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Penyimpanan Google Penuh? Tetap Cadangkan Foto Ponsel Baru di Cloud Lain](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [Pencadangan 3-2-1 di Rumah: NAS Ditambah Satu Cloud, Disiapkan dari Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
