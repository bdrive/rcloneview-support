---
slug: gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview
title: "Alternatif Langganan GoPro: Cadangkan Klip di Ponsel ke Cloud Anda Sendiri — Google Drive, OneDrive, atau Backblaze B2"
authors:
  - kai
description: "Alternatif langganan GoPro: RcloneView Mobile mencadangkan klip action cam di ponsel Anda ke Google Drive, OneDrive, atau Backblaze B2 dan memverifikasinya."
keywords:
  - Alternatif langganan GoPro cadangkan klip di ponsel ke cloud Anda sendiri
  - alternatif langganan GoPro
  - cadangkan klip GoPro dari ponsel ke Google Drive
  - cadangkan video action cam ke OneDrive
  - cadangkan video ponsel ke Backblaze B2
  - pencadangan rekaman kamera aksi tanpa langganan
  - pencadangan video otomatis Android iPhone ke cloud sendiri
  - RcloneView Mobile Media Backup video
  - verifikasi pencadangan video ponsel di cloud
tags:
  - RcloneView
  - mobile
  - backup
  - google-drive
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Alternatif Langganan GoPro: Cadangkan Klip di Ponsel ke Cloud Anda Sendiri — Google Drive, OneDrive, atau Backblaze B2

:::tip[Jawaban singkat]

- Simpan klip dari aplikasi kamera ke galeri foto ponsel, lalu biarkan **Media Backup** (PLUS) di RcloneView Mobile menyalin setiap foto dan video baru ke sebuah folder di Google Drive, OneDrive, atau Backblaze B2.
- Lima langkah di ponsel: aktifkan PLUS, tambahkan cloud, pilih folder, tata letak, dan aturan. **Check backup integrity** (PLUS) memastikan setiap klip sudah sampai.
- Menambahkan cloud dan menjelajahinya gratis. iPhone: pembelian dalam aplikasi. Android: kunci lisensi, atau impor QR dari RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Anda merekam dengan action cam, memindahkan klip terbaik ke ponsel lewat aplikasi kamera, dan satu-satunya salinan lain ada di cloud berlangganan yang sedang Anda pertimbangkan untuk dihentikan. Anda ingin klip itu ada di penyimpanan yang sudah Anda bayar atau Anda kendalikan, diunggah dari Wi-Fi hotel dan perkemahan yang putus di tengah file 4K.

<!-- truncate -->

## Sebelum mulai

- **Klip harus ada di galeri foto ponsel.** Media Backup (PLUS) membaca Foto di iPhone dan galeri di Android. Simpan atau ekspor setiap klip ke sana dari aplikasi GoPro Quik (atau aplikasi DJI). RcloneView tidak terhubung ke kamera atau ke cloud GoPro dan tidak bisa mengimpor dari sana.
- **Mau berhenti berlangganan?** Periksa ketentuan GoPro sebelum membatalkan, agar Anda tahu apa yang terjadi pada rekaman yang tersimpan di cloud mereka.
- **Ponsel** dengan iOS 15 atau lebih baru, atau Android 7.0 atau lebih baru.
- **Akun cloud:** Google Drive, OneDrive, atau bucket Backblaze B2 dengan **Application Key ID** dan **Application Key** ([Backblaze: membuat kunci aplikasi](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
- **Lisensi PLUS.** Media Backup memerlukannya, dan aplikasi ini tidak punya uji coba dalam aplikasi.

## Menyiapkan

### Langkah 1 — Pasang aplikasi dan aktifkan PLUS

1. Pasang **RcloneView: Photo Backup** dari Google Play atau App Store.
2. iPhone: beli PLUS di aplikasi ("Plus Yearly" atau "Plus Lifetime"). Android: buka **Settings** › License Management dan gunakan **Register license** (email dan kunci 16 karakter), atau **Import QR from desktop**.

Sekarang Anda seharusnya melihat lisensi Anda, bukan "Using RcloneView for free", di **Settings**.

### Langkah 2 — Tambahkan cloud Anda

1. Di layar orientasi ketuk **Add manually**, atau buka pemilih **Add a cloud** dari **Home**.
2. **Google Drive atau OneDrive:** ketik namanya di kotak pencarian, pilih, lalu masuk di browser dalam aplikasi.
3. **Backblaze B2:** cari `b2`, pilih, lalu masukkan Key ID di `account` dan Application Key di `key` ([rclone B2](https://rclone.org/b2/)).
4. Beri nama remote, misalnya `ClipsB2`, lalu simpan.

Sekarang Anda seharusnya melihat cloud di bawah "My clouds" pada tab **Home**. Aplikasi ini terhubung langsung ke 68 cloud, tanpa server perantara. Sudah disiapkan di RcloneView Desktop? Ketuk **Import** sebagai gantinya, pindai QR **Send to Mobile**, dan masukkan PIN 6 digit; tidak perlu masuk lagi.

Google Drive di ponsel masuk melalui klien OAuth bersama milik rclone, jadi kami tidak bisa menjanjikan berapa lama login itu tetap stabil. Untuk arsip yang ingin Anda lupakan, B2 menggunakan kunci.

### Langkah 3 — Pilih folder tujuan

1. Buka tab **Media Backup**, lewati pengantar, dan izinkan akses ke foto dan video.
2. Di bawah "Where do we back up?", pilih cloud Anda dan ketik sebuah folder, misalnya `action-cam`.

Sekarang Anda seharusnya melihat cloud dan folder terpilih. Hanya ada satu tujuan pencadangan per ponsel, jadi pilih cloud yang ingin Anda pertahankan.

### Langkah 4 — Pilih tata letak folder

1. Di bawah "Folder layout", biarkan **Year / Month folders**.

Sekarang Anda seharusnya melihat tata letak di ringkasan. Perjalanan bulan Juli masuk ke `2026/07`.

### Langkah 5 — Atur aturan dan mulai

1. Di bawah "Backup rules", biarkan **Only on Wi-Fi** aktif (default), agar klip 4K tidak pernah memakai data seluler Anda.
2. Biarkan **Minimum battery** di 30%.
3. Biarkan **Videos** aktif. Matikan **Photos** jika Anda hanya ingin klip; tangkapan layar nonaktif secara default.
4. Ketuk **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Layar Backup rules RcloneView Mobile dengan Only on Wi-Fi aktif, Minimum battery 30%, Photos dan Videos aktif, Screenshots nonaktif, dan tombol Start backup" class="img-phone img-center" />

Sekarang Anda seharusnya melihat "Looking through your media" saat aplikasi memindai galeri, lalu jumlah unggahan. Klip baru dan yang sudah ada diunggah dalam format aslinya.

## Mengunggah klip besar lewat Wi-Fi perjalanan

- **Unggahan gagal:** Media Backup menampilkan alasan setiap kegagalan dengan bahasa sederhana, beserta **Retry**. Ketuk setelah Anda mendapat Wi-Fi yang lebih baik.
- **Jeda:** Anda bisa menjeda pencadangan kapan saja, bahkan saat sedang menunggu Wi-Fi atau pengisian daya.
- **Macet:** jika tidak ada kemajuan selama sehari, Anda menerima "Backup hasn't progressed for a day".
- **Android:** pencadangan terus berjalan di latar belakang. Jika pengelola baterai produsen ponsel menghentikannya, atur penggunaan baterai aplikasi ke **Unrestricted**.
- **iPhone:** iOS yang menentukan kapan aplikasi boleh bekerja di latar belakang, jadi sebagian besar unggahan terjadi saat aplikasi terbuka. Saat bepergian, buka aplikasi di Wi-Fi sambil mengisi daya ponsel semalaman.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="Layar Media backup RcloneView Mobile yang menampilkan DONE 48 of 48 items, folder tujuan dengan Year / Month folders dan Photos + Videos, Done 48, Pending 0, Errors 0, aturan pencadangan, dan kartu Check backup integrity" class="img-phone img-center" />

Tangkapan layar memakai tujuan WebDAV demo; milik Anda menampilkan cloud dan folder Anda. **Done**, **Pending**, dan **Errors** memberi tahu sekilas apakah masih ada klip dalam antrean.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Periksa bahwa berhasil

1. Di tab **Home**, buka cloud Anda dan masuk ke `action-cam/2026/…`. Klip Anda seharusnya ada di sana.
2. Di tab **Media Backup**, ketuk **Check backup integrity** (PLUS), lalu **Run check now**. Aplikasi membandingkan media di ponsel dengan cloud.
3. Aktifkan **Monthly auto check**.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Layar Media backup RcloneView Mobile dengan pesan All items verified (48) setelah pemeriksaan integritas" class="img-phone img-center" />

Sekarang Anda seharusnya melihat "All items verified (N)". "Missing files detected" berarti beberapa klip tidak pernah sampai; pemeriksaan akan mengunggahnya lagi.

## iPhone dan Android

| | Android | iPhone |
|---|---|---|
| Pencadangan latar belakang | Terus berjalan; atur penggunaan baterai ke **Unrestricted** | Oportunistik; sebagian besar unggahan terjadi saat aplikasi terbuka |
| Akses foto | Membaca file asli beserta data lokasi | "Only the photos you selected will be backed up" jika Anda memberi akses terbatas |
| Mendapatkan PLUS | Kunci lisensi, atau impor QR dari RcloneView Desktop | Pembelian dalam aplikasi, kunci lisensi, atau impor QR |

## Saat gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Sebuah klip tidak pernah muncul di pencadangan | Klip masih hanya ada di aplikasi kamera, belum di galeri foto | Simpan ke Foto atau galeri ponsel, lalu tunggu pemindaian berikutnya |
| "Media backup is a PLUS feature" | Tidak ada lisensi PLUS di ponsel | Aktifkan PLUS (Langkah 1) |
| Unggahan menunggu berjam-jam | **Only on Wi-Fi** aktif dan ponsel memakai data seluler, atau baterai di bawah 30% | Sambungkan ke Wi-Fi dan isi daya; di iPhone, biarkan aplikasi terbuka |
| Item gagal di Media Backup | Wi-Fi terputus di tengah unggahan | Ketuk **Retry** dengan koneksi yang stabil |
| Unggahan Google Drive berhenti dengan pesan login | Login kedaluwarsa | Ketuk **Re-authenticate** pada remote |

## FAQ

**Jika saya menghapus klip di ponsel, apakah klip itu juga dihapus dari cloud?** Tidak. Media Backup hanya menyalin: "We never delete cloud files".

**Bisakah saya menghapus klip dari ponsel sesudahnya?** Ya, dengan **Free up space** (PLUS) di dalam Media Backup. Fitur ini hanya menghapus item yang cocok dengan salinan cloud-nya, dan item itu tetap ada di tempat sampah ponsel selama 30 hari. Jika Foto iCloud aktif, penghapusan juga sampai ke iCloud. Di Android fitur ini memerlukan Android 11+.

## Apa yang gratis dan apa yang butuh PLUS

- Menambahkan Google Drive, OneDrive, atau B2, impor QR dari desktop, menjelajah, dan transfer: Gratis
- Media Backup: PLUS
- Check backup integrity: PLUS
- Free up space: PLUS (Android 11+ di Android)

iPhone: beli PLUS melalui pembelian dalam aplikasi. Android: kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Juga mengedit di komputer? RcloneView Desktop mengirim semua remote-nya ke ponsel dengan satu QR, dan satu lisensi PLUS mencakup kedua aplikasi. Lihat [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel Anda](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [rclone B2](https://rclone.org/b2/) · [Backblaze: membuat kunci aplikasi](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Panduan terkait:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Kosongkan penyimpanan iPhone tanpa kehilangan foto: hapus hanya yang sudah terverifikasi di cloud Anda](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Cadangkan foto Android ke OneDrive, lalu kosongkan ruang ponsel dengan aman](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)
- [Kirim rekaman mentah ke Google Drive editor video Anda tanpa mengunduhnya dulu](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
