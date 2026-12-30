---
slug: back-up-fieldwork-photos-and-videos-from-your-phone-to-university-onedrive-rcloneview
title: "Cadangkan Foto dan Video Kerja Lapangan dari Ponsel ke OneDrive Universitas Secara Otomatis — dan Verifikasi Hasilnya"
authors:
  - kai
description: "Cadangkan foto dan video kerja lapangan dari ponsel ke OneDrive universitas dengan RcloneView Mobile: folder bertanggal, aturan Wi-Fi, dan pemeriksaan integritas."
keywords:
  - cadangkan foto dan video kerja lapangan dari ponsel ke OneDrive universitas secara otomatis
  - pencadangan foto kerja lapangan
  - cadangkan foto ponsel ke OneDrive universitas
  - pencadangan data penelitian dari ponsel
  - pencadangan foto OneDrive akun kantor atau sekolah
  - foto lapangan folder bertanggal pencadangan cloud
  - verifikasi pencadangan foto ponsel OneDrive
  - Need admin approval OneDrive universitas
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cadangkan Foto dan Video Kerja Lapangan dari Ponsel ke OneDrive Universitas Secara Otomatis — dan Verifikasi Hasilnya

:::tip[Jawaban singkat]

- Arahkan **Media Backup** (PLUS) di RcloneView Mobile ke sebuah folder di OneDrive universitas Anda. Fitur ini mengunggah foto dan video baru ke folder bertanggal, dan **Check backup integrity** (PLUS) membandingkan ponsel dengan cloud.
- Empat langkah di ponsel, diselesaikan sebelum berangkat: akun universitas mungkin memerlukan persetujuan bagian IT untuk aplikasi ini. Di iPhone, sebagian besar pengunggahan terjadi saat aplikasi terbuka.
- Menambahkan dan menjelajahi OneDrive gratis. iPhone: pembelian dalam aplikasi. Android: kunci lisensi, atau impor QR dari RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Anda memotret petak kuadrat, parit galian, lokasi wawancara, atau pembacaan instrumen dengan ponsel, dan selama berhari-hari ponsel itu menyimpan satu-satunya salinan. Anda ingin file-file itu berada di penyimpanan yang disediakan universitas, diurutkan menurut tanggal agar cocok dengan catatan lapangan, dengan bukti bahwa tidak ada yang hilang sebelum ponsel kembali ke saku yang basah.

<!-- truncate -->

## Sebelum berangkat ke lapangan

- **Periksa rencana pengelolaan data Anda.** Boleh tidaknya foto lapangan disimpan di cloud bergantung pada cara institusi Anda mengklasifikasikannya, jadi periksa dulu rencana pengelolaan data atau tanyakan kepada tim data penelitian. Berhati-hatilah terutama dengan orang yang dapat dikenali dan lokasi sensitif: file diunggah dalam format aslinya, dan di Android itu termasuk lokasi yang tertanam.
- **Uji login OneDrive di kampus.** Banyak universitas membatasi aplikasi yang boleh terhubung ke akun kantor atau sekolah. Jika bagian IT harus menyetujuinya, lebih baik Anda mengetahuinya minggu ini, bukan di stasiun lapangan.
- **Ketahui apa yang dicadangkan.** Media Backup (PLUS) mencakup seluruh pustaka foto ponsel, bukan satu album. Jika foto pribadi harus dikecualikan, lihat "Kecualikan foto pribadi" di bawah.
- **Rencanakan rekaman suara secara terpisah.** Rekaman itu bukan foto atau video, jadi Media Backup melewatinya. Ada cara manual gratis di FAQ.
- **Ponsel** dengan iOS 15 atau lebih baru, atau Android 7.0 atau lebih baru, dan lisensi PLUS.

## Siapkan

### Langkah 1 — Pasang aplikasi dan aktifkan PLUS

1. Pasang **RcloneView: Photo Backup** dari Google Play atau App Store.
2. Di iPhone, beli PLUS di dalam aplikasi. Di Android, buka **Settings** dan gunakan **Register license** dengan email dan kunci lisensi Anda, atau bawa lisensinya dengan impor QR dari RcloneView Desktop.

Sekarang Anda akan melihat status lisensi di **Settings**, bukan "Using RcloneView for free".

### Langkah 2 — Hubungkan OneDrive universitas

1. Ketuk **Add manually** dan cari `OneDrive` di pemilih **Add a cloud**.
2. Beri nama yang tidak akan tertukar dengan akun pribadi, misalnya `Uni OneDrive`.
3. Masuk dengan alamat universitas Anda di halaman Microsoft yang terbuka di aplikasi, dan selesaikan verifikasi yang biasa dipakai institusi Anda.

Sekarang Anda akan melihat `Uni OneDrive` di bawah "My clouds" pada tab **Home**. Buka dan periksa apakah Anda mengenali foldernya.

Jika Microsoft justru menampilkan "Need admin approval" atau "Approval required", berhentilah di situ. Universitas Andalah yang menentukan aplikasi mana yang boleh diizinkan pengguna, seperti dijelaskan dalam [ikhtisar persetujuan](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) Microsoft (per Desember 2026), dan tidak ada pengaturan di aplikasi yang dapat mengubahnya. Kirimkan tangkapan layar ke bagian IT bersama [penjelasan pesan ini](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). Jika mereka menolak, tanyakan penyimpanan apa yang mereka dukung: aplikasi ini terhubung langsung ke 68 cloud, termasuk Google Drive dan server SFTP seperti mesin di lab.

### Langkah 3 — Pilih folder dan tata letak tanggal

1. Buka tab **Media Backup**, ikuti pengantarnya, dan izinkan akses ke foto dan video Anda.
2. Di bawah "Where do we back up?", pilih `Uni OneDrive`.
3. Di **Backup folder path**, ketik folder proyek seperti `Fieldwork/phone-photos`, atau ketuk **Browse folders** untuk memilihnya. Ketuk **Continue**.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Layar Where do we back up? di RcloneView Mobile dengan remote WebDAV demo terpilih, tiga remote demo lain, kolom Backup folder path berisi media-backup, Browse folders, pratinjau path, dan tombol Continue" class="img-phone img-center" />

Pratinjau di bawah kolom path menunjukkan ke mana file akan disimpan, dengan remote Anda menggantikan remote demo di tangkapan layar. Aplikasi ini hanya punya satu tujuan pencadangan, jadi pilih akun yang seharusnya menyimpan catatan proyek.

4. Di bawah "Folder layout", pilih **Year / Month / Day folders** dan ketuk **Continue**.

Sekarang Anda akan melihat layar "Backup rules". Dengan satu folder per hari, foto dapat cepat dicocokkan dengan halaman buku catatan yang bertanggal.

### Langkah 4 — Atur aturan dan mulai

1. Di bawah "Backup rules", biarkan **Only on Wi-Fi** aktif (default) jika data seluler terbatas atau mahal.
2. Atur **Minimum battery**. Default-nya 30%; naikkan jika ponsel juga menjadi GPS Anda.
3. Biarkan **Photos** dan **Videos** aktif. Aktifkan **Screenshots** hanya jika Anda merekam pembacaan aplikasi atau peta dengan cara itu.
4. Ketuk **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Layar Backup rules di RcloneView Mobile dengan Only on Wi-Fi aktif, Minimum battery 30%, Photos dan Videos aktif, Screenshots nonaktif, dan tombol Start backup" class="img-phone img-center" />

Sekarang Anda akan melihat "Looking through your media", diikuti kemajuan pengunggahan. Foto yang sudah ada ikut disertakan, jadi biarkan proses pertama ini selesai di rumah dan sisakan hanya file baru untuk perjalanan.

## Di lapangan

Bersiaplah jika pencadangan harus menunggu. Pada koneksi yang putus-putus, pencadangan dijeda dan berlanjut lagi saat aturannya terpenuhi, dan mungkin baru selesai setelah Anda kembali ke kota. Sampai pemeriksaan di bawah lolos, anggap ponsel sebagai satu-satunya salinan.

- **Setiap malam:** sambungkan ke Wi-Fi stasiun atau penginapan, isi daya, dan buka aplikasi.
- **Di iPhone:** biarkan aplikasi terbuka selama mengunggah. iOS yang menentukan kapan aplikasi boleh bekerja di latar belakang.
- **Di Android:** atur penggunaan baterai aplikasi ke **Unrestricted**, agar pengelola baterai ponsel tidak menghentikan pencadangan.
- **Setelah beberapa hari offline:** Anda mungkin melihat "Backup hasn't progressed for a day". Itu pengingat, bukan kehilangan data.

## Periksa apakah berhasil

1. Di tab **Media Backup**, pastikan **Pending** dan **Errors** sama-sama 0.
2. Di tab yang sama, ketuk **Check backup integrity** (PLUS). Aplikasi membandingkan media di ponsel dengan cloud. Pemeriksaan yang sama ada di "Backup settings" sebagai **Run check now**.
3. Di tab **Home**, buka `Uni OneDrive` dan lihat folder untuk hari yang Anda ingat.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Layar Media backup di RcloneView Mobile setelah pemeriksaan integritas: 48 dari 48 item selesai, Pending 0, Errors 0, dan pesan All items verified (48)" class="img-phone img-center" />

Sekarang Anda akan melihat "All items verified" dengan jumlah item Anda. Jika muncul "Missing files detected", aplikasi mengunggah ulang item tersebut; tetaplah terhubung ke Wi-Fi dan ulangi pemeriksaan setelahnya. Untuk proyek panjang, aktifkan **Monthly auto check** di "Backup settings".

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Kecualikan foto pribadi

- **iPhone:** saat iOS meminta akses foto, izinkan hanya foto yang dipilih. Aplikasi lalu menampilkan "Only the photos you selected will be backed up", dan **Change selection** menambahkan lebih banyak. Anda harus menambahkan sendiri foto lapangan setiap harinya.
- **Di kedua ponsel:** gunakan **Exclude from backup** pada item tertentu yang tidak ingin diunggah.
- **Perangkat khusus:** ponsel proyek tanpa isi pribadi menghindarkan masalah ini.

## iPhone dan Android

| | iPhone | Android |
|---|---|---|
| Pencadangan di latar belakang | Saat iOS mengizinkannya; sebagian besar pengunggahan terjadi saat aplikasi terbuka | Tetap berjalan; di beberapa ponsel perlu penggunaan baterai **Unrestricted** |
| Live Photos | Hanya gambar diam yang dicadangkan | — |
| Mendapatkan PLUS | Pembelian dalam aplikasi | Kunci lisensi, atau impor QR dari RcloneView Desktop |

## Jika gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| "Need admin approval" saat login | Universitas membatasi aplikasi yang boleh terhubung | Minta bagian IT menyetujuinya, atau gunakan penyimpanan yang mereka dukung |
| Tidak ada yang terunggah di kamp | Tidak ada Wi-Fi, atau baterai di bawah batas minimum Anda | Isi daya dan sambungkan ke Wi-Fi. Nonaktifkan **Only on Wi-Fi** hanya jika kuota data Anda mencukupi |
| Pengunggahan berhenti dengan pesan login | Login universitas sudah kedaluwarsa | Ketuk **Re-authenticate** dan masuk lagi |
| Ada item di bawah **Errors** | Koneksi terputus, atau cloud menolak file | Baca alasan yang ditampilkan, lalu ketuk **Retry** |

## FAQ

**Bagaimana cara mencadangkan rekaman wawancara?** Simpan atau ekspor ke file ponsel, buka folder proyek di `Uni OneDrive` pada tab **Home**, lalu unggah dengan **Files**. Ini gratis, tetapi manual.

**Jika saya menghapus foto dari ponsel, apakah foto itu hilang dari OneDrive?** Tidak. Aplikasi menyatakan "We never delete cloud files".

**Apakah satu salinan di OneDrive cukup?** Tidak untuk data yang tidak bisa dikumpulkan lagi. Simpan salinan kedua di tempat yang tidak bergantung pada akun yang sama, seperti server lab atau cloud lain; tautan di bagian Langkah berikutnya menunjukkan salah satu caranya.

## Apa yang gratis dan apa yang perlu PLUS

- Menambahkan OneDrive, menjelajahinya, dan mengunggah file secara manual: Gratis
- Media Backup: PLUS
- Check backup integrity: PLUS

iPhone: PLUS adalah pembelian dalam aplikasi. Android: kunci lisensi, atau impor QR dari RcloneView Desktop. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah kembali ke meja kerja, buat salinan kedua: [cadangkan data penelitian ke luar lokasi dan verifikasi dengan checksum](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview). Jika Anda memakai RcloneView Desktop di sana, satu QR membawa semua remote-nya ke ponsel, dan satu lisensi PLUS berlaku untuk kedua aplikasi.

**Dapatkan RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sumber:** [Microsoft: persetujuan pengguna dan admin](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)

---

**Panduan Terkait:**

- [Login Otomatis (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["Need admin approval" saat menghubungkan OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [Cadangkan data penelitian ke luar lokasi dan verifikasi dengan checksum](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Salin file dari HPC universitas atau server lab tanpa command line](https://rcloneview.com/support/blog/copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview)

<CloudSupportGrid />
