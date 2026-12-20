---
slug: deliver-wedding-photos-to-client-google-drive-or-dropbox-folder-rcloneview
title: "Kirim Foto Pernikahan Final ke Folder Google Drive atau Dropbox Klien (Hanya JPEG) — File RAW Tetap di Tempat Anda"
authors:
  - robin
description: "Kirim foto pernikahan final ke folder Google Drive atau Dropbox klien dengan RcloneView: job Copy dengan filter RAW hanya mengirim JPEG, dicek dulu dengan Dry Run."
keywords:
  - kirim foto pernikahan final ke folder Google Drive atau Dropbox klien
  - kirim foto pernikahan ke Google Drive klien
  - kirim foto ke folder Dropbox klien
  - salin hanya file JPEG kecualikan RAW
  - kirim foto pernikahan dari Synology NAS
  - kecualikan file CR3 NEF ARW filter sinkronisasi
  - Google Drive dibagikan kepada saya unggah foto
  - Dry Run sebelum mengirim foto
  - alur kerja pengiriman klien fotografer
  - filter job Copy RcloneView
tags:
  - RcloneView
  - photography
  - google-drive
  - dropbox
  - filters
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Kirim Foto Pernikahan Final ke Folder Google Drive atau Dropbox Klien (Hanya JPEG) — File RAW Tetap di Tempat Anda

:::tip[Jawaban singkat]

- Jalankan job **Copy** dari folder pernikahan yang sudah diedit ke folder Google Drive atau Dropbox yang dibagikan klien, dengan filter kustom yang mengecualikan ekstensi RAW Anda (`.CR3`, `.NEF`, `.ARW`…) dan file sidecar `.xmp`. Hanya JPEG yang terkirim.
- Empat langkah, tanpa terminal. Siapkan: folder bersama klien (klien membagikannya kepada Anda di Google Drive atau Dropbox), folder edit di NAS atau lokal, dan RcloneView 1.7 atau lebih baru.
- Job Copy, filter Langkah 3, dan Dry Run gratis. Menyimpan set filter sebagai job yang dapat dipakai ulang juga gratis; menjalankannya dengan jadwal memakai Job Scheduling (PLUS).

:::

Pernikahannya tiga minggu lalu, editnya sudah selesai, dan pasangan itu mengirimi Anda tautan ke folder Google Drive atau Dropbox bernama misalnya `Our Wedding Photos`. Folder Synology NAS untuk pernikahan itu berisi 600 JPEG hasil ekspor di samping 2.400 file RAW beserta sidecar-nya. Anda ingin 600 file itu masuk ke folder klien dan tidak ada yang lain, tanpa menyeretnya lewat unggahan browser sedikit demi sedikit.

<!-- truncate -->

## Sebelum memulai

- **Folder klien.** Berbagi diatur di Google Drive atau Dropbox, bukan di RcloneView: klien membagikan folder ke akun yang akan Anda gunakan untuk masuk dan memberi Anda akses edit ([berbagi Google Drive](https://support.google.com/drive/answer/2494822), [berbagi Dropbox](https://help.dropbox.com/share/share-with-others)). Masa berlaku tautan dan siapa lagi yang dapat melihat folder juga diatur di sana.
- **Folder edit Anda.** Di Synology NAS (terhubung lewat WebDAV, SMB, atau SFTP) atau di disk lokal, mis. `Weddings/2026-11-29-Kim-Lee`.
- **Ekstensi RAW Anda.** Buka folder di Explorer RcloneView dan catat persis bagaimana ekstensinya ditulis. Canon `.CR3`, Nikon `.NEF`, Sony `.ARW`, Fujifilm `.RAF`, ekspor DNG, dan sidecar `.xmp` Lightroom adalah kumpulan yang umum. Huruf besar-kecil berpengaruh (lihat Langkah 3).
- **RcloneView 1.7 atau lebih baru** di Windows, macOS, atau Linux. Menjalankan job langsung dari pratinjau Dry Run hadir di 1.7.
- **Waktu.** Sekitar sepuluh menit penyiapan; unggahan lalu memakan waktu sebanyak yang dibutuhkan koneksi Anda untuk JPEG saja.

## Langkah 1 — Hubungkan NAS dan folder klien

1. Klik **+ New Remote**. Tambahkan NAS sebagai remote **WebDAV**, SMB, atau SFTP; [tutorial Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) mencantumkan setiap kolom. Lewati ini jika hasil edit Anda ada di disk lokal.
2. **Klien Google Drive:** klik **+ New Remote** lagi, pilih **Google Drive** di tab **Provider**, beri nama `client-shared`, lalu di tab **Options** klik **Show advanced options** dan setel `shared_with_me` ke **true**. Folder yang dibagikan seseorang kepada Anda berada di "Dibagikan kepada saya", bukan di Drive Saya, dan opsi inilah yang membuatnya terlihat ([panduan Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login), [dokumentasi rclone Google Drive](https://rclone.org/drive/)).
3. **Klien Dropbox:** terima dulu undangan klien di Dropbox. Folder bersama yang sudah Anda ikuti muncul di Dropbox Anda sendiri, jadi remote **Dropbox** biasa Anda menampilkannya.
4. Klik **Save** dan masuk di halaman browser yang terbuka.

Sekarang Anda akan melihat folder klien di bagian atas `client-shared`, atau di antara folder Dropbox Anda.

## Langkah 2 — Lihat kedua folder berdampingan

1. Di panel kiri, buka remote NAS dan folder pernikahan.
2. Di panel kanan, buka `client-shared` (atau Dropbox) dan folder klien.
3. Gunakan kolom **Type** untuk melihat file mana yang JPEG dan mana yang RAW, lalu catat jumlah JPEG dari folder ekspor (footer menampilkan jumlah file dan total ukuran). Anda akan memeriksanya di akhir.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView di Windows dengan dua panel Explorer: di kiri folder Google Drive Photos/2025 Summer berisi 12 foto dan di kanan folder Home NAS Family Photos/2025 Summer berisi 6 foto" class="img-large img-center" />

Sekarang Anda akan melihat folder pernikahan campuran di satu sisi dan folder klien yang kosong (atau terisi sebagian) di sisi lain.

## Langkah 3 — Buat job Copy yang tidak menyertakan file RAW

1. Dengan folder pernikahan dipilih di kiri dan folder klien di kanan, klik **Copy** di tab **Home**.
2. **Configure Storage:** periksa sumber dan tujuan, lalu beri nama job hanya dengan huruf, angka, `-`, dan `_`, misalnya `Kim-Lee-delivery`. **Copy** menambahkan file ke folder klien dan tidak pernah menghapus apa pun yang sudah ada, tepat yang Anda butuhkan untuk folder yang juga dipakai klien.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Langkah Configure Storage di dialog job RcloneView pada Windows, ditampilkan untuk job Sync, dengan sumber Google Drive, remote alias bernama MEGA sebagai tujuan, dan pemberitahuan arah" class="img-large img-center" />

Tangkapan layar menampilkan langkah ini untuk job Sync; **Copy** membuka dialog empat langkah yang sama.

3. **Advanced Settings:** biarkan nilai bawaan.
4. **Filtering Settings:** di filter kustom, tambahkan satu aturan per ekstensi RAW:

```
.CR3
.cr3
.NEF
.ARW
.RAF
.DNG
.xmp
```

Setiap aturan mengecualikan file dengan ekstensi tersebut, sama seperti contoh `.iso` di panduan yang mengecualikan setiap file `.iso` ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). Pola filter rclone secara bawaan peka huruf besar-kecil, jadi `.CR3` tidak menangkap `.cr3`; tambahkan kedua ejaan jika folder Anda mencampurnya ([filter rclone](https://rclone.org/filtering/)). Simpan set aturan sebagai preset filter agar pernikahan berikutnya cukup satu klik.

<img src="/support/images/en/howto/rcloneview-basic/jobs-filtering-setttings-details.png" alt="Langkah Filtering Settings sebuah job di RcloneView dengan kolom ukuran file, usia file, dan kedalaman folder, filter bawaan, dan aturan filter kustom" class="img-large img-center" />

Sekarang Anda akan melihat aturan RAW tercantum di filter kustom. Untuk pengiriman sekali saja, lewati langkah terakhir dialog.

## Langkah 4 — Dry run, lalu jalankan dari pratinjau

1. Klik **Dry run**. Tidak ada yang diunggah; RcloneView mencantumkan apa yang akan disalin job.
2. Baca baris ringkasan: jumlah file harus sama dengan jumlah JPEG dari Langkah 2, dan ukurannya harus ukuran JPEG, bukan seluruh pemotretan. Klik **See details** dan gulir: tidak boleh ada `.CR3` atau `.xmp`.
3. Jika angkanya benar, klik **Run** di pratinjau. Job yang baru Anda pratinjau dijalankan persis sama.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Hasil Dry run RcloneView bertuliskan On the MEGA: 7 MB will be transferred, 0 files deleted, 10/10 files, dengan tombol Run dan Cancel" class="img-large img-center" />

Sekarang Anda akan melihat penyalinan berjalan di tab **Transfer**, dengan jumlah file mendekati jumlah JPEG.

Jika dry run menampilkan file RAW, ada aturan yang hilang atau huruf besar-kecilnya salah. Klik **Cancel**, perbaiki Langkah 3, dan jalankan dry run lagi.

## Periksa bahwa berhasil

1. Tunggu job selesai di tab **Transfer**.
2. Muat ulang folder klien di panel kanan (F5, atau Cmd+R di Mac) dan bandingkan jumlah item serta total ukuran dengan jumlah JPEG Anda. Klik kanan lalu **Get Size** memberikan totalnya.
3. Buka riwayat job di **Job Manager** (ikon **History** di samping job). Daftar **Changed Items** untuk eksekusi tersebut menampilkan setiap file sebagai Transferred, dan baris Failed jika ada yang tidak berhasil ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).

<RvCta title="Kirim JPEG, simpan RAW" subtitle="Salin hanya file pengiriman dari NAS Anda ke folder Google Drive atau Dropbox bersama milik klien, dengan Dry Run terlebih dahulu." bullets={["Aturan pengecualian per ekstensi file", "Dry Run lalu Run dari pratinjau", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

Lalu beri tahu pasangan itu bahwa foto mereka sudah masuk. Mereka membuka folder di Google Drive atau Dropbox seperti biasa dan tidak memerlukan RcloneView. Simpan salinan arsip RAW dan JPEG Anda sendiri di NAS; folder klien adalah milik mereka untuk ditata ulang atau dihapus.

## Lebih lanjut

Jika Anda mengirim bertahap (cuplikan dulu, set lengkap kemudian), klik **Save to Jobs** alih-alih menjalankan sekali, lalu jalankan ulang `Kim-Lee-delivery` dari **Job Manager** setiap kali Anda mengekspor lagi. Copy hanya mengirim yang belum ada di folder klien. Untuk masa edit panjang ketika Anda mengekspor beberapa puluh gambar setiap malam, **Job Scheduling** (PLUS — termasuk dalam uji coba gratis 14 hari) dapat menjalankan job setiap malam, dan **Email Notifications** dapat mengirimi Anda email saat selesai: gratis dengan server SMTP Anda sendiri, atau melalui RcloneView Email Relay (PLUS) tanpa pengaturan email. Untuk memakai ulang job pengiriman di PC baru, **Job Import & Export** (PLUS, uji coba 7 hari) memindahkannya sebagai file.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Folder klien tidak muncul di `client-shared` | `shared_with_me` belum disetel, atau Anda masuk dengan akun Google yang berbeda dari yang dibagikan klien | Edit remote, setel `shared_with_me` ke **true**, masuk lagi dengan akun yang benar |
| Dry run mencantumkan file `.CR3` atau `.xmp` | Ada aturan yang hilang atau huruf besar-kecilnya salah | Tambahkan ejaan persis yang tampil di Explorer, lalu dry run lagi ([filter tidak mengecualikan file](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)) |
| File gagal di tab Transfer dengan galat izin | Klien memberi Anda akses hanya-lihat | Minta klien mengubah akses Anda menjadi edit di Google Drive atau Dropbox |
| Dropbox tidak menampilkan folder klien | Undangan belum diterima | Terima di Dropbox, lalu muat ulang remote |
| "Google Drive daily upload limit reached" | Google menghentikan unggahan per akun pada sekitar 750 GB per hari | Jalankan job lagi nanti; file yang sudah disalin dilewati ([detail](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |

## FAQ

**Apakah job akan menghapus sesuatu di folder klien?** Tidak. Job Copy hanya menambah dan memperbarui file. Sync satu arah akan menghapus file yang ditambahkan klien, itu sebabnya artikel ini memakai Copy.

**Apakah saya perlu mengunduh hasil edit ke komputer dulu?** Tidak. Job membaca dari NAS dan menulis ke folder cloud dalam satu kali jalan.

## Yang gratis dan yang memerlukan PLUS

- Remote, Explorer dua panel, dan job Copy yang dijalankan manual: Gratis
- Filter Langkah 3 dan preset filter: Gratis
- Dry Run dan Run dari pratinjau, Job History dengan Changed Items: Gratis
- Job Scheduling dan Job Import & Export: PLUS
- Email Notifications: gratis dengan SMTP sendiri; RcloneView Email Relay adalah PLUS

Fitur PLUS termasuk dalam uji coba gratis 14 hari (Job Import & Export juga punya uji coba 7 hari sendiri). Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Simpan preset filter dan job pengiriman sekarang, sehingga pernikahan berikutnya hanya memerlukan sumber dan tujuan baru. Panduan [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) membahas cara menyimpan dan mengedit job. Klien mengirimi Anda foto ponsel dari hari itu? RcloneView Mobile memungkinkan Anda menjelajah dan mentransfer di 68 cloud secara gratis, dan menambahkan streaming, sinkronisasi, pencadangan foto, serta membebaskan ruang dengan PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — lihat [RcloneView Mobile untuk ponsel Anda](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Berbagi file dari Google Drive](https://support.google.com/drive/answer/2494822) · [Dropbox: berbagi file dan folder](https://help.dropbox.com/share/share-with-others) · [Filter rclone (peka huruf besar-kecil)](https://rclone.org/filtering/) · [Backend Google Drive rclone (`shared_with_me`)](https://rclone.org/drive/)

---

**Panduan Terkait:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Integrasi Synology NAS yang Mudah dengan RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Pindahkan Pernikahan Musim Lalu dari NAS ke Cold Storage](https://rcloneview.com/support/blog/cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview)
- [Pencadangan 3-2-1 di Rumah: Satu NAS Ditambah Satu Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Atasi Filter Sinkronisasi yang Tidak Mengecualikan File](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)

<CloudSupportGrid />
