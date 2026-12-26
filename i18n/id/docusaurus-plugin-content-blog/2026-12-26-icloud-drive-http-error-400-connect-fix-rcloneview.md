---
slug: icloud-drive-http-error-400-connect-fix-rcloneview
title: "iCloud Drive \"HTTP error 400\" Saat Menghubungkan rclone — Apa yang Bisa Dicoba"
authors:
  - kai
description: "iCloud Drive \"HTTP error 400\" atau \"Invalid Session Token\" di rclone dan RcloneView: periksa versi rclone, masuk lagi, dan lihat cara yang dilaporkan berhasil oleh pengguna."
keywords:
  - 'iCloud Drive "HTTP error 400" saat menghubungkan rclone'
  - 'rclone iCloud Invalid Session Token'
  - 'rclone iclouddrive 400 Bad Request'
  - 'error rclone config reconnect icloud'
  - 'rclone authSRPInit HTTP error 400'
  - 'iCloud Drive rclone Mac'
  - 'solusi sementara user-agent rclone iCloud'
  - 'rclone iCloud tidak ada permintaan 2FA'
  - 'pengaturan iCloud Drive RcloneView'
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - macos
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud Drive "HTTP error 400" Saat Menghubungkan rclone — Apa yang Bisa Dicoba

:::tip[Jawaban singkat]

- Jika pesannya menyebut `Invalid Session Token`, periksa versi rclone Anda. rclone mengganti proses masuk iCloud di v1.74.0, dan laporan tentang pesan ini berasal dari versi yang lebih lama. Perbarui, lalu buat ulang remote.
- Jika Anda memakai v1.74 atau lebih baru dan masih mendapat 400, coba lagi dengan remote yang bersih. Belum ada perbaikan yang terkonfirmasi untuk kasus itu, jadi ada juga jalur di Mac yang menghindari proses masuk.
- Hingga lima langkah di tab Terminal RcloneView, dengan iPhone atau perangkat tepercaya lain di dekat Anda. Semua langkah gratis.

:::

Anda mengetik Apple ID dan kata sandi ke `rclone config` di Mac, dan alih-alih meminta kode 2FA, rclone berhenti dengan `HTTP error 400 (400 Bad Request)`. Atau remote berfungsi selama sebulan dan sekarang menolak terhubung kembali. Kata sandi Anda mungkin tidak bermasalah: beberapa orang yang mengalami ini masih bisa masuk ke iCloud.com.

<!-- truncate -->

:::caution[iCloud Drive adalah backend rclone eksperimental]
rclone mencantumkannya di Tier 4, "Experimental" ([tingkat dukungan rclone](https://rclone.org/tiers/), per Desember 2026). Backend ini bisa rusak atau berubah setiap kali Apple mengubah proses masuknya. Perbaikan di bawah ini adalah yang didokumentasikan di log perubahan dan yang dilaporkan pengguna, bukan jaminan.
:::

## Arti "HTTP error 400"

Server masuk Apple menolak permintaan rclone sebelum proses login selesai. Karena itu, permintaan 2FA sering kali tidak muncul. Error ini tampil saat Anda membuat remote dengan `rclone config`, atau saat Anda menjalankan `rclone config reconnect` setelah sesi lama berakhir. Ada dua versi pesan yang beredar:

```
HTTP error 400 (400 Bad Request) returned body: "{\"success\":false,\"error\":\"Invalid Session Token\"}"
```

Yang ini memenuhi [utas berisi 60 posting di forum rclone](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019), dari Juli 2025 sampai Februari 2026, di macOS, Linux, dan Windows. Nomor versi yang diposting di sana adalah v1.70 sampai v1.72.

```
authSRPInit: HTTP error 400
"serviceErrors": [{"code": "-900007"}]
```

Yang ini, disingkat di sini, berasal dari kode proses masuk yang lebih baru. Seorang pengguna [melaporkannya pada Desember 2026](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580) dengan rclone v1.76.0 di Mac dengan Apple silicon.

## Penyebab dan perbaikan

| Penyebab | Cara memeriksa | Perbaikan |
|---|---|---|
| rclone lebih lama dari v1.74.0 dan memakai proses masuk lama | Pesannya menyebut `Invalid Session Token`; `rclone version` menampilkan v1.73 atau lebih rendah | Perbarui rclone (Langkah 1 dan 2) |
| Sesi yang tersimpan telah berakhir | Remote berumur sekitar sebulan; token kepercayaan berlaku 30 hari | Hubungkan kembali (Langkah 3) |
| Data masuk lama tertinggal di remote | Menghubungkan kembali menghasilkan error yang sama | Buat ulang remote (Langkah 4) |
| Apple menolak permintaan pertama dari proses masuk baru | `authSRPInit` dan `-900007` di v1.74 atau lebih baru | Tunggu dan coba lagi, atau lewati proses masuk (Langkah 4 dan 5) |
| Kata sandi khusus aplikasi | Anda membuat kata sandi itu untuk satu aplikasi di halaman akun Apple | Gunakan kata sandi Apple ID biasa Anda. [Dokumentasi rclone](https://rclone.org/iclouddrive/) menyatakan kata sandi khusus aplikasi tidak diterima |

## Perbaiki langkah demi langkah

### Langkah 1 — Periksa rclone mana yang berjalan

1. Lihat footer jendela RcloneView. Di sana tampil rclone yang terhubung, misalnya `rclone v1.76.0`.
2. Klik tab **Terminal** di bagian bawah dan jalankan:

```
rclone version
```

Sekarang Anda akan melihat v1.74.0 atau lebih tinggi di kedua tempat. iCloud Drive sudah ada sejak v1.69, tetapi [log perubahan rclone](https://rclone.org/changelog/) mencantumkan "Replace plaintext signin with SRP authentication" di v1.74.0 (Mei 2026). Rilis berikutnya memperbaiki lebih banyak hal: persetujuan dengan Advanced Data Protection di v1.74.3, dan kode 2FA valid yang gagal dengan 409 di v1.75.0.

Jika nomornya berbeda, atau Anda mendapat 400 di aplikasi terminal lain, Mac memiliki rclone kedua yang mungkin lebih lama.

### Langkah 2 — Perbarui rclone jika versinya lama

1. Perbarui RcloneView itu sendiri: tab **Help** → **Check for Updates**. Build saat ini menyertakan rclone v1.76.0.
2. Untuk memperbarui rclone saja, buka **Settings** → **Rclone Connections** dan klik **Self Update** pada koneksi bawaan, lalu **Install Stable**. [Panduan koneksi](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager) menampilkan layarnya. Di Linux, rclone bawaan tidak bisa diganti dengan cara ini, jadi unduh paket RcloneView yang baru.
3. Jalankan `rclone version` lagi.

Sekarang Anda akan melihat nomor yang baru. Jika Anda sudah memakai v1.74 atau lebih baru, lanjutkan ke Langkah 3.

### Langkah 3 — Jalur A: hubungkan kembali remote yang ada

Baru pertama kali membuat remote? Lanjut ke Langkah 4.

1. Di iPhone, buka Pengaturan > Akun Apple > iCloud dan aktifkan **Access iCloud Data on the Web** (akses data iCloud di web). rclone membutuhkannya.
2. Di Terminal, jalankan `rclone listremotes` untuk mendapatkan nama remote yang tepat.
3. Jalankan ini dengan nama Anda dan titik dua di akhir:

```
rclone config reconnect icloud:
```

4. Masukkan kode di `config_2fa>`. Tidak ada perangkat Apple di dekat Anda? Ketik `sms` untuk menerimanya sebagai pesan teks.

Sekarang perintah akan selesai tanpa error. Beberapa pengguna menyebut adanya pop-up 2FA kedua di ponsel; bagi mereka, kode pertamalah yang berhasil.

### Langkah 4 — Jalur B: buat ulang remote

Dokumentasi rclone menyarankan untuk menghapus data masuk lama, atau menghapus dan membuat ulang remote, jika masih ada sisa status yang usang.

1. Di tab **Remote**, buka **Remote Manager** dan hapus remote iCloud. Ini menghapus koneksinya, bukan file Anda.
2. Jika Anda memulai dari **New Remote** → **iCloud Drive** di Mac, RcloneView 1.7.7 meminta Anda memakai baris perintah:

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="RcloneView di macOS dengan dialog Add iCloud Drive, yang menyatakan iclouddrive hanya bisa ditambahkan melalui antarmuka baris perintah dan menyediakan tombol Use CLI instead dan Cancel" class="img-large img-center" />

3. Di tab **Terminal**, jalankan `rclone config` dan ketik `n`.
4. Masukkan nama yang sama seperti sebelumnya agar job yang tersimpan tetap cocok. Di `Storage>`, ketik `iclouddrive`.
5. Biarkan `drive` di `service>`. Masukkan Apple ID Anda, jawab `y` untuk mengetik kata sandi Anda sendiri, lalu masukkan kata sandi biasa Anda.
6. Jawab `n` untuk konfigurasi lanjutan, masukkan kode 2FA, dan konfirmasi dengan `y`. Ketik `q` untuk keluar dari pengaturan.

Sekarang remote akan terlihat di **Remote Manager**. [Panduan iCloud Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) mencantumkan setiap prompt.

Masih `-900007`? Biarkan sejenak lalu jalankan lagi. Bagi pengguna dalam laporan bulan Desember, dua percobaan di Mac yang sama gagal di dua titik berbeda, jadi satu kegagalan tidak memberi banyak petunjuk.

### Langkah 5 — Jalur C: lewati proses masuk di Mac

Mac Anda sudah memiliki iCloud Drive di Finder. Jika tujuan Anda adalah memindahkan file ke cloud lain atau ke NAS, Anda bisa melewati backend rclone:

1. Di Finder, buka **iCloud Drive** dan salin folder yang Anda perlukan ke folder biasa, misalnya `~/icloud-export`. Pastikan Mac memiliki cukup ruang.
2. Tunggu sampai Finder selesai menyalin.
3. Di RcloneView, buka folder lokal itu di satu panel dan tujuannya di panel lain.
4. Di tab **Home**, klik **Copy**, jalankan **Dry run**, lalu **Run**.

Sekarang Anda akan melihat file berdatangan di tab **Transfer**. Jika folder lokal tampak kosong, macOS memblokir akses: lihat [Folder lokal tidak terlihat di Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac).

## Solusi sementara yang tidak lagi membantu

- **`--user-agent` dengan string acak.** Pengguna mengonfirmasinya pada September 2025. Pada November 2025, orang yang mempostingnya menulis bahwa Apple tampaknya kini memblokirnya, dan balasan setelahnya sependapat.
- **Membangun rclone dari kode sumber.** Ini membantu sebagian orang dan tidak bagi yang lain, dan ditujukan untuk versi sebelum proses masuk yang baru.
- **Skrip yang menyalin cookie dari browser Anda.** Pengguna melaporkan keberhasilan sampai Februari 2026. Skrip seperti ini menyerahkan sesi iCloud aktif Anda ke skrip pihak ketiga, jadi coba rclone terbaru sebelum mempertimbangkannya.

## Pastikan sudah diperbaiki

1. Di Terminal, jalankan `rclone lsd icloud:`. Perintah ini akan menampilkan folder tingkat atas iCloud Drive Anda.
2. Buka remote di panel Explorer dan masuk ke dua atau tiga folder.
3. Jalankan job yang tadinya gagal. **Job History** akan menampilkan **Completed**.

Jika daftarnya justru gagal dengan `Missing PCS cookies`, 400 sudah teratasi dan Anda menghadapi masalah lain: [perbaiki error cookie PCS](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview).

<RvCta title="Uji proses masuk iCloud dalam satu jendela" subtitle="RcloneView menampilkan versi rclone di footer dan menjalankan rclone config di Terminal miliknya, sehingga Anda bisa memeriksa, menghubungkan kembali, dan menelusuri iCloud Drive di satu tempat." bullets={["Terminal bawaan untuk rclone config", "Versi rclone ditampilkan di footer", "Notifikasi email melalui relay kami (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah untuk lain kali

- **Rencanakan masuk setiap bulan.** Token kepercayaan berlaku selama 30 hari ([dokumentasi rclone](https://rclone.org/iclouddrive/), per Desember 2026). Catat `rclone config reconnect icloud:` di kalender Anda sebelum masa berlakunya habis.
- **Dapatkan pemberitahuan saat proses gagal.** Jika Anda menyalin iCloud Drive setiap malam dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari), sesi yang kedaluwarsa akan menghentikan pencadangan. Notifikasi email melalui server SMTP Anda sendiri gratis; RcloneView Email Relay (PLUS) tidak memerlukan server.

## Masih bermasalah?

1. Buka **Settings** → **Embedded Rclone** dan aktifkan **Enable rclone Logging**.
2. Atur **Log level** ke DEBUG dan klik **Restart Embedded Rclone**.
3. Buka lagi remote iCloud agar error tercatat. Untuk kegagalan saat pengaturan, jalankan `rclone config -vv` di Terminal dan salin baris-baris terakhirnya.
4. Klik **Open log folder**. Hapus Apple ID, cookie, dan token Anda dari teks tersebut, lalu posting di [forum RcloneView](https://forum.rcloneview.com) beserta versi rclone Anda.

## FAQ

**Apakah Apple memblokir akun saya?** Laporan yang ada tidak mengarah ke sana. Pengguna yang memeriksanya bisa masuk ke iCloud.com saat rclone ditolak.

**Saya mendapat HTTP error 302 dengan `iCloud.com.cn`. Apakah itu sama?** Tidak. Respons itu berkaitan dengan akun di Tiongkok daratan. Pada Oktober 2025, seorang sukarelawan forum mengonfirmasi bahwa rclone tidak mendukungnya.

## Apa yang gratis dan apa yang memerlukan PLUS

- Tab Terminal, Remote Manager, dan pembaruan rclone: Gratis.
- Job Copy, Dry Run, dan Job History: Gratis.
- Notifikasi email dengan server SMTP Anda sendiri: Gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah `rclone lsd icloud:` menampilkan folder Anda, buat salinan kedua selagi sesinya masih baru: [Migrasi iCloud Drive ke Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [log perubahan rclone](https://rclone.org/changelog/) · [forum rclone: iCloud HTTP error 400](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019) · [forum rclone: gagal masuk di v1.76.0](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)

---

**Panduan terkait:**

- [iCloud Drive (hubungkan dengan CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Menggunakan Terminal di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud "Missing PCS cookies from the request" (HTTP 423) — Perbaikan](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)
- [Migrasi iCloud Drive ke Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)

<CloudSupportGrid />
