---
slug: make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview
title: "Membuat Google Drive yang Di-mount Terasa Seperti Drive for Desktop: Pengaturan Cache yang Penting"
authors:
  - jay
description: "Membuat Google Drive yang di-mount di Windows terasa seperti Drive for Desktop: empat pengaturan cache RcloneView yang penting, apa yang diisi, dan cara memeriksanya."
keywords:
  - Membuat Google Drive yang di-mount terasa seperti Drive for Desktop
  - pengaturan cache rclone mount Google Drive
  - mount Google Drive huruf drive Windows
  - vfs cache mode full Google Drive
  - rclone mount seperti Google Drive for desktop
  - Google Drive yang di-mount lambat membuka file
  - Folder listing cache time Google Drive
  - Maximum cache size rclone mount
  - mount Google Drive otomatis saat startup
  - RcloneView Mount Manager
tags:
  - RcloneView
  - google-drive
  - mount
  - vfs
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Membuat Google Drive yang Di-mount Terasa Seperti Drive for Desktop: Pengaturan Cache yang Penting

:::tip[Jawaban singkat]

- Mount Google Drive dengan **Cache mode** `full`, **Maximum cache size** yang muat di disk Anda, **Cache retention time** yang panjang, dan **Folder listing cache time** yang panjang. File yang pernah Anda buka akan dibuka lagi dari disk lokal, mendekati mode streaming Drive for desktop.
- Empat langkah di RcloneView 1.7 atau lebih baru, tanpa terminal: hubungkan Drive, buat mount, isi empat kolom cache, simpan dan mount.
- Mount dan semua pengaturan cache gratis. Me-mount drive secara otomatis saat RcloneView dimulai adalah Auto mount (PLUS).

:::

Anda ingin Google Drive sebagai huruf drive di File Explorer, seperti yang ditampilkan Drive for desktop, tetapi tanpa aplikasi itu. Anda me-mount-nya dengan nilai bawaan, dan sekarang PDF 30 MB butuh waktu lama untuk dibuka setiap kali, dan file yang ditambahkan rekan kerja di web baru muncul beberapa menit kemudian. Pengaturan cache-lah yang menentukan keduanya.

<!-- truncate -->

## Sebelum mulai

- **Windows** dengan **RcloneView 1.7 atau lebih baru**. Kolom cache di bawah memakai nama ini sejak 1.7.
- **Sebuah remote Google Drive.** Jika belum menambahkannya, Langkah 1 membahasnya.
- **Ruang disk kosong untuk cache**, sebaiknya di SSD. Rencanakan sebesar folder yang Anda kerjakan setiap minggu, bukan seluruh Drive.
- **Sekitar 10 menit.**

## Yang bisa dan tidak bisa ditiru dari Drive for desktop

Google menjelaskan dua mode Drive for desktop. Dalam **streaming**, file berada di cloud, dan penyimpanan lokal hanya dipakai untuk file yang sedang Anda kerjakan serta file yang baru-baru ini atau sering dipakai. Dalam **mirroring**, salinan lengkap ada di komputer Anda ([Bantuan Google Drive: Streaming & mirroring file](https://support.google.com/drive/answer/13401938), per Desember 2026).

Mount rclone bisa mendekati streaming. Dengan mode cache `full` di rclone, data yang Anda baca disimpan di disk, dan file cache bersifat sparse: jika aplikasi hanya membaca awal file, hanya bagian itu yang disimpan ([rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching)). Ini bukan mirror. File yang belum pernah Anda buka tidak ada di disk Anda, dan seorang relawan di forum rclone mengatakannya dengan jelas: mount [tidak dapat meniru klien Google Drive](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). Pengaturan di bawah membuat file yang sering Anda pakai terasa lokal.

## Langkah 1 — Hubungkan Google Drive

1. Di tab **Remote**, klik **New Remote** lalu pilih **Google Drive**.
2. Masuk ke akun Google Anda di browser yang terbuka dan izinkan akses.
3. Jika formulir menampilkan pemberitahuan bahwa client ID bersama milik rclone bisa lambat atau mengembalikan 403, ikuti **How to create your own client ID**, lalu masukkan `client_id` dan `client_secret` Anda di remote.

Sekarang Anda akan melihat remote Google Drive di **Remote Manager**. Untuk drive yang Anda pakai sepanjang hari, client ID sendiri layak diluangkan sepuluh menit: [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Langkah 2 — Buat mount

1. Di tab **Remote**, klik **Mount Manager**, lalu **New mount**.
2. Pilih remote Google Drive Anda. Biarkan path kosong untuk seluruh Drive Saya, atau gunakan **Browse** untuk memilih folder seperti `Work`.
3. Pilih kartu **Standard** ("For opening and saving files, such as documents and photos"). **Media streaming** untuk Plex, Jellyfin, dan pemutar video, serta me-mount dalam mode hanya-baca.
4. Di **Basic**, atur **Mount location**: `Auto`, atau huruf drive kosong seperti `G:`. Isi **Volume name** seperti `Google Drive`, agar File Explorer menampilkan nama yang mudah dibaca.

Jangan simpan dulu. Panduan lengkap jendela mount ada di [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Langkah 3 — Isi empat kolom cache

Pengaturan dikelompokkan sebagai **Basic / Cache / Playback / Folder listing / Writing / Permissions / Other**. Kolom kosong menampilkan nilai bawaan rclone dalam warna abu-abu. Nilai memakai sintaks rclone, misalnya `24h` atau `20G`.

| Kolom (grup) | Isi | Alasan |
|---|---|---|
| **Cache mode** (Cache) | `full` | Bawaan RcloneView adalah `writes`, yang hanya menyimpan cache untuk yang Anda simpan. `full` juga menyimpan yang Anda baca, jadi PDF yang dibuka ulang datang dari disk |
| **Maximum cache size** (Cache) | mis. `20G` | Bawaan rclone tanpa batas. Pilih ukuran yang bisa disisihkan disk Anda |
| **Cache retention time** (Cache) | mis. `720h` (30 hari) | Bawaan rclone `1h`: file yang tidak dipakai selama satu jam dibuang dan diunduh lagi lain kali |
| **Folder listing cache time** (Folder listing) | mis. `24h` | Bawaan rclone `5m`. Lebih lama berarti folder dibuka dari memori, bukan bertanya ke Google setiap kali |

1. Di **Cache**, atur **Cache mode** ke `full`.
2. Isi **Maximum cache size** dan **Cache retention time**.
3. Di **Folder listing**, isi **Folder listing cache time**.

Sekarang Anda akan melihat nilai Anda berwarna hitam di keempat kolom itu, dan nilai bawaan rclone berwarna abu-abu di kolom lainnya.

Mengapa waktu daftar folder yang panjang aman di Google Drive: perubahan yang dibuat melalui mount langsung terlihat, dan untuk remote yang mendukung polling, rclone mengambil perubahan dari tempat lain dalam interval polling-nya, `--poll-interval`, bawaan `1m` ([dokumentasi rclone mount](https://rclone.org/commands/rclone_mount/), per Desember 2026). Di forum rclone, seorang relawan mencatat bahwa Google Drive adalah remote yang mendukung polling dan [menyarankan waktu daftar yang jauh lebih lama](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109) dari 24 jam untuk mount Drive. Jika ukurannya kecil, file hanya keluar dari cache lebih cepat. Tidak ada yang hilang dari Drive.

## Langkah 4 — Simpan dan mount

1. Klik **Save and mount**.
2. Biarkan jendela terbuka di daftar **Mount Manager**.

Sekarang Anda akan melihat baris baru dengan **Status** `Mounted`, huruf drive di bawah **Mount point**, dan baris ringkasan menghitungnya sebagai ter-mount.

## Periksa hasilnya

1. Di **Mount Manager**, pastikan baris tersebut bertuliskan **Mounted**. Gunakan menu ⋯ → **Open folder** untuk langsung membukanya.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager di Windows menampilkan mount Google Drive:/Music di M: bertanda Media streaming dan mount Home NAS Family Photos di P:, keduanya berstatus Mounted" class="img-large img-center" />

Mount Standard Anda tampil dengan cara yang sama, tanpa tanda **Media streaming**.

2. Di File Explorer, mount adalah drive biasa dengan **Volume name** Anda, dan folder foto menampilkan thumbnail seperti di disk lokal.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Windows File Explorer menampilkan drive yang di-mount oleh RcloneView, Home NAS Family Photos (P:), terbuka di folder 2025 Summer dengan dua belas thumbnail foto besar" class="img-large img-center" />

3. Buka PDF besar, tutup, lalu buka lagi. Pembukaan kedua membaca dari cache, bukan mengunduh ulang.
4. Tambahkan file di Google Drive versi web. File itu akan muncul di File Explorer dalam interval polling rclone (satu menit secara bawaan), tanpa menunggu waktu daftar folder.

<RvCta title="Google Drive sebagai huruf drive yang Anda atur sendiri" subtitle="RcloneView menampilkan setiap opsi cache rclone untuk mount Google Drive dalam kolom berlabel, sehingga Anda mengatur mode, ukuran, dan retensi cache tanpa menulis perintah mount." bullets={["Mount manual dan kolom cache gratis", "Mount Manager menampilkan status dan error", "Auto mount saat startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut — G: siap saat login

Drive for desktop mulai bersama Windows. Untuk rasa yang sama, aktifkan **Launch at login** di **General settings**, lalu buka mount dengan **Edit** dari menu ⋯ dan aktifkan **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari). RcloneView kemudian me-mount `G:` sendiri setiap kali dimulai. Aktifkan juga **Open in file manager after mounting** jika Anda ingin drive terbuka di layar. Selengkapnya: [Auto Mount saat Startup](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

Jika mount dengan **Auto mount** aktif tidak ter-mount, Mount Manager menandainya **Disconnected**: "Auto mount is on, but this is not mounted".

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| File besar selalu lambat dibuka | **Cache mode** masih `writes` atau `off`, atau **Cache retention time** masih `1h` | Atur `full` dan retensi lebih panjang, lalu mount ulang. Lihat [Atasi pembukaan file yang lambat pada mount cloud](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| Drive sistem penuh | Tidak ada **Maximum cache size** dengan mode `full` | Isi ukuran seperti `20G`. Lihat [Atasi error disk penuh pada cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| Folder lambat dibuka, atau Drive mengembalikan 403 | Client ID bersama milik rclone dibatasi | Buat client ID sendiri. Lihat [Google Drive lambat atau 403 dengan rclone](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| File yang diedit di web masih terlihat lama setelah beberapa menit | Polling mati (flag kustom mengatur `--poll-interval 0`), jadi hanya **Folder listing cache time** yang menyegarkan daftar | Hapus flag itu, atau perpendek **Folder listing cache time** dan mount ulang. Lihat [Atasi mount yang menampilkan file usang](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview) |
| Status **Error** di Mount Manager | rclone tidak bisa me-mount, misalnya huruf drive sudah dipakai | Baca alasan yang ditampilkan di samping status, perbaiki dengan **Edit**, lalu klik **Remount** |

## FAQ

**Bisakah semua file tersedia offline, seperti mirroring?** Tidak dengan mount. Jika Anda butuh seluruh Drive di disk, salin ke folder lokal dengan job Copy atau Sync satu arah, dan gunakan mount untuk menjelajah.

**Bisakah dua akun Google tetap ter-mount?** Ya, satu mount per remote, masing-masing dengan huruf drive dan pengaturan cache sendiri.

**Apakah cache dihitung ke penyimpanan Google saya?** Tidak. Cache adalah salinan lokal di disk Anda.

## Apa yang gratis dan apa yang butuh PLUS

- Remote Google Drive dan client ID sendiri: Gratis.
- Mount, Mount Manager, dan semua kolom cache: Gratis.
- Launch at login dan Open in file manager after mounting: Gratis.
- Auto mount saat startup: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Gunakan drive selama seminggu, lalu lihat seberapa banyak cache yang benar-benar terisi dan sesuaikan **Maximum cache size**. Jika video dari Drive yang sama tersendat, tambahkan mount kedua untuk folder itu dengan kartu **Media streaming**, seperti di [Pengaturan cache VFS untuk Plex](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Bantuan Google Drive: Streaming & mirroring file dengan Drive for desktop](https://support.google.com/drive/answer/13401938) · [rclone mount](https://rclone.org/commands/rclone_mount/) · [Forum rclone: pengaturan agar Google Drive yang di-mount berperilaku seperti aplikasi Google](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539) · [Forum rclone: flag mount untuk remote Google Drive](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)

---

**Panduan Terkait:**

- [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Auto Mount saat Startup — Drive Cloud yang Selalu Siap di RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Atasi Mount yang Menampilkan File Usang — Penjelasan Dir Cache Time](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)
- [Atasi Error Disk Penuh pada Cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
