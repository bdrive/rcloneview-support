---
slug: mountpoint-path-already-exists-windows-folder-mount-rcloneview
title: "\"mountpoint path already exists\" Saat Mount ke Folder di Windows — Solusi"
authors:
  - steve
description: "Atasi \"mountpoint path already exists\" di Windows: folder mount tidak boleh sudah ada. Cari tahu apa yang ada di sana, hapus dengan aman, lalu mount lagi di RcloneView."
keywords:
  - '"mountpoint path already exists" saat mount ke folder di Windows'
  - mountpoint path already exists
  - rclone mount ke folder Windows
  - failed to mount FUSE fs Windows
  - WinFsp mount point in use
  - mount OneDrive ke folder
  - mount Dropbox ke folder Windows
  - rclone mount folder di drive C
  - RcloneView Mount to local path
tags:
  - RcloneView
  - windows
  - mount
  - troubleshooting
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "mountpoint path already exists" Saat Mount ke Folder di Windows — Solusi

:::tip[Jawaban singkat]

- Di Windows, folder tujuan mount **tidak** boleh sudah ada. Buat folder induknya (`C:\Clouds`), jangan buat folder terakhirnya (`C:\Clouds\OneDrive`), lalu mount lagi.
- Empat langkah dan dua perintah singkat. Jika folder berisi file, pilih nama baru, jangan menghapusnya. Jangan pernah menghapus folder yang disinkronkan aplikasi OneDrive atau Dropbox Anda.
- Mount manual dan Mount Manager gratis. Mount saat startup adalah Auto mount (PLUS).

:::

Anda ingin OneDrive atau Dropbox terbuka di path seperti `C:\Clouds\OneDrive`, bukan memakai satu huruf drive lagi. Jadi Anda melakukan hal yang masuk akal dan membuat foldernya lebih dulu. Lalu mount menolak berjalan, padahal folder yang dipermasalahkannya kosong.

<!-- truncate -->

## Arti "mountpoint path already exists"

Baris lengkapnya seperti ini, dengan path Anda sendiri di akhir:

```text
Fatal error: failed to mount FUSE fs: mountpoint path already exists: C:\tmp\mount
```

Anda bisa menemuinya setelah `rclone mount` di terminal, atau di **Mount Manager** RcloneView, tempat mount yang gagal mendapat status **Error** dan menampilkan alasan dari rclone.

Windows dan Linux bekerja dengan cara yang berlawanan di sini. Di Linux dan macOS, rclone melakukan mount ke folder kosong yang sudah ada. Di Windows, path-nya harus berupa "subdirektori yang belum ada dari direktori induk atau drive yang sudah ada" ([dokumentasi rclone mount](https://rclone.org/commands/rclone_mount/), per Januari 2027). Folder terakhir dibuat oleh mount itu sendiri. Jika sudah ada apa pun dengan nama itu, bahkan folder kosong, rclone berhenti.

Itu juga sebabnya folder yang kosong tidak membantu. Dalam [utas forum rclone](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812) tentang pesan ini, folder pengguna tidak berisi data dan tidak ada rclone lain yang berjalan. Sarannya adalah menghapus folder itu dan menjalankan mount lagi.

## Penyebab dan solusi

| Penyebab | Cara memeriksa | Solusi |
|---|---|---|
| Anda sendiri yang membuat folder mount | Tercantum sebagai `<DIR>` dan kosong | Hapus folder kosong itu (Langkah 3) |
| Folder berisi file | Tercantum sebagai `<DIR>` dan ada isinya | Biarkan saja dan mount ke nama baru (Langkah 4) |
| Path itu adalah folder sinkronisasi OneDrive atau Dropbox Anda | Itu folder yang dipakai aplikasi sinkronisasi, misalnya `C:\Users\you\OneDrive` | Pilih path lain. Jangan hapus folder ini |
| Mount lain sedang memakai path itu | Tercantum sebagai `<JUNCTION>` | Unmount yang satunya (Langkah 2) |
| Skrip atau program membuat ulang folder itu | Muncul lagi setelah Anda hapus | Hapus baris `mkdir` dari skrip, atau gunakan path lain |

## Perbaiki langkah demi langkah

Contoh-contoh ini memakai `C:\Clouds` sebagai folder induk dan `C:\Clouds\OneDrive` sebagai path mount. Ganti keduanya dengan milik Anda.

### Langkah 1 — Lihat apa yang ada di path itu

1. Buka menu Start, ketik `cmd`, dan buka **Command Prompt**.
2. Tampilkan isi folder induk, termasuk item tersembunyi:

```bat
dir /a "C:\Clouds"
```

Sekarang Anda seharusnya melihat salah satu dari tiga hal ini di samping `OneDrive`:

- `<DIR>`: ada folder biasa yang menghalangi. Lanjut ke Langkah 3.
- `<JUNCTION>`: sebuah tautan; begitulah folder yang di-mount terlihat dalam [daftar yang diposting di forum](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812). Lanjut ke Langkah 2.
- Tidak ada baris `OneDrive` sama sekali: path-nya bebas. Lanjut ke Langkah 4.

Jika Windows tidak menemukan `C:\Clouds` itu sendiri, buatlah. Folder induk harus ada.

### Langkah 2 — Lepaskan mount yang masih memakai folder itu

1. Di RcloneView, buka tab **Remote** dan klik **Mount Manager**.
2. Cari path yang sama di kolom **Mount point**. Jika baris itu menampilkan **Mounted**, tutup semua file yang Anda buka dari sana dan klik **Unmount**.
3. Jika Anda memulai mount dengan `rclone mount` di terminal, buka jendela itu dan tekan `Ctrl+C`.
4. Jalankan lagi perintah `dir` dari Langkah 1.

Sekarang seharusnya tidak ada baris `OneDrive`. Jika `<DIR>` biasa masih tersisa, lanjutkan ke Langkah 3.

Jangan menghentikan setiap `rclone.exe` yang Anda temukan di Task Manager. RcloneView menjalankan rclone miliknya sendiri, dan menghentikannya akan mengakhiri mount dan transfer Anda yang lain.

### Langkah 3 — Hapus folder kosong

**Berhenti jika ini folder yang disinkronkan aplikasi OneDrive atau Dropbox Anda.** Menghapus file khusus online di sana juga menghapusnya dari cloud dan perangkat Anda yang lain ([Microsoft](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows), [Dropbox](https://help.dropbox.com/sync/make-files-online-only)). Lanjut ke Langkah 4 dan gunakan path lain.

Jika bukan, di **Command Prompt**:

```bat
rmdir "C:\Clouds\OneDrive"
```

Ketik persis seperti ini, tanpa `/s`. Perintah `rmdir` biasa menolak menghapus folder yang berisi file dan menjawab `The directory is not empty` ([Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir)). Karena itu, di sini perintah ini lebih baik daripada tombol Delete. Dengan `/s`, isinya ikut terhapus.

Sekarang seharusnya tidak ada pesan apa pun, dan foldernya sudah hilang. Jika muncul "not empty", biarkan folder itu dan gunakan nama baru di langkah berikutnya.

### Langkah 4 — Mount ke path yang belum ada

1. Di **Mount Manager**, buka menu **⋯** pada baris yang gagal dan klik **Edit**. Untuk mount pertama, klik **New mount**.
2. Pilih **Standard**. Lalu pilih **Remote**, dan **Remote path** jika Anda hanya ingin satu folder di dalamnya.
3. Di bawah **Mount location**, centang **Mount to local path** dan masukkan path lengkap, misalnya `C:\Clouds\OneDrive`. Jangan buat folder terakhir itu.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Jendela Mount RcloneView di Windows, bagian Basic, dengan Remote, Remote path, Mount location yang diatur ke drive M:, dan kotak centang Mount to local path yang tidak dicentang di sebelahnya" class="img-large img-center" />

*Tangkapan layar menampilkan mount Media streaming pada huruf drive M:. Untuk mount ke folder, centang **Mount to local path** di sebelah huruf drive.*

4. Biarkan **Network drive** nonaktif. rclone mendukung mode drive jaringan dengan huruf drive, bukan dengan path folder ([dokumentasi rclone](https://rclone.org/commands/rclone_mount/)).
5. Klik **Save and mount**.

Sekarang Anda seharusnya melihat baris itu berubah menjadi **Mounted**. Kolom isian lainnya dijelaskan di [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

**Tidak perlu path folder?** Biarkan **Mount to local path** tidak dicentang dan **Mount location** tetap `Auto`. Anda mendapat huruf drive yang bebas, dan error ini tidak bisa muncul karena folder. Jika huruf drive-nya sendiri yang bentrok, lihat [Mengatasi Konflik Huruf Drive Mount](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview).

## Pastikan sudah teratasi

1. Di **Mount Manager**, **Status** adalah **Mounted**, **Mount point** menampilkan path folder Anda, dan baris di bagian bawah berakhir dengan "0 need attention".

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager RcloneView di Windows dengan dua baris berstatus Mounted, kolom Source, Mount point, Method, dan Auto, serta ringkasan 2 mounts, 2 mounted, 0 need attention" class="img-large img-center" />

*Kedua mount ini memakai huruf drive. Pada mount ke folder, kolom **Mount point** menampilkan path-nya.*

2. Buka menu **⋯** dan klik **Open folder**. File Explorer menampilkan file OneDrive atau Dropbox Anda.
3. Unmount lalu mount sekali lagi. Jika percobaan kedua juga berhasil, tidak ada yang diam-diam membuat ulang folder itu.

<RvCta title="Mount OneDrive atau Dropbox ke folder" subtitle="RcloneView memungkinkan Anda mengetik path folder di formulir, dan Mount Manager menampilkan alasan dari rclone saat mount gagal." bullets={["Path folder atau huruf drive", "Alasan error dan tombol Remount", "Auto mount saat startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Jika muncul pesan lain

| Pesan atau gejala | Penyebab | Solusi |
|---|---|---|
| `Cannot create WinFsp-FUSE file system: mount point in use` | Masalah yang sama, dilaporkan pada [versi rclone yang lebih lama](https://forum.rclone.org/t/windows-rclone-mount-refuses-pathname-mount-point-winfsp-issue/15264) | Ikuti Langkah 1 sampai 4 |
| `--allow-non-empty flag does nothing on Windows` | Flag itu disalin dari panduan Linux. Flag ini [tidak didukung di Windows](https://rclone.org/commands/rclone_mount/) | Hapus. Flag itu tidak bisa membuat rclone memakai folder yang sudah ada |
| Mount gagal padahal folder terakhir sudah tidak ada | Folder induk atau drive-nya tidak ada | Buat folder induk, atau sambungkan lagi drive-nya |
| **Sign-in failed** | Kata sandi remote SFTP, FTP, WebDAV, atau SMB ditolak | Klik **Edit Remote**, perbaiki, lalu **Retry** |

## Cegah agar tidak terulang

- **Siapkan satu folder induk untuk mount.** Buat `C:\Clouds` sekali saja dan jangan pernah membuat apa pun di dalamnya secara manual.
- **Beri setiap mount nama sendiri**, misalnya `C:\Clouds\OneDrive` dan `C:\Clouds\Dropbox`. Dua mount tidak bisa berbagi satu path.
- **Jauhi folder sinkronisasi.** Jika aplikasi OneDrive atau Dropbox terpasang, jangan mount di dalam folder yang dikelolanya.
- **Biarkan RcloneView yang memulai mount.** File batch yang menjalankan `mkdir` sebelum `rclone mount` memunculkan error ini lagi setiap kali Anda masuk. Edit mount dan aktifkan **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari), lalu aktifkan **Launch at login** di pengaturan **General**.

## Masih bermasalah?

1. Buka Settings → **Embedded Rclone** dan centang **Enable rclone Logging**.
2. Atur **Log level** ke **DEBUG** dan klik **Restart Embedded Rclone**. Ini menghentikan mount dan transfer yang sedang berjalan.
3. Coba mount lagi, lalu klik **Open log folder** dan cari baris yang memuat "mountpoint".

Posting baris-baris itu dan keluaran `dir /a` untuk folder induk di [forum.rcloneview.com](https://forum.rcloneview.com). Hapus nama dan token lebih dulu.

## FAQ

**Apakah menghapus folder kosong akan menghapus file cloud saya?** Folder kosong yang Anda buat untuk mount tidak terhubung ke cloud. Sebelum menghapus apa pun, pastikan tidak ada yang di-mount di sana dan folder itu bukan milik aplikasi sinkronisasi Anda.

**Bisakah saya mount beberapa cloud di bawah satu folder?** Bisa. Tambahkan satu mount per cloud dan beri masing-masing nama subfolder sendiri di bawah folder induk yang sama.

## Yang gratis dan yang memerlukan PLUS

- Mount manual, ke folder atau huruf drive: gratis.
- Mount Manager dengan alasan error dan **Remount**: gratis.
- Pencatatan log rclone: gratis.
- Auto mount saat startup: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Jika file terbuka lambat dari folder baru, selanjutnya periksa [pengaturan mode cache](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [dokumentasi rclone mount](https://rclone.org/commands/rclone_mount/) · [Microsoft: rmdir](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir) · [Microsoft: OneDrive Files On-Demand](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) · [Dropbox: file khusus online](https://help.dropbox.com/sync/make-files-online-only)

---

**Panduan Terkait:**

- [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Mengatasi Konflik Huruf Drive Mount di Windows](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Mengatasi Auto Mount yang Tidak Berfungsi Saat Startup](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Mengatasi File yang Lambat Dibuka di Mount Cloud](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
