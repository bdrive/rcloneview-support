---
slug: migrate-seafile-to-koofr-rcloneview
title: "Migrasi Seafile ke Koofr — Transfer File dengan RcloneView"
authors:
  - robin
description: "Pindahkan library dari server Seafile ke Koofr dengan RcloneView. Hubungkan kedua remote, pratinjau dengan Dry Run, salin dari cloud ke cloud, dan verifikasi dengan Folder Compare."
keywords:
  - migrasi seafile ke koofr
  - transfer seafile ke koofr
  - memindahkan file dari seafile
  - alat migrasi seafile
  - migrasi koofr
  - migrasi self-hosted ke cloud
  - transfer cloud ke cloud
  - rcloneview seafile
  - rcloneview koofr
  - rclone gui seafile
tags:
  - RcloneView
  - seafile
  - koofr
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Migrasi Seafile ke Koofr — Transfer File dengan RcloneView

> Pensiunkan server Seafile self-hosted dengan menyalin library-nya ke Koofr melalui tugas yang dapat Anda pratinjau, pantau, dan verifikasi dari satu jendela.

Menjalankan Seafile sendiri memberi Anda kendali, tetapi juga berarti menambal server, mengawasi disk, dan menguji cadangan. Banyak tim kecil sampai pada titik ketika layanan terkelola seperti Koofr lebih masuk akal. Seafile tidak memiliki fitur ekspor bawaan ke cloud lain, jadi cara yang biasa adalah mengunduh semuanya ke workstation lalu mengunggahnya kembali. RcloneView terhubung ke kedua layanan sekaligus dan menyalin file di antara keduanya melalui rclone, sehingga migrasi berjalan sebagai satu tugas cloud ke cloud.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Hubungkan Seafile dan Koofr sebagai Remote

Buka tab Remote dan klik **New Remote**. Pilih Seafile lalu masukkan alamat server dan kredensial akun Anda. Kemudian tambahkan Koofr dengan detail akun Koofr Anda. RcloneView dilengkapi biner rclone bawaan, jadi Anda tidak perlu memasang rclone secara terpisah.

Buka dua panel Explorer berdampingan, dengan Seafile di kiri dan Koofr di kanan. Setiap library Seafile muncul sebagai folder tingkat atas. Klik kanan sebuah library dan pilih **Get Size** untuk membandingkan ukuran totalnya dengan ruang kosong di akun Koofr Anda sebelum memulai.

<img src="/support/images/en/blog/new-remote.png" alt="Menambahkan remote Seafile dan Koofr di RcloneView" class="img-large img-center" />

## Rencanakan Tugas Salin dan Pratinjau dengan Dry Run

Untuk migrasi, gunakan tugas **Copy**. Tugas ini menambahkan file ke Koofr dan tidak pernah menghapus apa pun di sana. Pilih **Sync** hanya jika Koofr harus mencerminkan Seafile secara persis, termasuk penghapusan.

Di Job Manager, tetapkan library Seafile sebagai sumber dan folder Koofr sebagai tujuan. Aktifkan **Create empty directories** jika tim Anda mengandalkan struktur folder kosong sebagai templat. Di Step 3, filter menjaga akun baru tetap bersih dari file yang tidak perlu. Aturan kustom seperti `.git/` melewati folder repositori, dan **Max file age** meninggalkan arsip lama.

Jalankan **Dry Run** sebelum transfer sebenarnya. Bayangkan sebuah konsultan teknik dengan 400 GB yang tersebar di belasan library Seafile. Dry Run mencantumkan setiap file yang akan disalin oleh tugas, sehingga tim dapat memastikan tata letak folder sebelum menghabiskan berjam-jam waktu transfer.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Salinan cloud ke cloud dari Seafile ke Koofr di RcloneView" class="img-large img-center" />

## Jalankan Transfer dan Pantau Kemajuannya

Mulai tugas dan ikuti di tab Transferring, yang menampilkan kemajuan, kecepatan, dan jumlah file. Buat satu tugas per library. Jika satu eksekusi mengalami galat, Anda cukup menjalankan ulang library tersebut dan membiarkan yang lain. Job History mencatat status, ukuran total, dan jumlah file dari setiap eksekusi, sehingga Anda memiliki log migrasi untuk dibagikan kepada tim.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Memantau transfer dari Seafile ke Koofr di RcloneView" class="img-large img-center" />

## Verifikasi dengan Folder Compare Sebelum Mematikan Seafile

Sebelum menonaktifkan server, buka **Compare** dengan library Seafile di satu sisi dan folder Koofr di sisi lain. Filter file yang hanya ada di kiri dan file yang berbeda untuk menemukan apa pun yang belum sampai, lalu gunakan **Copy right** untuk mengisi kekurangannya. Jika orang-orang tetap bekerja di Seafile selama pemindahan, jalankan ulang tugas Copy. Hanya file baru atau yang berubah yang ditransfer.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Membandingkan folder Seafile dan Koofr setelah migrasi di RcloneView" class="img-large img-center" />

## Memulai

1. **Unduh RcloneView** dari [rcloneview.com](https://rcloneview.com/src/download.html).
2. Tambahkan server Seafile dan akun Koofr Anda sebagai remote.
3. Buat satu tugas Copy per library Seafile dan periksa masing-masing dengan Dry Run.
4. Jalankan tugas, lalu konfirmasikan hasilnya dengan Folder Compare sebelum mematikan Seafile.

Penyalinan, perbandingan, dan sinkronisasi semuanya termasuk dalam lisensi FREE, sehingga Anda dapat menjalankan dan memverifikasi seluruh migrasi sebelum server dimatikan.

---

**Panduan Terkait:**

- [Kelola Penyimpanan Seafile — Sinkronisasi dan Pencadangan File dengan RcloneView](https://rcloneview.com/support/blog/manage-seafile-cloud-sync-backup-rcloneview)
- [Kelola Penyimpanan Koofr — Sinkronisasi dan Pencadangan File dengan RcloneView](https://rcloneview.com/support/blog/manage-koofr-cloud-sync-backup-rcloneview)
- [Migrasi Box ke Koofr — Transfer File dengan RcloneView](https://rcloneview.com/support/blog/migrate-box-to-koofr-rcloneview)

<CloudSupportGrid />
