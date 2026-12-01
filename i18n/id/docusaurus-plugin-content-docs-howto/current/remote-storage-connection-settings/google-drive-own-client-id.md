---
sidebar_position: 13
description: Buat client ID OAuth Google Drive Anda sendiri di Google Cloud console dan masukkan ke RcloneView, agar remote Google Drive Anda tidak lagi memakai client ID bersama milik rclone.
keywords:
  - rcloneview
  - rclone
  - google drive
  - client_id
  - client_secret
  - OAuth
  - google cloud console
  - 403
  - rate limit
  - Remote Connection
  - remote storage
tags:
  - Remote-Storage
  - google-drive
  - OAuth
  - remote-connection
  - cloud-storage
date: 2026-12-02
author: Jay
---

# Gunakan Client ID Google Drive Anda Sendiri

Jika remote Google Drive tidak memiliki `client_id`, rclone masuk dengan **client ID bersama milik rclone**. Batas permintaan client ID tersebut dipakai bersama oleh banyak pengguna rclone, sehingga remote yang memakainya bisa lambat atau gagal dengan error **403**. Dokumentasi rclone juga menyebutkan bahwa client ID bersama sedang dihentikan dan akan berhenti berfungsi selama tahun 2026.

Jika `client_id` kosong, RcloneView menampilkan pemberitahuan ini di dialog **Add Google Drive** dan **Edit Remote**:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

Panduan ini menjelaskan cara membuat client ID dan client secret Anda sendiri, memasukkannya ke RcloneView, lalu masuk kembali.

---

## Langkah 1: Buat client ID di Google Cloud console

Langkah-langkah ini mengikuti panduan rclone [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (halaman yang dibuka oleh tautan **How to create your own client ID**). Google sesekali mengubah console-nya; jika ada label di bawah yang tidak sesuai dengan yang Anda lihat, periksa panduan rclone.

1. Masuk ke [Google API Console](https://console.developers.google.com/). Akun Google apa pun bisa dipakai; tidak harus akun pemilik Google Drive yang ingin Anda hubungkan.
2. Pilih proyek atau buat proyek baru.
3. Di **ENABLE APIS AND SERVICES**, cari "Drive" dan aktifkan **Google Drive API**.
4. Klik **Credentials** di panel kiri (bukan **Create credentials**, yang membuka wizard).
5. Jika Anda belum mengonfigurasi layar persetujuan OAuth, klik **CONFIGURE CONSENT SCREEN**, lalu klik **Get started**:
   - Masukkan **Application name** (misalnya `rclone`) dan **User Support Email** (email Anda sendiri tidak masalah).
   - Di bawah **Audience**, pilih **External**. (Pengguna Google Workspace dapat memilih **Internal**; ini membatasi penggunaan hanya untuk pengguna di organisasi Anda.)
   - Masukkan informasi kontak Anda, setujui ketentuan, lalu klik **Create**.
6. Tambahkan scope. Klik **Data Access** di panel kiri, klik **Add or remove scopes**, tambahkan tiga scope berikut (atau tempelkan di **Manually add scopes**), lalu klik **Save**:
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`
7. Klik **Audience**, klik **+ Add users**, tambahkan diri Anda sebagai pengguna uji, lalu simpan.
8. Buka **Overview**, klik **Create OAuth client**, pilih jenis aplikasi **Desktop app**, lalu klik **Create**. Nama default tidak masalah.
9. Google menampilkan **client ID** dan **client secret**. Salin keduanya dan simpan di tempat yang aman.
10. Jika Anda memilih **External**, buka **Audience** dan klik **PUBLISH APP**. Jika tombolnya berwarna abu-abu, Google terlebih dahulu memerlukan halaman beranda aplikasi dan tautan kebijakan privasi di **Branding**; lihat panduan rclone untuk detailnya. Jika Anda memilih **Internal**, Anda dapat melewati langkah ini.

:::tip Testing atau dipublikasikan
Anda dapat membiarkan aplikasi dalam status **Testing**, tetapi izin masuk Google akan kedaluwarsa setelah sekitar satu minggu dan Anda harus masuk kembali. Mempublikasikan aplikasi menghindari hal ini. Untuk penggunaan pribadi, Google tidak mewajibkan verifikasi aplikasi; Anda hanya akan melihat peringatan "unverified app" saat masuk, yang dapat Anda terima.
:::

---

## Langkah 2: Masukkan client ID di RcloneView

### Untuk remote Google Drive baru

1. Klik **`+ New Remote`** di menu **Remote** dan pilih **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Masukkan **Remote name**.
3. Klik **`Show advanced options`**. Kolom `client_id` dan `client_secret` ada di opsi lanjutan.
4. Tempelkan client ID Anda ke **`client_id`** dan client secret Anda ke **`client_secret`**.
5. Klik **`Add Remote`**. Browser Anda membuka halaman masuk Google. Masuk dan izinkan akses, lalu remote ditambahkan.

### Untuk remote Google Drive yang sudah ada

1. Buka dialog **Edit Remote** untuk remote tersebut: klik **ikon roda gigi** di pojok kanan atas panel Explorer yang menampilkan remote, atau klik **Edit** pada kartu remote di **Remote Manager**. Lihat [Mengedit Pengaturan Remote](/howto/rcloneview-basic/remote-manager#mengedit-pengaturan-remote).
2. Klik **`Show advanced options`**.
3. Tempelkan client ID Anda ke **`client_id`** dan client secret Anda ke **`client_secret`**.
4. Klik **`Save`**.

---

## Langkah 3: Masuk kembali

Login Google yang dilakukan dengan client ID bersama tidak berlaku untuk client ID Anda sendiri, sehingga remote harus masuk kembali dengan ID yang baru.

- Saat Anda menyimpan remote Google Drive yang sudah ada, rclone memperbarui login dan browser Anda membuka halaman masuk Google, seperti saat pertama kali menambahkan remote. Masuk dengan akun pemilik Google Drive dan izinkan akses.
- Jika muncul peringatan "unverified app", peringatan itu mengacu pada aplikasi yang Anda buat di Langkah 1. Anda dapat menerimanya.
- Jika remote masih gagal setelah disimpan, tambahkan remote Google Drive baru dengan client ID dan client secret yang sama (lihat "Untuk remote Google Drive baru" di Langkah 2), lalu hapus remote lama di **Remote Manager**.

Setelah `client_id` berisi nilai, pemberitahuan client ID bersama tidak lagi muncul di dialog.

:::note Google Photos
Remote Google Photos juga memerlukan client ID sendiri, dengan prosedur yang berbeda (Photos Library API dan scope-nya). Lihat panduan rclone [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id).
:::

:::info rclone eksternal
Panduan ini mengasumsikan rclone bawaan RcloneView, yang dapat membuka browser di komputer Anda untuk masuk. Untuk rclone yang berjalan di server tanpa browser, lihat [Menambahkan Google Drive ke Rclone Eksternal di AWS EC2](/howto/remote-storage-connection-settings/ec2-google-drive-connection).
:::

---

## Panduan Terkait

- [Login Otomatis (OneDrive, Box ...)](/howto/remote-storage-connection-settings/add-oath-online-login)
- [Mengedit Pengaturan Remote](/howto/rcloneview-basic/remote-manager#mengedit-pengaturan-remote)
- [Google Shared Drive (CLI)](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
