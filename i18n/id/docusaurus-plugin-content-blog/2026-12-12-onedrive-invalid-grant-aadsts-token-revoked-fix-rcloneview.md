---
slug: onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview
title: "OneDrive \"invalid_grant\" (AADSTS50173 / token dicabut) — sambungkan ulang dan cegah terulang"
authors:
  - alex
description: "Perbaiki OneDrive \"invalid_grant\" AADSTS50173 di rclone dan RcloneView: mengapa Microsoft mencabut token, cara memasukkan ulang remote, dan cara mencegahnya terulang."
keywords:
  - 'OneDrive "invalid_grant" (AADSTS50173 / token dicabut) - sambungkan ulang dan cegah terulang'
  - AADSTS50173 rclone OneDrive
  - 'rclone OneDrive "invalid_grant: maybe token expired"'
  - OneDrive the provided grant has expired due to it being revoked
  - rclone config reconnect OneDrive
  - OneDrive refresh token dicabut setelah ganti kata sandi rclone
  - OneDrive token kedaluwarsa setelah 90 hari rclone
  - OneDrive for Business token terus dicabut
  - sambungkan ulang remote OneDrive di RcloneView
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - rclone
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "invalid_grant" (AADSTS50173 / token dicabut) — sambungkan ulang dan cegah terulang

:::tip[Jawaban singkat]

- Microsoft telah mencabut refresh token milik remote, paling sering karena kata sandi Anda berubah atau admin mencabut sesi Anda. Masukkan ulang remote OneDrive; rclone tidak bisa memperbarui token yang dicabut dengan sendirinya.
- Empat langkah: pastikan kesalahannya, temukan penyebabnya, masuk ulang dari **Edit Remote**, lalu jalankan job sekali lagi. Tanpa terminal.
- Masuk ulang, Job History, dan peringatan email melalui server SMTP sendiri gratis. Proses terjadwal (PLUS) dan RcloneView Email Relay (PLUS) termasuk dalam uji coba gratis 14 hari.

:::

Pencadangan malam OneDrive for Business Anda berjalan lancar selama berbulan-bulan. Lalu suatu pagi job gagal, remote tidak mau terbuka, dan log menampilkan `invalid_grant` dengan `AADSTS50173`. Anda memperbaikinya, dan dua minggu kemudian terjadi lagi. Berikut arti pesan Microsoft dan cara membuat perbaikannya bertahan.

<!-- truncate -->

## Arti "invalid_grant" (AADSTS50173)

rclone masuk ke OneDrive dengan OAuth. Microsoft menerbitkan access token berumur pendek dan refresh token berumur lebih panjang, dan rclone menukar refresh token dengan access token baru di latar belakang. `invalid_grant` adalah jawaban Microsoft ketika refresh token itu tidak lagi diterima. Pesan lengkapnya berbunyi:

```
AADSTS50173: The provided grant has expired due to it being revoked, a fresh auth token is needed. The user might have changed or reset their password.
```

Referensi kesalahan Microsoft mencantumkan teks ini untuk AADSTS50173 ([Microsoft Entra error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes), per Desember 2026). Halaman refresh token-nya menjelaskan kapan token dicabut: penggantian kata sandi oleh pengguna, pengaturan ulang kata sandi mandiri, pengaturan ulang kata sandi oleh admin, atau admin maupun pengguna mencabut semua refresh token ([Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens), per Desember 2026). rclone tidak bisa menghindarinya: remote harus masuk ulang di browser.

Di RcloneView, ini terlihat sebagai job dengan status **Errored** di Job History, pesan Microsoft di tab **Log**, dan remote yang tidak lagi menampilkan foldernya di Explorer. Di keluaran rclone sendiri, ini sering muncul sebagai `couldn't fetch token: invalid_grant: maybe token expired? - try refreshing with "rclone config reconnect remote:"`.

## Penyebab dan perbaikan

| Penyebab | Cara memeriksa | Perbaikan |
|---|---|---|
| Anda mengganti atau mengatur ulang kata sandi Microsoft | Kegagalan dimulai tepat setelah perubahan; pesan menyebut "changed or reset their password" | Masuk ulang (Langkah 3) setiap kali kata sandi diganti |
| Admin mencabut sesi Anda atau mengatur ulang kata sandi Anda | Tanyakan ke TI; di pusat admin Microsoft Entra ini adalah **Revoke sessions** pada pengguna Anda | Masuk ulang (Langkah 3); tanyakan ke TI apakah itu hanya sekali |
| Remote tidak dipakai selama 90 hari | Job History tidak menunjukkan proses yang berhasil selama sekitar tiga bulan | Masuk ulang (Langkah 3); pakai remote setidaknya sebulan sekali |
| Organisasi Anda baru mewajibkan MFA | Pesan menyebut `AADSTS50076` dan autentikasi multifaktor | Masuk ulang (Langkah 3) dan selesaikan MFA di browser |
| Pendaftaran aplikasi Anda sendiri tidak memiliki `offline_access` | Anda mengisi **client_id**; remote gagal sekitar satu jam setelah setiap login | Tambahkan `offline_access` ke izin API aplikasi, lalu masuk ulang |

Aturan 90 hari berasal dari [dokumentasi OneDrive rclone](https://rclone.org/onedrive/) ("If you don't use rclone for 90 days the refresh token will expire"), yang juga menjelaskan kasus MFA `AADSTS50076`. Daftar izin untuk aplikasi Anda sendiri, termasuk `offline_access`, ada di halaman yang sama. Microsoft menjelaskan mengapa ini penting: aplikasi harus meminta cakupan `offline_access` untuk menerima refresh token, dan access token saja berlaku sekitar satu jam ([Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc), per Desember 2026). Di forum rclone, seorang pengguna OneDrive universitas mengalami token dicabut hampir setiap hari; pembuat rclone menunjuk teks AADSTS50173 dan menyarankan untuk menanyakan kebijakan token ke pihak universitas ([utas forum](https://forum.rclone.org/t/onedrive-token-keeps-getting-revoked/15479)). Pengguna lain melaporkan pola gagal setiap satu jam dengan aplikasi yang didaftarkan sendiri ([utas forum](https://forum.rclone.org/t/onedrive-token-expires-in-an-hour-and-cannot-sync/52582)).

## Perbaiki langkah demi langkah

### Langkah 1 — Pastikan masalahnya token, bukan jaringan

1. Di **Job Manager**, klik ikon **History** di samping job yang gagal ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Periksa bahwa proses menampilkan **Errored**.
3. Buka tab **Log** di bagian bawah dan cari `invalid_grant` serta kode `AADSTS`.

Sekarang Anda seharusnya tahu kodenya: `AADSTS50173` (dicabut) atau `AADSTS50076` (MFA). Keduanya diperbaiki dengan masuk ulang. Jika yang muncul justru batas waktu habis atau kesalahan DNS, itu masalah jaringan, bukan masalah ini.

### Langkah 2 — Temukan penyebabnya sebelum memperbaiki

1. Ingat kembali: apakah Anda mengganti kata sandi Microsoft, atau TI mengatur ulangnya, tidak lama sebelum kegagalan pertama?
2. Jika Anda mengisi **client_id** sendiri, periksa apakah kegagalan mulai sekitar satu jam setelah setiap login. Jika ya, buka pendaftaran aplikasi Anda di Microsoft Entra, masuk ke **API permissions**, dan tambahkan `offline_access` (Microsoft Graph, didelegasikan).
3. Jika keduanya tidak berlaku dan masalah terus terjadi, tanyakan ke TI apakah ada kebijakan yang mencabut sesi akun Anda.

Sekarang Anda seharusnya tahu apakah masuk ulang sudah cukup, atau apakah pendaftaran aplikasi atau TI perlu mengubah sesuatu terlebih dahulu.

### Langkah 3 — Masukkan ulang remote

1. Di tab **Remote**, klik **Remote Manager**, lalu **Edit** pada kartu remote OneDrive. Anda juga bisa mengklik **gear icon** di panel Explorer yang menampilkan remote tersebut ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)).
2. Jika Anda memakai aplikasi sendiri, klik **Show advanced options** dan periksa bahwa **client_id** dan **client_secret** masih berisi nilai Anda.
3. Klik **Save**. Browser Anda membuka halaman masuk Microsoft.
4. Masuk dengan akun pemilik OneDrive ini, dengan kata sandi baru Anda, dan selesaikan MFA jika diminta.
5. Saat browser menampilkan halaman sukses rclone, tutup tab dan kembali ke RcloneView.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="Dialog Add Microsoft OneDrive RcloneView di macOS dengan opsi lanjutan terbuka: kolom client_id dengan petunjuk Leave blank normally, client_secret, token, auth_url, token_url, client_credentials bernilai false, region global, dan Hide advanced options" class="img-large img-center" />

Formulir OneDrive yang ditampilkan di atas saat menambahkan remote memiliki kolom lanjutan yang sama di **Edit Remote**. Dengan aplikasi default rclone, biarkan **client_id** kosong.

Sekarang Anda seharusnya melihat folder remote lagi di Explorer. Jika remote masih gagal, hapus di **Remote Manager** lalu tambahkan lagi dengan nama yang sama (**+ New Remote** → **Microsoft OneDrive** → **Add Remote**), agar job tersimpan yang memakai nama remote itu tetap berjalan.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formulir Add Microsoft OneDrive RcloneView di macOS dengan kolom Remote name berisi Work OneDrive, Launch CLI Terminal, Show advanced options, serta tombol Cancel dan Add Remote" class="img-large img-center" />

Lebih suka baris perintah? Tab **Terminal** menjalankan rclone secara langsung, jadi `rclone config reconnect WorkOneDrive:` (dengan nama remote Anda) melakukan hal yang sama ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

### Langkah 4 — Jalankan lagi job yang gagal

1. Di **Job Manager**, pilih job dan klik **Run**.
2. Pantau tab **Transfer** sampai selesai.

Sekarang Anda seharusnya melihat proses baru dengan status **Completed** di riwayat job. File yang sudah tersalin sebelum kegagalan dilewati, jadi proses ulang hanya memindahkan yang belum ada.

## Pastikan sudah teratasi

1. Jelajahi dua atau tiga folder remote di Explorer.
2. Periksa bahwa proses terbaru di Job History menampilkan **Completed**.
3. Jika Anda menambahkan `offline_access` di Langkah 2, tunggu lebih dari satu jam lalu jelajahi remote lagi. Remote seharusnya tetap termuat tanpa login baru.

<RvCta title="Sambungkan ulang OneDrive dari formulir" subtitle="RcloneView menjalankan ulang login Microsoft dari Edit Remote dan menampilkan proses yang gagal di Job History, sehingga token yang dicabut terdeteksi dan diperbaiki tanpa prompt rclone config." bullets={["Masuk ulang dari Edit Remote", "Proses Errored tercantum di Job History", "Peringatan email dengan SMTP sendiri"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah terulang lain kali

- **Jadikan penggantian kata sandi sebagai pengingat.** Setiap penggantian atau pengaturan ulang kata sandi mencabut token. Masukkan ulang remote pada hari yang sama.
- **Pakai remote setidaknya sebulan sekali.** Remote yang dibiarkan menganggur selama 90 hari kehilangan refresh token-nya. Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) menjalankan pencadangan setiap malam, yang juga membuat token tetap dipakai. Job terjadwal berjalan dari jendela utama RcloneView, jadi biarkan aplikasi tetap berjalan (bisa berada di system tray).
- **Dapatkan pemberitahuan saat proses gagal.** Di Settings → **Interfaces & Notifications** → **Email notifications**, aktifkan **Send email when job completes**, biarkan **Email Service Type** pada **Own SMTP Server** (gratis), dan tambahkan alamat Anda di **Notification recipients**. Tidak punya server SMTP? RcloneView Email Relay (PLUS) mengirim email tanpa server SMTP. Email untuk proses terjadwal memerlukan Job Scheduling.
- **Aplikasi sendiri? Pertahankan `offline_access`.** Tanpanya tidak ada refresh token, dan remote gagal setiap jam.

## Masih bermasalah?

Kumpulkan log dan minta bantuan:

1. Buka Settings → **Embedded Rclone** dan aktifkan **Enable rclone Logging**.
2. Atur **Log level** ke DEBUG.
3. Klik **Restart Embedded Rclone**.
4. Jalankan lagi job yang gagal.
5. Klik **Open log folder** untuk menemukan file, lalu kirim ke rcloneview@bdrive.com atau unggah ke [forum RcloneView](https://forum.rcloneview.com), setelah token dan kata sandi dihapus.

## FAQ

**Apakah menyalin rclone.conf ke komputer kedua menyebabkan ini?** Tidak dengan sendirinya. Microsoft menyatakan bahwa refresh token menggantikan dirinya sendiri setiap kali dipakai dan token lama tidak dicabut saat dipakai ([Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)). Pencabutan berasal dari peristiwa kata sandi dan admin yang tercantum di atas.

**Apakah saya akan kehilangan file atau pengaturan job?** Tidak. Masuk ulang hanya mengganti token. File Anda tetap di OneDrive dan job Anda tetap mengarah ke nama remote yang sama.

## Apa yang gratis dan apa yang perlu PLUS

- Edit Remote, Remote Manager, dan masuk ulang: gratis.
- Job History, tab Log, dan tab Terminal: gratis.
- Notifikasi email dengan server SMTP sendiri: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Siapkan peringatan email sekarang, agar token yang dicabut berikutnya sampai ke kotak masuk Anda pagi itu juga: [Notifikasi job melalui email SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Kode kesalahan autentikasi dan otorisasi Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Refresh token di platform identitas Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [Cakupan dan izin di platform identitas Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc) · [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)

---

**Panduan Terkait:**

- [Menambahkan dan mengelola penyimpanan remote di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Notifikasi job melalui email SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Memperbaiki kesalahan throttling 429 OneDrive](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)

<CloudSupportGrid />
