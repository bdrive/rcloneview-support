---
slug: raidrive-no-sync-use-rcloneview
title: "RaiDrive Tidak Bisa Sinkronisasi: Mount dan Sinkronkan Cloud Anda dalam Satu Aplikasi"
authors:
  - kai
description: "RaiDrive tidak melakukan sinkronisasi — hanya mount. Lihat cara RcloneView me-mount Google Drive sebagai huruf drive dan menyinkronkannya ke OneDrive atau Amazon S3 dengan lisensi FREE."
keywords:
  - RaiDrive tidak bisa sinkronisasi
  - alternatif sinkronisasi RaiDrive
  - mount dan sinkronkan penyimpanan cloud dalam satu aplikasi
  - RaiDrive vs RcloneView
  - petakan Google Drive sebagai huruf drive dan sinkronkan ke OneDrive
  - RaiDrive Amazon S3 hanya-baca
  - mount drive cloud gratis di Windows
  - sinkronkan Google Drive ke Amazon S3 di Windows
  - bandingkan folder cloud di Windows
  - alternatif RaiDrive untuk macOS dan Linux
tags:
  - RcloneView
  - comparison
  - mount
  - cloud-sync
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive Tidak Bisa Sinkronisasi: Mount dan Sinkronkan Cloud Anda dalam Satu Aplikasi

:::tip[Jawaban singkat]

- RaiDrive memetakan cloud sebagai drive jaringan di Windows Explorer, tetapi tidak memiliki fitur sinkronisasi (per Juni 2026). Jika Anda hanya butuh huruf drive untuk cloud konsumen, paket gratisnya sudah cukup.
- Jika Anda juga ingin sebuah folder tetap selaras dengan cloud lain, RcloneView melakukan keduanya dalam satu jendela: mount Google Drive sebagai huruf drive, lalu sinkronkan ke OneDrive atau Amazon S3, dan periksa hasilnya dengan Folder Compare. Tanpa terminal.
- Mount, sinkronisasi satu arah, Dry Run, dan Folder Compare dasar gratis, termasuk akses tulis ke Amazon S3. Proses setiap malam memerlukan Job Scheduling (PLUS).

:::

Anda memakai RaiDrive agar Google Drive muncul sebagai huruf drive di File Explorer, dan bagian itu berjalan baik. Lalu Anda ingin folder yang sama disalin ke OneDrive atau bucket Amazon S3 setiap minggu, dan ternyata tidak ada yang bisa diatur: RaiDrive hanya mount, tidak sinkronisasi. Menyalin manual antara dua huruf drive bisa dilakukan sekali, tetapi lain kali Anda tidak tahu apa yang berubah.

<!-- truncate -->

## Sekilas

Data pesaing berasal dari halaman harga RaiDrive, per Juni 2026. Paket dan harga bisa berubah, jadi periksa halaman [harga RaiDrive](https://www.raidrive.com/pricing) sebelum memutuskan.

| | RaiDrive (per Juni 2026) | RcloneView |
|---|---|---|
| Platform | Berfokus pada Windows, tanpa aplikasi macOS | Windows, macOS, dan Linux |
| Mount cloud sebagai drive | Ya (drive jaringan) | Ya, gratis (huruf drive di Windows, folder di macOS dan Linux) |
| Sinkronisasi folder | Tidak ada fitur sinkronisasi | Sinkronisasi satu arah gratis; Bidirection dalam Beta |
| Paket gratis | Iklan, hingga 8 drive, dukungan forum | Tanpa iklan; mount dan sinkronisasi termasuk |
| Akses tulis Amazon S3, Azure, Backblaze B2 | Hanya-baca di paket gratis; bisa ditulis mulai paket Team atau sebagai add-on berbayar di Essential | Baca/tulis dengan lisensi FREE |
| Beberapa akun dari satu penyedia sekaligus | Tidak bisa | Bisa, 1–4 panel Explorer |
| Kontrol baris perintah | Tidak ada | Mesin rclone dengan tab Terminal bawaan |
| Penyedia | Katalog luas | 90+ melalui rclone |

## Keunggulan RaiDrive

RaiDrive adalah alat mount Windows yang andal. Para pengulas memuji streaming media dari cloud tanpa harus mengunduh terlebih dahulu, dan katalog penyedianya luas. Paket gratisnya dapat menulis ke Google Drive, OneDrive, Dropbox, WebDAV, SFTP, dan FTP. Jika yang Anda inginkan hanya huruf drive untuk salah satunya di PC Windows, paket gratis RaiDrive sudah mencukupi.

RcloneView me-mount dengan opsi VFS rclone dan menyediakan jenis mount **Media streaming** untuk Plex, Jellyfin, dan pemutar video, tetapi jika streaming dari huruf drive adalah satu-satunya kebutuhan, kedua alat bisa melakukannya.

## Kapan RcloneView cocok

Alur di bawah mempertahankan kegunaan RaiDrive Anda — Google Drive sebagai huruf drive — dan menambahkan separuh yang hilang: job tersimpan yang menyalin folder Google Drive ke OneDrive atau bucket Amazon S3, dengan pratinjau sebelum dijalankan. Hanya empat langkah dan berfungsi dengan lisensi FREE.

### Langkah 1 — Mount Google Drive sebagai huruf drive

1. Tambahkan remote Google Drive Anda jika belum (tab **Remote** → **New Remote**, lalu masuk di browser).
2. Di tab **Remote**, klik **Mount Manager**, lalu **New mount**.
3. Pilih remote Google Drive dan sebuah folder (klik **Browse** untuk memilihnya).
4. Pilih jenis mount: **Standard** untuk dokumen dan foto, **Media streaming** untuk video dan musik.
5. Di **Mount location**, biarkan **Auto** atau pilih huruf drive, lalu klik **Save and mount**.

Sekarang Anda akan melihat mount di **Mount Manager** dengan status **Mounted**, dan huruf drive di File Explorer. Tangkapan layar diambil di Windows; di macOS dan Linux titik mount berupa folder, bukan huruf drive.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager RcloneView di Windows yang menampilkan Google Drive Music ter-mount sebagai drive M: dengan tag Media streaming dan folder Family Photos dari Home NAS ter-mount sebagai drive P:, keduanya berstatus Mounted" class="img-large img-center" />

Daftar opsi lengkap ada di [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Langkah 2 — Buat job sinkronisasi ke cloud kedua

1. Tambahkan remote tujuan: OneDrive masuk di browser; Amazon S3 memerlukan Access Key ID, Secret Access Key, dan Region ([cara mendapatkannya](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)).
2. Di tab **Home**, buka **Job Manager** dan klik **Add Job**.
3. Di **Configure Storage**, pilih folder Google Drive sebagai sumber dan folder OneDrive atau S3 sebagai tujuan.
4. Masukkan **Job Name**, misalnya `gdrive-to-s3` (hanya huruf, angka, `-`, dan `_`).
5. Pertahankan arah **Modifying destination only**. Tujuan dibuat identik dengan sumber, jadi file yang hanya ada di tujuan akan dihapus.
6. Klik **Next** melewati **Advanced Settings** dan **Filtering Settings** (nilai default sudah tepat), lalu simpan job.

Sekarang Anda akan melihat sumber dan tujuan berdampingan di **Configure Storage**. Di tangkapan layar, tujuannya adalah remote MEGA (ditampilkan dengan ikon bintang remote Alias); dengan OneDrive atau S3 Anda akan melihat nama remote tersebut.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Dialog Sync RcloneView di Windows pada langkah 1 Configure Storage dengan Google Drive sebagai sumber, remote alias MEGA sebagai tujuan, dan pemberitahuan arah sinkronisasi" class="img-large img-center" />

### Langkah 3 — Pratinjau dengan Dry Run, lalu jalankan

1. Di **Job Manager**, pilih job dan klik **Dry run**.
2. Periksa pratinjau: file mana yang akan disalin, dan mana yang akan dihapus dari tujuan. Klik **See details** untuk daftar lengkap.
3. Jika daftarnya benar, klik **Run** di pratinjau untuk menjalankan persis yang Anda pratinjau.

Sekarang Anda akan melihat progres job di tab **Transfer**. Langkah-langkahnya sesuai dengan panduan [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) kami.

### Langkah 4 — Periksa kedua sisi dengan Folder Compare

1. Buka folder Google Drive di panel Explorer kiri dan folder tujuan di panel kanan.
2. Klik **Compare** di tab **Home**.
3. Klik **Show left-only files** untuk menampilkan apa pun yang masih belum ada di kanan.
4. Untuk menutup kekurangan secara manual, pilih file lalu klik **Copy →**.

Sekarang Anda akan melihat file yang cocok ditandai sama di kedua sisi, dan tidak ada yang tersisa di left-only setelah sinkronisasi berhasil.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Jendela Compare RcloneView di Windows dengan root Google Drive di kiri dan remote alias MEGA di kanan; tiga file musik serta summer_010 hingga summer_012 ditandai Left Only dan sisanya identik" class="img-large img-center" />

<RvCta title="Tetap pakai huruf drive, tambahkan sinkronisasi" subtitle="RcloneView me-mount Google Drive di File Explorer dan menyimpan salinan di OneDrive atau Amazon S3 dari jendela yang sama." bullets={["Mount dan sinkronisasi satu arah di FREE", "Tulis ke S3, Azure, dan B2 gratis", "Proses malam dengan Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beralih

Beralih tidak serumit kedengarannya, karena RcloneView tidak memerlukan pengaturan RaiDrive:

1. **Remote.** Tambahkan setiap cloud sekali di RcloneView (**New Remote**). Cloud OAuth masuk di browser; S3, Azure, dan Backblaze B2 memakai kuncinya.
2. **Huruf drive.** Buat ulang setiap drive RaiDrive sebagai mount di **Mount Manager**. Agar ter-mount saat RcloneView dimulai, aktifkan **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari). Tanpanya, Anda me-mount secara manual atau dari menu tray.
3. **Hindari dua drive untuk satu folder.** Setelah folder di-mount di RcloneView, berhenti memakai drive RaiDrive-nya, agar Anda tidak mengedit satu folder cloud melalui dua mount sekaligus.
4. **Job.** Buat job sinkronisasi dari Langkah 2. Untuk menjalankannya setiap malam, tambahkan jadwal di langkah **Scheduling** job; Job Scheduling (PLUS) memerlukan RcloneView berjalan.

## Pilih RaiDrive jika…

- Anda hanya bekerja di Windows.
- Anda hanya butuh huruf drive untuk Google Drive, OneDrive, Dropbox, WebDAV, SFTP, atau FTP, dan iklan serta batas 8 drive di paket gratis tidak mengganggu Anda.
- Streaming media dari drive yang dipetakan adalah kegunaan utama Anda.

## Pilih RcloneView jika…

- Anda perlu menyalin atau menyinkronkan folder ke cloud kedua, dipratinjau dengan Dry Run dan diperiksa dengan Folder Compare.
- Anda menulis ke Amazon S3, Azure, atau Backblaze B2 dan tidak ingin paket berbayar untuk itu.
- Anda juga memakai Mac atau PC Linux, atau membuka dua akun dari cloud yang sama berdampingan.

## FAQ

**Bisakah RcloneView menyinkronkan dua arah seperti klien sinkronisasi desktop?** Mode dua arahnya, **Bidirection**, masih Beta dan eksperimental. Untuk salinan cadangan, gunakan **Modifying destination only**, mode yang stabil dan resmi.

**Apakah saya perlu mencopot RaiDrive?** Tidak. Keduanya bisa terpasang; cukup jangan me-mount folder cloud yang sama di keduanya secara bersamaan.

## Apa yang gratis dan apa yang memerlukan PLUS

- Mount dan unmount (manual), jenis mount **Media streaming**, dan Mount Manager: Gratis.
- Job sinkronisasi satu arah, Dry Run, Job History, dan Folder Compare dasar: Gratis.
- Akses tulis ke Amazon S3, Azure, dan Backblaze B2: Gratis.
- Auto mount saat startup dan Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Mulailah dengan mount yang sudah Anda andalkan di RaiDrive, lalu tambahkan satu job sinkronisasi dan pratinjau dengan Dry Run; [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) menjelaskan setiap opsi mount.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Harga RaiDrive](https://www.raidrive.com/pricing)

---

**Panduan Terkait:**

- [Mount penyimpanan cloud sebagai drive lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Membuat job Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Membandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Pratinjau perubahan sinkronisasi dengan Dry Run sebelum transfer](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)
- [Membuat Google Drive yang di-mount terasa seperti Drive for desktop: pengaturan cache yang penting](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Memperbaiki Auto mount yang tidak berjalan saat startup](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
