---
slug: mount-cloud-storage-on-macos-nfsmount-explained-rcloneview
title: "Mount Penyimpanan Cloud di macOS: nfsmount, FUSE-T, dan macFUSE Dijelaskan — Tanpa Ekstensi Kernel"
authors:
  - robin
description: "Mount penyimpanan cloud di macOS: apa fungsi nfsmount, FUSE-T, dan macFUSE, mengapa RcloneView me-mount Google Drive, OneDrive, atau SMB di Finder dengan nfsmount, dan langkah-langkahnya."
keywords:
  - mount penyimpanan cloud di macOS nfsmount FUSE-T macFUSE dijelaskan
  - rclone nfsmount macOS
  - rclone mount Mac tanpa macFUSE
  - FUSE-T vs macFUSE vs nfsmount
  - mount Google Drive di Finder
  - mount OneDrive di Mac sebagai folder
  - mount share SMB Mac rclone
  - RcloneView Mount Manager macOS
  - rclone mount Mac Sequoia
  - drive cloud macOS tanpa ekstensi kernel
tags:
  - RcloneView
  - macos
  - mount
  - google-drive
  - onedrive
  - smb
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mount Penyimpanan Cloud di macOS: nfsmount, FUSE-T, dan macFUSE Dijelaskan — Tanpa Ekstensi Kernel

:::tip[Jawaban singkat]

- Di macOS, RcloneView me-mount dengan **nfsmount**: rclone menjalankan server NFS kecil di Mac Anda dan klien NFS bawaan macOS memasangnya ke sebuah folder. Anda tidak menginstal macFUSE (ekstensi kernel) atau FUSE-T.
- Empat langkah di Mount Manager, tanpa terminal: pilih folder remote, pilih **Standard** atau **Media streaming**, pilih folder kosong sebagai lokasi mount, lalu **Save and mount**. Anda memerlukan macOS 12.7 atau lebih baru, RcloneView 1.7 atau lebih baru, dan remote yang sudah ditambahkan.
- Mount, kedua jenis mount, dan Mount Manager gratis. Me-mount ulang setiap kali login memerlukan **Auto mount** (PLUS).

:::

Anda ingin Google Drive, OneDrive, atau share SMB kantor muncul di Finder seperti folder lainnya. Lalu Anda mencari "rclone mount Mac" dan menemukan tiga jawaban: instal macFUSE, instal FUSE-T, atau gunakan nfsmount, masing-masing dengan thread forum penuh keluhan. Artikel ini menjelaskan apa yang dilakukan masing-masing dan menyiapkan yang digunakan RcloneView.

<!-- truncate -->

## nfsmount, FUSE-T, dan macFUSE: apa masing-masing

rclone dapat menaruh remote ke folder Mac dengan tiga cara ([dokumentasi rclone mount](https://rclone.org/commands/rclone_mount/), per Desember 2026):

| Metode | Cara folder muncul | Yang Anda instal | Digunakan oleh |
|---|---|---|---|
| **nfsmount** | rclone memulai server NFS dan me-mount-nya dengan klien NFS bawaan macOS ([rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/)) | Tidak ada tambahan | RcloneView di macOS (default; jenis Media streaming selalu menggunakannya) |
| **macFUSE** | Driver FUSE tradisional yang memuat ekstensi kernel macOS (kext) | macFUSE, plus mengizinkan ekstensi kernelnya | Baris perintah rclone (`rclone mount`) |
| **FUSE-T** | Sistem FUSE alternatif yang "me-mount" melalui server NFSv4 lokal; tanpa kext | FUSE-T | Baris perintah rclone (`rclone mount`) |

Di macOS 26 dan lebih baru, FUSE-T juga dapat menggunakan FSKit dari Apple. Seorang pengguna forum rclone [menjelaskan penyiapan itu](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) untuk baris perintah, dan melaporkan bahwa mengaktifkan ekstensi di Pengaturan Sistem butuh beberapa kali percobaan.

Artinya bagi Anda: jendela mount RcloneView tidak menggunakan macFUSE, FUSE-T, atau FSKit. Ia menggunakan nfsmount, sehingga tidak ada yang perlu diinstal dan tidak muncul peringatan keamanan untuk ekstensi kernel. Jika Anda sudah menginstal macFUSE atau FUSE-T untuk alat lain, biarkan saja; RcloneView tidak membutuhkannya.

Dua perilaku nfsmount penting untuk langkah-langkah di bawah. Tanpa mode cache VFS, mount NFS di macOS bersifat hanya-baca. Dengan `writes`, file yang Anda simpan ditulis dulu ke cache lokal dan diunggah setelah ditutup dan tidak digunakan selama beberapa detik (`--vfs-write-back` milik rclone, default 5 detik) ([dokumentasi rclone mount](https://rclone.org/commands/rclone_mount/)).

## Sebelum mulai

- macOS 12.7 atau lebih baru; RcloneView 1.7 atau lebih baru (Intel atau Apple Silicon, aplikasi yang sama).
- Remote sudah ditambahkan di RcloneView: Google Drive atau OneDrive (masuk di browser), atau share SMB (host, nama pengguna, dan kata sandi). Lihat [Menambah dan Mengelola Penyimpanan Remote](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).
- Folder kosong untuk tempat mount, misalnya `/Users/Shared/RcloneView/Work`. Folder di luar Desktop, Dokumen, dan Unduhan menghindari permintaan privasi macOS.
- Ruang disk kosong untuk cache.
- Sekitar lima menit.

## Langkah 1 — Mulai mount baru di Mount Manager

1. Klik tab **Remote**, lalu **Mount Manager**.
2. Klik **New mount**.
3. Pilih remote, lalu gunakan **Browse** untuk memilih folder yang akan di-mount, misalnya `Work` di OneDrive atau folder share di server SMB.

Sekarang Anda melihat jendela mount dengan path remote terisi dan dua kartu di bagian atas. Anda juga dapat memulai dari explorer: pilih folder dan klik ikon Mount di toolbar panel, seperti yang ditunjukkan [panduan mount](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Langkah 2 — Pilih Standard atau Media streaming

1. Untuk dokumen, spreadsheet, dan foto yang Anda edit, klik **Standard** ("For opening and saving files, such as documents and photos").
2. Untuk perpustakaan musik atau video yang hanya dibaca oleh pemutar, klik **Media streaming**. Ini mengisi nilai cache dan read-ahead, me-mount sebagai hanya-baca, dan menentukan ukuran cache maksimum dari ruang disk kosong.

Sekarang Anda melihat pilihan Anda disorot. Di macOS, Media streaming dikunci ke nfsmount.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="Jendela mount RcloneView di macOS dengan kartu Media streaming dipilih untuk folder Google Drive /Music, lokasi mount /Users/Shared/RcloneView/Music, nilai cache hanya-baca dan read-ahead terisi, serta pemberitahuan tentang client ID Google Drive bersama" class="img-large img-center" />

Strip pada tangkapan layar muncul pada remote Google Drive tanpa `client_id`: client ID bersama rclone bisa lambat atau mengembalikan 403. Finder sering membaca daftar folder, jadi ikuti dulu [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Langkah 3 — Atur lokasi mount dan periksa mode cache

1. Di samping **Mount location**, klik **Browse** dan pilih folder kosong Anda.
2. Biarkan **Mount type** pada **nfsmount**.
3. Untuk mount Standard, biarkan **Cache mode** pada **writes** (default). Mengaturnya ke off membuat mount NFS hanya-baca.
4. Opsional: ketik **Volume name**, seperti `OneDrive Work`, agar mudah dikenali di Finder.

Sekarang Anda melihat path lengkap di bawah **Mount location**.

## Langkah 4 — Simpan dan mount

1. Klik **Save and mount**.
2. Di Mount Manager, klik **⋯** pada baris baru, lalu **Open folder**.

Sekarang Anda melihat jendela Finder dengan folder cloud Anda di dalam lokasi mount.

## Periksa apakah berhasil

1. Di Mount Manager, baris menampilkan **Mounted**, sumber, titik mount, dan metode nfsmount. Baris ringkasan berbunyi "\{n\} mounts · \{m\} mounted · 0 need attention".
2. Pada mount Standard, salin file kecil ke folder di Finder. Tunggu beberapa detik, lalu buka remote yang sama di panel explorer RcloneView dan klik Refresh. File ada di sana.
3. Gunakan **⋯** → **Copy path** saat aplikasi lain meminta lokasi folder.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="Mount Manager RcloneView di macOS dengan dua baris, Google Drive:/Music bertanda Media streaming dan Home NAS:/Family Photos, keduanya Mounted dengan nfsmount, dan ringkasan 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

<RvCta title="Bawa cloud Anda ke Finder tanpa macFUSE" subtitle="RcloneView me-mount Google Drive, OneDrive, dan share SMB di macOS dengan nfsmount, jadi tidak ada ekstensi kernel yang harus diinstal atau disetujui." bullets={["Jenis mount Standard dan Media streaming", "Mount Manager menampilkan status dan Remount", "Auto mount saat login (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

- **Mount setiap kali login.** Aktifkan **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari) di jendela mount. Jika mount hilang nanti, Mount Manager menampilkan **Disconnected** ("Auto mount is on, but this is not mounted").
- **Cadangkan lewat job, bukan Finder.** Menyalin lewat Finder ke mount tidak menampilkan progres unggahan, seperti yang ditemukan pengguna di [forum rclone](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600). Untuk pencadangan malam hari folder lokal, buat job Copy di Job Manager: tab **Transfer** menampilkan progres dan Job History menyimpan setiap eksekusi. Job Scheduling (PLUS) menjalankannya setiap hari pada waktu yang ditentukan. Panduan [Membuat job Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) memandu dialognya.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Finder menyelesaikan salinan besar seketika, tetapi file belum ada di cloud | File masuk ke cache VFS; rclone mengunggahnya setelah ditutup | Tunggu sebelum unmount atau keluar. Untuk batch besar, gunakan job Copy dan pantau tab **Transfer** |
| Finder mengatakan Anda tidak dapat menyimpan ke folder | Mount adalah **Media streaming** (hanya-baca), atau **Cache mode** off | Gunakan mount **Standard** dengan **Cache mode** writes |
| Membaca file besar melalui mount sangat lambat | Seorang pengguna forum rclone [melaporkan](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253) pembacaan lambat melalui nfsmount setelah pembaruan macOS | Gunakan **Media streaming** untuk pemutaran; salin file besar dengan job, bukan lewat Finder |
| Mount atau pratinjau macet; iCloud Private Relay aktif | Private Relay ditambah remote yang menggunakan HTTP biasa | Settings → Embedded Rclone → **Compatible DNS mode** |
| Status **Error**, atau **Sign-in failed** pada share SMB | Koneksi terputus, atau kata sandi ditolak | Klik **Remount**; untuk kegagalan masuk gunakan **Edit Remote**, lalu **Retry** |
| "Too many open files" | Batas file handle default macOS | [Naikkan batas file handle](https://rcloneview.com/support/howto/FAQ/increase-file-handle-limit-on-macos) |

## FAQ

**Apakah saya perlu macFUSE untuk me-mount penyimpanan cloud dengan RcloneView?** Tidak. RcloneView me-mount dengan nfsmount, yang menggunakan klien NFS yang sudah ada di macOS.

**Bisakah RcloneView me-mount dengan FUSE-T atau FSKit?** Tidak. Jendela mount-nya menggunakan nfsmount. FUSE-T dan FSKit adalah opsi untuk baris perintah rclone, di luar RcloneView.

**Mengapa folder yang di-mount terlihat kosong?** Lokasi mount mungkin berada di dalam Desktop, Dokumen, atau Unduhan, yang dilindungi macOS. Berikan akses seperti di [Tidak Bisa Melihat Folder Lokal di Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac), atau mount ke `/Users/Shared`.

## Apa yang gratis dan apa yang perlu PLUS

- Mount manual, jenis mount Standard dan Media streaming: Gratis.
- Mount Manager, **Remount**, **Open folder**, **Copy path**: Gratis.
- Job Copy, tab Transfer, dan Job History: Gratis.
- Auto mount saat login: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Jika Google Drive yang di-mount terasa lambat saat membuka file, sesuaikan cache berikutnya: [Buat Google Drive yang Di-mount Terasa Seperti Drive for Desktop](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview). Me-mount perpustakaan musik atau video? RcloneView Mobile juga melakukan streaming ke ponsel Anda (PLUS) dan memungkinkan Anda menjelajah & mentransfer di 68 cloud secara gratis: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [apa yang dilakukannya](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [dokumentasi rclone mount](https://rclone.org/commands/rclone_mount/) · [rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/) · [forum rclone: mount di macOS Sequoia](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) · [forum rclone: FUSE-T via FSKit](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) · [forum rclone: nfsmount lambat di macOS](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)

---

**Panduan Terkait:**

- [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Buat Google Drive yang Di-mount Terasa Seperti Drive for Desktop: Pengaturan Cache yang Penting](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Perbaiki Auto Mount yang Tidak Berfungsi saat Startup — Pulihkan Drive Cloud dengan RcloneView](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [rclone Mount untuk Plex dan Jellyfin Tanpa Tersendat: Mount Media Streaming](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
