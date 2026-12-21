---
slug: upload-phone-files-to-nas-or-s3-manually-free-rcloneview
title: "Unggah foto dan file dari ponsel ke NAS atau bucket S3 (gratis) — Langkah demi langkah dengan RcloneView Mobile"
authors:
  - steve
description: "Unggah foto dan file dari ponsel ke NAS atau bucket S3 secara gratis dengan RcloneView Mobile: tambahkan penyimpanan, pilih file, pantau di Transfers."
keywords:
  - Unggah foto dan file dari ponsel ke NAS atau bucket S3 (gratis)
  - unggah foto dari ponsel ke NAS
  - unggah file dari iPhone ke bucket S3
  - aplikasi Android unggah ke bucket S3
  - unggah foto ponsel ke Synology NAS lewat WebDAV
  - unggah foto ke Wasabi dari ponsel
  - aplikasi unggah S3 gratis iPhone Android
  - RcloneView Mobile unggah
  - aplikasi transfer file dari ponsel ke NAS
tags:
  - RcloneView
  - mobile
  - nas
  - s3
  - photography
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Unggah foto dan file dari ponsel ke NAS atau bucket S3 (gratis) — Langkah demi langkah dengan RcloneView Mobile

:::tip[Jawaban singkat]

- Tambahkan NAS Anda (WebDAV, SFTP, atau SMB) atau bucket S3 Anda (Amazon S3, Wasabi, dan penyimpanan kompatibel S3 lainnya) ke RcloneView Mobile, buka folder tujuan, ketuk unggah, lalu pilih **Photos & videos**, **Take photo**, atau **Files**.
- Lima langkah. Siapkan alamat, pengguna, dan kata sandi NAS, atau access key, secret key, dan endpoint bucket. Tanpa akun, tanpa server perantara.
- Unggahan manual dan tab **Transfers** dengan **Retry** adalah Free. Pencadangan otomatis seluruh galeri kamera adalah Media Backup (PLUS).

:::

Anda memotret di lokasi dan memilih hasil terbaik di ponsel: beberapa foto, beberapa klip, mungkin file RAW yang dipindahkan dari kamera ke aplikasi Files. Anda ingin file asli itu ada di NAS sendiri di rumah dan di bucket S3 di luar rumah, dua salinan di bawah kendali Anda, dan Anda tidak mau aplikasi berlangganan hanya untuk memindahkannya.

<!-- truncate -->

## Sebelum mulai

- iPhone dengan iOS 15.0 atau lebih baru, atau ponsel Android dengan Android 7.0 atau lebih baru.
- **Untuk NAS:** layanan file yang bisa dijangkau ponsel, dan pengguna dengan izin tulis pada folder bersama. Di Synology, itu bisa berupa paket [WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), SFTP, atau SMB.
- **Untuk bucket:** access key ID dan secret access key yang bisa menulis ke bucket, serta region dan endpoint bucket.
- Sekitar lima menit untuk pengaturan pertama. Setelah itu, setiap unggahan cukup tiga ketukan.

## Siapkan

### Langkah 1 — Pasang RcloneView Mobile

1. Pasang **RcloneView: Photo Backup** dari Google Play atau App Store.
2. Buka aplikasinya. Tidak ada pendaftaran: layar orientasi menawarkan **Import**, **Add manually**, dan **Maybe later**.

Sekarang Anda seharusnya melihat layar orientasi "Your desktop, in your hand.".

Sudah memakai RcloneView Desktop dengan NAS dan bucket di dalamnya? Ketuk **Import**, lalu di komputer klik **Send to Mobile** di tab **Remote**, pindai QR, dan masukkan PIN 6 digit. QR kedaluwarsa setelah 60 detik. Kedua remote tiba sekaligus, dan Anda bisa langsung ke Langkah 4.

### Langkah 2 — Tambahkan NAS

1. Ketuk **Add manually**. Pemilih **Add a cloud** mencakup 68 cloud aplikasi dan terbuka dengan grup "Frequently used", "Object Storage", "File Servers", "Cloud Drives", dan "Wrappers".
2. Di bawah "File Servers", ketuk protokol yang ditawarkan NAS Anda. Di sini digunakan WebDAV.
3. Isi formulir:
   - **Remote name:** `My NAS`
   - **Url:** alamat NAS Anda dengan `https://` dan port yang diatur di paket WebDAV Server, dalam bentuk `https://nas.example.com:port`
   - **User** dan **Pass:** pengguna NAS yang boleh menulis ke folder bersama
4. Ketuk **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formulir Add WebDAV RcloneView Mobile dengan Remote name My NAS, Url https://nas.example.com/webdav, User demo, kolom Pass kosong, Advanced settings, dan tombol Save and verify" class="img-phone img-center" />

Sekarang Anda seharusnya melihat `My NAS` di bawah "My clouds" pada tab **Home**. Kata sandi disimpan di iOS Keychain atau Android Keystore; aplikasi tidak menyimpan file rclone.conf di ponsel.

Untuk SFTP, formulir meminta opsi rclone `host`, `user`, dan `pass`; untuk SMB, nama share adalah folder pertama di path ([rclone SFTP](https://rclone.org/sftp/), [rclone SMB](https://rclone.org/smb/)).

### Langkah 3 — Tambahkan bucket S3

1. Buka lagi pemilih **Add a cloud** dan ketik `S3` di kotak pencarian, atau lihat di bawah "Object Storage".
2. Ketuk kartu penyedia Anda, misalnya Amazon S3 atau Wasabi.
3. Isi kolom yang ditampilkan formulir. Itu adalah opsi S3 rclone ([rclone S3](https://rclone.org/s3/)): `access_key_id`, `secret_access_key`, `region`, dan untuk Wasabi `endpoint` region bucket Anda. Per Desember 2026, [daftar URL layanan](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) Wasabi mencantumkan `s3.wasabisys.com` untuk US East 1.
4. Beri nama, misalnya `Offsite Bucket`, lalu simpan.

Sekarang Anda seharusnya melihat `Offsite Bucket` di samping `My NAS` pada tab **Home**. Buka: bucket Anda muncul sebagai folder tingkat atas.

### Langkah 4 — Buka folder tujuan

1. Di **Home**, ketuk `My NAS` dan telusuri ke folder untuk sesi pemotretan ini, misalnya `Photos/2026 Summer`.
2. Jika belum ada, gunakan **New folder**.

<img src="/support/images/en/captures/ios/file-browser-photos-list-ios-dark-01.png" alt="Peramban file RcloneView Mobile di Home NAS WebDAV, Photos, 2026 Summer, menampilkan file jpg IMG_2041 hingga IMG_2049 beserta ukuran, tanggal, dan tombol unggah" class="img-phone img-center" />

Sekarang Anda seharusnya melihat isi folder beserta ukuran dan tanggal. Tangkapan layar memakai remote demo bernama Home NAS WebDAV.

### Langkah 5 — Unggah file

1. Ketuk tombol unggah. Sebuah lembar menampilkan folder tujuan dan tiga sumber.
2. Pilih sumbernya:
   - **Photos & videos** — pilih foto dan klip dari pustaka foto.
   - **Take photo** — potret sekarang dan unggah gambarnya langsung ke folder ini.
   - **Files** — pilih dokumen atau file RAW dari aplikasi Files (iPhone) atau pemilih file (Android).

<img src="/support/images/en/captures/ios/upload-source-sheet-ios-dark-01.png" alt="Lembar unggah RcloneView Mobile untuk tujuan Home NAS WebDAV, Documents, dengan opsi Photos and videos, Take photo, dan Files" class="img-phone img-center" />

3. Pilih file dan konfirmasi.

Sekarang Anda seharusnya melihat unggahan di tab **Transfers** di bawah "Preparing" dan "In progress", lalu di "Recently completed". Jika nama yang sama sudah ada di folder, **Add numbers and continue** menyimpan kedua file.

### Buat salinan kedua

Ulangi Langkah 4 dan 5 dengan `Offsite Bucket`. Unggah dari ponsel sekali lagi: **Move** dan **Copy** di peramban file hanya bekerja di dalam satu cloud, jadi tidak bisa menyalin folder NAS ke bucket.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Periksa hasilnya

1. Buka `My NAS` dan folder sesi pemotretan. Setiap file seharusnya tercantum dengan ukuran dan tanggalnya.
2. Buka tab **Transfers**. Tidak boleh ada yang tersisa di bawah "Failed". **Transfer history** menyimpan catatan setelah Anda menutup aplikasi.
3. Untuk file yang ingin dibagikan ke editor, ketuk file itu, pilih **Get info** lalu **Copy path**.

## iPhone dan Android

| | iPhone | Android |
|---|---|---|
| Sumber unggahan | **Photos & videos**, **Take photo**, **Files** | Sama |
| "My device" di aplikasi | Hanya folder milik aplikasi: Files > On My iPhone > RcloneView | Seluruh penyimpanan bersama setelah "All files access" diberikan |
| Lokasi simpan **Download** | Aplikasi Files > RcloneView | Download/RcloneView |
| Mendapatkan PLUS | Pembelian dalam aplikasi | Kunci lisensi, atau impor QR dari RcloneView Desktop |

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| **Save and verify** gagal untuk NAS | URL, port, pengguna, atau kata sandi salah, atau layanan WebDAV/SFTP/SMB mati | Buka alamat yang sama dari komputer dengan pengguna yang sama, perbaiki formulir, dan verifikasi lagi |
| Unggahan masuk ke "Failed" saat di luar rumah | Alamat NAS hanya berfungsi di jaringan rumah | Ketuk **Retry all** saat Anda kembali ke Wi-Fi rumah |
| Bucket tetap kosong atau error saat dibuka | `region` atau `endpoint` salah, atau kunci tanpa izin tulis | Salin endpoint dari daftar region penyedia Anda dan periksa izin kunci |
| "Re-authenticate" muncul | Login cloud kedaluwarsa | Ketuk dan login lagi; pengaturan remote Anda tetap ada |
| "Media backup is a PLUS feature" | Anda membuka tab **Media Backup** (PLUS) dengan Free | Unggah manual dari peramban file tetap Free; Media Backup (PLUS) memerlukan lisensi PLUS |

## Lebih jauh

Unggah manual cocok untuk hasil pemotretan pilihan. Jika Anda ingin setiap foto dan video baru meninggalkan ponsel dengan sendirinya, itulah **Media Backup** (PLUS): ia menyalin item baru dan yang sudah ada di galeri kamera ke satu folder pilihan, tidak pernah menghapus file cloud, dan mencadangkan kedua file dari pasangan RAW+JPG. Job Sync (PLUS) di tab **Sync** lalu bisa menyalin folder itu dari NAS ke bucket, cloud ke cloud.

## Apa yang gratis dan apa yang perlu PLUS

- Menambahkan NAS atau bucket S3, dan impor QR dari RcloneView Desktop: Free.
- Menelusuri, mengunggah, mengunduh, **New folder**, mengganti nama, memindahkan, dan menyalin di dalam satu cloud: Free.
- Tab **Transfers**, **Retry**, dan **Transfer history**: Free.
- Media Backup dan job Sync: PLUS.

iPhone: beli PLUS lewat pembelian dalam aplikasi. Android: aktifkan dengan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah hasil pemotretan ada di NAS dan di bucket, baca [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) untuk melihat apa lagi yang bisa dilakukan aplikasi dengan dua remote yang sama. Sudah memakai RcloneView Desktop? Impor semua remote-nya ke ponsel dengan satu QR, dan satu lisensi PLUS mencakup kedua aplikasi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [rclone S3](https://rclone.org/s3/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone SMB](https://rclone.org/smb/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) · [URL layanan Wasabi](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Panduan Terkait:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [AWS S3 dan penyimpanan kompatibel S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Cadangkan foto Android ke Synology NAS secara otomatis](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Pencadangan 3-2-1 di rumah: satu NAS plus satu cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
