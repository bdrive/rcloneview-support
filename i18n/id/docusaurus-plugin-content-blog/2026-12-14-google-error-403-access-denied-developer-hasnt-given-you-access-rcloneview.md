---
slug: google-error-403-access-denied-developer-hasnt-given-you-access-rcloneview
title: "Google \"Error 403: access_denied\" (Aplikasi Belum Diverifikasi / Tanpa Akses Developer) dengan Client ID Sendiri — Solusi untuk Google Drive"
authors:
  - tayson
description: "Atasi Google \"Error 403: access_denied\" saat RcloneView masuk ke Google Drive dengan client ID Anda sendiri: tambahkan akun sebagai pengguna uji atau publikasikan aplikasinya."
keywords:
  - 'Google "Error 403: access_denied" aplikasi belum diverifikasi tanpa akses developer client ID sendiri'
  - The developer hasn't given you access to this app rclone
  - Error 403 access_denied rclone Google Drive
  - rclone Google Drive pengguna uji layar persetujuan OAuth
  - Google Drive client ID sendiri access denied solusi
  - app is currently being tested and hasn't been verified by Google
  - RcloneView Google Drive client_id error masuk
  - publikasikan aplikasi OAuth Google untuk rclone
  - Google Cloud console Audience pengguna uji
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google "Error 403: access_denied" (Aplikasi Belum Diverifikasi / Tanpa Akses Developer) dengan Client ID Sendiri — Solusi untuk Google Drive

:::tip[Jawaban singkat]

- Google memblokir proses masuk karena akun Google yang Anda pilih tidak ada di daftar **Test users** aplikasi OAuth yang Anda buat, dan aplikasi itu masih berstatus **Testing**.
- Solusi: di Google Cloud console buka **Audience**, klik **+ Add users**, tambahkan alamat Gmail atau Workspace pemilik Drive secara persis, lalu masuk ulang ke remote dari RcloneView. Empat langkah, tanpa terminal.
- Mengedit remote dan masuk itu gratis. Menjalankan pencadangan Drive sesuai jadwal memakai Job Scheduling (PLUS).

:::

Anda baru mengenal pencadangan cloud, mengikuti saran untuk berhenti memakai client ID bersama milik rclone, dan membuat client ID sendiri di Google Cloud console. Lalu RcloneView membuka browser, Anda memilih akun Google, dan Google menjawab dengan halaman merah alih-alih layar persetujuan. Kabar baiknya: Drive dan remote Anda baik-baik saja. Google hanya memeriksa daftar yang belum Anda isi.

<!-- truncate -->

## Arti "Error 403: access_denied"

Pesan lengkapnya berbunyi:

```
Error 403: access_denied
The developer hasn't given you access to this app. It's currently being tested and it hasn't been verified by Google. If you think you should have access, contact the developer.
```

"Developer" itu adalah Anda. Saat membuat client ID, Anda juga membuat aplikasi OAuth kecil di layar persetujuan, dan status publikasinya dimulai sebagai **Testing**. Per Desember 2026, halaman bantuan Google [Manage App Audience](https://support.google.com/cloud/answer/15549945) menyatakan bahwa aplikasi External berstatus Testing hanya dapat dipakai oleh pengguna uji yang terdaftar untuknya, maksimal 100. Akun lain ditolak dengan 403 ini.

Itulah yang dialami seorang pengguna di forum rclone yang masuk dengan akun Google One pribadi: penolongnya menjelaskan bahwa akun pribadi selalu External, dan aplikasi Testing memerlukan akun tersebut ditambahkan sebagai pengguna uji ([utas forum](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)).

Error ini muncul pada langkah masuk Google, setelah Anda mengklik **Save** atau **Add Remote** di RcloneView. RcloneView sendiri tidak memiliki aplikasi Google yang terverifikasi; proses masuk selalu memakai client ID di remote, atau client ID bersama rclone jika kolom itu kosong.

## Penyebab dan solusi

| Penyebab | Cara memeriksa | Solusi |
|---|---|---|
| Akun belum pernah ditambahkan sebagai pengguna uji | **Audience** menampilkan **Publishing status** **Testing** dan alamat Anda tidak ada di **Test users** | Tambahkan (Langkah 2) |
| Akun Google lain yang dipilih di browser | Pemilih akun menampilkan beberapa akun; yang Anda klik bukan pemilik Drive | Masuk lagi dan pilih pengguna uji (Langkah 3) |
| Pengguna uji ditambahkan ke proyek lain | Proyek yang dipilih di bagian atas console bukan proyek yang daftar **Clients**-nya berisi client ID Anda | Ganti proyek, lalu tambahkan pengguna di sana (Langkah 1–2) |
| Client ID milik proyek orang lain | Anda menyalin ID dari teman atau tutorial | Buat client sendiri (lihat panduan di Langkah 1) |

## Perbaiki langkah demi langkah

### Langkah 1 — Temukan proyek di balik client ID

1. Di RcloneView, buka tab **Remote**, klik **Remote Manager**, lalu klik **Edit** pada remote Google Drive.
2. Klik **Show advanced options** dan salin nilai di **client_id** (diakhiri `.apps.googleusercontent.com`).
3. Masuk ke [Google Cloud console](https://console.cloud.google.com/), pilih proyek Anda di bagian atas, lalu buka **Clients** di panel kiri.

Sekarang Anda seharusnya melihat client dengan ID yang sama. Jika tidak ada yang cocok, ganti proyek sampai menemukannya. Jika Anda belum pernah membuat client, ikuti dulu [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id); panduan itu menelusuri setiap layar console.

### Langkah 2 — Jalur A: tambahkan pemilik Drive sebagai pengguna uji

1. Di proyek yang sama, klik **Audience** di panel kiri.
2. Di bawah **Test users**, klik **+ Add users**.
3. Ketik alamat email akun Google pemilik Drive, persis seperti yang tampil di Gmail, lalu klik **Save**.

Sekarang Anda seharusnya melihat alamat itu di bawah **Test users**, sementara **Publishing status** masih **Testing**. [Panduan client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) kami menampilkan halaman ini di Langkah 4.

### Langkah 3 — Masuk ulang ke remote dari RcloneView

1. Kembali ke RcloneView, buka lagi **Edit Remote** untuk remote Google Drive lalu klik **Save**. Browser Anda membuka halaman masuk Google.
2. Pilih akun yang baru saja ditambahkan. Jika browser masuk ke beberapa akun Google, periksa alamatnya sebelum mengklik.
3. Kini Google menampilkan peringatan "unverified app" alih-alih 403. Itu wajar untuk aplikasi Testing milik Anda sendiri: klik **Advanced**, lalu **Go to rclone (unsafe)** (Google menampilkan nama aplikasi yang Anda pilih), dan izinkan akses.
4. Saat halaman sukses rclone muncul, tutup tabnya.

Menambahkan remote baru alih-alih mengedit? Gunakan **New Remote** di tab **Remote**, pilih **Google Drive**, isi **Remote name**, buka **Show advanced options**, tempelkan **client_id** dan **client_secret**, lalu klik **Add Remote**. Selama **client_id** masih kosong, formulir memperingatkan bahwa client ID bersama rclone bisa lambat atau mengembalikan 403:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Formulir Add Google Drive RcloneView dalam mode gelap dengan nama remote Team Drive, pemberitahuan tentang client ID bersama rclone dan tautan How to create your own client ID" class="img-large img-center" />

### Langkah 4 — Jalur B: publikasikan aplikasinya (opsional)

Jalur A sudah cukup untuk satu orang. Publikasi layak dilakukan jika Anda bosan masuk ulang setiap minggu, karena halaman Google [Manage App Audience](https://support.google.com/cloud/answer/15549945) menyatakan, per Desember 2026, bahwa otorisasi pengguna uji kedaluwarsa tujuh hari setelah persetujuan.

1. Buka **Branding** dan isi yang diminta tombol **Publish app**: halaman beranda aplikasi, tautan kebijakan privasi, dan domain yang diotorisasi.
2. Buka **Audience** dan klik **Publish app**.
3. Masuk ulang ke remote seperti di Langkah 3.

Sekarang Anda seharusnya melihat status publikasi produksi di **Audience**. Google tetap menampilkan peringatan "unverified app" saat masuk, yang dapat Anda terima untuk aplikasi sendiri; panduan rclone, [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id), membahas detailnya.

## Pastikan sudah teratasi

1. Remote terbuka di panel Explorer dan menampilkan folder teratas Drive Anda.
2. Buka **Edit Remote** sekali lagi: dengan **client_id** terisi, pemberitahuan client ID bersama sudah hilang.
3. Salin satu folder kecil ke komputer dan pantau di tab **Transfer** di bagian bawah jendela: proses itu seharusnya selesai dengan waktu di kolom **Completed at**.

<RvCta title="Tempel client ID Google Anda sendiri, tanpa prompt" subtitle="RcloneView menandai remote Google Drive yang masih memakai client ID bersama dan memungkinkan Anda mengisi client_id dan client_secret di formulir alih-alih prompt rclone config." bullets={["Pemberitahuan pada remote dengan client_id kosong", "Edit Remote membuka kembali proses masuk Google", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah di lain waktu

- **Tambahkan semua akun sejak awal.** Jika Drive pasangan atau Gmail kedua akan memakai client ID yang sama, masukkan setiap alamat ke **Test users** sebelum masuk pertama kali. Pengumuman rclone, yang dikutip di [forum rclone](https://forum.rclone.org/t/clientid-automation-winter-is-coming-deadline-closing-in/54145), menyebutkan Anda hanya perlu satu client ID dan secret, dan dapat menambahkannya ke semua remote Google Drive Anda.
- **Antisipasi kedaluwarsa 7 hari.** Dalam status Testing, proses masuk kedaluwarsa setelah seminggu dan remote berhenti diperbarui. Artikel lanjutan [Google Drive "Token has been expired or revoked"](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview) menjelaskan kedua jalan keluarnya.
- **Ketahui saat pencadangan gagal.** Begitu salinan Drive berjalan setiap malam dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari), proses masuk yang kedaluwarsa membuat job gagal tanpa suara. Email Notifications melalui server SMTP Anda sendiri gratis; RcloneView Email Relay (PLUS) mengirimkannya tanpa pengaturan SMTP.
- **Pratinjau dulu.** Sebelum salinan pertama yang besar, jalankan **Dry Run** (gratis) dan baca daftar filenya.

## FAQ

**Apakah aplikasi saya harus diverifikasi Google?** Tidak untuk pemakaian sendiri. Di [utas forum rclone tentang error ini](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814), penolongnya menjelaskan bahwa aplikasi Testing berfungsi begitu akun Anda menjadi pengguna uji, dan bahwa proses verifikasi yang panjang datang saat aplikasi dialihkan ke produksi. [Panduan client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) kami menambahkan bahwa untuk pemakaian pribadi, di bawah 100 pengguna, verifikasi biasanya tidak diperlukan: Anda cukup menerima peringatan "unverified app" saat masuk.

**Saya memakai Google Workspace. Bisakah melewati pengguna uji?** Jika semua orang yang masuk adalah anggota organisasi Anda, Anda dapat mengatur audiens ke **Internal** saat mengonfigurasi layar persetujuan; aplikasi Internal tidak memerlukan pengguna uji dan tidak memiliki status Testing.

**Apakah halaman peringatan akan bertuliskan "rclone"?** Halaman itu menampilkan **App name** yang Anda ketik di layar persetujuan, jadi jika Anda menamai aplikasi `rclone`, tautannya bertuliskan **Go to rclone (unsafe)**.

## Masih buntu?

Aktifkan logging: **Settings** > **Embedded Rclone** > **Enable rclone Logging**, atur **Log level** ke DEBUG, klik **Restart Embedded Rclone**, masuk lagi, lalu klik **Open log folder**. Hapus client secret dan token dari file tersebut dan unggah ke [forum RcloneView](https://forum.rcloneview.com).

## Apa yang gratis dan apa yang perlu PLUS

- New Remote, Edit Remote, **Show advanced options**, dan pemberitahuan client ID bersama: Gratis
- Job Copy manual, Dry Run, dan Job History: Gratis
- Email Notifications dengan server SMTP Anda sendiri: Gratis
- Job Scheduling: PLUS
- RcloneView Email Relay: PLUS

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah proses masuk berfungsi, siapkan pencadangan nyata pertama untuk Drive Anda: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) menunjukkan empat langkah job, dari sumber hingga jadwal.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [forum rclone: utas Error 403 access_denied](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)

---

**Panduan Terkait:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Google Drive "Token has been expired or revoked" — Mengapa Token Mati Setelah 7 Hari dan Solusinya](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)
- [Google Drive Lambat atau 403 dengan rclone? Kemungkinan Penyebabnya Client ID Anda](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [Google Drive "User rate limit exceeded" Setelah 750 GB: Penjelasan Batas Unggah Harian](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
