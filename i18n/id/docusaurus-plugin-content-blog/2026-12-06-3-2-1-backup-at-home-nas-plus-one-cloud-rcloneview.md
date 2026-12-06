---
slug: 3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview
title: "Pencadangan 3-2-1 di Rumah: Satu NAS Plus Satu Cloud, Diatur dari Desktop Anda"
authors:
  - kai
description: "Pencadangan 3-2-1 di rumah dengan RcloneView: salin NAS Anda ke Backblaze B2 dan drive USB dalam satu pekerjaan dari desktop, periksa hasilnya, lalu jadwalkan."
keywords:
  - "pencadangan 3-2-1 di rumah NAS plus satu cloud"
  - pencadangan 3-2-1 Synology Backblaze B2
  - pencadangan offsite NAS ke cloud
  - cadangkan NAS ke drive USB eksternal dan cloud
  - rclone salin NAS ke Backblaze B2 GUI
  - pencadangan satu sumber ke banyak tujuan
  - pencadangan NAS rumah dari desktop
  - RcloneView pekerjaan salin 1:N
  - jadwalkan pencadangan NAS ke B2
tags:
  - RcloneView
  - nas
  - synology
  - backblaze-b2
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Pencadangan 3-2-1 di Rumah: Satu NAS Plus Satu Cloud, Diatur dari Desktop Anda

:::tip[Jawaban singkat]

- Simpan file asli di NAS Anda, lalu jalankan satu pekerjaan Copy dari desktop yang menulis folder yang sama ke drive USB dan ke bucket Backblaze B2. Hasilnya tiga salinan, di dua jenis media, dengan satu di luar lokasi.
- 6 langkah, tanpa terminal: hubungkan NAS, hubungkan B2, pilih folder USB, buat pekerjaan dengan dua tujuan, Dry Run, jalankan.
- Remote, pekerjaan 1:N, Dry Run, dan Job History gratis. Menjalankannya setiap malam memerlukan Job Scheduling (PLUS).

:::

Foto keluarga, dokumen hasil pindai, dan media Anda semuanya ada di satu NAS di rumah. RAID melindungi dari disk yang rusak, tetapi tidak dari kebakaran, pencurian, atau ransomware yang mengenkripsi folder bersama. Anda ingin satu salinan lagi di luar rumah, tanpa harus belajar baris perintah.

<!-- truncate -->

## Sebelum memulai

Aturan 3-2-1, seperti yang [dijelaskan](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) Backblaze (per Desember 2026): tiga salinan data Anda, di dua media penyimpanan yang berbeda, dengan satu salinan di luar lokasi. Di sini artinya NAS (salinan 1), drive USB (salinan 2), dan Backblaze B2 (salinan 3, di luar lokasi).

- **Komputer desktop atau laptop** dengan RcloneView 1.7 atau lebih baru (Windows, macOS, atau Linux). RcloneView adalah aplikasi GUI desktop, bukan paket NAS: aplikasi ini berjalan di komputer Anda dan menjangkau NAS melalui jaringan. Data mengalir NAS → komputer → drive USB dan B2, jadi komputer harus menyala selama pekerjaan berjalan.
- **Layanan file di NAS**: SMB, SFTP, atau WebDAV diaktifkan, dan akun NAS yang dapat membaca folder bersama yang akan Anda cadangkan.
- **Bucket Backblaze B2** dan application key (Key ID + Application Key). Backblaze menjelaskan key di [Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys).
- **Drive USB** yang terhubung ke komputer, dengan ruang kosong yang cukup untuk folder yang akan Anda cadangkan.

## Langkah 1 — Hubungkan NAS

1. Jika Anda punya NAS Synology di jaringan yang sama, RcloneView menampilkannya secara otomatis (**Auto-detect Synology NAS** di General settings). Pilih NAS tersebut dan pilih metode koneksi: **WebDAV**, **SMB**, **FTP**, atau **SFTP**.
2. Jika tidak, klik **+ New Remote** di tab **Remote** dan pilih sendiri SMB, SFTP, atau WebDAV.
3. Masukkan host (misalnya `192.168.1.100`) dan port (untuk WebDAV, URL lengkap), serta **Username** dan **Password** NAS Anda. Ubah **Remote Name** menjadi nama yang jelas, seperti `HomeNAS`.
4. Klik **Add Remote**.

Sekarang Anda seharusnya melihat folder bersama NAS saat membuka remote di panel Explorer. Tutorial kami [Integrasi Synology NAS dengan RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) membahas setiap metode koneksi.

<img src="/support/images/en/tutorials/synology-nas-auto-detect.png" alt="Daftar perangkat Synology NAS yang terdeteksi di jaringan lokal pada RcloneView, dengan nama perangkat, alamat IP, dan port DSM" class="img-large img-center" />

## Langkah 2 — Hubungkan Backblaze B2

1. Klik **+ New Remote** dan ketik `b2` di bilah pencarian. Pilih **Backblaze B2**.
2. Masukkan **Remote name** (misalnya `B2Offsite`).
3. Tempel Key ID ke **account** dan Application Key ke **key**.
4. Klik **Add Remote**.

Sekarang Anda seharusnya melihat bucket saat membuka `B2Offsite` di panel Explorer. Detail: [Panduan Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

<img src="/support/images/en/howto/remote-storage-connection-settings/remote-configure-backblaze-b2.png" alt="Formulir remote Backblaze B2 di RcloneView dengan kolom Remote name, account, dan key serta tombol Add Remote" class="img-large img-center" />

## Langkah 3 — Pilih folder di drive USB

1. Buka panel Explorer kedua dan pilih disk lokal Anda.
2. Buka drive USB dan buat folder untuk pencadangan, misalnya `NAS-Backup` (klik kanan › **New Folder**).

Sekarang Anda seharusnya melihat folder kosong di panel. Di macOS, jika drive tidak muncul, jelajahi `/Volumes` dan buat remote Alias ke drive tersebut (lihat [SSD eksternal di macOS](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Langkah 4 — Buat satu pekerjaan Copy dengan dua tujuan

Gunakan **Copy**, bukan **Sync**. Sinkronisasi satu arah membuat setiap tujuan sama dengan NAS, sehingga file yang dihapus atau terenkripsi di NAS juga akan dihapus atau ditimpa di cadangan pada proses berikutnya. Copy hanya menambah dan memperbarui; tidak pernah menghapus file dari tujuan.

1. Di tab **Home**, klik **Copy**. Dialog pekerjaan terbuka di **Configure Storage**.
2. Pilih sumber: `HomeNAS` dan folder bersama yang ingin dilindungi, misalnya `/photo`.
3. Pilih tujuan pertama: `B2Offsite` dan folder di bucket Anda, misalnya `home-nas/photo`.
4. Klik **Add Destination** dan pilih folder USB dari Langkah 3.
5. Masukkan **Job Name** hanya dengan huruf, angka, `-`, atau `_`, misalnya `nas-photo-321`.
6. Klik **Next** melewati **Advanced Settings** dan **Filtering Settings**; nilai bawaan sudah cukup untuk proses pertama. Klik **Save to Jobs**.

Sekarang Anda seharusnya melihat `nas-photo-321` di Job Manager. Satu sumber ke beberapa tujuan (1:N) gratis, dan setiap tujuan mendapat isi yang sama.

<img src="/support/images/en/captures/macos/one-to-many-mac-dark-01.png" alt="Dialog pekerjaan RcloneView, langkah Configure Storage di macOS, dengan satu sumber dan dua tujuan serta tombol Add Destination; contoh ini memakai Google Drive:Photos sebagai sumber dan Home NAS:Backups serta MEGA:Photos sebagai tujuan" class="img-large img-center" />

*Contoh dari dialog Sync dengan folder demo. Pekerjaan Copy memakai langkah Configure Storage yang sama; sumber Anda adalah folder bersama NAS, dan tujuan Anda adalah B2 dan folder USB.*

## Langkah 5 — Pratinjau dengan Dry run

1. Di **Job Manager**, pilih pekerjaan dan klik **Dry run** (lihat [Menjalankan dan Mengelola Pekerjaan](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Baca pratinjaunya: daftar file yang akan disalin ke setiap tujuan. Pekerjaan Copy tidak mencantumkan apa pun untuk dihapus.
3. Jika daftarnya sudah benar, klik **Run** di pratinjau. Pekerjaan yang dijalankan persis sama dengan yang Anda pratinjau.

Sekarang Anda seharusnya melihat pekerjaan berjalan di tab **Transfer** di bagian bawah, dengan progres, jumlah file, dan ukuran. Proses pertama menyalin semuanya dan paling lama; proses berikutnya hanya menyalin file baru dan yang berubah.

## Langkah 6 — Periksa apakah berhasil

1. Di **Job Manager**, klik ikon **History** di samping pekerjaan. Dengan beberapa tujuan, setiap tujuan memiliki tabnya sendiri. **Status** proses harus **Completed**, dengan **Files** dan **Total Size** terisi.
2. Buka detail pekerjaan: **Changed Items** mencantumkan setiap file dengan tindakan **Transferred** (atau **Failed**).
3. Jelajahi `B2Offsite` dan folder USB di panel Explorer dan buka beberapa file.

Jika statusnya **Errored**, detailnya menunjukkan file mana yang gagal. Jalankan lagi pekerjaannya: file yang sudah disalin akan dilewati.

<RvCta title="Satu pekerjaan, tiga salinan NAS Anda" subtitle="RcloneView menyalin folder bersama NAS ke drive USB dan bucket Backblaze B2 dalam satu pekerjaan dari desktop Anda, dengan pratinjau sebelum apa pun ditulis." bullets={["Satu sumber, beberapa tujuan, gratis", "Pratinjau Dry Run sebelum setiap proses", "Proses setiap malam dengan Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

Pencadangan yang harus diingat untuk dijalankan pada akhirnya akan terlewat. Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) menjalankan pekerjaan untuk Anda:

1. Di Job Manager, edit `nas-photo-321` dan buka langkah **Scheduling**.
2. Pilih **Simple** dan **Every day**, atau pilih **Advanced** untuk menetapkan waktu yang tepat dengan kolom crontab (misalnya Minute `0` dan Hour `2` untuk pukul 2:00 setiap malam, saat komputer menyala tetapi tidak dipakai).
3. Klik **Simulate** untuk melihat waktu proses berikutnya, lalu simpan.

Pekerjaan terjadwal berjalan dari jendela utama RcloneView, jadi biarkan aplikasi tetap berjalan (boleh berada di system tray) dan cegah komputer tertidur pada jam tersebut.

Copy menyimpan setiap file, tetapi file yang ditimpa di NAS akan menggantikan versi lama di cadangan. **Keep old versions** (PLUS) di **Advanced Settings** memindahkan file yang digantikan ke folder cadangan bertanda waktu, dan **Versions to keep** membatasi berapa banyak folder tersebut yang disimpan. Folder cadangan tidak boleh tumpang tindih dengan tujuan. Lihat [Pencadangan berversi dengan backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview).

Untuk mengetahui saat proses gagal, notifikasi email melalui server SMTP Anda sendiri gratis; lihat [Notifikasi pekerjaan melalui email](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| **Sign-in failed** pada remote NAS | Kata sandi NAS salah; RcloneView berhenti mencoba ulang agar NAS tidak memblokir IP Anda | Klik **Edit Remote**, perbaiki kata sandinya, lalu **Retry** |
| NAS tidak ada di daftar yang terdeteksi | NAS berada di VLAN atau segmen jaringan lain, tempat deteksi otomatis mungkin tidak menemukannya | Tambahkan remote berdasarkan IP dengan **+ New Remote**. Lihat [Memperbaiki error deteksi Synology NAS](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| Drive USB tidak muncul di macOS | Izin file macOS, atau volume tidak tercantum | Jelajahi `/Volumes` dan buat remote Alias |
| Proses B2 berakhir **Errored** | Key tanpa akses ke bucket, atau batas (cap) bucket | Periksa akses bucket untuk key tersebut. Lihat [Memperbaiki error unggah Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Proses malam tidak terjadi | Komputer tertidur, atau aplikasi ditutup | Lihat [Memperbaiki sinkronisasi terjadwal yang tidak berjalan](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |

## FAQ

**Bisakah saya memasang RcloneView di NAS saja?** Tidak. RcloneView adalah aplikasi GUI desktop dan tidak dapat berjalan headless. Untuk server, jalankan rclone itu sendiri di sana dan hubungkan RcloneView ke sana melalui **Rclone Connections** di tab Settings.

**Mengapa tidak pakai pekerjaan Sync dengan dua tujuan?** Sync ikut mencerminkan penghapusan. Untuk pencadangan, Copy adalah pilihan yang lebih aman; tambahkan **Keep old versions** jika Anda juga ingin versi lama file.

**Bisakah saya mencadangkan beberapa folder bersama?** Bisa. Buat satu pekerjaan Copy per folder bersama, atau pilih folder induk sebagai sumber.

## Apa yang gratis dan apa yang memerlukan PLUS

- Remote NAS dan Backblaze B2, Explorer: gratis.
- Pekerjaan Copy dengan beberapa tujuan (1:N), Dry Run, Job History: gratis.
- Notifikasi email dengan server SMTP Anda sendiri: gratis.
- Job Scheduling: PLUS.
- Keep old versions (Backup Versioning): PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Latih pemulihan sebelum Anda membutuhkannya: salin satu folder dari B2 kembali ke folder uji. [Membuat pekerjaan Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) menjelaskan setiap halaman dialog pekerjaan.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Backblaze: Strategi pencadangan 3-2-1](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) · [Backblaze: Membuat dan Mengelola App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Panduan terkait:**

- [Membuat pekerjaan Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Penjadwalan pekerjaan dan eksekusi otomatis](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Pencadangan berversi dengan backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)
- [Memperbaiki sinkronisasi terjadwal yang tidak berjalan](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
