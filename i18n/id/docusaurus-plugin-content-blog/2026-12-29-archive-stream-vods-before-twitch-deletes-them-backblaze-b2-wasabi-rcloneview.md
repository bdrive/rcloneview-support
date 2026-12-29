---
slug: archive-stream-vods-before-twitch-deletes-them-backblaze-b2-wasabi-rcloneview
title: "Simpan Stream Anda setelah Twitch Menghapus VOD: Arsipkan Rekaman Lokal ke Backblaze B2 atau Wasabi"
authors:
  - steve
description: "Twitch menghapus VOD setelah waktu tertentu. Arsipkan rekaman stream lokal ke Backblaze B2 atau Wasabi dengan RcloneView, verifikasi, lalu kosongkan drive game Anda."
keywords:
  - "Simpan stream Anda setelah Twitch menghapus VOD: arsipkan rekaman lokal ke Backblaze B2 atau Wasabi"
  - "arsipkan VOD Twitch"
  - "berapa lama Twitch menyimpan VOD"
  - "pencadangan rekaman stream ke cloud"
  - "simpan rekaman stream di Backblaze B2"
  - "rekaman stream Wasabi"
  - "arsip video Cloudflare R2"
  - "kosongkan drive game dari rekaman"
  - "unggah file MKV besar ke B2"
  - "verifikasi pencadangan cloud sebelum menghapus"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Simpan Stream Anda setelah Twitch Menghapus VOD: Arsipkan Rekaman Lokal ke Backblaze B2 atau Wasabi

:::tip[Jawaban singkat]

- Rekam secara lokal saat streaming, salin folder rekaman ke bucket Backblaze B2 atau Wasabi dengan job salin, pastikan dengan Folder Compare, lalu hapus file lokalnya.
- Lima langkah, tanpa terminal. Siapkan kunci bucket dan folder rekaman Anda. RcloneView mengunggah file yang sudah ada di disk Anda; aplikasi ini tidak mengunduh dari Twitch.
- Job salin, Upload concurrency, Dry Run, dan Folder Compare gratis. Mengunggah pada waktu tertentu adalah Job Scheduling (PLUS).

:::

Anda live empat malam seminggu, dan setiap sesi meninggalkan satu lagi rekaman besar di drive yang sama dengan game Anda. Drive sudah penuh, VOD bulan lalu mulai hilang dari channel, dan Anda ingin tetap memiliki file aslinya saat akhirnya menyunting video highlight itu.

<!-- truncate -->

## Berapa lama Twitch menyimpan VOD

Saat **Store past broadcasts** aktif, Twitch menyimpan setiap stream untuk waktu terbatas. [Panduan Streamlabs](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) mencantumkan jangka waktu berikut (per Desember 2026):

| Akun | VOD disimpan selama |
|---|---|
| Pengguna standar | 7 hari |
| Affiliate | 14 hari |
| Partner, Turbo, atau Prime | 60 hari |

Setelah itu VOD dihapus, dan panduan yang sama menyebutnya hilang selamanya. Panduan itu menyarankan merekam secara lokal saat streaming. Aturan bisa berubah, jadi periksa [halaman bantuan Twitch](https://help.twitch.tv/s/article/video-on-demand) untuk akun Anda sendiri.

## Sebelum memulai

- **Folder rekaman Anda**, misalnya `D:\Recordings`. Di Streamlabs Desktop, lokasinya ada di Settings → Output → Recording. VOD yang Anda simpan dengan alat milik Twitch sendiri bisa masuk ke folder yang sama.
- **Bucket privat dan kuncinya** dari salah satu penyedia:

| Penyedia | Yang Anda perlukan | Tempat mendapatkannya |
|---|---|---|
| Backblaze B2 | Application Key ID, Application Key | [Kunci aplikasi Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) |
| Wasabi | Access key, secret key, endpoint wilayah bucket | [Access key Wasabi](https://docs.wasabi.com/docs/creating-a-new-access-key), [endpoint wilayah](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) |
| Cloudflare R2 | Access key, secret key, endpoint akun | [Panduan kredensial R2](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) |

- **RcloneView 1.7 atau lebih baru** di PC streaming: Windows, macOS, atau Linux dengan desktop.
- **Waktu untuk unggahan pertama.** Rekaman yang menumpuk bisa memakan waktu berjam-jam, jadi rencanakan untuk hari libur.

## Langkah 1 — Hubungkan bucket Anda

1. Di tab **Remote**, klik **New Remote** dan cari penyedia Anda.
2. Masukkan **Remote name**, misalnya `StreamArchive`.
3. Isi kuncinya:
   - **Backblaze B2:** Key ID masuk ke **account**, Application Key ke **key**. Jangan gunakan ID akun Anda: menurut dokumentasi rclone, B2 akan menjawab dengan error 401 ([rclone B2](https://rclone.org/b2/)).
   - **Wasabi atau Cloudflare R2:** access key, secret key, dan endpoint.
4. Klik **Add Remote**.

Sekarang Anda seharusnya melihat bucket sebagai folder saat membuka remote di panel Explorer. Panduan [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) dan [kompatibel S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3) menampilkan formulirnya.

## Langkah 2 — Beri nama dan rapikan rekaman sebelum diunggah

Lakukan ini sebelum unggahan pertama. Job salin mengenali file dari path dan namanya: jika Anda mengganti nama rekaman nanti, seluruh file diunggah lagi dengan nama baru sementara yang lama tetap ada di bucket.

1. Buat satu folder per bulan dan pindahkan rekaman ke dalamnya.
2. Beri setiap file nama yang bisa Anda cari setahun dari sekarang:

```text
Recordings/
  2026-12/
    2026-12-20_elden-ring_part-04.mkv
    2026-12-22_just-chatting_christmas-qna.mkv
```

Sekarang Anda seharusnya memiliki susunan folder yang nyaman ditelusuri di bucket, karena penyalinan mempertahankannya apa adanya.

## Langkah 3 — Buat job salin

Pilih **Copy**, bukan **Sync**. Anda akan menghapus rekaman lokal, dan Sync kemudian akan menghapusnya juga dari bucket agar sama.

1. Buka `D:\Recordings` di satu panel dan bucket, misalnya `StreamArchive:my-streams/recordings`, di panel lainnya.
2. Di tab **Home**, klik **Copy**. Di **Configure Storage**, periksa bahwa **Source** adalah folder lokal dan **Destination** adalah bucket.
3. Klik **Next** untuk membuka **Advanced Settings** dan temukan **Upload concurrency (backend)**. Pengaturan ini menentukan berapa banyak bagian dari satu file yang diunggah sekaligus, khusus untuk job ini. Gunakan tabel di bawah.
4. Klik **Save to Jobs** dan beri nama job, misalnya `stream-archive`.

Sekarang Anda seharusnya melihat `stream-archive` di **Job Manager**. [Membuat job sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) menjelaskan kolom lainnya.

Bagian-bagian itu menunggu di memori, dan ini penting pada PC yang juga menjalankan game. Jumlahnya adalah **Number of file transfers** × konkurensi unggah × ukuran chunk. Dengan nilai default rclone (per Desember 2026):

| Backend | Default | Memori untuk file besar, hingga |
|---|---|---|
| Backblaze B2 ([dokumentasi](https://rclone.org/b2/)) | 4 transfer × 4 bagian × 96 MiB | Sekitar 1,5 GiB |
| Wasabi, R2 ([dokumentasi S3](https://rclone.org/s3/)) | 4 transfer × 4 bagian × 5 MiB | Sekitar 80 MiB, lebih banyak untuk file yang sangat besar |

Jika PC tersendat, atur **Number of file transfers** ke `1` atau `2`. Jika memori masih longgar dan jalur unggah belum penuh, naikkan **Upload concurrency (backend)** ke `8` dan lihat apakah membantu.

## Langkah 4 — Pratinjau, lalu unggah

1. Hentikan dulu perangkat lunak perekam Anda. rclone menolak file yang berubah saat sedang dibaca.
2. Di **Job Manager**, pilih `stream-archive` dan klik **Dry run**. Pratinjau menampilkan jumlah data yang akan ditransfer dan jumlah file. Jumlah yang dihapus seharusnya 0.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Hasil Dry run RcloneView yang menunjukkan 7 MB akan ditransfer, 0 file dan 0 direktori akan dihapus, 10 dari 10 file, tautan See details, serta tombol Cancel dan Run" class="img-large img-center" />

3. Klik **Run**.

Sekarang Anda seharusnya melihat setiap rekaman beserta kemajuannya di tab **Transfer**. Tangkapan layar menunjukkan Sync kecil antara dua cloud; total Anda akan jauh lebih besar. Jika unggahan terputus, jalankan job lagi: file yang sudah tiba dengan lengkap akan dilewati.

## Langkah 5 — Bandingkan, lalu kosongkan drive game

Job yang selesai adalah pertanda baik. Namun yang perlu Anda lihat sebelum menghapus file asli adalah hasil perbandingan.

1. Buka `D:\Recordings\2026-12` di kiri dan folder yang sama di bucket di kanan.
2. Di tab **Home**, klik **Compare**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Jendela Compare RcloneView dengan dua folder berdampingan, panah hijau menandai file yang hanya ada di sisi kiri, tanda sama dengan pada file yang cocok, serta tombol Copy dan hapus di atas daftar" class="img-large img-center" />

3. Panah hijau menandai rekaman yang belum ada di bucket. Pilih file-file itu dan klik **Copy →**.
4. Compare mencocokkan file berdasarkan ukuran. Untuk pemeriksaan yang lebih ketat, centang **Use hashes for comparison**. Ini lebih lama, karena setiap file lokal harus dibaca seluruhnya.
5. Jika tidak ada yang kurang atau berbeda, pilih rekaman di kiri dan klik ikon tempat sampah di sisi kiri. Penghapusan ini permanen, jadi pastikan Anda berada di sisi lokal.

Sekarang ruang di drive game Anda seharusnya sudah kembali, dan bucket tetap menyimpan setiap file. [Panduan Compare](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) menjelaskan setiap ikon.

## Pastikan berhasil

1. Sebelum menghapus, baca ringkasan **Comparison Completed**. Yang Anda perlukan adalah **Left Only: 0 files** dan **Different Files: 0 files**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Ringkasan Comparison Completed di RcloneView yang mencantumkan Left Only 10 file, Right Only 0 file, Different Files 0 file, dan Identical Files 27 file" class="img-large img-center" />

Contoh ini belum siap untuk dihapus: **Left Only: 10 files** berarti sepuluh file tidak punya salinan di sisi lain.

2. Di **Job Manager**, klik ikon **History** di samping job. **Status** seharusnya menampilkan **Completed**.
3. Unduh satu rekaman dari bucket ke folder lain dan putar satu menit dari bagian tengah.

<RvCta title="Pindahkan stream yang sudah selesai dari drive game" subtitle="RcloneView menyalin rekaman Anda ke Backblaze B2, Wasabi, atau Cloudflare R2 dan menunjukkan apa yang belum ada sebelum Anda menghapus apa pun." bullets={["Job salin tidak pernah menghapus file dari bucket", "Folder Compare gratis", "Unggah pada waktu tertentu (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Langkah lebih jauh

- **Unggah saat Anda tidur.** Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) menjalankan job setiap hari pada jam ketika Anda tidak pernah live. RcloneView harus sedang berjalan pada waktu itu. [Panduan penjadwalan](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) menampilkan layarnya.
- **Dapatkan kabar di Discord.** Remote Control (PLUS) mengirimkan notifikasi job kepada Anda sebagai pesan langsung Discord. Ikuti [tutorial Discord](https://rcloneview.com/support/tutorials/discord-remote-control).

## Jika gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| `can't copy - source file is being updated` | Rekaman masih ditulis ([dokumentasi rclone](https://rclone.org/local/)) | Hentikan perekaman dan jalankan job lagi |
| B2 menjawab dengan 401 | **account** berisi ID akun, bukan Application Key ID | Edit remote. Lihat [Perbaiki error unggah Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Remote Wasabi terhubung, tetapi bucket tidak bisa dibuka | Endpoint milik wilayah lain | Masukkan endpoint wilayah bucket. Lihat [Perbaiki error sinkronisasi Wasabi](https://rcloneview.com/support/blog/fix-wasabi-sync-errors-rcloneview) |
| Game atau stream tersendat saat mengunggah | Job memakai memori dan jalur unggah Anda | Unggah setelah stream, atau turunkan **Number of file transfers** |
| Rekaman yang sama ada dua kali di bucket | Rekaman diganti nama atau dipindahkan setelah diunggah | Hapus salinan lama di bucket, dan ganti nama sebelum mengunggah (Langkah 2) |

## FAQ

**Bisakah RcloneView menyimpan VOD langsung dari Twitch?** Tidak. Aplikasi ini bekerja dengan file di disk Anda. Rekam secara lokal, atau unduh VOD Anda sendiri dengan alat Twitch sebelum kedaluwarsa, lalu arsipkan file itu.

**Bisakah saya menyimpan arsip di dua tempat?** Ya. **Add Destination** di **Configure Storage** mengirim satu job ke B2 dan Wasabi. Ini gratis.

## Apa yang gratis dan apa yang perlu PLUS

- Remote B2, Wasabi, dan R2: gratis.
- Job salin, beberapa tujuan, Upload concurrency, Dry Run, dan Job History: gratis.
- Folder Compare, dengan atau tanpa hash: gratis.
- Job Scheduling: PLUS.
- Remote Control untuk Discord: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Kerjakan tumpukan rekaman bulan demi bulan: salin, bandingkan, hapus. Jika Anda juga mengedit untuk YouTube, [pencadangan rekaman mentah setiap malam ini](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview) menyiapkan jadwal dan laporan email.

RcloneView Mobile membuka bucket yang sama di ponsel Anda: versi gratis memungkinkan Anda menelusuri 68 cloud dan mentransfer file, dan PLUS menambahkan streaming, sinkronisasi, pencadangan foto, dan pengosongan ruang. Baca [apa yang dilakukan RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), atau dapatkan dari [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Streamlabs: Cara Menonton Stream Twitch Lama](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) · [rclone: Backblaze B2](https://rclone.org/b2/) · [rclone: Penyedia penyimpanan S3](https://rclone.org/s3/) · [rclone: Sistem file lokal](https://rclone.org/local/)

---

**Panduan Terkait:**

- [Bandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Membuat job sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Cadangkan Rekaman Mentah Channel YouTube Anda Setiap Malam](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Pencadangan 3-2-1 di Rumah: NAS plus Satu Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Serahkan Rekaman ke Editor Video Anda](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
