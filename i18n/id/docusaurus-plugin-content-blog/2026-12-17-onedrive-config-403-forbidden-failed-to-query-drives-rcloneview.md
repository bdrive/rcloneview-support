---
slug: onedrive-config-403-forbidden-failed-to-query-drives-rcloneview
title: "OneDrive \"403 Forbidden\" / \"Failed to query available drives\" saat menambahkan akun — Tambahkan ID Drive yang Hilang"
authors:
  - jay
description: "Atasi OneDrive \"403 Forbidden\" / \"Failed to query available drives\" saat menambahkan akun pribadi di RcloneView atau rclone: tambahkan drive_id dan drive_type."
keywords:
  - 'OneDrive "403 Forbidden" / "Failed to query available drives" saat menambahkan akun'
  - rclone onedrive Failed to query available drives 403
  - rclone config onedrive 403 Forbidden akun pribadi
  - OneDrive me/drives accessDenied rclone
  - rclone onedrive drive_id drive_type personal
  - mencari ID drive OneDrive dengan Graph Explorer
  - OneDrive Database Is Read Only serviceReadOnly rclone
  - error menambahkan remote OneDrive di RcloneView
  - memperbarui rclone bawaan RcloneView
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - rclone
  - microsoft-365
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "403 Forbidden" / "Failed to query available drives" saat menambahkan akun — Tambahkan ID Drive yang Hilang

:::tip[Jawaban singkat]

- Proses masuk berhasil; langkah sesudahnya yang gagal. rclone meminta daftar drive Anda ke Microsoft, Microsoft menjawab 403 untuk sebagian akun pribadi, dan remote tertinggal tanpa `drive_id`.
- Solusi: cari ID drive Anda sekali di Microsoft Graph Explorer lalu tambahkan dua baris (`drive_id`, `drive_type = personal`) ke remote. Sekitar 10 menit, tanpa pertanyaan rclone. Memperbarui rclone bawaan adalah opsi kedua yang bisa dicoba.
- Menambahkan dan mengedit remote, menjelajah, serta job Copy manual gratis. Menjadwalkan pencadangan sesudahnya memerlukan Job Scheduling (PLUS).

:::

Anda memakai OneDrive untuk file pribadi dan akun kantor untuk hal lainnya, dan Anda ingin keduanya dalam satu jendela agar bisa memindahkan file di antara keduanya tanpa mengunduh. Anda menambahkan OneDrive pribadi, halaman masuk Microsoft menyatakan selesai, lalu penyiapan remote berhenti dengan `Failed to query available drives: HTTP error 403 (403 Forbidden)`. File Anda aman dan kata sandi Anda benar. Satu panggilan API ditolak, dan Anda bisa mengatasinya.

<!-- truncate -->

## Arti "Failed to query available drives"

Saat Anda menambahkan remote OneDrive, rclone menjalankan dua tahap. Pertama, ia membuka proses masuk OAuth Microsoft di browser dan menyimpan token yang diterima. Lalu ia memanggil Microsoft Graph untuk mendaftar drive yang dapat diakses akun Anda (`/me/drives`), agar bisa menyimpan `drive_id` dan `drive_type` yang tepat ke remote. Error 403 berasal dari panggilan kedua ini.

Pada Agustus 2026 beberapa pengguna di forum rclone [melaporkan error ini](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) saat membuat remote OneDrive **personal**, sementara remote OneDrive for Business tetap berfungsi. Pengguna lain [melaporkan 403 yang sama](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) dengan isi `"message":"Database Is Read Only"` dan `"code":"serviceReadOnly"`, dan mendapati bahwa `/me/drives` gagal sedangkan `/me/drive` (drive milik Anda sendiri) berfungsi di Graph Explorer. Pengelola rclone menulis bahwa tampaknya Microsoft telah mengubah sesuatu. Perubahan pada penyiapan OneDrive di rclone digabungkan dalam utas itu.

Seorang pengguna di utas yang sama melaporkan bahwa penyiapan yang gagal tetap meninggalkan remote dengan token yang valid, dan menambahkan `drive_id` serta `drive_type = personal` secara manual membuatnya berfungsi. Itulah solusi di bawah ini.

Pesan lengkapnya biasanya seperti ini:

```
Failed to query available drives: HTTP error 403 (403 Forbidden) returned body: "{"error":{"code":"accessDenied","message":"Access denied", ...}}"
```

## Penyebab dan solusi

| Penyebab | Cara memeriksa | Solusi |
|---|---|---|
| Microsoft menolak daftar drive (`/me/drives`) untuk akun pribadi Anda | Error muncul tepat setelah masuk di browser berhasil; akun terbuka normal di onedrive.com | Tambahkan `drive_id` dan `drive_type` ke remote (Langkah 2–4) |
| Penolakan yang sama, dilaporkan sebagai `Database Is Read Only` / `serviceReadOnly` | Isi 403 memuat `serviceReadOnly` | Solusi yang sama: ID drive dari `/me/drive` berfungsi |
| Penyiapan berhenti sebelum menyimpan apa pun | Di Remote Manager tidak ada kartu dengan nama remote yang Anda ketik | Perbarui rclone bawaan dan tambahkan remote lagi (Langkah 5) |
| Anda berharap client ID sendiri akan membantu | Anda mengisi `client_id` di **Show advanced options** dan tetap mendapat 403 | Seorang pengguna forum melaporkan 403 yang sama dengan client ID sendiri. Gunakan solusi ID drive |

## Perbaiki langkah demi langkah

### Langkah 1 — Tambahkan remote dan pastikan di mana gagalnya

1. Di RcloneView, buka tab **Remote**, klik **+ New Remote**, lalu pilih **Microsoft OneDrive** (lihat [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)).
2. Isi **Remote name**, misalnya `Personal OneDrive`. Biarkan kolom lanjutan kosong.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formulir Add Microsoft OneDrive dengan kolom nama remote, Launch CLI Terminal, Show advanced options, serta tombol Cancel dan Add Remote" class="img-large img-center" />

3. Klik **Add Remote** dan masuk dengan akun Microsoft Anda di browser.

Sekarang Anda seharusnya melihat pesan 403 setelah browser menyatakan proses masuk selesai. Jika browser sendiri yang menampilkan error, artikel ini bukan solusinya; lihat FAQ.

### Langkah 2 — Periksa apakah remote tersimpan

1. Buka tab **Remote** dan klik **Remote Manager**.
2. Cari kartu dengan nama yang Anda ketik.
3. Pemeriksaan opsional di tab **Terminal** di bagian bawah jendela:

```
rclone listremotes
rclone config show "Personal OneDrive"
```

Sekarang Anda seharusnya melihat remote dengan `type = onedrive` dan baris `token`, tetapi tanpa `drive_id`. Jika remote tidak ada, lanjutkan ke Langkah 5.

### Langkah 3 — Cari ID drive Anda di Graph Explorer

1. Buka Microsoft [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) dan masuk dengan akun Microsoft pribadi yang sama.
2. Atur permintaan ke `GET` dan URL ke:

```
https://graph.microsoft.com/v1.0/me/drive
```

3. Klik **Run query**. Jika Graph Explorer meminta izin membaca file Anda, setujui dan jalankan lagi.
4. Salin nilai `id` dan catat nilai `driveType` dari respons. Per Desember 2026, referensi [Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0) dari Microsoft mendokumentasikan `/me/drive` sebagai panggilan yang mengembalikan OneDrive milik pengguna yang masuk.

Sekarang Anda seharusnya memiliki sesuatu seperti `"id": "a1b2c3d4e5f6a7b8"` dan `"driveType": "personal"`.

### Langkah 4 — Tambahkan drive_id dan drive_type ke remote

`drive_id` dan `drive_type` adalah opsi OneDrive milik rclone ([dokumentasi rclone](https://rclone.org/onedrive/): `drive_type` bernilai `personal`, `business`, atau `documentLibrary`). Pengguna forum menambahkannya langsung ke `rclone.conf`.

1. Di **Remote Manager**, buka menu dengan tooltip "Back up or restore remotes" dan pilih **Where are my remotes saved?**. Menu ini menampilkan path `rclone.conf` dan memungkinkan Anda menyalinnya.
2. Tutup RcloneView, agar tidak ada yang menulis ke file saat Anda mengeditnya.
3. Buka `rclone.conf` di editor teks (TextEdit dalam mode teks biasa, Notepad, atau editor kode apa pun) dan temukan bagian remote Anda. Tambahkan dua baris di bawahnya:

```
[Personal OneDrive]
type = onedrive
token = {...leave as it is...}
drive_id = a1b2c3d4e5f6a7b8
drive_type = personal
```

4. Simpan file dan jalankan RcloneView lagi.

Sekarang Anda seharusnya melihat remote terbuka di panel Explorer dengan folder OneDrive Anda, dan bilah path (breadcrumb) menampilkan ruang kosong drive.

### Langkah 5 — Jalur B: perbarui rclone bawaan dan tambahkan remote lagi

Gunakan ini jika tidak ada remote yang tersimpan, atau jika Anda lebih suka tidak mengedit file.

1. Periksa versi rclone di footer bagian bawah jendela.
2. Di tab **Settings**, klik **Rclone Connections** lalu klik **Self Update** di samping **Embedded Rclone** (lihat [Mengelola Rclone Connections di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)). Dialog **Update Embedded Rclone** menampilkan **Latest stable version** dan **Latest beta version**. Klik **Install Stable \{version\}**.
3. Ulangi Langkah 1.

Sekarang penyiapan selesai dengan normal, atau Anda mendapat 403 yang sama. rclone yang lebih baru belum tentu mengubah hasil untuk akun Anda, jadi anggap ini sebagai satu opsi untuk dicoba, bukan solusi yang dijamin. Jika masih mendapat 403, gunakan Langkah 3 dan 4. Di Linux, RcloneView tidak dapat memperbarui rclone bawaan, hanya biner rclone milik Anda sendiri.

## Pastikan sudah teratasi

1. Jelajahi beberapa folder di remote OneDrive, termasuk satu folder dengan banyak file.
2. Buka remote kantor Anda di panel kedua. Di tab **Home**, klik **Copy**, pilih folder uji di akun kantor sebagai sumber dan folder di OneDrive pribadi sebagai tujuan, lalu jalankan **Dry run**. Pratinjau mencantumkan apa yang akan disalin; klik **Run**.
3. Pantau tab **Transfer**. Setelah job selesai, kolom **Completed at** menunjukkan kapan job berakhir.

<RvCta title="Perbaiki remote sekali, lalu salin antar akun" subtitle="RcloneView menampilkan OneDrive pribadi dan kantor berdampingan serta menyalin di antara keduanya tanpa mengunduh ke PC Anda terlebih dahulu." bullets={["rclone.conf yang sama dengan rclone CLI", "Pratinjau Dry run sebelum setiap salinan", "Jalankan tiap malam dengan Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah terulang

- **Simpan salinan remote yang berfungsi.** Ekspor dengan **Export remotes to a file…**, bagian dari Remote Import & Export (PLUS — termasuk dalam uji coba gratis 14 hari; fitur ini juga punya uji coba 7 hari sendiri). Aktifkan **Leave out passwords and tokens** hanya jika Anda berencana membagikan file tersebut. Jika nanti Anda menambahkan remote di PC lain, impor file itu alih-alih menjalankan penyiapan lagi.
- **Pratinjau sebelum menyalin.** Dry run gratis; gunakan setiap kali Anda mengubah sumber atau tujuan job.
- **Jadwalkan.** Job Scheduling (PLUS) menjalankan salinan setiap hari dari langkah **Scheduling** di dialog job. Lihat [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

## Masih belum berhasil?

Kumpulkan log: **Settings** > **Embedded Rclone** > aktifkan **Enable rclone Logging**, atur **Log level** ke `DEBUG`, klik **Restart Embedded Rclone**, tambahkan remote lagi, lalu gunakan **Open log folder** untuk menemukan filenya. Hapus token dan ID sebelum Anda mengunggahnya ke [forum RcloneView](https://forum.rcloneview.com).

## FAQ

**Apakah ini juga masalah OneDrive for Business?** Penguji di forum dapat membuat remote Business sementara remote pribadi gagal. Akun Business punya error tersendiri; lihat artikel "Need admin approval" di Panduan Terkait.

**Apakah mengedit rclone.conf memengaruhi file saya?** Tidak. File itu hanya menyimpan koneksi. Konten OneDrive Anda tidak tersentuh.

**Browser menampilkan error dan tidak pernah menyatakan proses masuk selesai.** Berarti langkah token yang gagal, bukan kueri drive. Periksa akun, lalu [panduan invalid_grant](https://rcloneview.com/support/blog/onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview).

## Apa yang gratis dan apa yang memerlukan PLUS

- New Remote, Remote Manager, **Where are my remotes saved?**, dan Terminal: gratis.
- Job Copy dan Sync yang dijalankan manual, Dry run, Job History: gratis.
- Job Scheduling: PLUS.
- Remote Import & Export: PLUS (uji coba 7 hari di FREE).
- Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah kedua akun terhubung, pindahkan file di antara keduanya: [Keluar dari pekerjaan? Salin file OneDrive kantor ke OneDrive pribadi](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview) memandu job tersebut.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Forum rclone: OneDrive config 403 Forbidden](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) · [Forum rclone: OneDrive wizard fails to fetch me/drives](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) · [Dokumentasi OneDrive rclone](https://rclone.org/onedrive/) · [Microsoft Graph: Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0)

---

**Panduan Terkait:**

- [Menambahkan dan Mengelola Penyimpanan Remote di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Keluar dari pekerjaan? Salin file OneDrive kantor ke OneDrive pribadi](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- ["Need admin approval" saat menghubungkan OneDrive for Business — Atasi dengan Persetujuan Admin atau Aplikasi Sendiri](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [Pindahkan Remote rclone ke PC Baru: Impor / Ekspor Remote](https://rcloneview.com/support/blog/move-rclone-remotes-to-a-new-pc-import-export-rcloneview)

<CloudSupportGrid />
