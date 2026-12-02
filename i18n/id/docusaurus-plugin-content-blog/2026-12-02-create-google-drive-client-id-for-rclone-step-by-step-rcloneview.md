---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Buat client ID Google Drive sendiri untuk rclone — langkah demi langkah (2026)"
authors:
  - tayson
description: "Buat client ID Google Drive sendiri untuk rclone langkah demi langkah, lalu tempelkan ke New Remote atau Edit Remote di RcloneView untuk menghindari daftar file yang lambat dan galat 403."
keywords:
  - buat client ID Google Drive sendiri untuk rclone
  - client ID Google Drive rclone
  - rclone client_id client_secret
  - klien OAuth Google Drive rclone
  - rclone Google Drive 403
  - client ID bersama rclone lambat
  - kredensial API Google Drive rclone
  - pengaturan Google Drive RcloneView
  - rclone GUI Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Buat client ID Google Drive sendiri untuk rclone — langkah demi langkah (2026)

> Client ID OAuth pribadi memberi remote Google Drive Anda kuota API sendiri, alih-alih berbagi kuota dengan semua pengguna rclone lainnya.

Jika Anda sudah menjalankan rclone dari baris perintah, Anda mungkin pernah melihat daftar file Google Drive merayap lambat atau gagal dengan galat 403. Penyebab umumnya adalah client ID bersama milik rclone, yang kuota API-nya dipakai bersama oleh setiap pengguna yang belum menyiapkan client ID sendiri. RcloneView menggunakan mesin rclone yang sama dan `rclone.conf` yang sama, jadi solusinya identik: buat client ID sendiri sekali, lalu masukkan ke remote. RcloneView me-mount DAN menyinkronkan 90+ penyedia dari satu jendela, di Windows, macOS, dan Linux — dan memberi tahu Anda jika remote Drive masih menggunakan ID bersama.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Mengapa RcloneView Memperingatkan client_id yang Kosong

Di build RcloneView saat ini (versi 1.7 atau lebih baru — perbarui jika Anda tidak melihatnya), ketika kolom `client_id` pada remote Google Drive kosong, **New Remote** dan **Edit Remote** menampilkan pemberitahuan: client ID bersama milik rclone bisa lambat atau mengembalikan 403. Di sebelahnya ada tautan **How to create your own client ID**, yang membuka panduan resmi rclone di `rclone.org/drive/#making-your-own-client-id`. RcloneView tidak menyertakan client ID terverifikasi miliknya sendiri — kredensial yang Anda buat adalah milik akun Google Anda.

Pemberitahuan ini juga muncul pada mount Google Drive yang dibuat dengan jenis **Media streaming**, di mana daftar file yang lambat pertama kali terlihat sebagai pemutaran yang tersendat.

<img src="/support/images/en/blog/new-remote.png" alt="Dialog New Remote RcloneView untuk menambahkan remote Google Drive" class="img-large img-center" />

## Langkah demi Langkah di Google Cloud Console

Panduan rclone adalah rujukan resmi; garis besarnya:

1. Masuk ke Google Cloud Console dan buat proyek baru (atau pilih proyek yang sudah ada).
2. Aktifkan **Google Drive API** untuk proyek tersebut.
3. Konfigurasikan layar persetujuan OAuth, tambahkan akun Google Anda sendiri sebagai pengguna, dan tambahkan cakupan Drive yang dibutuhkan rclone.
4. Buat **OAuth client ID** dengan jenis **Desktop app**.
5. Salin **client ID** dan **client secret**.

Google sering mengubah layar-layar ini, jadi ikuti kata-kata terbaru di panduan rclone, bukan tangkapan layar lama.

## Tempelkan Kredensial ke RcloneView

Buka **Remote Manager**, pilih remote Google Drive Anda lalu klik **Edit**, atau buat yang baru dengan **New Remote**. Masukkan nilai pada `client_id` dan `client_secret`, simpan, lalu lakukan autentikasi ulang di jendela browser. Pemberitahuan hilang setelah `client_id` terisi.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Google Drive dan cloud lain dibuka berdampingan di panel explorer RcloneView" class="img-large img-center" />

Tidak yakin file konfigurasi mana yang diedit RcloneView? **Where are my remotes saved?** di Remote Manager menampilkan path `rclone.conf` secara gratis. Untuk membawa remote dari mesin CLI, **Import remotes from a file** (PLUS — termasuk dalam uji coba gratis 14 hari; Remote Import & Export juga memiliki uji coba 7 hari sendiri) membandingkan setiap remote dan memungkinkan Anda memilih Keep mine, Use imported, atau Keep both.

## Jalankan Pekerjaan Drive Besar dengan Aman

Client ID pribadi menghilangkan hambatan kuota bersama, tetapi batas unggah Google sekitar 750 GB per hari tetap berlaku. RcloneView menghentikan pekerjaan dengan "Google Drive daily upload limit reached" alih-alih mencoba ulang selama berhari-hari; menjalankannya lagi nanti akan melewati file yang sudah disalin. **Job Scheduling** (PLUS) dapat menjalankan ulang penyalinan setiap hari hingga selesai, sementara eksekusi manual dan **Dry Run** tetap gratis.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Langkah penjadwalan pekerjaan RcloneView untuk pekerjaan salin Google Drive berulang" class="img-large img-center" />

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Me-mount folder Google Drive dari remote explorer RcloneView" class="img-large img-center" />

## Memulai

1. **Unduh RcloneView** dari [rcloneview.com](https://rcloneview.com/src/download.html).
2. Buat klien OAuth Desktop app di Google Cloud Console dengan mengikuti panduan rclone.
3. Tempelkan `client_id` dan `client_secret` ke New Remote atau Edit Remote, lalu lakukan autentikasi ulang.
4. Jelajahi drive, jalankan Dry Run, lalu mulai pekerjaan salin atau sinkronisasi Anda.

Pengaturan singkat di Google Cloud Console memberi Anda remote Drive yang merespons dengan kuotanya sendiri.

---

**Panduan Terkait:**

- [Atasi Galat 403 dan Batas Laju Google Drive: Panduan Praktis dengan RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Cara Mencadangkan, Memigrasikan, dan Mengelola Konfigurasi Rclone dengan RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [Mount Google Drive sebagai Drive Lokal di Windows & macOS dengan RcloneView](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)

<CloudSupportGrid />
