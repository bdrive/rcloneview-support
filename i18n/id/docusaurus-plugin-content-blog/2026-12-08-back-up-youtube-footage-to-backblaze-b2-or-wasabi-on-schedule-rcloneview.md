---
slug: back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview
title: "Cadangkan Rekaman Mentah Channel YouTube Anda ke Backblaze B2 atau Wasabi Setiap Malam"
authors:
  - alex
description: "Cadangkan rekaman mentah YouTube Anda ke Backblaze B2 atau Wasabi setiap malam dengan RcloneView: satu job Copy dari drive editing atau NAS, satu jadwal, dan email saat selesai."
keywords:
  - "cadangkan rekaman mentah channel YouTube ke Backblaze B2 atau Wasabi setiap malam"
  - "pencadangan rekaman video mentah ke Backblaze B2"
  - "pencadangan rekaman video ke Wasabi"
  - "pencadangan rekaman malam hari untuk YouTuber"
  - "jadwal pencadangan cloud untuk editor video"
  - "rekaman Synology NAS ke B2"
  - "rclone copy rekaman ke object storage GUI"
  - "upload concurrency untuk file video besar"
  - "notifikasi email job pencadangan SMTP"
  - "kosongkan drive editing setelah pencadangan"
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

# Cadangkan Rekaman Mentah Channel YouTube Anda ke Backblaze B2 atau Wasabi Setiap Malam

:::tip[Jawaban singkat]

- Buat satu job Copy dari folder rekaman Anda (drive editing atau share NAS) ke bucket Backblaze B2 atau Wasabi, jadwalkan setiap malam, dan terima email saat selesai.
- 6 langkah, tanpa terminal: hubungkan bucket, (opsional) NAS, buat job Copy, pratinjau dan jalankan sekali, jadwalkan, atur email.
- Job Copy, Upload concurrency, Dry Run, Job History, dan email melalui server SMTP Anda sendiri gratis. Jadwal malam hari adalah Job Scheduling (PLUS); RcloneView Email Relay tanpa pengaturan juga PLUS.

:::

Setiap syuting menambah beberapa ratus gigabyte file kamera ke drive editing atau NAS Anda, dan satu-satunya salinan rekaman bulan lalu adalah yang akan segera Anda timpa untuk mengosongkan ruang. Anda ingin setiap kartu yang baru dipindahkan sudah ada di cloud pada pagi hari, tanpa perlu ingat untuk memulai apa pun.

<!-- truncate -->

## Sebelum mulai

- **RcloneView 1.7 atau lebih baru** di komputer yang dapat menjangkau rekaman: workstation editing Anda, atau desktop mana pun di jaringan yang sama dengan NAS.
- **Sebuah bucket** di Backblaze B2 atau Wasabi, beserta kuncinya:
  - B2: **Application Key ID** dan **Application Key** ([Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
  - Wasabi: **Access Key**, **Secret Key**, dan endpoint region bucket Anda ([Wasabi: Creating a New Access Key](https://docs.wasabi.com/docs/creating-a-new-access-key), [URL layanan per region](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)).
- **Folder rekaman Anda**, misalnya `D:\Footage\Raw` atau share NAS `/video/raw`.
- **Komputer yang tetap menyala di malam hari.** RcloneView adalah aplikasi desktop, bukan layanan Windows. Job terjadwal hanya dimulai saat RcloneView berjalan, dari jendela utamanya; aplikasi boleh diminimalkan di system tray.

## Langkah 1 — Hubungkan Backblaze B2 atau Wasabi

**Backblaze B2:**

1. Di tab **Remote**, klik **+ New Remote**. Ketik `b2` di bilah **Search Provider** dan pilih **Backblaze B2**.
2. Masukkan **Remote name**, misalnya `B2Footage`.
3. Tempel Key ID ke **account** dan Application Key ke **key**. Klik **Add Remote**.

**Wasabi:**

1. Klik **+ New Remote**, cari `Wasabi`, lalu pilih ubin **Wasabi**.
2. Masukkan **Remote name** (`WasabiFootage`), **Access Key ID**, **Secret Access Key**, dan **Endpoint** untuk region bucket Anda (misalnya `s3.ap-northeast-2.wasabisys.com`). Klik **Add Remote**.

Sekarang Anda akan melihat remote di **Remote Manager**, dan bucket Anda muncul sebagai folder saat dibuka di panel Explorer. Layar langkah demi langkah: [panduan Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) dan [Menggunakan Wasabi dengan RcloneView](https://rcloneview.com/support/tutorials/how-do-i-use-rcloneview-with-wasabi).

## Langkah 2 — Hubungkan NAS (lewati jika rekaman ada di drive lokal)

1. Jika Synology NAS Anda berada di jaringan yang sama, RcloneView menampilkannya secara otomatis. Pilih NAS tersebut dan pilih metode koneksi: **WebDAV**, **SMB**, **FTP**, atau **SFTP**.
2. Masukkan host dan port (untuk WebDAV, URL lengkap) serta **Username** dan **Password** NAS. Ganti nama remote, misalnya `StudioNAS`. Klik **Add Remote**.

Sekarang Anda akan melihat share NAS di panel Explorer. Drive lokal tidak memerlukan remote: drive itu tercantum di bawah disk lokal Anda. Lihat [Integrasi Synology NAS dengan RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) untuk setiap metode.

## Langkah 3 — Buat job Copy

Gunakan **Copy**, bukan **Sync**. Setelah proyek selesai, Anda akan menghapus klip mentah secara lokal untuk mengosongkan ruang. Sync akan ikut menghapusnya dari bucket pada proses malam berikutnya. Copy hanya menambah dan memperbarui, sehingga cloud menyimpan setiap klip yang pernah Anda cadangkan.

1. Buka folder rekaman di panel kiri dan bucket di panel kanan, misalnya `B2Footage:channel-raw/footage`.
2. Di tab **Home**, klik **Copy**. Di **Configure Storage**, periksa sumber dan tujuan, lalu masukkan **Job Name** seperti `yt-raw-nightly` (hanya huruf, angka, `-`, dan `_`).
3. Klik **Next** ke **Advanced Settings**. Cari **Upload concurrency (backend)**. Opsi ini menyetel `upload_concurrency` rclone hanya untuk job ini: jumlah potongan (chunk) dari file yang sama yang diunggah sekaligus. Biarkan kosong untuk memakai nilai bawaan rclone (4 untuk B2, menurut [dokumentasi rclone B2](https://rclone.org/b2/), per Desember 2026). Chunk disimpan di memori, hingga **Number of file transfers** × upload concurrency sekaligus, jadi naikkan dengan hati-hati di workstation yang juga Anda pakai untuk editing.
4. Klik **Next** ke **Filtering Settings**. Jika folder proyek Anda berisi pratinjau render atau folder cache yang toh akan dibuat ulang oleh editor Anda, tambahkan aturan kustom seperti `Cache/` untuk melewatinya.
5. Klik **Save to Jobs**.

Sekarang Anda akan melihat `yt-raw-nightly` di **Job Manager**. Setiap kolom dijelaskan di [Membuat job sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

## Langkah 4 — Pratinjau dan jalankan salinan pertama

1. Di **Job Manager**, pilih job lalu klik **Dry run**. Pratinjau mencantumkan file yang akan disalin; job Copy tidak mencantumkan apa pun untuk dihapus.
2. Klik **Run** di pratinjau untuk memulai job tersebut persis seperti itu.

Sekarang Anda akan melihat transfer di tab **Transfer**, dengan progres, jumlah file, dan ukuran. Proses pertama mengunggah seluruh arsip Anda dan memakan waktu paling lama. Setelah itu, setiap proses hanya mengirim file baru dan yang berubah.

## Langkah 5 — Jadwalkan setiap malam

Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari):

1. Di **Job Manager**, pilih `yt-raw-nightly` dan klik **Edit Job**. Buka langkah **Scheduling**.
2. Aktifkan **Enable schedule**, pilih **Simple**, lalu **Every day**, dan atur waktunya, misalnya `02:00`, saat Anda tidak sedang editing.
3. Klik **Simulate**. Kalender dan waktu proses berikutnya akan muncul. Periksa, lalu simpan.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Langkah Scheduling di Edit Job RcloneView pada Windows dengan Enable schedule aktif, mode Simple, setiap hari pukul 02:00, dan hasil Simulate yang menampilkan kalender serta 10 waktu proses berikutnya" class="img-large img-center" />

Sekarang Anda akan melihat proses berikutnya di bawah **Upcoming Schedule** di **Job Manager**. Hanya hari kerja? Pilih **Advanced** dan gunakan kolom crontab, seperti yang ditunjukkan [panduan penjadwalan job](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

## Langkah 6 — Terima email saat job selesai

Email melalui server SMTP Anda sendiri gratis.

1. Buka **Settings** › **Interfaces & Notifications** › **Email notifications** dan aktifkan **Send email when job completes**.
2. Biarkan **Own SMTP Server** terpilih. Isi **SMTP host**, **Port** (587), **Username**, **From email address**, dan **Password / App key**.
3. Tambahkan alamat Anda di **Notification recipients**.
4. Opsional: atur **Only send email for jobs larger than** agar malam yang sepi tanpa rekaman baru tidak mengirimi Anda email.

Sekarang Anda akan menerima satu email per proses. Jika Anda tidak ingin mengelola pengaturan SMTP sendiri, RcloneView Email Relay (PLUS) mengirim email yang sama tanpa pengaturan. Detail lebih lanjut: [Notifikasi job lewat email](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

<RvCta title="Rekaman mentah Anda sudah di cloud saat pagi" subtitle="RcloneView menyalin klip baru dari drive editing atau NAS Anda ke Backblaze B2 atau Wasabi setiap malam dan mengirimkan hasilnya lewat email." bullets={["Copy tidak pernah menghapus klip dari bucket", "Proses malam hari dengan Job Scheduling (PLUS)", "Email lewat SMTP Anda sendiri, gratis"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Pastikan berhasil

1. Keesokan paginya, buka **Job Manager** dan klik ikon **History** di samping `yt-raw-nightly`.
2. Baris terbaru harus menunjukkan **Execution Type** **Scheduled** dan **Status** **Completed**. **Files** dan **Total Size** menunjukkan apa yang dikirim; malam tanpa rekaman baru menunjukkan 0 file.
3. Buka detail proses: **Changed Items** mencantumkan setiap klip sebagai **Transferred** atau **Failed**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Jendela riwayat job RcloneView di Windows dengan satu proses manual berstatus completed dan tombol filter tanggal" class="img-large img-center" />

Tangkapan layar menunjukkan proses manual; proses terjadwal muncul di daftar yang sama dengan **Scheduled** sebagai jenis eksekusi.

## Lebih lanjut

Sebelum menghapus klip mentah proyek yang sudah selesai dari drive editing, buktikan bahwa klip itu ada di bucket. Buka folder proyek di kiri dan folder yang sama di bucket di kanan, klik **Compare** di tab **Home**, lalu tunggu ringkasannya. **Left Only 0** berarti setiap klip ada di cloud. Folder Compare gratis; lihat [Membandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

## Saat gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Tidak ada proses terjadwal di riwayat | Komputer sedang sleep atau RcloneView ditutup pada waktu itu | Biarkan aplikasi berjalan di tray dan cegah sleep pada jam tersebut. Lihat [Memperbaiki sinkronisasi terjadwal yang tidak berjalan](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| Proses B2 berakhir **Errored** | Application key tidak punya akses ke bucket tersebut | Periksa akses bucket untuk key tersebut. Lihat [Memperbaiki error unggah Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Remote Wasabi tidak bisa membuka bucket | Endpoint tidak cocok dengan region bucket | Edit remote dan gunakan URL layanan untuk region tersebut dari daftar Wasabi |
| Workstation melambat selama proses | Banyak chunk besar di memori sekaligus | Turunkan **Upload concurrency (backend)** atau **Number of file transfers** untuk job ini |
| Email tidak datang | Host, port, nama pengguna, atau kata sandi SMTP salah, atau ambang ukuran melewatkan proses kecil | Periksa ulang kolom SMTP dan **Only send email for jobs larger than** |

## FAQ

**Apakah B2 sama dengan pencadangan komputer Backblaze?** Tidak. B2 adalah object storage yang Anda kendalikan: Anda memilih bucket, susunan folder, dan apa yang disalin.

**Bisakah NAS menjalankan job sendiri?** Tidak dengan RcloneView: RcloneView adalah aplikasi desktop GUI dan tidak bisa berjalan sebagai layanan. Biarkan berjalan di desktop yang dapat menjangkau NAS.

**Bisakah saya mengirim rekaman ke B2 dan drive kedua?** Bisa. **Add Destination** di halaman **Configure Storage** memberi satu job Copy beberapa tujuan (gratis).

## Apa yang gratis dan apa yang butuh PLUS

- Remote B2, Wasabi, dan NAS: Gratis.
- Job Copy, Upload concurrency, Dry Run, Job History, dan Folder Compare: Gratis.
- Notifikasi email melalui server SMTP Anda sendiri: Gratis.
- Job Scheduling (proses malam hari): PLUS.
- RcloneView Email Relay: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah job malam hari berjalan lancar selama seminggu, coba pemulihan: salin satu klip dari bucket ke folder uji lalu putar. Untuk salinan kedua di rumah, lihat [Pencadangan 3-2-1 dengan NAS plus satu cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview).

Juga merekam dengan ponsel? RcloneView Mobile bekerja dengan bucket yang sama: Free memungkinkan Anda menjelajah dan mentransfer di 68 cloud, dan PLUS menambahkan streaming, sinkronisasi, pencadangan foto, dan pengosongan ruang. Lihat [RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) atau dapatkan di [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: Backblaze B2](https://rclone.org/b2/) · [Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: URL layanan per region](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Panduan Terkait:**

- [Penjadwalan job dan eksekusi otomatis](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Membuat job sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Notifikasi job lewat email dengan server SMTP Anda sendiri](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Memperbaiki sinkronisasi terjadwal yang tidak berjalan](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)
- [Pencadangan 3-2-1 di rumah: NAS plus satu cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
