---
slug: back-up-android-photos-to-onedrive-free-up-space-rcloneview
title: "Cadangkan Foto Android ke OneDrive, Lalu Kosongkan Ruang Ponsel dengan Aman — Hanya Salinan Terverifikasi yang Dihapus"
authors:
  - casey
description: "Cadangkan foto Android ke OneDrive dengan RcloneView Mobile, periksa setiap item, lalu kosongkan ruang ponsel dengan aman: hanya foto yang cocok dengan salinannya di OneDrive yang dihapus."
keywords:
  - Cadangkan foto Android ke OneDrive, lalu kosongkan ruang ponsel dengan aman
  - pencadangan foto Android ke OneDrive
  - kosongkan ruang ponsel setelah pencadangan Android
  - hapus foto yang sudah dicadangkan dari ponsel dengan aman
  - aplikasi pencadangan foto Android OneDrive
  - RcloneView Mobile Free up space
  - RcloneView Mobile Media Backup OneDrive
  - Android 11 kosongkan ruang foto
  - penyimpanan ponsel penuh foto OneDrive
tags:
  - RcloneView
  - mobile
  - android
  - onedrive
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cadangkan Foto Android ke OneDrive, Lalu Kosongkan Ruang Ponsel dengan Aman — Hanya Salinan Terverifikasi yang Dihapus

:::tip[Jawaban singkat]

- **Media Backup** (PLUS) di RcloneView Mobile menyalin foto dan video Android Anda ke folder OneDrive. Setelah itu **Free up space** (PLUS) hanya menghapus dari ponsel item yang cocok dengan salinannya di OneDrive, dan menaruhnya di tempat sampah selama 30 hari.
- Tujuh langkah, semuanya di ponsel: aktifkan PLUS, tambahkan OneDrive, jalankan pencadangan, jalankan pemeriksaan integritas, lalu pemeriksaan ruang dan penghapusan. Free up space memerlukan Android 11 atau lebih baru.
- Menambahkan OneDrive dan menjelajahinya gratis. Media Backup dan Free up space adalah PLUS; di Android aktivasinya dengan kunci lisensi, atau impor QR dari RcloneView Desktop.

:::

Ponsel Anda memberi tahu bahwa penyimpanan hampir penuh, sebagian besar berisi rol kamera, dan Anda sudah membayar OneDrive lewat Microsoft 365. Anda ingin foto masuk ke OneDrive dulu lalu dihapus dari ponsel, tanpa server yang harus dijalankan dan tanpa risiko menghapus foto yang tidak pernah sampai ke cloud.

<!-- truncate -->

## Sebelum memulai

- Ponsel Android. Media Backup (PLUS) berjalan di Android 7.0 atau lebih baru; Free up space (PLUS) memerlukan Android 11 atau lebih baru.
- Akun OneDrive (pribadi atau kantor) dengan ruang untuk rol kamera, beserta data login-nya.
- Lisensi PLUS untuk kedua fitur. Aplikasi ini tidak punya uji coba di dalam aplikasi.
- Waktu dan daya untuk proses pertama: seluruh pustaka diunggah, jadi mulailah dengan Wi-Fi dan pengisi daya tersambung.

RcloneView Mobile berkomunikasi langsung dengan OneDrive, salah satu dari 68 cloud yang didukungnya. Tidak ada yang berjalan di antara ponsel dan Microsoft, dan tidak ada akun RcloneView yang perlu dibuat.

## Penyiapan

### Langkah 1 — Pasang aplikasi dan aktifkan PLUS

1. Pasang **RcloneView: Photo Backup** dari Google Play.
2. Buka **Settings**, lalu License Management, dan ketuk **Register license**. Masukkan email Anda dan kunci 16 karakter.

Sekarang Anda akan melihat "Lifetime License" atau "Subscription · until \{date\}" di **Settings**, bukan "Using RcloneView for free". Jika RcloneView Desktop sudah memiliki PLUS, impor QR di Langkah 2 ikut membawa lisensinya, dan Anda bisa melewati langkah ini.

### Langkah 2 — Tambahkan OneDrive

Pilih salah satu dari dua cara:

1. **Dari ponsel:** ketuk **Add manually**, cari `OneDrive` di "Add a cloud", lalu masuk ke Microsoft di halaman yang terbuka di dalam aplikasi.
2. **Dari RcloneView Desktop:** jika OneDrive sudah menjadi remote di sana ([cara menambahkannya](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)), klik **Send to Mobile** di tab **Remote** desktop. Di ponsel, ketuk **Import from Desktop** → **Start QR Scan**, masukkan PIN 6 digit, lalu **Import**. QR kedaluwarsa setelah 60 detik.

Sekarang Anda akan melihat OneDrive di bawah "My clouds" pada tab **Home**. Buka sekali untuk memastikan login berfungsi.

### Langkah 3 — Pilih folder OneDrive

1. Buka tab **Media Backup**, lewati pengantar, dan izinkan akses ke foto dan video.
2. Di "Where do we back up?", pilih remote OneDrive Anda.
3. Tetapkan folder cadangan seperti `Pictures/phone-backup`, agar cadangan terpisah dari yang disimpan perangkat lain di OneDrive.

Sekarang Anda akan melihat OneDrive terpilih dan jalur lengkap di pratinjau.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Layar Where do we back up? di RcloneView Mobile dengan remote demo Home NAS WebDAV terpilih, remote demo lain terdaftar, media-backup sebagai folder cadangan, dan pratinjau jalur tujuan" class="img-phone img-center" />

Tangkapan layar diambil di iPhone dengan remote demo; daftar Anda akan menampilkan OneDrive. Satu ponsel mencadangkan ke satu tujuan.

### Langkah 4 — Pilih tata letak dan aturan, lalu mulai

1. Di "Folder layout", biarkan **Year / Month folders** (disarankan).
2. Di "Backup rules", biarkan **Only on Wi-Fi** aktif dan **Minimum battery** di 30%. Biarkan **Photos** dan **Videos** aktif.
3. Ketuk **Start backup**.

Sekarang Anda akan melihat "Looking through your media", lalu penghitung unggahan. File tiba dalam format aslinya: HEIC tetap HEIC, dan pasangan RAW+JPG keduanya diunggah.

Biarkan aplikasi berjalan di latar belakang. Android menjalankannya sebagai layanan latar depan, tetapi penghemat baterai dari sebagian produsen ponsel menghentikannya: setel penggunaan baterai aplikasi ke **Unrestricted** saat aplikasi menyarankannya.

## Periksa apakah berhasil

Jangan kosongkan ruang apa pun sebelum pemeriksaan ini lulus.

1. Di tab **Media Backup**, tunggu sampai penghitung menunjukkan semua selesai dengan 0 kesalahan.
2. Di "Check backup integrity", ketuk **Run check now**. Aplikasi membandingkan media di ponsel dengan salinan OneDrive dan mengunggah ulang yang hilang.
3. Buka OneDrive di tab **Home** dan masuk ke folder bulan ini.

Sekarang Anda akan melihat "All items verified (\{count\})". "Missing files detected" berarti pemeriksaan menemukan kekurangan dan sedang mengunggahnya; jalankan lagi setelah selesai.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="Media Backup RcloneView Mobile selesai: DONE 48/48 items dengan Done 48, Pending 0, dan Errors 0, aturan pencadangan, dan kartu Check backup integrity" class="img-phone img-center" />

Aktifkan juga **Monthly auto check**, agar perbandingan berulang dengan sendirinya.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Kosongkan ruang ponsel

### Langkah 5 — Jalankan pemeriksaan ruang

1. Di tab **Media Backup**, buka **Delete backed-up photos from phone**.
2. Ketuk **Start check**.

Aplikasi kembali mencocokkan setiap foto dan video dengan salinannya di OneDrive, menggunakan hash dari cloud, ukuran, dan checksum yang dicatat saat unggah. Hanya item yang lolos yang ditawarkan untuk dihapus.

### Langkah 6 — Tinjau yang akan dihapus

1. Baca ringkasannya: berapa item yang bisa dihapus dan berapa ruang yang dipakainya.
2. Lihat item yang dikecualikan dan alasannya, misalnya "Edited — the original wasn't backed up" atau "Saved with another original (such as RAW) that wasn't backed up". Item tersebut tetap di ponsel.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Tinjauan pengosongan ruang di RcloneView Mobile: 48 items can be removed, sekitar 136 MB, baris verifikasi Verified by cloud hash 0 · by size 48, kisi bulanan foto yang dipilih, dan tombol Remove 48 (136 MB)" class="img-phone img-center" />

Baris "Verified by cloud hash … · by size …" menunjukkan bagaimana setiap item dicocokkan. Tangkapan layar (diambil di iPhone) berasal dari server demo yang tidak melaporkan hash, jadi ke-48 item di sana dicocokkan berdasarkan ukuran.

### Langkah 7 — Hapus dan pertahankan jaring pengaman

1. Ketuk `Remove {count} ({size})`.

Sekarang Anda akan melihat ruang kosong ponsel bertambah. Item yang dihapus masuk ke tempat sampah sistem Android dan **Trash** milik aplikasi, dan bisa dipulihkan selama 30 hari. Salinan di OneDrive tidak pernah disentuh.

## iPhone dan Android

| | Android | iPhone |
|---|---|---|
| Free up space | Android 11 atau lebih baru | Tersedia; dengan Foto iCloud aktif, penghapusan juga sampai ke perangkat Apple Anda yang lain |
| Ke mana item yang dihapus pergi | Tempat sampah sistem dan **Trash** di aplikasi, 30 hari | "Baru Dihapus", 30 hari |
| Pencadangan di latar belakang | Layanan latar depan; penggunaan baterai **Unrestricted** | iOS menentukan kapan aplikasi berjalan; sebagian besar unggahan terjadi saat aplikasi terbuka |
| Mendapatkan PLUS | Kunci lisensi, atau impor QR dari RcloneView Desktop | Pembelian dalam aplikasi, kunci lisensi, atau impor QR |

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| "Media backup is a PLUS feature" | Tidak ada lisensi PLUS di ponsel | **Register license**, atau impor QR dari RcloneView Desktop |
| Login OneDrive kantor meminta persetujuan admin | Organisasi Anda memblokir aplikasi yang belum disetujui; aplikasi masuk dengan client ID bersama milik rclone | Minta admin Anda menyetujuinya (Path A di ["Need admin approval" saat menghubungkan OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)) |
| Item gagal setelah berminggu-minggu berjalan baik | Login OneDrive kedaluwarsa | Gunakan "Re-authenticate" pada cloud, lalu **Retry** |
| Unggahan berhenti saat layar mati | Manajemen baterai menjeda aplikasi | Setel penggunaan baterai ke **Unrestricted** |
| Item yang ditawarkan untuk dihapus lebih sedikit dari perkiraan | Item tidak cocok dengan salinan cloud-nya, atau sudah diedit | Baca alasan pengecualian; jalankan **Run check now** lalu periksa lagi |

## FAQ

**Apakah menghapus foto dari ponsel juga menghapusnya dari OneDrive?** Tidak. Free up space hanya menyentuh ponsel, dan Media Backup tidak pernah menghapus file di cloud.

**Saya menghapus foto yang ingin saya simpan di ponsel. Bisakah dikembalikan?** Bisa, selama 30 hari dari tempat sampah sistem atau **Trash** di aplikasi. Setelah itu, unduh dari OneDrive di penjelajah file aplikasi.

**Apakah saya perlu menyiapkan server, seperti aplikasi foto yang di-host sendiri?** Tidak. Aplikasi terhubung langsung ke OneDrive; server rumah bersifat opsional, bukan wajib.

## Apa yang gratis dan apa yang memerlukan PLUS

- Menambahkan OneDrive, impor QR dari desktop, menjelajah dan mengunduh: Gratis.
- Media Backup dan Check backup integrity: PLUS.
- Free up space: PLUS (Android 11+).

iPhone: beli PLUS sebagai pembelian dalam aplikasi. Android: aktifkan dengan kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah rol kamera aman di OneDrive, lihat apa lagi yang bisa dilakukan aplikasi ini dengan cloud tersebut di [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud). Sudah memakai RcloneView Desktop? Impor semua remote-nya dengan satu QR, dan satu lisensi PLUS berlaku untuk kedua aplikasi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Panduan terkait:**

- [Login Otomatis (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: cadangkan, streaming, dan sinkronkan ponsel dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Penyimpanan Google Penuh? Terus Cadangkan Foto Ponsel Baru di Cloud Lain — OneDrive, Dropbox, atau pCloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [Pencadangan 3-2-1 di Rumah: NAS Ditambah Satu Cloud, Disiapkan dari Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
