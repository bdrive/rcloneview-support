---
slug: copy-files-between-two-google-drive-accounts-on-your-phone-rcloneview
title: "Salin File Antara Dua Akun Google Drive di Ponsel Anda, dari Cloud ke Cloud — dengan RcloneView Mobile"
authors:
  - casey
description: "Salin folder dari satu akun Google Drive ke akun lain di iPhone atau ponsel Android dengan RcloneView Mobile: tambahkan kedua akun, pratinjau, lalu jalankan penyalinan."
keywords:
  - salin file antara dua akun Google Drive di ponsel
  - transfer file antar akun Google Drive Android
  - transfer file antar akun Google Drive iPhone
  - salin Google Drive ke Google Drive di ponsel
  - pindahkan folder Google Drive ke akun lain
  - dua akun Google Drive dalam satu aplikasi
  - rclone Android Google Drive ke Google Drive
  - aplikasi transfer cloud ke cloud
  - job sinkronisasi RcloneView Mobile
tags:
  - RcloneView
  - google-drive
  - mobile
  - cloud-to-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Salin File Antara Dua Akun Google Drive di Ponsel Anda, dari Cloud ke Cloud — dengan RcloneView Mobile

:::tip[Jawaban singkat]

- Tambahkan kedua akun Google ke RcloneView Mobile, lalu buat job Sync (PLUS) dari folder di satu Drive ke folder di Drive lainnya. Pilih **Backup**, yang tidak pernah menghapus apa pun di tujuan.
- Enam langkah, tanpa komputer dan tanpa terminal. Siapkan info masuk kedua akun Google, dan gunakan Wi-Fi.
- Menambahkan akun, menjelajah, mengunduh, dan mengunggah gratis, jadi beberapa file bisa dipindahkan tanpa PLUS.
- Dapatkan aplikasinya: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Satu akun Google sudah penuh, atau itu akun lama yang akan Anda tinggalkan, dan folder-foldernya harus pindah ke akun lain. Yang Anda bawa hanya ponsel. Membagikan setiap file dan membuat salinan secara manual cukup untuk tiga dokumen, tetapi tidak untuk pohon folder berisi hasil pindaian bertahun-tahun.

<!-- truncate -->

## Penyiapan

### Langkah 1 — Tambahkan kedua akun Google

1. Instal **RcloneView: Photo Backup** dari Google Play atau App Store. Itulah nama RcloneView Mobile di toko aplikasi.
2. Ketuk **Add manually**, lalu Google Drive di pemilih **Add a cloud**. Beri nama sesuai perannya, misalnya `Drive Old`.
3. Masuk di halaman Google, yang terbuka di dalam aplikasi, dan izinkan akses.
4. Tambahkan Google Drive sekali lagi dari tab **Home** sebagai `Drive New`. Sebelum mengizinkan akses, baca alamat di halaman Google. Itu harus akun kedua.

Sekarang Anda akan melihat `Drive Old` dan `Drive New` di bawah "My clouds". Buka masing-masing dan cari folder yang Anda tahu memang milik akun itu.

**Jika Anda menggunakan RcloneView Desktop,** ada cara yang lebih baik untuk Google Drive. Remote yang ditambahkan di ponsel memakai client ID yang digunakan bersama oleh semua pengguna rclone, dan pembuat rclone [melaporkan di forum rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) pada November 2026 bahwa ID itu akan sangat dibatasi lajunya mulai 1 April 2027. Siapkan kedua akun di desktop dengan [client ID Google Drive milik Anda sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id). Lalu buka **Send to Mobile** di sana, ketuk "Import from Desktop" di ponsel, pindai kode QR, dan masukkan PIN 6 digit.

### Langkah 2 — Pilih folder sumber

1. Buka tab **Sync** dan mulai **New Sync job** (PLUS).
2. Di bawah **Choose a source**, ketuk `Drive Old`.
3. Di bawah **Source folder**, ketuk **Change** dan buka folder yang ingin disalin. Semua isinya ikut tersalin.
4. Ketuk **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-source-ios-dark-01.png" alt="New Sync job di RcloneView Mobile, langkah 1 dari 5, Choose a source: daftar berisi My Device dan tiga cloud demo, satu dipilih, dan folder sumber /Photos dengan tombol Change" class="img-phone img-center" />

Sekarang Anda berada di langkah 2 dari 5. Tangkapan layar di sini menampilkan server demo; daftar Anda menampilkan nama kedua Drive.

### Langkah 3 — Pilih folder tujuan

1. Di bawah **Choose a destination**, ketuk `Drive New`. Akun sumber berwarna abu-abu dengan tulisan "Same as source — not selectable", jadi Anda tidak bisa salah memilihnya.
2. Di bawah **Destination folder**, ketuk **Change** dan buat folder baru, misalnya `From old account`. Folder terpisah menjaga salinan tidak bercampur dengan isi yang sudah ada.
3. Periksa baris **Full path**, lalu ketuk **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-destination-ios-dark-01.png" alt="New Sync job di RcloneView Mobile, langkah 2 dari 5, Choose a destination: cloud sumber berwarna abu-abu dan tidak bisa dipilih, cloud lain dipilih, dan path lengkap folder tujuan ditampilkan" class="img-phone img-center" />

Sekarang Anda akan melihat langkah 3, **Choose the operation**.

### Langkah 4 — Pilih Backup, bukan Sync

1. Ketuk **Backup**, yang bertanda SAFE dan "Same as rclone copy".
2. Ketuk **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-operation-ios-dark-01.png" alt="RcloneView Mobile langkah 3 dari 5, Choose the operation: Backup bertanda SAFE dipilih, dan Sync bertanda CAUTION memperingatkan bahwa file yang tidak ada di sumber dihapus dari tujuan" class="img-phone img-center" />

| | Backup | Sync |
|---|---|---|
| File baru di sumber | Disalin | Disalin |
| File yang berubah | Menimpa tujuan | Menimpa tujuan |
| File yang hanya ada di tujuan | Dipertahankan | **Dihapus** |

**Sync** membuat folder tujuan sama dengan sumber. Jika diarahkan ke folder yang berisi file lain, file itu akan dihapus. Untuk sekali salin antar akun, Anda tidak memerlukannya.

### Langkah 5 — Atur kapan dijalankan

1. Di bawah **When to run?**, pilih "Manual only".
2. Di layar terakhir, beri nama job dan biarkan **Wi-Fi only** aktif.
3. Baca ringkasannya dan ketuk **Create job**.

Sekarang Anda akan melihat job itu di tab **Sync**.

## Pratinjau, lalu jalankan

### Langkah 6 — Periksa daftar sebelum ada yang disalin

1. Buka job dan gunakan **Preview changes**. Ini uji coba yang tidak menyalin apa pun.
2. Lihat ADD, UPDATE, dan DELETE. Untuk **Backup** ke folder baru, semuanya seharusnya ada di ADD, dan DELETE seharusnya kosong.
3. Jika daftarnya sudah benar, jalankan job. Anda juga bisa memulainya nanti dengan **Run now**.
4. Untuk penyalinan yang lama, biarkan aplikasi terbuka dan ponsel terhubung ke pengisi daya.

Sekarang Anda akan melihat progres dengan jumlah file dan tombol **Stop**.

"Cloud ke cloud" berarti Anda tidak perlu menyimpan file di ponsel lalu mengunggahnya lagi sendiri. Itu tidak berarti ponsel Anda diam: anggap datanya melewati koneksi ponsel, turun dari satu akun dan naik ke akun lain. Karena itu **Wi-Fi only** sebaiknya tetap aktif.

## Periksa apakah berhasil

1. Setelah selesai, baca hasilnya: jumlah Transferred seharusnya cocok dengan pratinjau, dan Failed seharusnya 0.
2. Di **Home**, buka `Drive New`, masuk ke `From old account`, dan buka beberapa file.
3. Gunakan **Preview changes** sekali lagi. Jika tidak ada yang berubah di sumber, ADD seharusnya kosong atau hanya mencantumkan yang masih harus disalin.
4. Biarkan file asli di `Drive Old` sampai Anda selesai memeriksa.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Apa yang terjadi pada Google Docs, Sheets, dan Slides

Ini bukan file biasa, jadi tidak tiba dalam bentuk aslinya. Per Desember 2026, [halaman Google Drive rclone](https://rclone.org/drive/) menyatakan bahwa file itu secara default diekspor sebagai `.docx`, `.xlsx`, dan `.pptx`, dan tidak dikonversi kembali saat diunggah. Di akun baru Anda mendapat file Office. Untuk dokumen yang harus tetap menjadi Google Docs, bagikan ke akun lain dan [buat salinannya di sana](https://support.google.com/docs/answer/49114).

## Beberapa file, tanpa PLUS

**Copy** dan **Move** di penjelajah file hanya bekerja di dalam satu cloud, jadi tidak bisa melintasi akun. Untuk beberapa file:

1. Di `Drive Old`, buka menu "⋯" pada file dan ketuk **Download**.
2. Di `Drive New`, mulai unggahan, pilih **Files**, dan pilih file yang sudah diunduh.

Ini memakai ruang di ponsel Anda, tetapi gratis.

## iPhone dan Android

| | iPhone | Android |
|---|---|---|
| Keluar dari aplikasi saat job yang Anda mulai masih berjalan | Berlanjut di iOS 26 atau lebih baru, ditampilkan sebagai Live Activity; iOS tetap bisa menghentikannya. Di bawah iOS 26, sekitar 30 detik | Berlanjut di latar belakang |
| "Run automatically" (PLUS), jika Anda ingin pengulangan | iOS menentukan kapan; tidak ada jam pasti. Jika tidak bisa berjalan dalam satu jam, Anda mendapat notifikasi untuk diketuk | Berjalan pada jam yang diatur setelah "Alarms & reminders" diizinkan |
| Tempat **Download** menyimpan | Aplikasi Files > RcloneView | Download/RcloneView |
| Mendapatkan PLUS | Pembelian dalam aplikasi | Kunci lisensi, atau impor QR dari RcloneView Desktop |

"Notify me" adalah pengingat di keduanya: Anda mengetuknya untuk memulai job.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Kedua entri menampilkan file yang sama | Halaman Google kembali masuk dengan akun pertama | Hapus entri kedua dari menu "⋯" (file Anda tetap ada di cloud) dan ulangi Langkah 1 |
| "Sync is a PLUS feature" | Aplikasi dalam versi gratis | Aktifkan PLUS, atau gunakan cara unduh lalu unggah |
| Penyalinan lambat, atau Google melaporkan batas laju | Client ID bersama sedang sibuk, atau ada banyak file kecil | Tunggu lalu jalankan job lagi, atau impor remote dengan client ID Anda sendiri ([mengapa lambat](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)) |
| Penyalinan yang sangat besar berhenti di tengah jalan | Batas Google Workspace mengizinkan tiap pengguna [750 GB unggahan dan salinan dalam 24 jam](https://support.google.com/a/answer/172541) (per Desember 2026), atau akun baru sudah penuh | Periksa ruang kosong, lalu jalankan job lagi keesokan harinya. File yang sudah disalin dilewati |
| "Re-authenticate" muncul | Sesi masuk akun itu sudah kedaluwarsa | Ketuk dan masuk dengan akun yang sama |

## Apa yang gratis dan apa yang memerlukan PLUS

- Menambahkan kedua akun Google, secara manual atau lewat QR: gratis
- Menjelajah, mengunduh, dan mengunggah: gratis
- Job Sync dengan **Backup**, **Sync**, dan **Preview changes**: PLUS

iPhone: beli PLUS sebagai pembelian dalam aplikasi. Android: gunakan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Jika Anda meninggalkan akun lama untuk selamanya, ikuti panduan [memindahkan Google Drive sekolah ke akun pribadi](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview); pemeriksaannya berlaku untuk akun apa pun yang akan segera hilang. Jika Anda juga memakai RcloneView Desktop, satu QR mengimpor semua remote-nya ke ponsel, dan satu lisensi PLUS mencakup kedua aplikasi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [Backend Google Drive rclone](https://rclone.org/drive/) · [Google: batas penyimpanan dan unggahan](https://support.google.com/a/answer/172541) · [Forum rclone: pengumuman client ID Google Drive](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Panduan terkait:**

- [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Lulus? Pindahkan Google Drive Sekolah ke Akun Pribadi](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)
- [Sinkronkan Dua Akun Google Drive di Komputer](https://rcloneview.com/support/blog/sync-two-google-drive-accounts-rcloneview)
- [Copy, Sync, dan Move: Mana yang Menghapus File?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
