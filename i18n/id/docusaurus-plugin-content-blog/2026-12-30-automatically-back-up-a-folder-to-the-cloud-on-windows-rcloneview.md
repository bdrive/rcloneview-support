---
slug: automatically-back-up-a-folder-to-the-cloud-on-windows-rcloneview
title: "Cadangkan Folder Windows ke Cloud Secara Otomatis (Tanpa Skrip Task Scheduler) — OneDrive, Google Drive, atau Backblaze B2"
authors:
  - tayson
description: "Cadangkan folder Windows ke OneDrive, Google Drive, atau Backblaze B2 setiap hari dengan RcloneView: satu job Copy, satu jadwal, tanpa file batch atau Task Scheduler."
keywords:
  - cadangkan folder Windows ke cloud secara otomatis
  - cadangkan folder ke cloud tanpa Task Scheduler
  - rclone pencadangan terjadwal Windows GUI
  - pencadangan folder otomatis Windows 11
  - cadangkan file kantor ke OneDrive setiap hari
  - jadwalkan pencadangan folder ke Google Drive di Windows
  - pencadangan folder Windows ke Backblaze B2
  - pencadangan cloud usaha kecil tanpa staf IT
  - RcloneView Job Scheduling
tags:
  - RcloneView
  - windows
  - backup
  - automation
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cadangkan Folder Windows ke Cloud Secara Otomatis (Tanpa Skrip Task Scheduler) — OneDrive, Google Drive, atau Backblaze B2

:::tip[Jawaban singkat]

- Simpan satu job **Copy** dari folder Anda ke OneDrive, Google Drive, atau Backblaze B2, lalu atur ke **Every day** di langkah **Scheduling** pada job itu. Tanpa file batch, tanpa entri Task Scheduler, tanpa terminal.
- Lima langkah. Anda memerlukan foldernya, sebuah akun cloud, dan PC yang menyala serta menjalankan RcloneView pada waktu yang dijadwalkan.
- Job Copy, Dry Run, dan Job History gratis. Jadwal hariannya adalah Job Scheduling (PLUS).

:::

Kantor Anda menyimpan faktur, kontrak, dan spreadsheet dalam satu folder di PC Windows, dan tidak ada staf yang mengurus IT. Saran yang umum adalah file batch yang memanggil rclone, ditambah entri Task Scheduler untuk menjalankannya. Cara itu berjalan sampai skripnya perlu diubah, atau sampai seseorang bertanya apakah pencadangan semalam berjalan.

<!-- truncate -->

## Sebelum memulai

- **RcloneView 1.7 atau lebih baru** di PC yang menyimpan folder tersebut.
- **Folder yang ingin dilindungi**, misalnya `D:\Office`.
- **Satu tujuan cloud:**

| Tujuan | Yang perlu disiapkan |
|---|---|
| OneDrive | Login akun Microsoft. Akun kantor mungkin memerlukan administrator untuk menyetujui aplikasi |
| Google Drive | Login akun Google. Untuk job yang berjalan setiap hari, [client ID Anda sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) menghindari perlambatan dan error 403 dari client ID bersama milik rclone |
| Backblaze B2 | Sebuah bucket, **Application Key ID**, dan **Application Key** |

- **Waktu ketika PC menyala.** RcloneView adalah aplikasi desktop, bukan layanan Windows, jadi harus sedang berjalan saat pencadangan dijadwalkan. Jam makan siang lebih baik daripada pukul 2 pagi jika semua orang mematikan PC pukul enam sore.

## Langkah 1 — Hubungkan cloud

1. Di tab **Remote**, klik **+ New Remote**.
2. Pilih penyedianya:
   - **OneDrive atau Google Drive:** masukkan **Remote name**, misalnya `OfficeCloud`, lalu klik **Add Remote**. Masuk di halaman browser yang terbuka.
   - **Backblaze B2:** ketik `b2` di **Search Provider**, pilih **Backblaze B2**, lalu tempelkan Key ID ke **account** dan Application Key ke **key**. Klik **Add Remote**.

Sekarang Anda akan melihat remote baru terbuka di panel Explorer. Panduan memuat tampilan layar untuk kedua cara: [login lewat browser](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) dan [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

## Langkah 2 — Buat job Copy

Pilih **Copy**, bukan **Sync**. Sync membuat tujuan identik dengan sumber, jadi file yang terhapus secara tidak sengaja di kantor juga hilang dari folder cloud pada proses berikutnya. [copy milik rclone](https://rclone.org/commands/rclone_copy/) tidak menghapus file di tujuan.

1. Di panel kiri, buka folder yang akan dicadangkan. Di panel kanan, buka cloud dan folder yang akan menampung cadangan, misalnya `OfficeCloud:Backup/Office`. Pada remote B2, tingkat folder pertama adalah bucket.
2. Di tab **Home**, klik **Copy**.
3. Di **Configure Storage**, periksa bahwa folder Windows adalah sumber dan folder cloud adalah tujuan.
4. Masukkan **Job Name**, misalnya `office-daily`. Hanya huruf, angka, `-`, dan `_` yang diizinkan.
5. Klik **Next**. Biarkan **Advanced Settings** pada nilai default.
6. Di **Filtering Settings**, tambahkan apa pun yang tidak ingin diunggah. Aturan kustom `.tmp`, misalnya, melewati file sementara.
7. Klik **Save to Jobs**.

Sekarang Anda akan melihat `office-daily` di **Job Manager** pada tab **Home**, dengan **Unscheduled** di bawah **Upcoming Schedule**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-01.png" alt="Jendela Jobs RcloneView di Windows yang menampilkan satu job Sync dan satu job Copy dengan kolom Job Type, Details, Upcoming Schedule (keduanya Unscheduled), Last execution, Created At, dan History, serta tombol Add Job, Edit Job, Dry run, dan Run" class="img-large img-center" />

Job di tangkapan layar berawal dari Google Drive; milik Anda menampilkan folder Windows Anda di sebelah kiri panah.

## Langkah 3 — Pratinjau, lalu jalankan sekali secara manual

Jadwal mengulang apa pun yang dilakukan job, termasuk kesalahan. Jalankan sekali selagi Anda mengawasinya.

1. Di **Job Manager**, pilih `office-daily` dan klik **Dry run**.
2. Baca daftar file yang akan disalin. Jika kosong atau menampilkan file yang salah, klik **Edit Job** dan perbaiki foldernya.
3. Klik **Run** di pratinjau untuk memulai job yang sama.

Sekarang Anda akan melihat file ditransfer di tab **Transfer** di bagian bawah jendela. Proses pertama ini mengunggah seluruh folder, jadi sediakan waktu satu sore jika foldernya besar. Proses berikutnya melewati file yang sudah identik di cloud.

## Langkah 4 — Jadwalkan setiap hari

Ini adalah Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari), dan fitur ini menggantikan entri Task Scheduler.

1. Di **Job Manager**, pilih job itu, klik **Edit Job**, lalu buka **Scheduling**.
2. Centang **Enable schedule** dan biarkan **Simple** terpilih.
3. Atur **Repeat** ke **Every day** dan pilih waktunya di samping **At**, misalnya `12:30`.
4. Klik **Simulate**. Kalender dan 10 waktu proses berikutnya akan muncul.
5. Klik **Save**.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Jendela Edit Job RcloneView di Windows pada langkah Scheduling: Enable schedule dicentang, Simple terpilih, Repeat Every day pukul 02:00, tombol Simulate, kalender tiga bulan, dan 10 waktu proses pertama" class="img-large img-center" />

Sekarang Anda akan melihat waktu proses berikutnya di bawah **Upcoming Schedule**. Untuk hari kerja saja, beralihlah ke **Advanced** dan masukkan Minute `30`, Hour `12`, dan Day of Week `1-5` (0 adalah Minggu). [Panduan penjadwalan job](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) menjelaskan setiap kolom.

## Langkah 5 — Biarkan RcloneView tetap berjalan

Bagian inilah yang diurus Windows bagi pengguna skrip, dan yang di sini harus Anda atur sendiri, satu kali saja.

1. Buka tab **Settings**, klik **General settings**, lalu aktifkan **Launch at login**. RcloneView kemudian dimulai saat seseorang masuk ke Windows.
2. Aktifkan **Start minimized** agar aplikasi berada di system tray, bukan terbuka di desktop.
3. Di Windows 11, buka **Start** > **Settings** > **System** > **Power & battery** > **Screen, sleep, & hibernate timeouts** dan naikkan **Make my device sleep after** agar PC tidak dalam mode tidur pada waktu pencadangan ([halaman pengaturan daya Microsoft](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734), per Desember 2026).

Setelah login berikutnya, Anda akan melihat ikon RcloneView di tray. Job terjadwal hanya berjalan dari jendela utama RcloneView, jadi periksa **Quit on close** di halaman pengaturan yang sama: jika aktif, menutup jendela itu akan mengakhiri aplikasi, beserta jadwalnya.

## Periksa apakah berhasil

Setelah waktu terjadwal yang pertama lewat:

1. Buka **Job Manager** dan klik ikon **History** di baris job tersebut.
2. Lihat baris terbaru. **Execution Type** seharusnya **Scheduled**, dan **Status** seharusnya selesai (completed).
3. Bandingkan **Files** dan **Total Size** dengan perubahan pada hari itu. Nol file adalah normal jika tidak ada yang mengedit apa pun.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Jendela riwayat job RcloneView di Windows dengan satu proses Manual bertanda completed, 0 B dan 0 file, serta filter Today, Yesterday, Last week, dan Last month" class="img-large img-center" />

Tangkapan layar menunjukkan proses manual; proses terjadwal muncul di tabel yang sama. Daftar ini juga menggantikan file log yang ditulis skrip: **Yesterday** dan **Last week** mempersempitnya saat ada yang bertanya.

Lalu uji pemulihan. Buka folder cloud, klik kanan satu dokumen, pilih **Download**, dan buka salinannya.

<RvCta title="Satu pencadangan harian, tanpa skrip untuk dirawat" subtitle="RcloneView menyatukan folder, tujuan, jadwal, dan riwayat proses pencadangan kantor Anda dalam satu job." bullets={["Dry Run menampilkan file sebelum diunggah", "Berjalan setiap hari dengan Job Scheduling (PLUS)", "Job History mencatat setiap proses"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Langkah lebih jauh

- **Simpan versi kemarin.** Job Copy menimpa file yang berubah di cloud. Aktifkan **Keep old versions** (PLUS) di **Advanced Settings**, dan file yang digantikan akan dipindahkan ke folder cadangan bercap waktu. Pilih folder cadangan di luar tujuan.
- **Dapatkan email setelah setiap proses.** Email melalui server SMTP Anda sendiri gratis; RcloneView Email Relay (PLUS) tidak memerlukan detail SMTP. Lihat [notifikasi email job](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).
- **Tambahkan cloud kedua.** **Add Destination** di **Configure Storage** mengirim folder yang sama ke dua tempat, gratis.

## Jika gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Tidak ada baris **Scheduled** di riwayat | PC mati atau dalam mode tidur, tidak ada yang login, atau RcloneView tertutup | Ulangi Langkah 5, atau pindahkan proses ke jam kerja. Pemeriksaan lainnya ada di [Mengatasi sinkronisasi terjadwal yang tidak berjalan](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| "can't copy - source file is being updated" | File berubah saat sedang diunggah; rclone sengaja menghentikan file itu ([dokumentasi rclone](https://rclone.org/local/)) | Tutup program yang menulis ke file itu, atau jadwalkan proses pada waktu yang lebih sepi |
| "Need admin approval" saat menambahkan OneDrive | Pengaturan Microsoft 365 perusahaan memblokir aplikasi baru | Minta bantuan administrator; lihat [dua cara mengatasinya](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| "Google Drive daily upload limit reached" | Unggahan pertama mencapai batas Google sekitar 750 GB per hari ([dokumentasi rclone](https://rclone.org/drive/), per Desember 2026) | Jalankan job lagi keesokan harinya; file yang sudah disalin akan dilewati |

## FAQ

**Bisakah berjalan setiap 5 menit?** Ya, **Simple** juga menyediakan **Every X minutes**. Skrip memerlukan pengaman agar salinan kedua tidak dimulai saat yang pertama masih berjalan. Di sini, periksa **Time Spent** di riwayat dan pilih interval yang jauh lebih panjang. Untuk dokumen kantor, setiap jam biasanya sudah cukup.

**Apakah tetap berjalan saat tidak ada yang login ke Windows?** Tidak. RcloneView adalah aplikasi desktop dan memerlukan sesi yang sudah login. Jika PC restart pada malam hari, jadwal berlanjut saat seseorang login dan **Launch at login** memulai aplikasi.

**Saya sudah punya skrip rclone. Apakah harus mulai dari awal?** Tidak. RcloneView dibangun di atas rclone. Buat ulang sumber dan tujuan skrip itu sebagai job, bandingkan hasilnya dengan **Dry run**, lalu nonaktifkan entri Task Scheduler yang lama agar keduanya tidak tumpang tindih.

## Apa yang gratis dan apa yang perlu PLUS

- Koneksi cloud, job Copy, dan Dry Run: Gratis
- Job History dan email melalui server SMTP Anda sendiri: Gratis
- Job Scheduling: PLUS
- Keep old versions dan RcloneView Email Relay: PLUS

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Lihat riwayat seminggu sekali selama bulan pertama. Jika hasilnya terus baik, tambahkan juga salinan di kantor: [pencadangan 3-2-1 dengan NAS dan satu cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) menunjukkan bagaimana semuanya saling melengkapi.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone: sistem file lokal](https://rclone.org/local/) · [rclone: Google Drive](https://rclone.org/drive/) · [Microsoft: Pengaturan daya di Windows 11](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)

---

**Panduan Terkait:**

- [Penjadwalan Job dan Eksekusi Otomatis](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Menjalankan dan Mengelola Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Notifikasi email job dengan server SMTP Anda sendiri](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Pencadangan 3-2-1 di rumah: NAS dan satu cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
