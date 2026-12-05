---
slug: google-storage-full-move-drive-files-to-another-cloud-rcloneview
title: "Penyimpanan Google penuh? Pindahkan file Drive ke cloud lain dan berhenti membayar lebih — salin, verifikasi, lalu hapus"
authors:
  - jay
description: "Penyimpanan Google penuh? Pindahkan file Google Drive ke OneDrive atau pCloud dengan RcloneView: salin dari cloud ke cloud, periksa dengan Folder Compare, lalu kosongkan ruang dengan aman."
keywords:
  - "Penyimpanan Google penuh? Pindahkan file Drive ke cloud lain dan berhenti membayar lebih"
  - pindahkan file Google Drive ke OneDrive
  - pindahkan Google Drive ke pCloud
  - kosongkan penyimpanan Google tanpa upgrade
  - penyimpanan Google Drive penuh apa yang harus dilakukan
  - salin Google Drive ke cloud lain tanpa mengunduh
  - verifikasi transfer cloud sebelum menghapus
  - 15 GB Google Drive dibagi dengan Gmail dan Photos
  - migrasi Google Drive dengan RcloneView
tags:
  - RcloneView
  - google-drive
  - migration
  - onedrive
  - pcloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Penyimpanan Google penuh? Pindahkan file Drive ke cloud lain dan berhenti membayar lebih — salin, verifikasi, lalu hapus

:::tip[Jawaban singkat]

- Salin folder Google Drive yang besar langsung ke cloud yang sudah Anda miliki (OneDrive, pCloud, …), pastikan dengan Folder Compare bahwa tidak ada yang hilang, lalu hapus dari Drive dan kosongkan Sampah Drive.
- Tujuh langkah di RcloneView, tanpa terminal dan tanpa mengunduh ke disk Anda sendiri terlebih dulu. Anda memerlukan akun cloud baru dan ruang kosong yang cukup di sana.
- Explorer, tugas Copy, Dry Run, Folder Compare, dan Job History gratis. Menjadwalkan salinan susulan adalah Job Scheduling (PLUS).

:::

Spanduk "Penyimpanan Anda hampir penuh" mulai mengikuti Anda dari Gmail sampai Drive. Anda sudah membayar ruang di tempat lain, OneDrive yang datang bersama Microsoft 365 atau akun pCloud, dan lebih memilih mengisinya daripada menambah paket Google lagi. Cara aman untuk keluar adalah memindahkan file Drive dan membuktikan setiap file sudah tiba sebelum apa pun dihapus.

<!-- truncate -->

## Sebelum memulai

- **Ketahui apa yang dihitung.** Per Desember 2026, Google menyatakan bahwa penyimpanan setiap akun (hingga 15 GB pada paket gratis) digunakan bersama oleh Gmail, Google Drive, dan Google Photos ([Bantuan Google One](https://support.google.com/googleone/answer/9312312)). Postingan ini memindahkan **file Drive**. Photos dan Gmail perlu dibersihkan sendiri.
- **Google Photos tidak termasuk.** RcloneView tidak dapat membaca pustaka Photos yang sudah ada (API Google hanya menampilkan kepada aplikasi pihak ketiga item yang diunggah oleh aplikasi itu sendiri, dan remote Google Photos memerlukan OAuth client ID milik Anda sendiri). Untuk mengekspor foto, gunakan Google Takeout; lihat [Cara Mencadangkan Google Photos ke Drive Eksternal atau NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).
- **Akun tujuan**: OneDrive atau pCloud, dengan ruang kosong lebih besar daripada folder yang akan Anda pindahkan.
- **RcloneView 1.7 atau lebih baru** di Windows, macOS, atau Linux.
- **Waktu**: sekitar 15 menit untuk penyiapan. Penyalinannya sendiri berjalan di antara kedua cloud dan memakan waktu sesuai kebutuhan data Anda.

Contoh realistis: seorang desainer lepas yang sudah memakai 14,6 GB dari 15 GB, dengan 9 GB proyek klien yang sudah selesai di `Drive/Clients/Archive`. Proyek tersebut dipindahkan ke pCloud; pekerjaan aktif tetap di Drive.

## Langkah 1 — Temukan folder yang memakan ruang

1. Buka halaman Penyimpanan Google Drive (di browser) untuk melihat berapa yang dipakai Drive dan berapa yang dipakai Gmail atau Photos.
2. Di RcloneView, buka remote Google Drive Anda di panel Explorer (Langkah 2 menghubungkannya jika belum).
3. Klik kanan folder yang tampak besar dan pilih **Get Size**.

Sekarang Anda akan melihat total ukuran folder tersebut. Ulangi untuk folder tingkat atas dan catat dua atau tiga yang terbesar. Itulah yang akan Anda pindahkan.

## Langkah 2 — Hubungkan Google Drive dan cloud baru

1. Di tab **Remote**, klik **New Remote**, pilih **Google Drive**, masukkan **Remote name** seperti `gdrive`, lalu klik **Add Remote**. Browser Anda membuka halaman masuk Google; izinkan akses.
2. Ulangi untuk tujuan: pilih **Microsoft OneDrive** atau **pCloud**. Keduanya juga masuk melalui browser.

Versi langkah demi langkah dengan tangkapan layar ada di [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login). Jika formulir Google Drive menampilkan pemberitahuan client ID bersama, remote tetap berfungsi; untuk pemindahan besar, [client ID milik Anda sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) menghindari daftar yang lambat dan galat 403.

Sekarang Anda akan melihat kedua remote sebagai kartu di panel Explorer yang kosong.

## Langkah 3 — Buka kedua cloud berdampingan

1. Di panel kiri, klik **+** di header panel dan pilih remote Google Drive Anda.
2. Di panel kanan, klik **+** dan pilih remote tujuan.
3. Di panel kanan, klik kanan dan pilih **New Folder**, beri nama `From-Google-Drive`, lalu buka.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Dua panel Explorer: folder root Google Drive di kiri dan folder root remote cloud kedua di kanan" class="img-large img-center" />

Tangkapan layar memakai remote tujuan yang berbeda; OneDrive atau pCloud terlihat sama. Bilah jalur panel kanan menampilkan ruang kosong tujuan ("`{free} free`"); bandingkan dengan Langkah 1.

Sekarang Anda akan melihat Google Drive di kiri dan folder `From-Google-Drive` yang kosong di kanan.

## Langkah 4 — Siapkan tugas Copy, bukan Sync

Mengapa Copy: **Sync** satu arah membuat tujuan sama dengan sumber, sehingga setelah Langkah 7 menjalankannya lagi akan menghapus file yang sudah dipindahkan dari cloud baru juga. **Copy** tidak pernah menghapus apa pun di tujuan.

1. Di panel kiri, pilih folder yang akan dipindahkan (misalnya `Clients/Archive`). Di panel kanan, tetap di `From-Google-Drive`.
2. Di tab **Home**, klik **Copy**. Langkah **Configure Storage** terbuka dengan kedua jalur sudah terisi.
3. Masukkan **Job name** menggunakan huruf, angka, `-`, atau `_`, misalnya `gdrive-archive-to-pcloud`.
4. Klik **Next** melewati **Advanced Settings** dan **Filtering Settings**; nilai bawaan sudah cukup untuk pemindahan ini.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Langkah Configure Storage pada dialog tugas dengan Google Drive sebagai sumber dan remote cloud kedua sebagai tujuan, beserta teks arah dan peringatan" class="img-large img-center" />

Tangkapan layar menampilkan langkah **Configure Storage** yang sama yang dibuka dari **Sync**; dialog Copy memakai tata letak yang sama. Google Dokumen, Spreadsheet, dan Slide bukan file biasa: rclone mengekspornya sebagai `.docx`, `.xlsx`, dan `.pptx` secara bawaan ([dokumentasi rclone Google Drive](https://rclone.org/drive/#import-export-of-google-documents)).

Sekarang Anda akan melihat pengaturan tugas, siap dijalankan.

## Langkah 5 — Pratinjau dengan Dry Run, lalu jalankan

1. Klik **Dry run**. Belum ada yang disalin; RcloneView mencantumkan apa yang akan ditransfer dan dihapus.
2. Periksa ringkasannya: ukuran yang ditransfer harus mendekati ukuran dari Langkah 1, dan **0 files deleted**.
3. Klik **Run** di pratinjau. Tugas yang Anda pratinjau dijalankan persis sama.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Hasil Dry run yang menampilkan ukuran yang akan ditransfer, 0 files deleted, jumlah file 10 dari 10, serta tombol Run dan Cancel" class="img-large img-center" />

Sekarang Anda akan melihat tugas di tab **Transfer** di bagian bawah, dengan progres, kecepatan, dan jumlah file. Penyalinan berjalan dari cloud ke cloud; disk Anda sendiri tidak terlibat. Untuk menyimpan tugas agar bisa dipakai lagi, klik **Save to Jobs** di dialog dan jalankan lagi dari **Job Manager**. Detail lebih lanjut: [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

## Langkah 6 — Periksa apakah berhasil

Lakukan ini sebelum Anda menghapus satu file pun.

1. Biarkan folder Google Drive terbuka di kiri dan folder salinan terbuka di kanan.
2. Di tab **Home**, klik **Compare**.
3. Baca ringkasan **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Ringkasan Comparison Completed dengan Left Only 10, Right Only 0, Different 0, dan Identical 27" class="img-large img-center" />

Targetnya adalah **Left Only 0**. Di tangkapan layar, 10 file ada di kiri tetapi tidak di kanan: file tersebut tidak tiba. Klik **Show left-only files** untuk menampilkannya, pilih, lalu klik **Copy →**. File yang disalin berubah menjadi **equal**. Lalu jalankan Compare lagi.

Buka juga **Job History** untuk tugas tersebut: statusnya harus **Completed**, bukan **Errored**, dan **Changed Items** mencantumkan setiap file yang ditransfer. Panduan lengkap Compare ada di [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

<RvCta title="Salin Drive ke cloud Anda yang lain, lalu verifikasi" subtitle="RcloneView menyalin folder Google Drive langsung ke OneDrive atau pCloud dan menunjukkan di Folder Compare file mana yang tidak tiba." bullets={["Dry Run sebelum ada yang dipindahkan", "File yang hanya ada di kiri dicantumkan di Compare", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Langkah 7 — Hapus dari Drive dan kosongkan Sampah

1. Di panel kiri, klik kanan folder yang Anda pindahkan dan pilih **Delete**, lalu konfirmasi. Atau hapus di situs web Google Drive.
2. Buka Google Drive di browser dan kosongkan Sampah. Secara bawaan rclone mengirim file Drive yang dihapus ke Sampah ([dokumentasi rclone](https://rclone.org/drive/#deleting-files)), dan Google mencantumkan pengosongan Sampah sebagai solusi jangka pendek untuk akun yang penuh ([Bantuan Google Drive](https://support.google.com/drive/answer/6374270)).

Sekarang Anda akan melihat ruang yang dibebaskan di halaman penyimpanan Google; Google menyatakan angkanya diperbarui setelah beberapa saat.

## Lebih lanjut

- **Tetap perbarui selama beralih.** Jika Anda masih menyimpan ke folder Drive beberapa minggu lagi, Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) menjalankan tugas Copy yang sama setiap hari dari langkah **Scheduling**. Lihat [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Kecualikan satu folder dari pemeriksaan.** Jika Anda sengaja menyimpan satu subfolder di Drive, Folder Compare with Filter (PLUS) mengecualikannya sehingga ringkasan hanya menghitung file yang Anda pindahkan.

## Jika gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Daftar Google Drive lambat, atau tugas berhenti dengan galat **403** | Remote memakai client ID bersama milik rclone | Buat client ID Anda sendiri: [postingan langkah demi langkah](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| File Google Docs muncul di **Show different files** | rclone tidak dapat mengetahui ukuran dokumen Google sebelum mengekspornya ([dokumentasi rclone](https://rclone.org/drive/#limitations-of-google-docs)) | Buka beberapa file `.docx` / `.xlsx` hasil salinan di tujuan untuk memastikan isinya lengkap |
| Penyimpanan masih penuh setelah menghapus | File berada di Sampah Drive, atau Gmail dan Photos memakai sisanya | Kosongkan Sampah; periksa rinciannya di halaman penyimpanan Google |
| File yang dibagikan orang lain kepada Anda tidak tersalin | File tersebut ada di "Dibagikan kepada saya", bukan di Drive Saya, dan dihitung ke penyimpanan pemiliknya, bukan milik Anda | Tidak ada yang perlu dikosongkan; salin jika Anda ingin salinan sendiri |
| Tugas berhenti di tengah jalan dengan galat di tujuan | Ruang di tujuan habis | Bandingkan angka "`{free} free`" dengan Langkah 1; pindahkan satu folder sekaligus |

## FAQ

**Bisakah saya memindahkan Google Photos dengan cara yang sama?** Tidak. Gunakan Google Takeout untuk pustaka yang sudah ada, lalu salin hasil ekspornya: [Cadangkan Google Photos ke drive eksternal atau NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

**Bagaimana jika saya biarkan akun melebihi batasnya?** Per Desember 2026, Google menyatakan bahwa saat melebihi kuota Anda tidak dapat mengunggah ke Drive atau mengirim dan menerima Gmail, dan konten dapat dihapus setelah dua tahun melebihi kuota ([Bantuan Google One](https://support.google.com/googleone/answer/9312312)).

## Apa yang gratis dan apa yang memerlukan PLUS

- Explorer, New Remote, dan Get Size: gratis.
- Tugas Copy yang dijalankan manual, Dry Run, dan Job History: gratis.
- Folder Compare: gratis. Folder Compare with Filter: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah ruang kembali, tentukan apa yang tetap di Drive dan apa yang disimpan di cloud baru. Jika cloud barunya OneDrive, [Cara Migrasi dari Google Drive ke OneDrive](https://rcloneview.com/support/blog/migrate-google-drive-to-onedrive-rcloneview) membahas pemindahan sisa akun.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Bantuan Google One: Cara kerja penyimpanan Google Anda](https://support.google.com/googleone/answer/9312312) · [Bantuan Google Drive: Mengelola penyimpanan](https://support.google.com/drive/answer/6374270) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Panduan Terkait:**

- [Membuat tugas Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Membandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Buat client ID Google Drive Anda sendiri untuk rclone — langkah demi langkah (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Migrasi Google Drive ke pCloud — Transfer File dengan RcloneView](https://rcloneview.com/support/blog/migrate-google-drive-to-pcloud-rcloneview)
- [Pratinjau Dry Run — Uji Sinkronisasi Cloud Sebelum Menerapkan Perubahan di RcloneView](https://rcloneview.com/support/blog/dry-run-preview-cloud-sync-rcloneview)

<CloudSupportGrid />
