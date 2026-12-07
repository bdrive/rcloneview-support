---
slug: back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview
title: "Cadangkan Foto Android ke NAS Synology Secara Otomatis (Tanpa Synology Photos) — melalui SMB, SFTP, atau WebDAV"
authors:
  - casey
description: "Cadangkan foto Android ke NAS Synology secara otomatis dengan RcloneView Mobile melalui SMB, SFTP, atau WebDAV — tanpa Synology Photos, cukup folder bersama dan aplikasinya."
keywords:
  - Cadangkan foto Android ke NAS Synology secara otomatis (tanpa Synology Photos)
  - cadangkan foto Android ke NAS Synology
  - pencadangan foto Android Synology tanpa Synology Photos
  - pencadangan foto Android melalui SMB
  - pencadangan foto Android melalui SFTP
  - pencadangan foto Android melalui WebDAV
  - aplikasi Android pencadangan foto NAS Synology
  - RcloneView Mobile Media Backup NAS
  - pencadangan ponsel otomatis ke NAS rumah
tags:
  - RcloneView
  - mobile
  - android
  - synology
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cadangkan Foto Android ke NAS Synology Secara Otomatis (Tanpa Synology Photos) — melalui SMB, SFTP, atau WebDAV

:::tip[Jawaban singkat]

- RcloneView Mobile terhubung langsung ke folder bersama di Synology Anda melalui SMB, SFTP, atau WebDAV, dan **Media Backup** (PLUS) menyalin foto dan video baru maupun yang sudah ada ke sana di latar belakang. Tidak ada yang dipasang di NAS selain layanan file.
- Enam langkah: siapkan pengguna dan folder di DSM, aktifkan PLUS, tambahkan NAS, lalu pilih folder, tata letak, dan aturan. Siapkan alamat NAS, pengguna, dan kata sandi.
- Menambahkan NAS dan menjelajahinya gratis. Media Backup adalah PLUS; di Android Anda mengaktifkannya dengan kunci lisensi, atau impor QR dari RcloneView Desktop.

:::

Synology Anda sudah menyimpan dokumen keluarga dan cadangan laptop lama, dan Anda ingin rol kamera ponsel juga ada di sana, tanpa memasang paket foto. Anda ingin setiap foto dan video baru dari ponsel Android tersalin sendiri ke folder NAS selama ponsel terhubung ke Wi-Fi rumah.

<!-- truncate -->

## Sebelum mulai

- Ponsel Android dengan Android 7.0 atau lebih baru.
- NAS Synology di jaringan rumah Anda, dengan alamat lokalnya (misalnya `192.168.1.20`) atau nama host.
- Pengguna DSM yang dapat menulis ke satu folder bersama. Pengguna khusus dan folder seperti `phone-backup` menjaga cadangan terpisah dari data lain.
- Satu layanan file yang diaktifkan di DSM: SMB, SFTP, atau WebDAV (lihat tabel di bawah).
- Lisensi PLUS: Media Backup (PLUS) memerlukannya, dan aplikasi tidak memiliki uji coba di dalam aplikasi.
- Proses pertama mengunggah seluruh rol kamera: mulailah dengan Wi-Fi sambil mengisi daya ponsel.

Pencadangan menulis file biasa ke folder bersama. Tidak perlu Synology Photos atau paket lain di NAS.

## Pilih cara ponsel menjangkau NAS

RcloneView Mobile menjangkau NAS melalui backend protokol rclone, bagian dari 68 cloud-nya. Pilih yang sudah disediakan NAS Anda.

| Protokol | Aktifkan di DSM | Yang diminta formulir aplikasi |
|---|---|---|
| SMB | Layanan SMB ([Synology: layanan file Windows/macOS](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_winmacnfs_winmac)). Jika komputer Anda sudah bisa membuka folder bersama NAS, layanan ini aktif | `host`, `user`, `pass`; nama share adalah folder pertama dalam path ([rclone SMB](https://rclone.org/smb/)) |
| SFTP | Layanan SFTP ([Synology: SFTP](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_ftp_sftp)) | `host`, `user`, `pass`, dan `port` jika Anda mengubahnya ([rclone SFTP](https://rclone.org/sftp/)) |
| WebDAV | Paket WebDAV Server ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)) | **Url**, **User**, **Pass** ([rclone WebDAV](https://rclone.org/webdav/)) |

Alamat lokal seperti `192.168.1.20` hanya menjangkau NAS dari jaringan rumah Anda. Unggahan dari tempat lain gagal dan menunggu **Retry**, cocok untuk ponsel yang pulang ke rumah setiap malam.

## Siapkan

### Langkah 1 — Siapkan pengguna dan folder di NAS

1. Di DSM, buat folder bersama untuk cadangan, misalnya `phone-backup`.
2. Beri pengguna DSM Anda izin baca/tulis pada folder itu.
3. Aktifkan layanan file yang Anda pilih di atas.

Sekarang Anda seharusnya bisa membuka `phone-backup` dari komputer dengan kata sandi pengguna tersebut.

### Langkah 2 — Pasang aplikasi dan aktifkan PLUS

1. Pasang **RcloneView: Photo Backup** dari Google Play.
2. Di **Settings**, buka License Management dan gunakan **Register license** (email Anda dan kunci 16 karakter). Jika RcloneView Desktop di komputer Anda sudah PLUS, **Import QR from desktop** membawa lisensi bersama remote Anda.

Sekarang Anda seharusnya melihat lisensi Anda, bukan "Using RcloneView for free", di **Settings**.

### Langkah 3 — Tambahkan NAS

1. Di layar orientasi, ketuk **Add manually**, atau buka pemilih **Add a cloud** nanti.
2. Lihat di bawah "File Servers", atau ketik `WebDAV`, `SFTP`, atau `SMB` di kotak pencarian.
3. Beri nama remote, misalnya `My NAS`, dan isi kolom dari tabel. Untuk WebDAV, **Url** adalah alamat NAS Anda dengan port WebDAV Server dan `https://`.
4. Ketuk **Save and verify**.

Sekarang Anda seharusnya melihat `My NAS` di bawah "My clouds" pada tab **Home**. Buka dan telusuri ke `phone-backup` untuk memastikan pengguna dapat melihat folder tersebut.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formulir Add WebDAV RcloneView Mobile dengan nama remote My NAS, Url https://nas.example.com/webdav, pengguna demo, kolom Pass kosong, Advanced settings, dan tombol Save and verify" class="img-phone img-center" />

Alamat pada tangkapan layar hanyalah contoh. Kata sandi disimpan di Android Keystore.

Sudah punya NAS di RcloneView Desktop? Pilih **Import**, pindai QR **Send to Mobile**, dan masukkan PIN 6 digit. Anda tidak perlu mengetik alamat dan kata sandi.

### Langkah 4 — Arahkan Media Backup ke folder NAS

1. Ketuk tab **Media Backup**, lewati pengantar, dan izinkan akses ke foto dan video.
2. Di "Where do we back up?", pilih `My NAS`.
3. Tetapkan folder cadangan di dalam share Anda, misalnya `phone-backup/media-backup` (pada SMB, nama share ada di depan).

Sekarang Anda seharusnya melihat NAS terpilih dan path tujuan lengkap di pratinjau.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Layar Where do we back up? RcloneView Mobile dengan remote Home NAS WebDAV terpilih, SFTP Server, S3 Archive, dan Encrypted NAS juga tercantum, media-backup sebagai folder cadangan, dan pratinjau path" class="img-phone img-center" />

Tangkapan layar memakai remote demo bernama Home NAS WebDAV; daftar Anda menampilkan `My NAS`. Satu ponsel punya satu tujuan cadangan. Pilih NAS di sini, dan salin lanjut dari NAS jika Anda ingin salinan kedua (lihat Lebih lanjut).

### Langkah 5 — Pilih tata letak folder

1. Di "Folder layout", biarkan **Year / Month folders**.

Sekarang Anda seharusnya melihat tata letak di ringkasan; NAS mendapat folder bergaya `2026/12`.

### Langkah 6 — Atur aturan pencadangan dan mulai

1. Di "Backup rules", biarkan **Only on Wi-Fi** aktif dan **Minimum battery** di 30%.
2. Biarkan **Photos** dan **Videos** aktif; aktifkan tangkapan layar jika Anda menginginkannya.
3. Ketuk **Start backup**.

Sekarang Anda seharusnya melihat "Looking through your media" saat aplikasi memindai pustaka, diikuti jumlah unggahan.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Layar Backup rules RcloneView Mobile dengan Only on Wi-Fi aktif, Minimum battery 30%, Photos dan Videos aktif, Screenshots nonaktif, dan tombol Start backup" class="img-phone img-center" />

File tiba di NAS dalam format aslinya: HEIC tidak dikonversi, dan pasangan RAW+JPG keduanya diunggah.

## Biarkan tetap berjalan di latar belakang

Di Android, Media Backup berjalan sebagai layanan latar depan setelah Anda meninggalkan aplikasi. Manajemen baterai produsen ponsel masih bisa menghentikannya, jadi atur penggunaan baterai aplikasi ke **Unrestricted**, seperti yang disarankan aplikasi. Jika tidak ada kemajuan selama sehari, Anda mendapat pengingat "Backup hasn't progressed for a day".

## Periksa apakah berhasil

1. Di tab **Home**, buka `My NAS` dan telusuri folder `Year / Month`. Foto terbaru seharusnya ada di sana.
2. Di tab **Media Backup**, ketuk **Run check now** di bawah "Check backup integrity". Aplikasi membandingkan media ponsel dengan salinan di NAS.
3. Aktifkan **Monthly auto check** agar perbandingan berulang sendiri.

Sekarang Anda seharusnya melihat `All items verified ({count})`. "Missing files detected" berarti beberapa item tidak pernah sampai; pemeriksaan mengunggahnya lagi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone dan Android

| | Android | iPhone |
|---|---|---|
| Pencadangan latar belakang | Layanan latar depan; atur penggunaan baterai ke **Unrestricted** | iOS menentukan kapan aplikasi boleh berjalan, jadi sebagian besar unggahan terjadi saat aplikasi terbuka |
| Akses foto | Membaca file asli beserta data lokasi | "Only the photos you selected will be backed up" jika Anda memberi akses terbatas |
| Mendapatkan PLUS | Kunci lisensi, atau impor QR dari RcloneView Desktop | Pembelian dalam aplikasi, kunci lisensi, atau impor QR |

## Lebih lanjut

- **Free up space** (PLUS, di dalam Media Backup) menghapus foto dari ponsel hanya setelah masing-masing cocok dengan salinannya di NAS. Memerlukan Android 11+. Ketuk **Start check**, lalu `Remove {count} ({size})`; item yang dihapus tetap ada di tempat sampah sistem dan **Trash** aplikasi selama 30 hari.
- **Salinan di luar rumah:** job Sync (PLUS) di tab **Sync** dapat menyalin `phone-backup` dari NAS ke cloud seperti Backblaze B2. Pilih **Backup** sebagai operasi agar tidak ada yang dihapus di tujuan.

## Saat gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| **Save and verify** gagal | Alamat, port, atau kata sandi salah, atau layanan file nonaktif | Periksa layanan di DSM dan coba masuk dari komputer dengan pengguna yang sama |
| Unggahan gagal saat Anda di luar | Alamat NAS adalah alamat jaringan rumah | Ketuk **Retry** di rumah, atau biarkan **Only on Wi-Fi** aktif dan biarkan menyusul |
| Unggahan berhenti saat layar mati | Manajemen baterai menjeda aplikasi | Atur penggunaan baterai ke **Unrestricted** |
| "Media backup is a PLUS feature" | Tidak ada lisensi PLUS di ponsel | **Register license**, atau impor QR dari RcloneView Desktop |
| Alasan kegagalan pada beberapa item | Pengguna tidak punya izin tulis pada folder | Beri pengguna DSM izin baca/tulis pada share, lalu ketuk **Retry** |

## FAQ

**Jika saya menghapus foto di ponsel, apakah foto itu hilang dari NAS?** Tidak. Media Backup hanya menyalin ("We never delete cloud files").

**Apakah Live Photos disimpan?** Hanya gambar diamnya yang dicadangkan.

## Yang gratis dan yang memerlukan PLUS

- Menambahkan NAS, impor QR dari desktop, dan menjelajah file: gratis.
- Media Backup dan Check backup integrity: PLUS.
- Free up space: PLUS (Android 11+).
- Job Sync di tab Sync: PLUS.

iPhone: beli PLUS melalui pembelian dalam aplikasi. Android: aktifkan dengan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah foto ada di NAS, buat salinannya di luar rumah: [Pencadangan 3-2-1 di rumah: NAS plus satu cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) menyiapkannya dari komputer Anda.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [rclone SMB](https://rclone.org/smb/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone WebDAV](https://rclone.org/webdav/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Panduan Terkait:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [Pencadangan 3-2-1 di Rumah: NAS Plus Satu Cloud, Disiapkan dari Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Synology → Cloud, Jadi Mudah: Pencadangan Off-Site & Sinkronisasi dengan RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
