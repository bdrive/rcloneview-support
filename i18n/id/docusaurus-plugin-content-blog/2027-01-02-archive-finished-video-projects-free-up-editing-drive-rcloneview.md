---
slug: archive-finished-video-projects-free-up-editing-drive-rcloneview
title: "Drive Editing Penuh? Arsipkan Proyek Video yang Sudah Selesai ke Cloud dan Pastikan Tidak Ada yang Hilang"
authors:
  - jay
description: "Arsipkan proyek video yang sudah selesai ke Backblaze B2 atau Google Drive dengan RcloneView, bandingkan kedua sisi, lalu kosongkan drive editing tanpa kehilangan satu klip pun."
keywords:
  - Drive editing penuh? Arsipkan proyek video yang sudah selesai ke cloud dan pastikan tidak ada yang hilang
  - arsip proyek video ke cloud
  - drive editing penuh
  - apa yang dilakukan dengan footage mentah setelah proyek
  - arsipkan proyek Premiere Pro yang sudah selesai
  - arsip video Backblaze B2
  - arsip footage mentah Google Drive
  - verifikasi pencadangan sebelum menghapus footage
  - bandingkan folder lokal dengan cloud
  - kosongkan SSD editing
tags:
  - RcloneView
  - video-production
  - archive
  - backblaze-b2
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Drive Editing Penuh? Arsipkan Proyek Video yang Sudah Selesai ke Cloud dan Pastikan Tidak Ada yang Hilang

:::tip[Jawaban singkat]

- Salin folder proyek yang sudah selesai ke Backblaze B2 atau Google Drive, jalankan Folder Compare sampai tidak ada file yang hanya ada di kiri atau berbeda, uji satu klip, lalu hapus folder lokal paling akhir.
- Enam langkah, tanpa terminal. Siapkan folder proyek dan login cloud atau kunci B2 Anda.
- Copy, Dry Run, dan Folder Compare gratis. Menjalankan unggahan malam hari pada jam tertentu adalah Job Scheduling (PLUS).

:::

Videonya sudah tayang, klien sudah menyetujui, tetapi 400 GB footage 4K masih memenuhi SSD yang Anda butuhkan untuk editing berikutnya. Anda tidak ingin membuangnya, karena klip yang dihapus justru yang diminta seseorang pada bulan Maret. Anda juga tidak ingin baru tahu saat itu bahwa separuh foldernya tidak pernah terunggah.

<!-- truncate -->

## Sebelum memulai

- **RcloneView 1.7 atau lebih baru** di komputer editing (Windows, macOS, atau Linux dengan desktop).
- **Proyek yang sudah selesai.** Tidak boleh ada yang masih dirender atau disimpan ke folder itu.
- **Ruang di salah satu cloud berikut** (informasi pihak ketiga per Januari 2027):

| | Backblaze B2 | Google Drive |
|---|---|---|
| Yang Anda perlukan | Sebuah bucket, Application Key ID, dan Application Key ([Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)) | Akun Google dengan ruang kosong yang cukup |
| Perlu diketahui | Anda mengelola sendiri bucket dan kuncinya | Setiap pengguna dapat mengunggah 750 GB dalam 24 jam, dan satu file bisa berukuran hingga 5 TB ([Google](https://support.google.com/a/answer/172541)) |
| Cocok untuk | Arsip jangka panjang yang jarang dibuka | Proyek yang Anda bagikan dengan klien atau rekan editor |

Karena itu, tumpukan 3 TB menghabiskan empat jatah unggah harian di Google Drive, apa pun koneksi Anda.

## Langkah 1 — Kumpulkan seluruh proyek dalam satu folder

Perbandingan bisa membuktikan bahwa sebuah folder sudah sampai. Perbandingan tidak bisa memberi tahu bahwa trek musiknya selama ini ada di **Downloads**.

1. Buka proyek di aplikasi editing dan cari media yang disimpan di luar folder proyek: musik, logo, sulih suara, klip stok, LUT. Salin file tersebut ke dalam folder dan tautkan ulang.
2. Hapus yang bisa dibuat ulang oleh aplikasi editing, seperti proxy, pratinjau render, dan file cache. Simpan file asli kamera, file proyek, dan hasil ekspor akhir.
3. Tutup aplikasi editing dan beri folder nama yang bisa Anda cari nanti:

```text
E:\Projects\2026-11_lisbon-travel-vlog\
  01_footage\
  02_audio\
  03_graphics\
  04_project-files\
  05_final-export\
```

Sekarang Anda seharusnya punya satu folder yang terbuka tanpa media yang hilang. Membersihkannya sebelum diunggah penting untuk Langkah 4: semua yang masih ada di dalamnya juga harus ada di cloud.

## Langkah 2 — Hubungkan cloud

1. Di tab **Remote**, klik **New Remote**.
2. **Backblaze B2:** pilih **Backblaze B2**, masukkan **Remote name** seperti `ProjectArchive`, isi Key ID di **account** dan Application Key di **key**, lalu klik **Add Remote**. [Panduan Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) menampilkan formulirnya.
3. **Google Drive:** pilih **Google Drive** dan masuk saat browser terbuka. Jika formulir memperingatkan tentang client ID bersama milik rclone, [buat client ID Anda sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) sebelum mengunggah beberapa terabyte.

Sekarang Anda seharusnya bisa membuka remote tersebut di panel Explorer.

## Langkah 3 — Salin proyek, dengan pratinjau lebih dulu

Gunakan **Copy**, bukan **Sync** dan bukan pemindahan. Sync ikut mencerminkan penghapusan, jadi mengosongkan folder lokal nanti lalu menyinkronkan lagi akan mengosongkan arsip juga.

1. Buka folder proyek di panel kiri. Di panel kanan, buka lokasi tujuannya, misalnya `ProjectArchive:my-videos/2026-11_lisbon-travel-vlog`. Gunakan **New Folder** di menu klik kanan jika belum ada.
2. Di tab **Home**, klik **Copy**. Di **Configure Storage**, pastikan **Source** adalah drive editing dan **Destination** adalah folder cloud.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Jendela Sync RcloneView pada Configure Storage dengan Source, Destination, Add Destination, dan peringatan oranye bahwa sinkronisasi dapat menghapus data yang ada di folder tujuan" class="img-large img-center" />

*Ini jendela **Sync** antara dua cloud. Jika Anda melihat peringatan oranye ini saat mengarsipkan, tutup jendelanya dan klik **Copy**.*

3. Klik **Next** untuk membuka **Advanced Settings**, lalu klik **Dry run**.
4. Baca hasilnya. Ukuran transfer seharusnya mendekati ukuran folder proyek, dan jumlah file yang akan dihapus seharusnya 0.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Hasil Dry run di RcloneView dengan jumlah data yang akan ditransfer, 0 file dan 0 direktori yang akan dihapus, jumlah file, tautan See details, serta tombol Cancel dan Run" class="img-large img-center" />

5. Klik **Run**.

Sekarang Anda seharusnya melihat klip-klip itu di tab **Transfer**. Jika unggahan terputus, jalankan penyalinan yang sama lagi: file yang sudah selesai akan dilewati.

## Langkah 4 — Bandingkan kedua folder

"Completed" menandakan bahwa job sudah berakhir. Folder Compare menunjukkan kedua sisi, file demi file.

1. Biarkan folder proyek lokal di kiri dan folder cloud di kanan, lalu klik **Compare** di tab **Home**.
2. Baca ringkasan **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Jendela Comparison Completed di RcloneView yang menampilkan Left Only 10 files, Right Only 0 files, Different Files 0 files, Identical Files 27 files" class="img-large img-center" />

**Left Only** dan **Different Files** keduanya harus 0. Contoh di atas gagal: sepuluh file ada di sisi kiri dan tidak ada di tempat lain.

3. Untuk menemukan file yang hilang, klik ikon **Show left-only files** di sebelah **Display**. Pilih file-file itu dan klik **Copy →**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Jendela Compare RcloneView dengan panah hijau di samping file musik dan foto yang tidak punya pasangan di sisi kanan, serta kotak centang Use hashes for comparison di bagian atas" class="img-large img-center" />

4. Klik **Reload** dan baca lagi angkanya.

Secara default, Folder Compare memeriksa nama dan **ukuran**, bukan isinya. Untuk footage yang tidak bisa direkam ulang, centang juga **Use hashes for comparison**. Komputer Anda kemudian harus membaca setiap file lokal, jadi biarkan berjalan selama makan siang. Ini berfungsi untuk kedua cloud di sini, karena rclone mendukung SHA1 di B2 dan MD5 di Google Drive ([rclone overview](https://rclone.org/overview/)).

Sekarang Anda seharusnya melihat 0 file yang hanya ada di kiri dan 0 file yang berbeda. [Panduan Compare](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) menjelaskan ikon lainnya.

## Langkah 5 — Ambil kembali satu klip

1. Buat folder di luar proyek, misalnya `E:\RestoreTest`, dan buka di panel kiri.
2. Seret satu file kamera berukuran besar dan file proyek dari panel cloud ke dalamnya. Menyeret antar-remote yang berbeda berarti menyalin, jadi arsip tetap lengkap.
3. Putar klipnya, lalu pastikan file proyek bisa dibuka.

Sekarang Anda sudah tahu cara kerja pemulihan, sebelum benar-benar membutuhkannya.

## Langkah 6 — Kosongkan drive editing

Lanjutkan hanya jika Langkah 4 berakhir dengan 0 file yang hanya ada di kiri dan 0 file yang berbeda.

1. Di panel lokal, klik kanan folder proyek. Baca sekali lagi path-nya: harus drive editing, bukan cloud.
2. Klik **Delete** dan konfirmasi.

Sekarang Anda seharusnya melihat ruang kosong bertambah di bilah path. Jika Anda menghapus lewat File Explorer atau Finder, kosongkan Recycle Bin atau Trash agar ruangnya kembali.

<RvCta title="Arsipkan proyek, lalu buktikan bahwa semuanya sampai" subtitle="RcloneView menyalin proyek yang sudah selesai ke Backblaze B2 atau Google Drive dan menampilkan file yang hilang sebelum Anda menghapus aslinya." bullets={["Dry Run menampilkan isi salinan lebih dulu", "Folder Compare berdasarkan ukuran atau hash, gratis", "Unggahan malam hari dengan Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Pastikan berhasil

- Folder cloud terbuka di RcloneView dan menampilkan subfolder yang sama seperti di Langkah 1.
- Penyalinan ditandai **Success** di tab **Transfer**, dan filter **Failed/Canceled** di sana tidak menampilkan apa pun dari penyalinan itu.
- Ruang di drive editing sudah kembali, dan klip uji bisa diputar.

Tambahkan satu baris di spreadsheet atau file teks berisi nama proyek, tanggal, klien, dan path cloud. Dua tahun lagi, daftar itu akan lebih cepat daripada menelusuri folder.

## Lebih jauh lagi

- **Unggah tumpukan pada malam hari.** Gunakan **Save to Jobs** di jendela Copy, lalu atur jamnya dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari). Untuk arsip beberapa terabyte di Google Drive, setiap proses harian melanjutkan dari titik proses sebelumnya dihentikan oleh batas. RcloneView harus sedang berjalan pada jam itu; lihat [panduan penjadwalan](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Simpan proxy di drive, tetapi keluarkan dari perbandingan.** Folder Compare with Filter (PLUS) melewati folder berdasarkan aturan. Tambahkan `Proxies/` dan file itu tidak lagi dihitung sebagai hanya ada di kiri.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| **Left Only** tidak 0 setelah penyalinan | Beberapa file gagal, atau ditambahkan belakangan | Salin dari jendela Compare, lalu klik **Reload** |
| **Different Files** tidak 0 | Proyek disimpan atau diekspor lagi setelah diunggah | Tutup aplikasi editing, jalankan lagi penyalinan, bandingkan lagi |
| **Google Drive daily upload limit reached** | Anda melewati sekitar 750 GB dalam sehari | Jalankan lagi penyalinan keesokan harinya. [Cara kerja batas ini](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |
| `can't copy - source file is being updated` | Render atau ekspor masih menulis file tersebut ([dokumentasi rclone](https://rclone.org/local/)) | Tunggu sampai selesai, lalu jalankan lagi penyalinan |
| B2 membalas dengan error 401 | Yang dimasukkan adalah ID akun, bukan Application Key ID ([dokumentasi rclone](https://rclone.org/b2/)) | Edit remote dan isi Key ID di **account** |

## FAQ

**Bisakah saya membuka lagi proyek langsung dari cloud?** Rencanakan untuk menyalinnya kembali ke drive lokal lebih dulu. Mengedit footage besar lewat internet bergantung pada koneksi Anda, dan alur kerja ini tidak mengandalkannya.

**Apakah sebaiknya footage lama dihapus saja?** Pilah berdasarkan siapa yang mungkin memintanya. Pekerjaan klien dan B-roll yang bisa dipakai ulang masuk arsip. Take gagal dari proyek yang tidak akan dibuka lagi bisa dibuang sebelum diunggah.

**Apakah satu salinan di cloud cukup?** Begitu folder lokal dihapus, itulah satu-satunya salinan Anda. Untuk pekerjaan yang tidak bisa diulang, klik **Add Destination** di **Configure Storage** dan kirim juga ke cloud kedua atau drive eksternal dalam proses yang sama. Bandingkan setiap tujuan sebelum menghapus.

## Yang gratis dan yang memerlukan PLUS

- Remote Backblaze B2 dan Google Drive: gratis.
- Copy, beberapa tujuan, dan Dry Run: gratis.
- Folder Compare berdasarkan ukuran atau hash: gratis.
- Job Scheduling: PLUS.
- Folder Compare with Filter: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Arsipkan proyek selesai yang paling besar hari ini, lalu lindungi proyek yang sedang Anda edit: [cadangkan footage baru setiap malam](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview).

Untuk mencari klip yang diarsipkan dari ponsel, gunakan RcloneView Mobile: versi gratis memungkinkan Anda menjelajah dan mentransfer di 68 cloud; PLUS menambahkan streaming, sinkronisasi, pencadangan foto, dan pengosongan ruang. Lihat [apa saja yang dilakukan aplikasi ini](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), atau dapatkan di [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Google: batas penyimpanan dan unggahan](https://support.google.com/a/answer/172541) · [Backblaze: app key](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [rclone: ikhtisar sistem penyimpanan cloud](https://rclone.org/overview/) · [rclone: Backblaze B2](https://rclone.org/b2/)

---

**Panduan Terkait:**

- [Membandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Menyinkronkan Penyimpanan Remote Seketika](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Mencadangkan Footage Mentah Channel YouTube Anda Setiap Malam](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Mengirim Footage Mentah ke Google Drive Editor Video Anda](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Penjelasan Batas Unggah Harian 750 GB Google Drive](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
