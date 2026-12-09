---
slug: stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview
title: "Penyimpanan Google Penuh? Tetap Cadangkan Foto Ponsel Baru di Cloud Lain — OneDrive, Dropbox, atau pCloud"
authors:
  - steve
description: "Penyimpanan Google penuh? Tetap cadangkan foto ponsel baru di OneDrive, Dropbox, atau pCloud dengan Media Backup di RcloneView Mobile, di iPhone dan Android, langkah demi langkah."
keywords:
  - 'Penyimpanan Google penuh? Cadangkan foto ponsel baru di cloud lain'
  - penyimpanan Google penuh foto ponsel
  - cadangkan foto ponsel ke OneDrive alih-alih Google Foto
  - pencadangan otomatis foto iPhone ke Dropbox
  - cadangkan foto Android ke pCloud
  - pencadangan foto keluarga tanpa Google One
  - pencadangan foto otomatis ke cloud lain
  - RcloneView Mobile Media Backup
  - aplikasi RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Penyimpanan Google Penuh? Tetap Cadangkan Foto Ponsel Baru di Cloud Lain — OneDrive, Dropbox, atau pCloud

:::tip[Jawaban singkat]

- Arahkan pencadangan foto ponsel ke cloud yang masih punya ruang: **Media Backup** (PLUS) di RcloneView Mobile mengunggah foto dan video di ponsel Anda ke folder OneDrive, Dropbox, atau pCloud, dan terus menambahkan yang baru.
- Enam langkah di aplikasi pada iPhone atau Android, lalu matikan pencadangan di Google Foto agar foto baru tidak lagi dihitung ke kuota Google. Siapkan login OneDrive, Dropbox, atau pCloud Anda.
- Menambahkan cloud dan menjelajah file itu Gratis. Media Backup adalah PLUS: iPhone lewat pembelian dalam aplikasi; Android dengan kunci lisensi, atau impor QR dari RcloneView Desktop.
- **Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Spanduk "penyimpanan penuh" terus muncul, dan penyebabnya adalah foto anak-anak Anda. Penyimpanan gratis setiap Akun Google dipakai bersama oleh Gmail, Google Drive, dan Google Foto ([Bantuan Google One](https://support.google.com/googleone/answer/9312312), per Desember 2026), jadi setiap video pentas sekolah yang baru juga menghabiskan ruang email Anda. Anda sudah membayar paket keluarga Microsoft 365, akun Dropbox, atau pCloud, dan Anda lebih suka foto baru disimpan di sana.

<!-- truncate -->

## Apa yang berubah, dan apa yang tidak

- **Ini mencakup foto dan video di ponsel Anda**: yang sudah ada dan setiap foto baru yang Anda ambil.
- **Ini tidak memindahkan koleksi Google Foto Anda yang sudah ada.** Aplikasi pihak ketiga tidak bisa membacanya melalui API Google: sejak 31 Maret 2025, Google Photos Library API hanya mengelola media yang diunggah oleh aplikasi itu sendiri ([Google Photos APIs updates](https://developers.google.com/photos/support/updates), per Desember 2026). Untuk mendapatkan salinan semua yang sudah ada di Google Foto, gunakan Google Takeout, seperti di [Cadangkan Google Foto dengan Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

## Sebelum mulai

- Ponsel dengan iOS 15 atau lebih baru, atau Android 7.0 atau lebih baru.
- Akun OneDrive, Dropbox, atau pCloud dengan ruang untuk foto Anda, beserta kata sandinya.
- Lisensi PLUS: Media Backup (PLUS) membutuhkannya, dan aplikasi tidak punya uji coba di dalam aplikasi.
- Wi-Fi dan pengisi daya di dekat Anda untuk proses pertama: semua yang sudah ada di ponsel akan diunggah.

## Pengaturan

### Langkah 1 — Pasang aplikasi dan dapatkan PLUS

1. Pasang **RcloneView: Photo Backup** dari App Store atau Google Play.
2. Dapatkan PLUS:
   - **iPhone:** beli di aplikasi ("Plus Yearly" atau "Plus Lifetime"). Pembelian juga mengirim kunci lisensi ke email Anda, yang juga diterima RcloneView Desktop.
   - **Android:** gunakan **Register license** dengan email dan kunci 16 karakter Anda, atau impor QR dari RcloneView Desktop.

Sekarang Anda akan melihat lisensi Anda di **Settings**, misalnya "Lifetime License" atau "Subscription · until \{date\}", bukan "Using RcloneView for free".

### Langkah 2 — Tambahkan OneDrive, Dropbox, atau pCloud

1. Di layar pertama, ketuk **Add manually** (atau **Import** jika cloud sudah ada di RcloneView Desktop).
2. Di "Add a cloud", ketik `OneDrive`, `Dropbox`, atau `pCloud` di kotak pencarian lalu pilih.
3. Masuk di halaman yang terbuka di dalam aplikasi dan izinkan akses.

Sekarang Anda akan melihat cloud tersebut di bawah "My clouds" pada tab **Home**. Ketuk dan buka sebuah folder sekali, untuk memastikan login berfungsi.

### Langkah 3 — Buka Media Backup dan izinkan akses foto

1. Ketuk tab **Media Backup** dan ikuti pengantarnya.
2. Izinkan akses ke foto dan video saat ponsel memintanya.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="Layar pertama Media Backup di RcloneView Mobile: Keep your photos and videos safe, dengan kartu cloud apa pun, hanya Wi-Fi, dan tidak pernah menghapus file cloud, serta tombol Start backup" class="img-phone img-center" />

Di iPhone, jika Anda hanya mengizinkan sebagian foto, aplikasi menampilkan "Only the photos you selected will be backed up". Untuk arsip keluarga, izinkan akses penuh, atau ketuk "Change selection" nanti.

Sekarang layar berikutnya akan bertanya "Where do we back up?".

### Langkah 4 — Pilih cloud dan folder

1. Di "Where do we back up?", ketuk cloud dari Langkah 2.
2. Tetapkan folder cadangan. Jika kedua orang tua mencadangkan ke OneDrive atau Dropbox yang sama, beri setiap ponsel foldernya sendiri, misalnya `photos-mom` dan `photos-dad`.
3. Periksa path lengkap di baris pratinjau.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Layar Where do we back up? di RcloneView Mobile dengan Home NAS WebDAV dipilih di antara SFTP Server, S3 Archive, dan Encrypted NAS, media-backup diisi sebagai folder cadangan, dan pratinjau path" class="img-phone img-center" />

Tangkapan layar menampilkan server demo; cloud Anda muncul di daftar yang sama.

Setiap ponsel memiliki satu tujuan pencadangan.

### Langkah 5 — Pilih tata letak folder

1. Di "Folder layout", pertahankan **Year / Month folders**, bawaannya.

Folder tahun dan bulan membuat "Natal 2026" mudah ditemukan bertahun-tahun kemudian.

### Langkah 6 — Atur aturan dan mulai

1. Di "Backup rules", biarkan **Only on Wi-Fi** aktif, agar liburan ke luar negeri tidak menghabiskan kuota data Anda.
2. Biarkan **Minimum battery** di 30%.
3. Biarkan **Photos** dan **Videos** aktif. Tangkapan layar nonaktif secara bawaan; aktifkan hanya jika Anda menginginkannya.
4. Ketuk **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Layar Backup rules di RcloneView Mobile dengan Only on Wi-Fi aktif, Minimum battery 30 persen, Photos dan Videos aktif, Screenshots nonaktif, dan tombol Start backup" class="img-phone img-center" />

Sekarang Anda akan melihat "Looking through your media" selama aplikasi memindai, lalu jumlah unggahan. Foto diunggah dalam format aslinya: HEIC tetap HEIC, dan pasangan RAW+JPG diunggah keduanya.

### Langkah 7 — Hentikan Google Foto memenuhi penyimpanan Google

Lakukan ini hanya setelah pemeriksaan integritas di "Periksa hasilnya" menyatakan semua item terverifikasi, agar tidak pernah ada celah.

1. Buka aplikasi Google Foto dan ketuk foto profil Anda.
2. Ketuk **Photos settings** › **Backup**, lalu matikan **Backup** ([Bantuan Google Foto](https://support.google.com/photos/answer/6193313), langkah untuk Android, per Desember 2026).

Sekarang Anda akan melihat sakelar **Backup** nonaktif di Google Foto; foto baru hanya masuk ke cloud Anda yang lain.

## Periksa hasilnya

1. Di tab **Media Backup**, ketuk **Run check now** di bawah "Check backup integrity". Ini membandingkan media di ponsel Anda dengan salinan di cloud.
2. Tunggu hingga muncul "All items verified (\{count\})". Jika muncul "Missing files detected", aplikasi mengunggah ulang yang hilang; jalankan pemeriksaan lagi setelahnya.
3. Aktifkan **Monthly auto check**.
4. Buka cloud di tab **Home**, atau di komputer Anda, dan lihat isi folder `Year/Month`.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone dan Android

| | iPhone | Android |
|---|---|---|
| Unggahan di latar belakang | iOS yang menentukan kapan aplikasi boleh berjalan di latar belakang, jadi sebagian besar unggahan terjadi saat aplikasi terbuka. Sesekali buka aplikasi saat terhubung Wi-Fi | Berjalan sebagai layanan latar depan. Atur penggunaan baterai aplikasi ke "Unrestricted" agar penghemat baterai dari produsen ponsel tidak menghentikannya |
| Live Photos | Hanya gambar diamnya yang dicadangkan | — |
| Mendapatkan PLUS | Pembelian dalam aplikasi | Kunci lisensi, atau impor QR dari RcloneView Desktop |
| Free up space (PLUS) | Tersedia | Android 11 atau lebih baru |

## Lebih lanjut: kosongkan juga ponsel

Setelah pemeriksaan menyatakan semuanya terverifikasi, **Free up space** (PLUS, di dalam Media Backup) hanya menghapus dari ponsel item yang cocok dengan salinan cloud-nya. Ketuk **Start check**, lalu tombol `Remove {count} ({size})`. Item yang dihapus masuk ke "Baru Dihapus" di iPhone, atau ke sampah sistem dan **Trash** aplikasi di Android, selama 30 hari. Salinan di OneDrive, Dropbox, atau pCloud tidak pernah disentuh. Di iPhone dengan Foto iCloud aktif, menghapus foto juga menghapusnya dari iCloud dan perangkat Apple Anda yang lain.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| "Media backup is a PLUS feature" | Tidak ada lisensi PLUS di ponsel ini | Beli PLUS di aplikasi (iPhone), atau **Register license** / impor QR dari desktop (Android) |
| "Backup hasn't progressed for a day" | Tidak ada Wi-Fi, atau baterai di bawah **Minimum battery** | Sambungkan ke Wi-Fi dan isi daya, atau sesuaikan "Backup rules" |
| Unggahan berhenti saat aplikasi ditutup (Android) | Penghemat baterai membatasi aplikasi | Atur penggunaan baterai ke "Unrestricted" |
| Unggahan sangat lambat di iPhone | iOS hanya sesekali mengizinkan aplikasi berjalan di latar belakang | Biarkan aplikasi terbuka saat terhubung Wi-Fi dan mengisi daya sampai proses pertama selesai |
| Sebuah item gagal dengan pesan masuk | Login OneDrive, Dropbox, atau pCloud kedaluwarsa | Gunakan "Re-authenticate" pada cloud, lalu ketuk **Retry** |

## FAQ

**Apakah ini mengosongkan ruang di akun Google saya?** Tidak dengan sendirinya. Ini menghentikan foto baru menambah pemakaian setelah pencadangan Google Foto dimatikan. Ruang baru kembali saat Anda menghapus item dari Google Foto, jadi buat salinan Takeout terlebih dahulu.

**Apakah ini berfungsi dengan 68 cloud atau hanya tiga ini?** RcloneView Mobile berfungsi dengan 68 cloud. OneDrive, Dropbox, dan pCloud hanyalah pilihan umum bagi keluarga.

## Apa yang gratis dan apa yang butuh PLUS

- Menambahkan OneDrive, Dropbox, atau pCloud, menjelajah, mengunggah, dan mengunduh file: Gratis.
- Media Backup (pencadangan foto dan video otomatis): PLUS.
- Check backup integrity: PLUS, bagian dari Media Backup.
- Free up space: PLUS (Android 11 atau lebih baru di Android).

iPhone: beli PLUS di aplikasi. Android: aktifkan dengan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Sudah punya foto beberapa tahun di Google Foto? Ekspor sekali dengan Google Takeout dan salin ke cloud yang sama, mengikuti [Cadangkan Google Foto dengan Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview). Jika Anda memakai RcloneView di komputer, Anda bisa mengimpor semua remote-nya dengan satu QR (**Send to Mobile**) alih-alih masuk lagi di setiap ponsel, dan satu lisensi PLUS mencakup kedua aplikasi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [Bantuan Google One: Cara kerja penyimpanan Google Anda](https://support.google.com/googleone/answer/9312312) · [Bantuan Google Foto: Mencadangkan foto & video](https://support.google.com/photos/answer/6193313) · [Google Photos APIs: pembaruan](https://developers.google.com/photos/support/updates)

---

**Panduan Terkait:**

- [Jenis Lisensi RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/free-license-vs-plus-license)
- [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Cara Mencadangkan Google Foto ke Drive Eksternal atau NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Penyimpanan Cloud Penuh? 5 Cara Mengosongkan Ruang di Beberapa Cloud](https://rcloneview.com/support/blog/cloud-storage-full-free-up-space-multiple-clouds-rcloneview)

<CloudSupportGrid />
