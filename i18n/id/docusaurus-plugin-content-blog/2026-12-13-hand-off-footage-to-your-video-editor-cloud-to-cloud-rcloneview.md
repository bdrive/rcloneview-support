---
slug: hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview
title: "Kirim Footage Mentah ke Google Drive Editor Video Anda Tanpa Mengunduhnya Dulu — Salin Langsung dari Dropbox atau NAS Anda"
authors:
  - jay
description: "Kirim footage mentah ke Google Drive editor Anda tanpa mengunduhnya dulu: dengan RcloneView, seret klip dari Dropbox atau Synology NAS langsung ke folder bersama."
keywords:
  - kirim footage mentah ke Google Drive editor video tanpa mengunduhnya dulu
  - kirim file video besar ke Google Drive editor
  - salin Dropbox ke Google Drive tanpa mengunduh
  - bagikan footage mentah dengan editor video
  - salin dari NAS ke folder bersama Google Drive
  - Google Drive dibagikan kepada saya unggah rclone
  - transfer file video antar cloud
  - batas unggah harian 750 GB Google Drive footage
  - RcloneView seret dan lepas antar cloud
tags:
  - RcloneView
  - video-production
  - google-drive
  - dropbox
  - cloud-to-cloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Kirim Footage Mentah ke Google Drive Editor Video Anda Tanpa Mengunduhnya Dulu — Salin Langsung dari Dropbox atau NAS Anda

:::tip[Jawaban singkat]

- Tambahkan folder Google Drive bersama milik editor sebagai remote di RcloneView, buka Dropbox atau NAS Anda di panel lain, lalu seret klipnya. RcloneView menyalin dari remote ke remote, jadi tidak ada proses unduh ke lokal lalu unggah ulang.
- Enam langkah, tanpa terminal. Yang Anda perlukan: editor sudah membagikan folder ke akun Google Anda (dengan akses edit), login Dropbox atau NAS Anda, dan RcloneView 1.7 atau lebih baru.
- Penyalinan seret dan lepas, tab Transfer, dan penghentian saat batas harian tercapai gratis. Mengirim ulang folder "untuk editor" secara terjadwal memakai Job Scheduling (PLUS).

:::

Syuting selesai, kartu kamera A dan B sudah dipindahkan ke Dropbox atau Synology NAS Anda, dan editor bekerja dari Google Drive miliknya sendiri. Cara yang biasa: unduh 200 GB klip ke laptop yang tidak punya ruang, unggah lagi, lalu berharap tab browser bertahan semalaman.

<!-- truncate -->

## Sebelum memulai

- **Folder bersama dari editor.** Berbagi dilakukan di Google Drive, bukan di RcloneView: editor membagikan folder seperti `Incoming – Episode 42` ke akun Google yang akan Anda gunakan untuk masuk, dan memberi Anda akses **Editor** ([bantuan berbagi Google](https://support.google.com/drive/answer/2494822)). Dengan akses Viewer Anda bisa melihat folder, tetapi tidak bisa menyalin ke dalamnya.
- **Sumber Anda.** Akun Dropbox, atau Synology NAS di jaringan yang sama dengan WebDAV, SMB, atau SFTP diaktifkan di DSM.
- **RcloneView 1.7 atau lebih baru** di Windows, macOS, atau Linux. Penghentian saat batas harian yang dijelaskan di bawah hadir di 1.7.
- **Waktu.** Penyiapan butuh beberapa menit. Penyalinannya sendiri bergantung pada bandwidth unggah Anda: data mengalir dari sumber melalui koneksi komputer Anda ke Google, jadi biarkan komputer tetap menyala sampai tab Transfer menampilkan Success.

## Langkah 1 — Hubungkan sumber footage Anda

1. Klik **+ New Remote**.
2. Untuk Dropbox, pilih **Dropbox** di tab **Provider**, lewati **Options**, klik **Save**, lalu masuk di halaman browser yang terbuka.
3. Untuk Synology NAS, biarkan deteksi otomatis RcloneView menampilkan NAS, pilih **WebDAV** (bawaan), lalu masukkan URL, port, serta nama pengguna dan kata sandi DSM Anda. [Tutorial Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) memuat setiap kolom.

Sekarang Anda akan melihat remote baru di panel Explorer, dengan folder footage Anda.

## Langkah 2 — Tambahkan folder editor sebagai remote "Shared with me"

Folder milik orang lain tidak berada di My Drive Anda sendiri, jadi remote Google Drive biasa tidak menampilkannya. Buat remote Google Drive kedua yang membaca daftar "Shared with me" Anda.

1. Klik **+ New Remote** dan pilih **Google Drive** di tab **Provider**.
2. Beri nama yang mudah dikenali, misalnya `editor-shared`.
3. Di tab **Options**, klik **Show advanced options**, cari `shared_with_me`, lalu setel ke **true**.
4. Klik **Save** dan masuk dengan akun Google yang dipakai editor untuk membagikan folder.

Sekarang Anda akan melihat folder editor di tingkat teratas remote baru. rclone mendokumentasikan opsi ini untuk menampilkan maupun menyalin ke item bersama ([dokumentasi rclone Google Drive](https://rclone.org/drive/)). [Panduan Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) menampilkan layar Advanced Options yang sama.

Jika New Remote menampilkan pemberitahuan bahwa client ID bersama milik rclone bisa lambat atau mengembalikan 403, ikuti **How to create your own client ID** sebelum mengirim pekerjaan besar. [Panduan client ID sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) kami menjelaskannya langkah demi langkah.

## Langkah 3 — Buka sumber dan tujuan berdampingan

1. Di panel kiri, buka remote Dropbox atau NAS Anda dan masuk ke folder syuting, misalnya `2026/Episode-42/RAW`.
2. Di panel kanan, klik tab **+**, pilih `editor-shared`, lalu buka folder masuk milik editor.
3. Jika panel tersusun ke arah yang salah, ubah melalui **Settings > Layout**.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView di Windows dengan dua panel Explorer berdampingan: root Google Drive di kiri dan daftar folder remote kedua di kanan" class="img-large img-center" />

Sekarang Anda akan melihat klip di satu sisi dan folder editor (mungkin masih kosong) di sisi lain.

## Langkah 4 — Pilih klip

1. Klik klip pertama, lalu **Shift + Click** klip terakhir untuk memilih rentang.
2. Gunakan **Ctrl + Click** untuk menambah atau mengeluarkan file satu per satu, seperti take rusak yang tidak ingin Anda kirim.
3. Untuk memeriksa total sebelum mengirim, klik kanan pilihan lalu pilih **Get Size**.

Sekarang Anda akan melihat file terpilih disorot dan, setelah **Get Size**, total yang akan diterima editor.

## Langkah 5 — Seret ke folder editor

1. Seret pilihan dari panel kiri dan lepaskan di panel kanan.
2. Menyeret antara dua remote yang berbeda selalu berarti **Copy**, jadi tidak ada yang dihapus dari Dropbox atau NAS.
3. Konfirmasikan dialog yang menanyakan apakah Anda yakin ingin menyalin item ke folder tujuan.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="Dialog konfirmasi di RcloneView bertuliskan Are you sure you want to copy 6 items to 2025 Summer? dengan kotak centang Confirm drag and drop tercentang" class="img-large img-center" />

Sekarang Anda akan melihat baris Copy baru muncul di tab **Transfer** di bagian bawah jendela. Agar dialog tidak muncul lagi, hapus centang **Confirm drag and drop**; Anda bisa menyalakannya kembali di **Settings > General settings**.

## Langkah 6 — Pantau tab Transfer

Tab **Transfer** menampilkan kemajuan, kecepatan, jumlah file, dan ukuran salinan, serta ✕ untuk membatalkannya. Rekaman satu jam berukuran beberapa gigabyte masing-masing butuh waktu, jadi biarkan berjalan. Jika Anda tidak sengaja membatalkan transfer explorer, akan muncul tombol **Retry**.

## Periksa bahwa berhasil

1. Di tab **Transfer**, tunggu sampai baris Copy menampilkan **Success** dan 100%.
2. Tekan F5 (Cmd+R di Mac) di panel kanan untuk memuat ulang folder editor.
3. Pilih klip yang telah disalin di sana, klik kanan, pilih **Get Size**, lalu bandingkan totalnya dengan angka yang Anda catat di Langkah 4.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="Setelah penyalinan seret dan lepas di RcloneView: panel tujuan menampilkan foto yang disalin dan tab Transfer menunjukkan pekerjaan Copy dengan Success 100% dan satu baris per file" class="img-large img-center" />

Jika ukurannya cocok, kabari editor. Mereka membuka folder di Google Drive mereka seperti biasa; mereka tidak memerlukan RcloneView.

<RvCta title="Serahkan footage dari cloud ke cloud" subtitle="Salin klip dari Dropbox atau NAS Anda ke folder Google Drive bersama milik editor dengan menyeretnya di antara dua panel." bullets={["Seret antar remote selalu menyalin, tidak pernah memindahkan", "Berhenti dengan rapi pada batas unggah harian Google", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Batas unggah harian Google Drive

Google mengizinkan setiap pengguna mengunggah dan menyalin 750 GB ke Drive dalam 24 jam, per Desember 2026 ([batas Google Drive](https://support.google.com/a/answer/172541)). Batas ini dihitung untuk akun yang melakukan penyalinan, yaitu akun Anda. Footage 6K satu musim penuh bisa melampauinya.

Sejak versi 1.7, RcloneView menghentikan pekerjaan pada titik itu dengan "Google Drive daily upload limit reached" alih-alih mencoba ulang berhari-hari. Jalankan lagi penyalinan yang sama setelah batasnya diperbarui: file yang sudah disalin dilewati, hanya sisanya yang diunggah. Tidak ada pengaturan untuk melewati batas ini, jadi rencanakan penyerahan besar dalam dua hari. Artikel kami tentang [batas 750 GB](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) membahas detailnya.

## Lebih lanjut

Jika Anda mengirim materi baru ke editor setiap beberapa hari, taruh di folder `to-editor` di NAS dan jadikan penyerahan itu pekerjaan Copy tersimpan dari folder tersebut ke `editor-shared` ([Membuat pekerjaan sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). Menjalankan pekerjaan tersimpan secara manual itu gratis, dan **Dry Run** menampilkan apa yang akan disalin terlebih dahulu. **Job Scheduling** (PLUS — termasuk dalam uji coba gratis 14 hari) lalu menjalankannya setiap jam atau setiap malam dengan sendirinya, dan **Email Notifications** bisa memberi tahu Anda saat selesai: dengan server SMTP Anda sendiri itu gratis, sedangkan RcloneView Email Relay (PLUS) tidak memerlukan pengaturan email.

## Saat gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Folder editor tidak muncul di `editor-shared` | Remote tidak memiliki `shared_with_me`, atau Anda masuk dengan akun Google yang berbeda dari yang dibagikan editor | Edit remote, setel `shared_with_me` ke **true**, lalu autentikasi ulang dengan akun yang benar |
| Folder terlihat, tetapi file gagal di tab Transfer | Anda hanya punya akses Viewer | Minta editor mengubah akses Anda menjadi Editor di Google Drive, lalu seret lagi |
| "Google Drive daily upload limit reached" | Anda mencapai kuota harian 750 GB per pengguna | Tunggu sampai diperbarui, lalu ulangi penyalinan; file yang sudah disalin dilewati ([detail](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Daftar lambat atau galat 403 di Google Drive | Remote memakai client ID bersama milik rclone | Buat client ID sendiri ([panduan](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)) |
| **Sign-in failed** pada remote NAS | NAS menolak kata sandi; RcloneView berhenti mencoba ulang untuk menghindari pemblokiran IP | Klik **Edit Remote**, perbaiki kata sandi, lalu **Retry** ([galat koneksi NAS](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)) |

## FAQ

**Apakah saya harus mengunduh klip ke komputer terlebih dahulu?** Tidak. RcloneView menyalin dari satu remote ke remote lain dalam satu langkah. Data melewati koneksi internet komputer Anda, bukan server pihak ketiga, jadi biarkan komputer tetap online sampai penyalinan selesai.

**Apakah editor memerlukan akun RcloneView atau aplikasinya?** Tidak. Mereka membagikan folder dari Google Drive dan bekerja di sana seperti biasa.

**Bisakah saya mengirim dari Dropbox dan NAS sekaligus?** Lakukan dua kali seret, satu per sumber. Kedua salinan muncul sebagai baris terpisah di tab Transfer.

## Apa yang gratis dan apa yang memerlukan PLUS

- Menambah remote, Explorer dua panel, dan penyalinan seret dan lepas antar remote: Gratis
- Tab Transfer, Retry pada transfer yang dibatalkan, dan penghentian saat batas harian: Gratis
- Pekerjaan Copy tersimpan yang dijalankan manual, dan Dry Run: Gratis
- Job Scheduling: PLUS
- Email Notifications: Gratis dengan server SMTP sendiri; RcloneView Email Relay adalah PLUS

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Untuk penyerahan rutin, simpan penyalinan sebagai pekerjaan dengan [Membuat pekerjaan sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs). Merekam B-roll dengan ponsel? RcloneView Mobile memungkinkan Anda menjelajah dan mentransfer di 68 cloud secara gratis, serta menambahkan streaming, sinkronisasi, pencadangan foto, dan pengosongan ruang dengan PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — lihat [RcloneView Mobile untuk ponsel Anda](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Batas penyimpanan dan unggahan Google Drive](https://support.google.com/a/answer/172541) · [Berbagi file dari Google Drive](https://support.google.com/drive/answer/2494822) · [Backend Google Drive rclone (`shared_with_me`)](https://rclone.org/drive/)

---

**Panduan Terkait:**

- [Manajemen File dengan RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Integrasi Synology NAS yang Mudah dengan RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Cadangkan Footage Mentah Channel YouTube Anda ke Backblaze B2 atau Wasabi Setiap Malam](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Kelola Google Drive Dibagikan kepada Saya — Sinkronkan dan Cadangkan File dengan RcloneView](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Penjelasan Batas Unggah Harian Google Drive](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
