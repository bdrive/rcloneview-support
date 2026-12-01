---
slug: migrate-jottacloud-to-proton-drive-rcloneview
title: "Migrasi Jottacloud ke Proton Drive — Transfer File dengan RcloneView"
authors:
  - jay
description: "Migrasikan Jottacloud ke Proton Drive dengan RcloneView: hubungkan kedua remote, pratinjau dengan Dry Run, salin dari cloud ke cloud, dan verifikasi setiap folder dengan Folder Compare."
keywords:
  - migrasi Jottacloud ke Proton Drive
  - transfer Jottacloud ke Proton Drive
  - migrasi Jottacloud Proton Drive
  - RcloneView Proton Drive
  - RcloneView Jottacloud
  - migrasi cloud ke cloud
  - pindahkan file dari Jottacloud
  - migrasi penyimpanan cloud privasi
  - rclone GUI Proton Drive
tags:
  - RcloneView
  - jottacloud
  - proton-drive
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Migrasi Jottacloud ke Proton Drive — Transfer File dengan RcloneView

> Pindahkan arsip Jottacloud ke Proton Drive langsung dari cloud ke cloud, dengan pratinjau sebelum apa pun disalin dan pemeriksaan folder demi folder sesudahnya.

Banyak pengguna Jottacloud yang memutuskan untuk menyatukan data di Proton Drive akhirnya mengunduh semuanya ke laptop lalu mengunggahnya lagi — proses lambat yang terhenti pada gangguan jaringan pertama. RcloneView menghubungkan Jottacloud dan Proton Drive berdampingan dan menjalankan transfer langsung di antara keduanya, sehingga Anda dapat merencanakan, meninjau, dan memverifikasi pemindahan dari satu jendela. RcloneView melakukan mount DAN sinkronisasi untuk 90+ penyedia dari satu jendela, di Windows, macOS, dan Linux.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Hubungkan Jottacloud dan Proton Drive sebagai Remote

Buka tab **Remote** dan klik **New Remote** untuk menambahkan Jottacloud terlebih dahulu, dengan mengikuti petunjuk untuk akun Anda. Lalu tambahkan Proton Drive: remote ini menggunakan email dan kata sandi Proton Anda, dengan kode 2FA opsional jika akun Anda mengaktifkan autentikasi dua faktor. Dukungan Proton Drive memerlukan rclone v1.69 atau lebih baru — embedded rclone yang disertakan dengan RcloneView sudah memenuhinya, dan Anda dapat memeriksa versinya di footer.

> **Perhatian untuk Proton Drive:** Backend rclone untuk Proton Drive masih bersifat eksperimental. Backend ini bisa rusak atau berubah saat Proton memperbarui layanannya, jadi simpan salinan terpisah dari file penting dan periksa hasilnya (misalnya dengan Compare) sebelum Anda mengandalkan sebuah transfer.

<img src="/support/images/en/blog/new-remote.png" alt="Adding Jottacloud and Proton Drive remotes in RcloneView" class="img-large img-center" />

Setelah kedua remote disimpan, buka keduanya di dua panel Explorer. Gunakan **Get Size** pada folder tingkat atas Jottacloud untuk melihat berapa banyak data yang akan dipindahkan, dan buat folder tujuan seperti `Jottacloud-Import` di Proton Drive agar konten hasil migrasi terpisah dari isi yang sudah ada.

## Pratinjau Pemindahan dengan Dry Run

Klik **Sync** di tab Home. Pada Step 1, pilih folder Jottacloud sebagai sumber dan folder Proton Drive sebagai tujuan, lalu beri job nama yang jelas seperti `jotta-to-proton-photos`. Pertahankan arah satu arah ("Modifying destination only") agar Jottacloud tetap utuh sebagai salinan cadangan Anda.

Sebelum menjalankan secara nyata, gunakan **Dry Run**. Fitur ini menampilkan daftar file yang akan disalin dan file yang akan dihapus di tujuan, tanpa mengubah apa pun. Untuk arsip keluarga berisi 300 GB foto dan dokumen pindaian, di sinilah Anda menemukan folder yang tidak terduga atau filter yang mengecualikan terlalu banyak.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud transfer from Jottacloud to Proton Drive in RcloneView" class="img-large img-center" />

## Sesuaikan dan Jalankan Transfer

Pada Step 2 (Advanced Settings), pertimbangkan untuk menurunkan jumlah transfer file dan equality checker jika Anda melihat error atau perlambatan; RcloneView menyarankan 4 equality checker atau kurang untuk backend yang lambat. Biarkan **Retry the entire operation if it fails this many times** pada nilai default 3 agar error sementara tidak menghentikan job. Step 3 memungkinkan Anda melewati file yang tidak perlu seperti file `.tmp` atau membatasi file berdasarkan ukuran.

Jalankan job dan pantau kemajuannya di tab **Transferring**. Pustaka besar lebih mudah dikelola jika dibagi menjadi beberapa job — satu per folder tingkat atas — sehingga masing-masing selesai dan dapat diperiksa secara terpisah.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring Jottacloud to Proton Drive transfer progress in RcloneView" class="img-large img-center" />

## Verifikasi dengan Folder Compare dan Job History

Setelah setiap job, buka **Compare** dengan folder Jottacloud di kiri dan folder Proton Drive di kanan. Filter file yang hanya ada di kiri dan file yang berbeda untuk menemukan apa pun yang belum sampai, lalu gunakan **Copy right** untuk mengisi kekurangannya. **Job History** mencatat status, ukuran, dan jumlah file dari setiap eksekusi, sehingga Anda memiliki catatan migrasi.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Jottacloud and Proton Drive folders after migration in RcloneView" class="img-large img-center" />

## Memulai

1. **Unduh RcloneView** dari [rcloneview.com](https://rcloneview.com/src/download.html).
2. Tambahkan Jottacloud dan Proton Drive sebagai remote melalui **New Remote**.
3. Buat job Sync satu arah per folder tingkat atas dan pratinjau dengan **Dry Run**.
4. Jalankan job, lalu konfirmasi hasilnya dengan **Folder Compare** dan **Job History**.

Lakukan pemindahan satu folder per satu waktu dan biarkan Jottacloud tetap utuh sampai setiap perbandingan bersih.

---

**Panduan Terkait:**

- [Kelola File Proton Drive dan Sinkronisasi Cloud dengan RcloneView](https://rcloneview.com/support/blog/manage-proton-drive-cloud-sync-rcloneview)
- [Migrasi pCloud ke Proton Drive — Transfer File dengan RcloneView](https://rcloneview.com/support/blog/migrate-pcloud-to-proton-drive-rcloneview)
- [Perbaiki Error Sinkronisasi Jottacloud — Pecahkan Masalah dengan RcloneView](https://rcloneview.com/support/blog/fix-jottacloud-sync-errors-rcloneview)

<CloudSupportGrid />
