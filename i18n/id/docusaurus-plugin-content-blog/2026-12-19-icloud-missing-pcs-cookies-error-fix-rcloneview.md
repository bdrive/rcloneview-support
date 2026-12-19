---
slug: icloud-missing-pcs-cookies-error-fix-rcloneview
title: "iCloud \"Missing PCS cookies from the request\" (HTTP 423) — Solusi untuk rclone dan RcloneView"
authors:
  - casey
description: "Atasi iCloud \"Missing PCS cookies from the request\" (HTTP 423) di rclone dan RcloneView: akses web, persetujuan Perlindungan Data Tingkat Lanjut, dan sambung ulang yang bersih."
keywords:
  - 'iCloud "Missing PCS cookies from the request" (HTTP 423) solusi'
  - '"Missing PCS cookies from the request" rclone'
  - rclone iCloud error HTTP 423 Locked
  - rclone iclouddrive error requestPCS
  - iCloud Perlindungan Data Tingkat Lanjut rclone
  - Access iCloud Data on the Web rclone
  - rclone config reconnect iCloud
  - remote iCloud Drive tidak berfungsi di RcloneView
  - rclone iCloud reset trust_token cookies
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud "Missing PCS cookies from the request" (HTTP 423) — Solusi untuk rclone dan RcloneView

:::tip[Jawaban singkat]

- Apple menolak memberikan kunci tambahan yang dibutuhkan rclone untuk membaca iCloud Drive. Aktifkan **Access iCloud Data on the Web**, setujui permintaan di iPhone, lalu jalankan `rclone config reconnect` pada remote tersebut. Jika masih gagal, hapus remote dan buat ulang.
- Paling banyak lima langkah di tab **Terminal** RcloneView, dengan iPhone di dekat Anda. Perubahan pengaturan Apple bisa butuh beberapa jam untuk berlaku.
- Semua langkah di sini gratis. Eksekusi terjadwal (PLUS) dan RcloneView Email Relay (PLUS) termasuk dalam uji coba gratis 14 hari.

:::

Anda sudah menyelesaikan `rclone config` untuk iCloud Drive, kode 2FA diterima, dan remote muncul di RcloneView. Lalu daftar pertama gagal dengan `HTTP error 423 (423 Locked)` dan `"errorReason":"Missing PCS cookies from the request"`. Sebagian orang melihatnya meskipun yakin Perlindungan Data Tingkat Lanjut nonaktif. Berikut arti pesan tersebut dan cara mengatasinya.

<!-- truncate -->

## Arti "Missing PCS cookies from the request"

Login 2FA memberi rclone sebuah sesi. Membaca file iCloud Drive juga memerlukan cookie PCS dari Apple. Jika Anda mengaktifkan Perlindungan Data Tingkat Lanjut (ADP), rclone meminta cookie ini setelah 2FA, dan Apple mungkin meminta Anda menyetujuinya terlebih dahulu di perangkat tepercaya. Jika cookie tidak pernah datang, setiap permintaan dijawab dengan HTTP 423 "Locked". Dokumentasi rclone menyebutkan: error ini, atau error `requestPCS:`, berarti "the ADP approval flow did not complete successfully" ([rclone: pemecahan masalah iCloud Drive](https://rclone.org/iclouddrive/#troubleshooting), per Desember 2026).

Dari sisi Apple: dengan ADP aktif, akses ke data Anda melalui iCloud.com nonaktif secara default, dan Anda harus mengaktifkannya ([Apple: ikhtisar keamanan data iCloud](https://support.apple.com/en-us/102651), per Desember 2026).

Di RcloneView, error ini muncul saat Anda membuka remote iCloud Drive di panel Explorer, atau saat job yang membaca darinya berakhir dengan **Errored** di Job History. Di tab **Terminal**, `rclone lsd icloud:` menampilkan pesan lengkapnya.

Ingat bahwa iCloud Drive adalah backend eksperimental di rclone (Tier 4, [rclone support tiers](https://rclone.org/tiers/)). Backend ini bisa rusak atau berubah saat Apple mengubah layanannya, dan RcloneView tidak punya formulir untuknya: remote dibuat dengan `rclone config`.

## Penyebab dan solusi

| Penyebab | Cara memeriksa | Solusi |
|---|---|---|
| **Access iCloud Data on the Web** nonaktif | iPhone: Pengaturan > [nama Anda] (Akun Apple) > iCloud | Aktifkan (Langkah 2) |
| ADP aktif dan persetujuan di perangkat tepercaya terlewat | Error muncul tepat setelah penyiapan; tidak ada permintaan persetujuan yang diterima di iPhone atau Mac | Sambung ulang dan setujui permintaan (Langkah 3) |
| Remote menyimpan cookie atau token kepercayaan yang kedaluwarsa | Langkah 2 dan 3 sudah dilakukan tetapi error tetap ada | Hapus dan buat ulang remote (Langkah 4) |
| Apple belum menerapkan pengaturan yang diubah | Anda mengubah akses web atau ADP dalam sehari terakhir | Tunggu, lalu ulangi Langkah 3 atau 4 (Langkah 5) |
| Anda memakai rclone versi lama | `rclone version` di Terminal; rclone eksternal lama di **Rclone Connections** | Gunakan rclone bawaan, atau perbarui yang eksternal |

Saran tentang ADP berubah seiring waktu. Pada Januari 2025, pembuat rclone menjawab di forum bahwa ADP tidak didukung dan harus dinonaktifkan ([forum rclone](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)). Dokumentasi rclone saat ini menyebut ADP didukung dengan langkah persetujuan. Coba jalur persetujuan terlebih dahulu; menonaktifkan ADP adalah cadangan terakhir.

## Perbaiki langkah demi langkah

### Langkah 1 — Pastikan ini error PCS

1. Di RcloneView, klik tab **Terminal** di bagian bawah.
2. Jalankan `rclone listremotes` untuk melihat nama remote yang tepat.
3. Jalankan `rclone lsd icloud:` (gunakan nama remote Anda).

Sekarang Anda akan melihat folder iCloud Drive (tidak ada yang perlu diperbaiki) atau pesan `423 Locked` / `Missing PCS cookies from the request`. Error lain, seperti kata sandi salah, dibahas di [Memperbaiki Error Sinkronisasi iCloud Drive](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview). [Panduan Terminal](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview) menjelaskan tab itu sendiri.

### Langkah 2 — Aktifkan akses web ke data iCloud

1. Di iPhone, buka **Pengaturan** dan ketuk nama Anda.
2. Ketuk **iCloud**.
3. Aktifkan **Access iCloud Data on the Web**.

Sekarang Anda akan melihat sakelar dalam posisi aktif. Dengan ADP aktif, sakelar ini nonaktif secara default, jadi periksa walaupun Anda tidak pernah menyentuhnya.

### Langkah 3 — Jalur A: sambung ulang dan setujui di perangkat

1. Biarkan iPhone (atau perangkat Apple tepercaya lainnya) tidak terkunci di dekat Anda.
2. Di Terminal, jalankan:

```
rclone config reconnect icloud:
```

3. Masukkan kode 2FA saat rclone meminta `config_2fa`. Ketik `sms` jika Anda ingin kode lewat pesan teks.
4. Jika permintaan persetujuan muncul di iPhone atau Mac, setujui.
5. Jalankan `rclone lsd icloud:` lagi.

Sekarang Anda akan melihat folder tingkat atas iCloud Drive. Jika 423 tetap muncul, lanjutkan ke Langkah 4.

### Langkah 4 — Jalur B: buat ulang remote dengan login yang bersih

Dokumentasi rclone menyebut status autentikasi yang kedaluwarsa bisa bertahan setelah sambung ulang. Kosongkan kolom `cookies` dan `trust_token`, atau hapus dan buat ulang remote. Membuat ulang adalah cara yang lebih sederhana:

1. Di tab **Remote**, buka **Remote Manager** dan hapus remote iCloud. File Anda di iCloud tidak tersentuh.
2. Di Terminal, jalankan `rclone config` dan pilih `n` untuk remote baru.
3. Gunakan **nama yang sama** seperti sebelumnya (misalnya `icloud`), agar job yang tersimpan tetap menemukannya.
4. Di `Storage>`, ketik `iclouddrive`. Biarkan `service` pada nilai bawaan `drive`. Masukkan Apple ID dan kata sandi biasa Anda (rclone tidak menerima kata sandi khusus app).
5. Masukkan kode 2FA, setujui permintaan apa pun di perangkat Anda, lalu konfirmasi dengan `y`.

Sekarang Anda akan melihat remote itu lagi di **Remote Manager**, dan `rclone lsd icloud:` menampilkan folder Anda. [Panduan iCloud Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) menampilkan setiap pertanyaan `rclone config`.

Jika Anda mencoba **New Remote** untuk ini, RcloneView untuk macOS (1.7.7) menampilkan dialog di bawah. iCloud Drive diatur di Terminal sebagai gantinya.

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="Dialog Add iCloud Drive RcloneView untuk macOS di atas daftar penyedia New Remote, yang menyebut iclouddrive hanya dapat ditambahkan melalui antarmuka baris perintah, dengan tombol Use CLI instead dan Cancel" class="img-large img-center" />

### Langkah 5 — Jalur C: beri Apple waktu, atau nonaktifkan ADP

1. Jika Anda baru saja mengubah **Access iCloud Data on the Web** atau ADP, tunggu. Pembuat rclone menyebut perubahan itu "may not take effect immediately", kadang beberapa jam atau sehari, dan menyarankan mengosongkan konfigurasi lalu menyambung ulang sampai berhasil ([jawaban forum](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)).
2. Jika Jalur A dan Jalur B terus gagal dengan ADP aktif, Anda dapat menonaktifkan ADP di iPhone (Pengaturan > [nama Anda] > iCloud > **Advanced Data Protection**) dan mengulangi Langkah 4. ADP menambahkan enkripsi ujung-ke-ujung ke lebih banyak data iCloud Anda ([Apple](https://support.apple.com/en-us/102651)), jadi putuskan apakah Anda menerima kompromi itu sebelum mengubahnya.

Seorang pengguna di forum rclone melaporkan 423 yang sama dengan ADP sudah nonaktif dan akses web aktif ([utas](https://forum.rclone.org/t/missing-pcs-cookies-from-the-request-even-with-adp-disabled-prior-to-ever-using-rclone/52868)). Dalam kasus itu, yang tersisa untuk dicoba adalah Langkah 4 dan 5 (remote bersih, lalu waktu).

## Pastikan sudah teratasi

1. Di Terminal, `rclone lsd icloud:` menampilkan folder Anda tanpa 423.
2. Buka remote iCloud di panel Explorer dan buka dua atau tiga folder.
3. Jalankan job yang sebelumnya gagal. Buka **Job Manager**, klik ikon **History** di sampingnya, dan pastikan eksekusi baru menampilkan **Completed**.

<RvCta title="Sambungkan ulang iCloud Drive tanpa keluar dari aplikasi" subtitle="RcloneView menjalankan rclone config reconnect di Terminal-nya sendiri, dan Explorer serta Job History langsung menunjukkan apakah iCloud Drive merespons lagi." bullets={["Terminal bawaan menjalankan rclone yang disertakan", "Job History menandai eksekusi gagal sebagai Errored", "Job terjadwal dengan peringatan email (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah terulang

- **Biarkan akses web aktif.** Menonaktifkan **Access iCloud Data on the Web** nanti dapat membuat error kembali.
- **Bersiaplah login ulang setiap bulan.** Menurut [dokumentasi rclone](https://rclone.org/iclouddrive/), token kepercayaan iCloud berlaku 30 hari (per Desember 2026); setelah itu, jalankan `rclone config reconnect icloud:` lagi.
- **Pratinjau terlebih dahulu.** **Dry run** gratis pada job menampilkan file dari iCloud sebelum apa pun disalin, sehingga login yang rusak terlihat sebelum eksekusi sebenarnya.
- **Ketahui di hari yang sama.** Notifikasi email melalui server SMTP Anda sendiri gratis. RcloneView Email Relay (PLUS — termasuk dalam uji coba gratis 14 hari) mengirimnya tanpa server SMTP. Jika job berjalan malam hari dengan Job Scheduling (PLUS), email memberi tahu Anda bahwa remote iCloud perlu ditangani sebelum eksekusi berikutnya.

## Masih belum berhasil?

1. Buka Settings → **Embedded Rclone** dan aktifkan **Enable rclone Logging**.
2. Atur **Log level** ke DEBUG dan klik **Restart Embedded Rclone**.
3. Jalankan `rclone lsd icloud:` atau job yang gagal lagi.
4. Klik **Open log folder**, lalu kirim log (dengan Apple ID Anda dihapus) ke rcloneview@bdrive.com atau unggah di [forum RcloneView](https://forum.rcloneview.com).

## FAQ

**Apakah data iCloud saya berisiko saat saya menghapus remote?** Tidak. Menghapus remote di Remote Manager hanya menghapus pengaturan koneksi.

**Apakah ini juga berlaku untuk iCloud Photos?** Di RcloneView, iCloud Photos adalah remote Beta terpisah yang hanya-baca. Artikel ini membahas remote `iclouddrive` untuk iCloud Drive.

**Bisakah saya memakai kata sandi khusus app untuk menghindari ini?** Tidak. Dokumentasi rclone menyebut hanya kata sandi Apple ID biasa dengan 2FA yang berfungsi.

## Apa yang gratis dan apa yang memerlukan PLUS

- Tab Terminal, Remote Manager, dan sambung ulang remote: gratis.
- Dry Run, Job History, dan pencatatan log rclone: gratis.
- Notifikasi email dengan server SMTP Anda sendiri: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah iCloud Drive merespons lagi, lanjutkan tugas yang Anda mulai, misalnya menyalin file keluar dengan [Migrasi iCloud Drive ke Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [Apple: ikhtisar keamanan data iCloud](https://support.apple.com/en-us/102651) · [forum rclone: HTTP error 423 "Missing PCS cookies from the request"](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)

---

**Panduan Terkait:**

- [iCloud Drive (terhubung lewat CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Menggunakan Terminal di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [Migrasi iCloud Drive ke Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)
- [Notifikasi Job lewat Email SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Pratinjau Sinkronisasi dengan Dry Run Sebelum Transfer](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)

<CloudSupportGrid />
