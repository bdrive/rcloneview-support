---
slug: google-drive-on-linux-mount-sync-without-official-client-rcloneview
title: "Google Drive di Linux pada 2026: Mount dan Sinkronisasi Tanpa Klien Resmi"
authors:
  - jay
description: "Google Drive di Linux tanpa klien resmi: hubungkan di RcloneView, mount di pengelola file, dan sinkronkan satu folder untuk dipakai offline, langkah demi langkah."
keywords:
  - "Google Drive di Linux pada 2026: mount dan sinkronisasi tanpa klien resmi"
  - "Google Drive di Linux"
  - "klien Google Drive Linux"
  - "mount Google Drive Linux"
  - "sinkronisasi Google Drive Linux"
  - "Google Drive Linux GUI"
  - "rclone GUI Linux Google Drive"
  - "folder offline Google Drive Linux"
  - "client ID sendiri Google Drive rclone"
  - "mount otomatis Google Drive Linux"
tags:
  - RcloneView
  - linux
  - google-drive
  - mount
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive di Linux pada 2026: Mount dan Sinkronisasi Tanpa Klien Resmi

:::tip[Jawaban singkat]

- Google tidak menyediakan aplikasi Drive untuk desktop Linux. Hubungkan Drive di RcloneView, mount sebagai folder untuk file sehari-hari, dan jalankan job sinkronisasi untuk folder yang Anda perlukan saat offline.
- Lima langkah. Anda memerlukan akun Google, sesi desktop di X11 atau Wayland, GTK+ 3, dan FUSE. Terminal hanya diperlukan untuk memasang paket.
- Mount, sinkronisasi satu arah, dan Dry Run gratis. Mount saat startup adalah Auto mount (PLUS), dan sinkronisasi terjadwal adalah Job Scheduling (PLUS).

:::

Anda memindahkan desktop ke Linux, sementara dokumen Anda masih di Google Drive. Browser cukup untuk satu file, tetapi Anda ingin Drive ada di pengelola file dan di setiap dialog Simpan, ditambah satu folder proyek yang bisa dibuka di kereta tanpa sinyal.

<!-- truncate -->

## Sebelum memulai

- **Tidak ada aplikasi resmi untuk ditunggu.** Persyaratan sistem Google mencantumkan Drive untuk desktop bagi Windows dan macOS, dan tentang Linux tertulis: "The desktop version isn't available" (versi desktop tidak tersedia) ([Bantuan Google Drive](https://support.google.com/drive/answer/2375082), per Desember 2026).
- **Desktop Linux 64-bit**, x86_64 atau aarch64, yang menjalankan X11 atau Wayland, dengan GTK+ 3. RcloneView adalah aplikasi grafis dan tidak berjalan di server tanpa layar.
- **FUSE untuk mount.** Paket `fuse3` direkomendasikan.
- **RcloneView 1.7 atau lebih baru.** Aplikasi ini sudah menyertakan rclone sendiri, jadi tidak ada lagi yang perlu diunduh.
- **Folder kosong sebagai tempat mount**, misalnya `~/GoogleDrive`.

Mount dan sinkronisasi memecahkan masalah yang berbeda, jadi tentukan per folder:

| Anda ingin… | Gunakan | Letak file |
|---|---|---|
| Membuka, mengedit, dan menyimpan file di seluruh Drive | Mount | Di Google Drive, diambil saat dibuka |
| Mengerjakan folder tanpa koneksi | Job sinkronisasi, Drive → komputer | Salinan lengkap di disk Anda |
| Menyimpan salinan folder lokal di Drive | Job sinkronisasi atau salin, komputer → Drive | Di disk Anda dan di Drive |

## Langkah 1 — Pasang RcloneView

1. Dapatkan paket untuk sistem Anda dari [halaman unduhan](https://rcloneview.com/src/download.html): `.deb` untuk Debian dan Ubuntu, `.rpm` untuk Fedora dan RHEL, atau `.AppImage` untuk distribusi lain.
2. Buka terminal di folder unduhan Anda dan jalankan baris yang sesuai:

```bash
# Debian, Ubuntu and relatives
sudo dpkg -i rclone_view-*-linux-*.deb

# Fedora, RHEL and relatives
sudo rpm -i rclone_view-*-linux-*.rpm

# AppImage
chmod +x RcloneView-*.AppImage && ./RcloneView-*.AppImage
```

3. Pasang `fuse3` dari paket distribusi Anda sendiri jika belum ada.

Sekarang Anda seharusnya melihat jendela RcloneView. Tidak ada paket AUR, Snap, Flathub, atau repositori apt. Versi Linux juga tidak memperbarui diri sendiri, jadi kembalilah ke halaman unduhan untuk versi baru.

## Langkah 2 — Hubungkan Google Drive dengan client ID Anda sendiri

1. Di tab **Remote**, klik **New Remote**, cari `google`, lalu pilih **Google Drive**.
2. Masukkan **Remote name**, misalnya `GDrive`.
3. Baca pemberitahuan di bagian atas. Tanpa `client_id`, remote memakai client ID bersama milik rclone, yang bisa lambat atau gagal dengan error 403.
4. Klik **Show advanced options** dan tempelkan nilai Anda sendiri ke **client_id** dan **client_secret**. Belum punya? **How to create your own client ID** membuka petunjuk rclone, dan [panduan kami](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) menampilkan setiap layar Google Cloud.
5. Klik **Add Remote**, masuk ke Google di browser yang terbuka, lalu izinkan akses.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Dialog penambahan Google Drive di RcloneView dengan pemberitahuan tentang client ID bersama rclone, tautan How to create your own client ID, kolom Remote name, dan Show advanced options" class="img-large img-center" />

Sekarang Anda seharusnya melihat folder Drive di panel Explorer. (Tangkapan layar di sini berasal dari Windows; dialognya memiliki kolom yang sama di Linux.)

Anda bisa membiarkan kedua kolom kosong dan tetap terhubung, tetapi jangan mengandalkannya untuk pemakaian harian. Per Desember 2026, [dokumentasi rclone](https://rclone.org/drive/#making-your-own-client-id) menyatakan client ID bersama sedang dihentikan dan meminta pengguna membuat sendiri. Sementara itu, [postingan penulis rclone pada November 2026](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) menyebutkan bahwa Google justru akan sangat membatasi lajunya mulai 1 April 2027.

## Langkah 3 — Mount Google Drive sebagai folder

1. Di tab **Remote**, klik **Mount Manager**, lalu **New mount**.
2. Pilih `GDrive`. Biarkan path kosong untuk seluruh Drive Saya, atau klik **Browse** dan pilih satu folder.
3. Pilih kartu **Standard**, jenis yang ditujukan untuk membuka dan menyimpan file.
4. Atur **Mount location** ke folder kosong Anda, misalnya `/home/you/GoogleDrive`.
5. Biarkan **Cache mode** pada `writes`, nilai default, lalu klik **Save and mount**.

Sekarang Anda seharusnya melihat baris itu berubah menjadi **Mounted** di Mount Manager. Klik **⋯** › **Open folder** untuk membukanya di pengelola file. [Panduan mount](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) membahas opsi lainnya.

## Langkah 4 — Sinkronkan satu folder untuk kerja offline

Mount memerlukan koneksi. Untuk proyek yang Anda bawa ke kereta, simpan salinan nyata di disk.

1. Buat folder baru yang kosong untuk itu, misalnya `~/Offline/Thesis`. Sinkronisasi membuat tujuan sama dengan sumber dan menghapus file berlebih di sana, jadi jangan pernah mengarahkannya ke folder yang berisi file lain.
2. Di tab **Home**, klik **Sync**.
3. Di **Configure Storage**, gunakan ikon folder untuk mengatur **Source** ke folder Drive dan **Destination** ke folder lokal yang baru.
4. Biarkan **Sync direction** pada **Modifying destination only**.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Dialog Sync RcloneView di Configure Storage dengan Google Drive sebagai sumber, remote kedua sebagai tujuan, Modifying destination only terpilih, dan peringatan bahwa sinkronisasi dapat menghapus data di tujuan" class="img-large img-center" />

5. Klik **Next**, lalu **Dry run**. Periksa berapa banyak file yang akan ditransfer dan dihapus. Pada proses pertama ke folder kosong, seharusnya tidak ada yang dihapus.
6. Klik **Run** di pratinjau.
7. Untuk memakai ulang pengaturan ini, klik **Save to Jobs** dan beri nama seperti `thesis-offline`.

Sekarang Anda seharusnya melihat file berdatangan di tab **Transfer**. Pada tangkapan layar, tujuannya adalah cloud lain; untuk salinan offline, tujuan Anda adalah folder lokal.

Editan yang Anda buat di salinan offline tidak kembali ke Drive. Sinkronisasi berikutnya menimpanya dengan versi Drive, jadi simpan perubahan melalui mount, atau jalankan job salin terpisah dari komputer ke Drive. **Bidirection** menggabungkan kedua sisi, tetapi masih Beta, jadi jangan percayakan satu-satunya salinan Anda kepadanya. [Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview) membandingkan jenis-jenis job.

## Langkah 5 — Kembalikan mount setelah reboot

Mount yang Anda mulai secara manual hilang setelah restart. **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari) memulainya lagi:

1. Di **Mount Manager**, buka **⋯** › **Edit** pada baris `GDrive` dan aktifkan **Auto mount**.
2. Di **Settings** › **General**, aktifkan **Launch at login**. Tambahkan **Start minimized** jika Anda hanya menginginkan ikon tray.

Sekarang Anda seharusnya melihat `GDrive` ditandai di kolom **Auto**. Setelah login berikutnya, folder terisi begitu RcloneView berjalan. Dengan lisensi gratis, mulai mount sendiri dari menu **Mount** pada ikon tray.

## Pastikan berhasil

1. Simpan file teks kecil ke `~/GoogleDrive` dari aplikasi apa pun. Tunggu beberapa detik, lalu buka drive.google.com: file itu ada di sana.
2. Buka **Job Manager** dan klik ikon **History** di samping job yang tersimpan. Setelah dijalankan dari Job Manager, **Status** menampilkan **Completed**, beserta jumlah file dan ukuran total.
3. Matikan Wi-Fi dan buka file dari `~/Offline/Thesis`. File terbuka dari disk Anda.

<RvCta title="Hadirkan Google Drive di pengelola file Linux Anda" subtitle="RcloneView melakukan mount Google Drive sebagai folder dan menyinkronkan folder yang Anda perlukan saat offline, dari satu jendela di desktop Linux Anda." bullets={["Paket native .deb, .rpm, dan AppImage", "Mount manual dan sinkronisasi satu arah gratis", "Auto mount saat startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Langkah lebih jauh

- **Perbarui salinan offline secara terjadwal.** Edit job yang tersimpan dan, di langkah **Scheduling**, pilih **Simple** dan **Every day**. Ini adalah Job Scheduling (PLUS), dan berjalan selama RcloneView terbuka. Lihat [Penjadwalan Job dan Eksekusi Otomatis](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Simpan apa yang akan diganti oleh sinkronisasi.** Aktifkan **Keep old versions** (PLUS) di **Advanced Settings**. File yang ditimpa dan dihapus dipindahkan ke folder pencadangan bertanggal.

## Jika gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Folder lambat dimuat atau mengembalikan 403 | Remote masih memakai client ID bersama rclone | Tambahkan milik Anda sendiri (Langkah 2). Lihat [Google Drive lambat atau 403 dengan rclone](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| Berfungsi seminggu, lalu `invalid_grant` | Aplikasi Google Cloud Anda berstatus **Testing**, di mana login berlaku 7 hari ([Google](https://support.google.com/cloud/answer/15549945), per Desember 2026) | Login lagi, atau publikasikan aplikasinya |
| `"fusermount3": executable file not found in $PATH` | `fuse3` tidak ada | Pasang lalu klik **Remount**. Lihat [perbaikan fusermount3](https://rcloneview.com/support/blog/fusermount3-not-found-in-path-linux-mount-fix-rcloneview) |
| Google Dokumen atau Spreadsheet berukuran 0 byte di mount | rclone tidak bisa mengetahui ukurannya sebelum mengunduhnya ([dokumentasi rclone](https://rclone.org/drive/#limitations-of-google-docs)) | Buka di browser |
| Tidak ada ikon tray | Pustaka AppIndicator tidak ada | Pasang `libayatana-appindicator3-1`. Lihat [Perbaiki ikon tray yang hilang](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview) |

## FAQ

**Apakah Google Dokumen ikut masuk ke folder offline?** Secara default tidak. Filter bawaan RcloneView mengecualikan file Google Docs dari job sinkronisasi. Jika Anda menonaktifkan filter itu di **Filtering Settings**, rclone mengekspornya sebagai file Office seperti `.docx` dan `.xlsx`, menurut [dokumentasinya](https://rclone.org/drive/#import-export-of-google-documents).

**Saya sudah memakai rclone. Apakah harus mulai dari awal?** Tidak perlu. RcloneView bekerja dengan `rclone.conf` standar. **Settings** › **Embedded Rclone** › **Local Rclone config location** menentukan file mana yang dibaca.

## Apa yang gratis dan apa yang perlu PLUS

- Remote Google Drive dan pemberitahuan client ID: gratis.
- Mount manual dan Mount Manager: gratis.
- Sinkronisasi satu arah, job salin, Dry Run, dan Job History: gratis.
- Auto mount, Job Scheduling, dan **Keep old versions**: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Jika file yang sering dibuka terasa lambat, selanjutnya atur cache mount. [Pengaturan Cache yang Penting](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview) ditulis di Windows, tetapi kolomnya sama.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Bantuan Google Drive: persyaratan sistem](https://support.google.com/drive/answer/2375082) · [rclone: Google Drive](https://rclone.org/drive/) · [Forum rclone: tindakan diperlukan bagi pengguna Google Drive](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005) · [Google: Kelola Audiens Aplikasi](https://support.google.com/cloud/answer/15549945)

---

**Panduan Terkait:**

- [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Buat Google Drive yang Di-mount Terasa seperti Drive untuk Desktop](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Penjelasan Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [Mount Otomatis saat Startup](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
