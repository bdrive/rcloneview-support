---
slug: email-smtp-job-notifications-rcloneview
title: "Notifikasi Email SMTP untuk Job — Selalu Terinformasi Status Sinkronisasi di RcloneView"
authors:
  - tayson
description: "Siapkan notifikasi email gratis di RcloneView dengan server SMTP Anda sendiri untuk menerima peringatan penyelesaian job sinkronisasi, memberi tahu banyak penerima, dan memantau job pencadangan tanpa pengawasan melalui email."
keywords:
  - notifikasi email RcloneView
  - notifikasi sinkronisasi SMTP
  - peringatan email sinkronisasi cloud
  - notifikasi job SMTP
  - email pemantauan pencadangan
  - notifikasi email gratis RcloneView
  - peringatan penyelesaian sinkronisasi
  - notifikasi email rclone
tags:
  - RcloneView
  - feature
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Notifikasi Email SMTP untuk Job — Selalu Terinformasi Status Sinkronisasi di RcloneView

> RcloneView dapat mengirimkan hasil setiap job sinkronisasi ke email Anda melalui server SMTP Anda sendiri — gratis di semua lisensi — sehingga tim Anda selalu tahu kapan pencadangan selesai — atau gagal — tanpa perlu memeriksanya secara manual.

Menjalankan job sinkronisasi dan pencadangan cloud secara terjadwal hanyalah separuh dari persamaan otomatisasi. Separuh lainnya adalah mengetahui hasilnya tanpa harus membuka aplikasi dan memeriksa Riwayat Job secara manual. RcloneView mengirimkan notifikasi email melalui server SMTP Anda sendiri tanpa biaya, mengirimkan pesan status sinkronisasi langsung ke kotak masuk Anda begitu sebuah job selesai; pengguna PLUS juga dapat memakai layanan RcloneView Email Relay yang tidak memerlukan pengaturan SMTP. Hal ini membuat pemantauan pencadangan tanpa pengawasan menjadi praktis, baik untuk individu maupun tim.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Mengonfigurasi SMTP di RcloneView

Untuk menyiapkan notifikasi email, buka **Settings**, pilih tab **Interfaces & Notifications**, lalu gulir ke **Email notifications**. Aktifkan **Send email when job completes**, kemudian pilih **Email Service Type**: **Own SMTP Server** (bawaan, gratis untuk semua pengguna) atau **RcloneView Email Relay Service** (khusus PLUS, tanpa pengaturan SMTP). Untuk server Anda sendiri, isi **SMTP Settings**:

- **SMTP host**: Server surat keluar dari penyedia email Anda (misalnya, `smtp.gmail.com` untuk Gmail atau server Exchange/SMTP organisasi Anda).
- **Port**: Biasanya port **587** untuk STARTTLS (direkomendasikan) atau port 465 untuk SSL. Hindari port 25 di sebagian besar lingkungan konsumen dan cloud, karena umumnya diblokir.
- **Username** dan **Password / App key**: Login email Anda beserta kata sandinya atau kata sandi khusus aplikasi. Untuk Gmail, gunakan App Password jika 2FA diaktifkan pada akun Anda.
- **From email address**: Alamat pengirim yang akan muncul pada email notifikasi.

Setelah memasukkan detailnya, klik **Send test email** untuk mengirim email uji coba dan memastikan koneksi SMTP berfungsi sebelum mengandalkannya untuk notifikasi produksi.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email notifications in RcloneView Settings with Send email when job completes turned on and Own SMTP Server selected" class="img-large img-center" />

## Menambahkan Penerima dan Ambang Batas Ukuran

Di bawah pengaturan SMTP, tambahkan orang yang perlu diberi notifikasi di **Notification recipients**. Anda dapat menambahkan beberapa alamat: ketik satu alamat, lalu tekan Enter atau klik Add. Daftar penerima berlaku global, bukan per job: setiap kali sebuah job selesai, semua alamat dalam daftar menerima email hasil dengan subjek seperti "[RcloneView] SUCCESS — …" (atau FAILED, PARTIAL, CANCELLED).

Anda juga dapat mengatur **Only send email for jobs larger than** dengan ukuran dalam MB atau GB; job yang lebih kecil dari ukuran ini tidak akan memicu email. Sama seperti daftar penerima, ambang batas ini berlaku untuk semua job. Ini berguna untuk job yang berjalan secara sering dan sering kali selesai tanpa ada perubahan: Anda hanya menerima notifikasi saat sesuatu yang berarti benar-benar terjadi, sehingga mengurangi kelelahan akibat terlalu banyak peringatan.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP settings, notification recipients, and the Only send email for jobs larger than threshold in RcloneView Settings" class="img-large img-center" />

## Kasus Penggunaan Notifikasi Email

**Pemantauan pencadangan tanpa pengawasan** adalah kasus penggunaan utama. Jika Anda menjadwalkan pencadangan malam hari dari file lokal Anda ke Backblaze B2, konfigurasikan notifikasi email ke alamat pribadi Anda. Jika job gagal — karena gangguan jaringan, masalah kredensial, atau disk penuh — Anda akan menerima email kegagalan di pagi hari, alih-alih menemukan masalah tersebut berminggu-minggu kemudian saat mencoba melakukan pemulihan.

**Kesadaran tim** juga sama berharganya. Ketika job sinkronisasi cloud bersama selesai — misalnya, sinkronisasi mingguan folder proyek bersama ke Amazon S3 — memberi notifikasi kepada seluruh tim memastikan sinkronisasi tersebut terkini tanpa mengharuskan siapa pun masuk ke RcloneView. Tambahkan alamat setiap anggota tim, atau kotak surat bersama tim, ke daftar penerima agar semua orang melihat hasil job yang sama.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Job history in RcloneView listing completed sync jobs" class="img-large img-center" />

## Memulai

1. **Unduh RcloneView** dari [rcloneview.com](https://rcloneview.com/src/download.html). Notifikasi email melalui server SMTP Anda sendiri berfungsi di lisensi Free; layanan Email Relay dan penjadwalan job memerlukan PLUS (termasuk dalam uji coba gratis 14 hari).
2. Buka **Settings** → **Interfaces & Notifications**, aktifkan **Send email when job completes**, dan biarkan **Own SMTP Server** tetap terpilih.
3. Masukkan SMTP host, port 587, username, alamat pengirim, dan kata sandi atau app key, lalu klik **Send test email** untuk memverifikasi koneksi.
4. Tambahkan alamat email yang akan diberi notifikasi di **Notification recipients**.
5. Secara opsional, atur **Only send email for jobs larger than** sehingga notifikasi hanya muncul saat data yang dipindahkan cukup signifikan.

Notifikasi email di RcloneView — gratis dengan server SMTP Anda sendiri — melengkapi alur pemantauan pencadangan otomatis, memberi Anda ketenangan pikiran bahwa job sinkronisasi cloud Anda berjalan dengan sukses, atau segera memberi peringatan saat tidak berjalan sebagaimana mestinya.

---

**Panduan Terkait:**

- [Peringatan Notifikasi untuk Penyelesaian Sinkronisasi dengan RcloneView](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [Otomatiskan Pencadangan Cloud Harian dengan RcloneView](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)
- [Kontrol Jarak Jauh RcloneView Telegram](https://rcloneview.com/support/blog/rcloneview-telegram-remote-control)

<CloudSupportGrid />
