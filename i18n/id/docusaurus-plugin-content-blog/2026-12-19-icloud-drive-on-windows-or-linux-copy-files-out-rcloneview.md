---
slug: icloud-drive-on-windows-or-linux-copy-files-out-rcloneview
title: "Penyimpanan iCloud Penuh di Windows atau Linux? Salin File iCloud Drive ke Cloud Lain — OneDrive atau Google Drive"
authors:
  - morgan
description: "Penyimpanan iCloud penuh dan Anda memakai Windows atau Linux? Salin file iCloud Drive ke OneDrive atau Google Drive dengan RcloneView, periksa, lalu kosongkan iCloud."
keywords:
  - penyimpanan iCloud penuh di Windows atau Linux salin file iCloud Drive ke cloud lain
  - salin iCloud Drive ke OneDrive
  - salin iCloud Drive ke Google Drive
  - iCloud Drive di Linux
  - iCloud Drive di Windows tanpa iCloud untuk Windows
  - remote iclouddrive rclone
  - kosongkan penyimpanan iCloud tanpa membeli lagi
  - pindahkan file keluar dari iCloud Drive
  - pengaturan 2FA iCloud Drive rclone
tags:
  - RcloneView
  - cloud-migration
  - onedrive
  - google-drive
  - windows
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Penyimpanan iCloud Penuh di Windows atau Linux? Salin File iCloud Drive ke Cloud Lain — OneDrive atau Google Drive

:::tip[Jawaban singkat]

- Hubungkan iCloud Drive sekali dari tab **Terminal** RcloneView (kata sandi Apple ID + kode 2FA), tambahkan OneDrive atau Google Drive dengan login di browser, lalu jalankan job **Copy** dari iCloud Drive ke cloud baru.
- Tujuh langkah, sekitar 15 menit penyiapan ditambah waktu penyalinan. Siapkan iPhone di dekat Anda untuk kode 2FA; backend iCloud Drive rclone masih eksperimental.
- Menghubungkan cloud, Copy, Dry Run, Folder Compare, dan Job History gratis. Menjalankan ulang penyalinan secara otomatis setiap minggu memerlukan Job Scheduling (PLUS), termasuk dalam uji coba gratis 14 hari.

:::

iPhone Anda memberi tahu bahwa penyimpanan iCloud penuh. Anda sudah punya ruang di OneDrive atau Google Drive dan tidak ingin membeli paket iCloud yang lebih besar. Namun komputer Anda memakai Windows atau Linux, tanpa seret-dan-lepas antara iCloud Drive dan cloud lain. Panduan ini memindahkan file dari komputer tersebut dan memeriksanya sebelum Anda menghapus apa pun di iCloud.

<!-- truncate -->

## Sebelum mulai

- **Kata sandi Apple ID Anda dan iPhone, iPad, atau Mac yang masuk dengan akun itu.** rclone masuk dengan kata sandi Apple ID biasa ditambah kode 2FA. Kata sandi khusus app tidak diterima ([dokumentasi iCloud Drive rclone](https://rclone.org/iclouddrive/), per Desember 2026).
- **"Access iCloud Data on the Web" diaktifkan.** Di iPhone, buka Pengaturan > [nama Anda] (Akun Apple) > iCloud dan periksa **Access iCloud Data on the Web**. Jika Anda memakai Perlindungan Data Tingkat Lanjut, baca catatan di Langkah 2.
- **Akun OneDrive atau Google Drive dengan ruang kosong yang cukup** untuk data yang Anda pindahkan.
- **RcloneView 1.7 atau lebih baru** di Windows (x64) atau Linux (x86_64 atau ARM64). Di Linux, RcloneView memerlukan sesi desktop (X11 atau Wayland) dan GTK+ 3.
- **Gambaran tentang apa yang akan dipindahkan.** Dalam contoh kami, folder `Scans` dan `Kids School` milik sebuah keluarga memakai 140 GB dari paket 200 GB, dan dipindahkan ke OneDrive.

:::caution iCloud Drive adalah backend rclone eksperimental
rclone memasukkan iCloud Drive ke Tier 4, "experimental" ([rclone support tiers](https://rclone.org/tiers/), per Desember 2026): backend ini bisa rusak atau berubah saat Apple mengubah layanannya. Verifikasi salinan (Langkah 7) sebelum menghapus apa pun. Backend ini memerlukan rclone v1.69 atau lebih baru; RcloneView sudah menyertakan versi yang lebih baru.
:::

## Langkah 1 — Buka tab Terminal

Login Apple meminta kode 2FA selama penyiapan, jadi remote iCloud Drive dibuat dengan `rclone config`, bukan melalui formulir ([panduan iCloud Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)). Terminal bawaan RcloneView menjalankannya; tidak perlu memasang rclone terpisah.

1. Jalankan RcloneView.
2. Klik tab **Terminal** di bagian bawah jendela.

Sekarang Anda akan melihat command prompt di dalam RcloneView. Mengetik `rclone` dan spasi menampilkan daftar perintah yang tersedia.

<img src="/support/images/en/howto/rcloneview-basic/terminal/terminal-bottom.png" alt="Jendela RcloneView dengan tab Terminal terpilih di panel bawah" class="img-large img-center" />

## Langkah 2 — Buat remote iCloud Drive

1. Di Terminal, ketik `rclone config` lalu tekan Enter.
2. Ketik `n` untuk **New remote** dan beri nama pendek, misalnya `icloud`.
3. Di `Storage>`, ketik `iclouddrive`.
4. Jika rclone menanyakan `service`, tekan Enter untuk mempertahankan nilai bawaan `drive` (iCloud Drive).
5. Di `apple_id>`, masukkan email Apple ID Anda. Pilih `y` untuk mengetik kata sandi sendiri dan masukkan dua kali.
6. Di `Edit advanced config?`, jawab `n`.
7. Di `config_2fa>`, masukkan kode enam digit yang ditampilkan iPhone Anda. Anda juga bisa mengetik `sms` untuk menerima kode lewat pesan teks.
8. Konfirmasi dengan `y`, lalu `q` untuk keluar dari menu.

```
rclone config
n                 # New remote
name> icloud
Storage> iclouddrive
apple_id> you@icloud.com
config_2fa> 123456
```

Langsung periksa:

```
rclone lsd icloud:
```

Sekarang Anda akan melihat daftar folder tingkat atas iCloud Drive.

**Perlindungan Data Tingkat Lanjut (ADP) aktif?** Dokumentasi rclone menyebut ADP didukung, tetapi Apple dapat meminta Anda menyetujui login di perangkat tepercaya setelah langkah 2FA. Setujui. Jika `rclone lsd` gagal dengan "Missing PCS cookies from the request", persetujuan itu belum selesai: aktifkan **Access iCloud Data on the Web**, setujui permintaannya, lalu jalankan `rclone config reconnect icloud:`.

## Langkah 3 — Periksa remote di RcloneView

1. Di tab **Remote**, klik **Remote Manager**.
2. Cari remote `icloud` di daftar.

Sekarang Anda akan melihatnya di samping remote lain. Buka di panel Explorer seperti cloud lainnya dan telusuri satu atau dua folder.

<img src="/support/images/en/howto/Remote Storage Connection Settings/Connect using CLI/add-icloud-verify-step2.png" alt="Remote Manager RcloneView menampilkan remote iCloud Drive yang dibuat dengan rclone config" class="img-large img-center" />

## Langkah 4 — Tambahkan OneDrive atau Google Drive

1. Klik **+ New Remote**.
2. Di tab **Provider**, pilih **Microsoft OneDrive** atau **Google Drive**.
3. Masukkan nama (misalnya `onedrive`), lewati **Options**, lalu klik **Save**.
4. Masuk ke akun Anda di jendela browser yang terbuka dan izinkan akses.

Sekarang Anda akan melihat folder remote baru di panel Explorer. Lihat [Login Otomatis (OneDrive, Box …)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) untuk alur lengkapnya.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Dialog New Remote RcloneView di Windows yang menampilkan daftar penyedia cloud dengan tab kategori all, personal, s3_compatible, servers, virtual, dan business" class="img-large img-center" />

Untuk Google Drive, RcloneView menampilkan pemberitahuan saat remote memakai client ID bersama milik rclone. Untuk pemindahan besar, ikuti dulu [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Langkah 5 — Siapkan job Copy, bukan Sync

Gunakan **Copy** untuk pemindahan ini. Copy hanya menambahkan file ke tujuan. Sinkronisasi satu arah (Sync) membuat tujuan sama dengan sumber, sehingga menghapus file tujuan yang tidak ada di iCloud.

Dialog **Sync** memperingatkan hal ini di langkah pertamanya:

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Dialog Sync RcloneView di Windows pada langkah Configure Storage, dengan sumber Google Drive, tujuan alias MEGA, dan peringatan bahwa sinkronisasi dapat menghapus data yang ada di folder tujuan" class="img-large img-center" />

1. Buka `icloud:` di panel Explorer kiri dan folder tujuan (misalnya `onedrive:iCloud-Archive`) di panel kanan.
2. Di tab **Home**, klik **Copy**.
3. Di **Configure Storage**, periksa folder sumber dan tujuan lalu masukkan **Job Name** seperti `icloud-to-onedrive` (hanya huruf, angka, `-`, dan `_`).
4. Ingin salinan kedua di Google Drive juga? Klik **Add Destination** dan pilih folder Google Drive. Penyalinan 1:N ini gratis.
5. Biarkan **Advanced Settings** pada nilai bawaan. Di **Filtering Settings**, Anda dapat melewati file video besar dengan **Max file size** jika file itu akan dipindahkan ke tempat lain.

Sekarang Anda akan melihat kedua folder terisi di langkah **Configure Storage**.

## Langkah 6 — Pratinjau dengan Dry Run, lalu jalankan

1. Klik **Dry run**. RcloneView menampilkan apa yang akan disalin tanpa memindahkan apa pun.
2. Klik **See details** dan periksa daftarnya: folder yang benar, tidak ada yang tak terduga.
3. Klik **Run** di pratinjau. Job yang Anda pratinjau dijalankan persis seperti itu.
4. Klik **Save to Jobs** jika Anda ingin menjalankannya lagi nanti dari **Job Manager**.

Sekarang Anda akan melihat kemajuan penyalinan di tab **Transfer** di bagian bawah. Setiap file melewati komputer Anda, jadi biarkan komputer tetap menyala dan online sampai job selesai.

<RvCta title="Pindahkan file iCloud Drive dari PC Windows" subtitle="RcloneView menjalankan login iCloud Drive di Terminal-nya sendiri, lalu menyalin, mempratinjau, dan memeriksa file di jendela, bukan dengan perintah rclone." bullets={["Terminal bawaan untuk rclone config", "Pratinjau Dry Run sebelum menyalin", "Jalankan ulang mingguan dengan Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Langkah 7 — Periksa apakah berhasil

Jangan menghapus apa pun di iCloud sampai ketiga pemeriksaan lolos.

1. **Job History**: buka **Job Manager**, klik ikon **History** di samping `icloud-to-onedrive`, lalu periksa bahwa **Status** eksekusi adalah **Completed** dan jumlah **Files** tampak benar.
2. **Folder Compare**: buka `icloud:Scans` di kiri dan `onedrive:iCloud-Archive/Scans` di kanan, lalu klik **Compare** di tab **Home**. Aktifkan **Show left-only files** dan **Show different files**. Daftar kosong berarti semuanya sudah sampai. Jika ada file yang muncul, pilih lalu klik **Copy →**.
3. **Cek acak**: buka beberapa file di aplikasi web OneDrive, terutama PDF besar dan file terbaru.

Lalu kosongkan ruang: hapus folder yang sudah dipindahkan dari iCloud Drive di iPhone (app File) atau di iCloud.com.

## Lebih jauh

File baru terus masuk ke iCloud Drive dari iPhone. Aktifkan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) di langkah **Scheduling** pada job yang disimpan: mode **Simple** dengan **Every week** menjalankan ulang Copy, yang hanya menyalin file baru atau yang berubah. RcloneView harus terbuka pada waktu itu. Untuk menerima email setelah setiap eksekusi tanpa server SMTP, tambahkan RcloneView Email Relay (PLUS); dengan server SMTP Anda sendiri, notifikasi email gratis.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| `Missing PCS cookies from the request` (HTTP 423) | Persetujuan Perlindungan Data Tingkat Lanjut belum selesai, atau akses web nonaktif | Aktifkan **Access iCloud Data on the Web**, setujui permintaan di iPhone, jalankan `rclone config reconnect icloud:` |
| `rclone config` tidak menampilkan `iclouddrive` | RcloneView terhubung ke rclone eksternal yang lebih lama dari v1.69 | Perbarui rclone tersebut, atau kembali ke rclone bawaan di tab Settings → **Rclone Connections** |
| Login gagal padahal kata sandi benar | Kata sandi khusus app yang dipakai | Gunakan kata sandi Apple ID biasa ditambah kode 2FA |
| Remote berhenti bekerja beberapa minggu kemudian | Token kepercayaan berlaku 30 hari, menurut [dokumentasi rclone](https://rclone.org/iclouddrive/) (per Desember 2026) | Jalankan `rclone config reconnect icloud:` di Terminal dan masukkan kode 2FA baru |
| "Google Drive daily upload limit reached" | Batas unggah Google 750 GB per hari ([Google](https://support.google.com/a/answer/172541), per Desember 2026) | Jalankan job lagi keesokan harinya. File yang sudah tersalin akan dilewati |

Untuk error iCloud Drive lainnya, lihat [Memperbaiki Error Sinkronisasi iCloud Drive](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview).

## FAQ

**Bisakah saya melakukannya di Mac juga?** Ya, langkahnya sama di RcloneView untuk macOS.

**Apakah foto iPhone saya ikut tersalin?** Tidak lewat remote ini. iCloud Drive dan iCloud Photos adalah layanan yang berbeda, dan iCloud Photos adalah remote Beta terpisah yang hanya-baca di RcloneView. Untuk foto baru, lihat Langkah berikutnya.

## Apa yang gratis dan apa yang memerlukan PLUS

- New Remote, tab Terminal, dan Remote Manager: gratis.
- Job Copy, tujuan 1:N, Dry Run, dan Job History: gratis.
- Folder Compare (dasar): gratis.
- Job Scheduling: PLUS.
- Notifikasi email dengan server SMTP Anda sendiri: gratis. RcloneView Email Relay: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah file iCloud Drive keluar, foto baru di iPhone-lah yang berikutnya akan memenuhi iCloud. RcloneView Mobile dapat mencadangkannya langsung ke cloud Anda sendiri: menjelajah dan mentransfer di 68 cloud gratis; streaming, sinkronisasi, pencadangan foto, dan mengosongkan ruang adalah PLUS. **Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Lihat [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel Anda](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone: Support tiers](https://rclone.org/tiers/)

---

**Panduan Terkait:**

- [iCloud Drive (terhubung lewat CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Membuat job Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Penyimpanan iCloud Penuh? Cadangkan Foto iPhone Baru ke Cloud Anda Sendiri](https://rcloneview.com/support/blog/icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview)
- [Memeriksa dan Memverifikasi Integritas File Cloud](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Notifikasi Job lewat Email SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
