---
slug: google-drive-token-has-been-expired-or-revoked-rcloneview
title: "Google Drive \"Token has been expired or revoked\" — Mengapa Token Kedaluwarsa Setelah 7 Hari dan Cara Memperbaikinya"
authors:
  - morgan
description: "Perbaiki Google Drive \"Token has been expired or revoked\" di rclone dan RcloneView: mengapa aplikasi OAuth berstatus Testing kedaluwarsa dalam 7 hari, dan cara memublikasikannya lalu masuk lagi."
keywords:
  - 'Google Drive "Token has been expired or revoked" - mengapa token kedaluwarsa setelah 7 hari dan cara memperbaikinya'
  - '"Token has been expired or revoked" rclone'
  - token Google Drive rclone kedaluwarsa setiap 7 hari
  - rclone invalid_grant Google Drive
  - status publikasi Testing aplikasi OAuth Google
  - memublikasikan aplikasi OAuth Google Cloud untuk rclone
  - rclone config reconnect Google Drive
  - token kedaluwarsa dengan client ID sendiri rclone
  - masuk lagi remote Google Drive RcloneView
  - refresh token Google Drive dicabut rclone
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - rclone
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "Token has been expired or revoked" — Mengapa Token Kedaluwarsa Setelah 7 Hari dan Cara Memperbaikinya

:::tip[Jawaban singkat]

- Jika Anda membuat client ID Google Drive sendiri dan membiarkan aplikasi OAuth dalam status **Testing**, Google membuat login-nya kedaluwarsa setelah 7 hari. Publikasikan aplikasi di konsol Google Cloud, lalu masukkan remote lagi.
- Lima langkah: periksa remote, periksa status publikasi, publikasikan (atau terima login ulang setiap minggu), dan masuk lagi dari **Edit Remote**. Tanpa terminal.
- Masuk lagi, pemberitahuan client ID, dan notifikasi email melalui server SMTP Anda sendiri gratis. Job terjadwal (PLUS) dan RcloneView Email Relay (PLUS) termasuk dalam uji coba gratis 14 hari.

:::

Anda mengikuti saran, membuat client ID Google Drive sendiri untuk rclone, dan semuanya berjalan. Seminggu kemudian penyalinan malam gagal, `rclone lsd` mengeluarkan error, dan log menampilkan `Token has been expired or revoked`. Anda tidak mengubah apa pun, jadi mengapa token itu mati, dan bagaimana mencegahnya terulang setiap Senin?

<!-- truncate -->

## Arti "Token has been expired or revoked"

rclone masuk ke Google Drive dengan OAuth. Google memberikan access token berumur pendek dan refresh token berumur panjang, dan rclone diam-diam menukar refresh token dengan access token baru. Error ini adalah jawaban Google ketika refresh token tersebut tidak lagi valid. rclone tidak bisa memperbaikinya sendiri: remote harus masuk lagi di browser.

Pola 7 hari punya satu penyebab yang terdokumentasi dengan baik. Dokumentasi OAuth Google menyatakan bahwa proyek "dengan layar persetujuan OAuth yang dikonfigurasi untuk jenis pengguna eksternal dan status publikasi 'Testing' diberi refresh token yang kedaluwarsa dalam 7 hari" ([Google Identity: refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration), per Desember 2026). Dokumentasi Drive rclone menyatakannya dengan jelas: dalam Testing "semua izin akan kedaluwarsa setelah seminggu" ([rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)).

Di RcloneView, ini terlihat sebagai job yang berakhir dengan status **Errored** di Job History, dan sebagai pesan Google di tab **Log**. Remote yang sama juga berhenti dimuat di Explorer.

## Penyebab dan perbaikan

| Penyebab | Cara memeriksa | Perbaikan |
|---|---|---|
| Aplikasi OAuth client ID Anda berjenis **External** dan masih dalam **Testing** | Konsol Google Cloud → **Audience** menampilkan **Publishing status** Testing; kegagalan muncul sekitar seminggu setelah login terakhir | Publikasikan aplikasi (Langkah 3), lalu masuk lagi (Langkah 5) |
| Anda mencabut akses aplikasi di Akun Google Anda | Aplikasi tidak lagi ada di daftar aplikasi pihak ketiga yang memiliki akses ke Akun Google Anda | Masuk lagi (Langkah 5) |
| Remote tidak dipakai selama enam bulan | Job History tidak menunjukkan proses yang berhasil selama berbulan-bulan | Masuk lagi (Langkah 5) |
| Lebih dari 100 login satu akun Google pada satu client ID | Anda masuk dengan akun yang sama di banyak PC atau remote; Google membuang token tertua tanpa peringatan | Masuk lagi di mesin yang gagal, dan gunakan ulang satu remote alih-alih membuat yang baru |
| Admin Google Workspace membatasi akses | Login di browser berhenti dengan `admin_policy_enforced` | Minta admin mengizinkan aplikasi; tidak ada yang bisa Anda lakukan untuk melewatinya |

Aturan enam bulan dan 100 token berasal dari [halaman Google](https://developers.google.com/identity/protocols/oauth2#expiration) yang sama; kasus admin dilaporkan di utas forum rclone [GDrive: Token has been expired or revoked](https://forum.rclone.org/t/gdrive-token-has-been-expired-or-revoked/26080).

## Perbaiki langkah demi langkah

### Langkah 1 — Periksa client ID yang dipakai remote

1. Di tab **Remote**, klik **Remote Manager**.
2. Klik **Edit** pada kartu remote Google Drive (atau klik **gear icon** pada panel Explorer yang menampilkan remote tersebut). Lihat [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings).
3. Klik **Show advanced options** dan lihat **client_id**.

Sekarang Anda melihat salah satu dari dua hal. Pemberitahuan bahwa client ID bersama milik rclone bisa lambat atau mengembalikan 403, dengan tautan **How to create your own client ID**, berarti `client_id` kosong. Dalam hal ini aturan 7 hari Testing bukan penyebabnya: periksa baris lain di tabel, lalu lanjut ke Langkah 5. Jika `client_id` berisi nilai yang berakhir dengan `.apps.googleusercontent.com`, lanjutkan ke Langkah 2.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Dialog Add Google Drive RcloneView di Windows dalam mode gelap dengan pemberitahuan tentang client ID bersama rclone, tautan How to create your own client ID, dan nama remote Team Drive" class="img-large img-center" />

Pemberitahuan yang sama muncul di **Add Google Drive** (di atas) dan di **Edit Remote** setiap kali `client_id` kosong.

### Langkah 2 — Periksa status publikasi di Google Cloud

1. Buka [konsol Google Cloud](https://console.cloud.google.com/) dan pilih proyek yang berisi client ID Anda.
2. Klik **Audience** di panel kiri.

Sekarang Anda melihat **Publishing status**. **Testing** dengan akun Anda di bawah **Test users** memastikan kedaluwarsa 7 hari. Jika jenis pengguna adalah **Internal** (Google Workspace), tidak ada status publikasi dan penyebab ini tidak berlaku.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Halaman Audience Google Cloud dengan Publishing status Testing, tombol Publish app yang berwarna abu-abu, dan panel Add users dengan satu pengguna uji" class="img-large img-center" />

### Langkah 3 — Jalur A: publikasikan aplikasi

1. Di halaman **Audience**, klik **Publish app** dan konfirmasi.
2. Jika **Publish app** berwarna abu-abu ("To publish your app, you must complete your configuration on the Branding page"), buka **Branding**, isi halaman beranda aplikasi, tautan kebijakan privasi, dan domain yang diotorisasi, simpan, lalu kembali ke **Audience**.

Sekarang **Publishing status** menjadi In production. Untuk penggunaan pribadi di bawah 100 pengguna, verifikasi aplikasi oleh Google biasanya tidak diperlukan; Anda melihat peringatan "unverified app" saat masuk, yang bisa Anda terima ([dokumentasi Drive rclone](https://rclone.org/drive/#making-your-own-client-id)). Token yang Anda miliki diterbitkan dalam Testing, jadi masuk lagi di Langkah 5 untuk mendapatkan token tanpa batas 7 hari.

### Langkah 4 — Jalur B: tetap di Testing dan masuk setiap minggu

Jika Anda tidak bisa mengisi halaman Branding, biarkan aplikasi dalam **Testing** dan ulangi Langkah 5 kira-kira seminggu sekali. Di forum rclone, ketika pemeriksaan Branding memblokir publikasi, seorang pengguna menyarankan untuk tetap di Testing dengan akun Anda sendiri di bawah **Test users** ([utas forum](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)).

Sekarang Anda tahu jadwal Anda: Jalur A sekali, Jalur B setiap minggu.

### Langkah 5 — Masukkan remote lagi

1. Buka lagi **Edit Remote** untuk remote Google Drive (Langkah 1).
2. Klik **Save**. Browser Anda membuka halaman login Google.
3. Masuk dengan akun Google pemilik Drive. Jika Anda memilih **External**, akun itu harus terdaftar di **Test users**.
4. Jika Google menampilkan peringatan "unverified app", klik **Advanced**, lalu **Go to rclone (unsafe)** (Google menampilkan nama aplikasi Anda sendiri di sini).
5. Saat browser menampilkan halaman sukses rclone, tutup tab dan kembali ke RcloneView.

Sekarang folder remote dimuat lagi di Explorer. Jika remote masih gagal, tambahkan remote Google Drive baru dengan client ID dan secret yang sama, lalu hapus yang lama di **Remote Manager**, seperti dijelaskan dalam [panduan client ID sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

Lebih suka baris perintah? Tab **Terminal** menjalankan rclone secara langsung, jadi `rclone config reconnect gdrive:` (dengan nama remote Anda) melakukan login ulang yang sama ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

## Pastikan sudah diperbaiki

1. Buka remote di panel Explorer dan telusuri dua atau tiga folder.
2. Jalankan job yang gagal. Di Job History, proses baru seharusnya menampilkan **Completed**.
3. Jika Anda memublikasikan di Langkah 3, ujian sebenarnya minggu depan: job tetap berjalan melewati hari ke-7 tanpa login ulang.

<RvCta title="Masukkan Google Drive lagi dari formulir" subtitle="RcloneView menandai remote Google Drive tanpa client ID sendiri dan menjalankan ulang login Google dari Edit Remote, tanpa prompt rclone config." bullets={["Pemberitahuan pada remote dengan client_id kosong", "Job History menandai proses gagal sebagai Errored", "Proses terjadwal dengan notifikasi email (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah lain kali

- **Publikasikan aplikasi** (Langkah 3). Ini menghapus kedaluwarsa mingguan dari sumbernya.
- **Ketahui di hari yang sama.** Notifikasi email melalui server SMTP Anda sendiri gratis dan mengirim email saat job selesai, sehingga proses yang gagal muncul di kotak masuk Anda, bukan seminggu kemudian. Tidak punya server SMTP? RcloneView Email Relay (PLUS — termasuk dalam uji coba gratis 14 hari) mengirim email tanpa server.
- **Jalankan sesuai jadwal.** Job Scheduling (PLUS) menjalankan pencadangan setiap malam; email untuk proses terjadwal memerlukannya. Remote Control (PLUS) dapat memposting status job ke Slack, Discord, atau Telegram.

Memakai client ID bersama? Penulis rclone melaporkan pada 26 November 2026 bahwa Google akan mempertahankan client ID bawaan rclone tetapi membatasinya dengan ketat mulai 1 April 2027 ([forum rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)). Membuat client ID sendiri dan memublikasikannya mengatasi kedua masalah.

## Masih buntu?

Kumpulkan log dan minta bantuan:

1. Buka Settings → **Embedded Rclone** dan aktifkan **Enable rclone Logging**.
2. Atur **Log level** ke DEBUG.
3. Klik **Restart Embedded Rclone**.
4. Jalankan lagi job yang gagal.
5. Klik **Open log folder** untuk menemukan file, lalu kirimkan ke rcloneview@bdrive.com atau posting (dengan rahasia dihapus) di [forum RcloneView](https://forum.rcloneview.com).

## FAQ

**Apakah data terenkripsi saya hilang jika token mati di bawah remote Crypt?** Tidak. Remote Crypt membungkus remote Google Drive; setelah remote Drive masuk lagi, tampilan Crypt berfungsi dengan kata sandi yang sama.

**Apakah perbaikan ini bekerja dengan akun Program Perlindungan Lanjutan (Advanced Protection) Google?** Mungkin tidak. Seorang pengguna di forum rclone melaporkan bahwa Advanced Protection memblokir client ID yang belum diverifikasi dengan `Error 400: policy_enforced` baik dalam Testing maupun produksi ([laporan](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

## Yang gratis dan yang memerlukan PLUS

- Edit Remote, masuk lagi, dan pemberitahuan client ID bersama: gratis.
- Job History, tab Log, dan tab Terminal: gratis.
- Notifikasi email melalui server SMTP Anda sendiri: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling dan Remote Control (Slack, Discord, Telegram): PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Jika Anda belum membuat client ID sendiri, atau ingin membuatnya ulang sebagai aplikasi yang dipublikasikan, ikuti langkah demi langkah [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Google Identity: Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2#expiration) · [rclone: Google Drive](https://rclone.org/drive/#making-your-own-client-id) · [forum rclone: Google Drive and Google Photos users — action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Panduan Terkait:**

- [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Menambah dan Mengelola Penyimpanan Remote di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Buat client ID Google Drive Anda sendiri untuk rclone — langkah demi langkah](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Notifikasi Job via Email SMTP — Selalu Tahu Status Sinkronisasi](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
