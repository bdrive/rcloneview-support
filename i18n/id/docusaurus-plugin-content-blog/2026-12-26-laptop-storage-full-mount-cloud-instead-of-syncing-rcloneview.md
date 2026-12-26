---
slug: laptop-storage-full-mount-cloud-instead-of-syncing-rcloneview
title: "SSD Laptop Penuh? Mount Cloud Anda sebagai Drive, Bukan Menyinkronkan Semuanya"
authors:
  - tayson
description: "SSD laptop penuh oleh file cloud yang disinkronkan? Mount Google Drive, OneDrive, atau Dropbox sebagai drive dengan RcloneView, batasi cache, lalu hapus salinan lokal dengan aman."
keywords:
  - 'SSD laptop penuh mount cloud sebagai drive'
  - 'penyimpanan laptop penuh sinkronisasi cloud'
  - 'mount penyimpanan cloud alih-alih sinkronisasi'
  - 'mount Google Drive tanpa sinkronisasi'
  - 'mount OneDrive sebagai huruf drive'
  - 'mount Dropbox sebagai drive jaringan'
  - 'mencegah sinkronisasi cloud memenuhi SSD'
  - 'rclone mount ukuran cache laptop'
  - 'RcloneView mount'
tags:
  - RcloneView
  - mount
  - google-drive
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SSD Laptop Penuh? Mount Cloud Anda sebagai Drive, Bukan Menyinkronkan Semuanya

:::tip[Jawaban singkat]

- Mount Google Drive, OneDrive, atau Dropbox di RcloneView. File tetap berada di cloud, Anda membukanya dari File Explorer atau Finder, dan disk hanya menyimpan cache yang ukurannya Anda tentukan.
- Lima langkah, tanpa terminal: hubungkan cloud, buat mount, batasi cache, jalankan mount, lalu hapus salinan sinkronisasi lama dengan urutan yang benar. Anda memerlukan koneksi internet untuk membuka file.
- Mount dan pengaturan cache gratis. Mount ulang dengan sendirinya saat aplikasi dimulai adalah Auto mount (PLUS).

:::

Laptop Anda memiliki SSD 256 GB, dan folder sinkronisasi Google Drive, OneDrive, serta Dropbox telah menghabiskan sebagian besarnya. Dalam seminggu Anda mungkin hanya membuka selusin file itu, tetapi setiap file memiliki salinan penuh di disk. Anda ingin file tersebut mudah dijangkau, hanya saja tidak semuanya disimpan dua kali.

<!-- truncate -->

## Sebelum memulai

- **RcloneView 1.7 atau lebih baru** di Windows, macOS, atau Linux.
- **Driver mount, jika sistem Anda membutuhkannya.** Mount di Windows menggunakan WinFsp; jendela mount menampilkan alamatnya jika Anda masih harus memasangnya. Linux memerlukan FUSE (disarankan fuse3) dan sesi desktop. macOS menggunakan klien NFS bawaannya, jadi tidak ada yang perlu ditambahkan.
- **Ruang kosong beberapa GB** untuk cache.
- **Daftar folder yang Anda perlukan saat offline.** Folder tersebut sebaiknya tetap disinkronkan. Mount tidak dapat membuka file tanpa koneksi.

## Sinkronisasi, hanya online, atau mount: apa yang memakai disk Anda

| Metode | Yang tersimpan di SSD | Bisa dipakai offline |
|---|---|---|
| Sinkronisasi penuh, atau "pencerminan" di Google Drive | Salinan lengkap setiap file | Ya |
| File hanya online di aplikasi milik cloud | File yang pernah Anda buka, sampai Anda mengembalikannya menjadi hanya online | Hanya file yang pernah dibuka |
| Mount RcloneView | Cache dengan batas ukuran yang Anda tetapkan | Tidak, anggap sebagai online |

Jika Anda memakai satu cloud dan menyukai aplikasinya, file hanya online mungkin sudah cukup (Langkah 5). Mount lebih masuk akal jika Anda memiliki beberapa cloud, menginginkan batas cache untuk masing-masing, atau tidak ingin menjalankan tiga aplikasi sinkronisasi.

Seorang pengguna di forum rclone ingin Google Drive yang di-mount menyimpan semuanya di disk seperti klien Google, dan mendapat jawaban bahwa [mount tidak bisa melakukan itu](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). Pada laptop yang penuh, justru itulah tujuannya.

## Langkah 1 — Hubungkan cloud Anda

1. Di tab **Remote**, klik **New Remote**.
2. Pilih **Google Drive**, **Microsoft OneDrive**, atau **Dropbox** dan beri nama.
3. Masuk ke akun Anda di jendela browser yang terbuka dan izinkan akses.

Sekarang setiap cloud akan terlihat di **Remote Manager**. [Panduan login otomatis](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) menampilkan layar masuknya. Untuk Google Drive yang akan Anda pakai setiap hari, [buat client ID Anda sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id), karena client ID bersama milik rclone bisa lambat.

## Langkah 2 — Buat mount

1. Di tab **Remote**, klik **Mount Manager**, lalu **New mount**.
2. Pilih remote. Biarkan path kosong untuk seluruh cloud, atau gunakan **Browse** untuk memilih satu folder.
3. Pilih kartu **Standard**, yang ditujukan untuk membuka dan menyimpan dokumen serta foto. **Media streaming** melakukan mount hanya-baca, jadi lewati di sini.
4. Di bawah **Basic**, atur **Mount location**. Di Windows, biarkan `Auto` atau pilih huruf drive yang kosong.
5. Masukkan **Volume name**, misalnya `Work Drive`.

Sekarang remote dan lokasi Anda akan terlihat sudah terisi. Jangan simpan dulu.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Jendela Mount RcloneView di Windows dengan daftar Mount location terbuka, menampilkan Auto, huruf drive yang kosong, C: dan D: ditandai sebagai drive lokal, dan M: yang sudah dipakai oleh mount Google Drive" class="img-large img-center" />

*Layar Windows. Di macOS dan Linux, lokasi mount berupa folder, bukan huruf drive: gunakan **Browse** untuk memilih folder kosong.*

[Panduan mount](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) membahas opsi lainnya.

## Langkah 3 — Batasi cache agar mount tetap kecil

Mount tetap memakai sedikit ruang disk. Tiga kolom di grup **Cache** ini menentukan seberapa banyak.

| Kolom | Untuk SSD yang hampir penuh | Fungsinya |
|---|---|---|
| **Cache mode** | `writes` (bawaan RcloneView) | File yang hanya Anda baca langsung diambil dari cloud. File yang Anda edit atau simpan melewati disk sebelum diunggah |
| **Maximum cache size** | `5G` | Tanpa nilai, rclone tidak menetapkan batas |
| **Cache retention time** | Biarkan kosong (bawaan rclone adalah `1h`) | File cache yang tidak disentuh siapa pun selama waktu ini akan dihapus |

1. Buka grup **Cache** dan pastikan **Cache mode** adalah `writes`.
2. Masukkan `5G` di **Maximum cache size**.

Sekarang ukuran Anda akan terlihat di kolom tersebut, dan nilai bawaan rclone tampil abu-abu di kolom yang kosong.

Batas ini bukan tembok yang mutlak. rclone memeriksanya secara berkala dan tidak dapat mengeluarkan file yang sedang terbuka ([rclone mount: cache file VFS](https://rclone.org/commands/rclone_mount/#vfs-file-caching), per Desember 2026). Sisakan sedikit ruang.

## Langkah 4 — Jalankan mount dan uji dengan file sungguhan

1. Klik **Save and mount**.
2. Di **Mount Manager**, periksa **Status** pada barisnya.
3. Buka menu ⋯ dan klik **Open folder**.
4. Buka sebuah dokumen dari mount, ubah satu kata, simpan, lalu tutup.
5. Lihat file yang sama di situs web cloud tersebut.

Sekarang Anda akan melihat **Mounted** di daftar dan hasil edit Anda secara online. rclone mengunggah file setelah file ditutup dan tidak disentuh selama beberapa detik, jadi tunggulah sebentar.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager RcloneView di Windows dengan folder Music Google Drive yang di-mount di M: dan folder Family Photos Home NAS yang di-mount di P:, keduanya menampilkan status Mounted" class="img-large img-center" />

*Layar Windows. Di macOS dan Linux, kolom **Mount point** menampilkan path folder.*

Ulangi Langkah 1 sampai 4 untuk setiap cloud yang memenuhi disk Anda.

## Langkah 5 — Hapus salinan sinkronisasi dengan urutan yang benar

:::danger[Jangan menghapus file dari folder yang masih disinkronkan]
Selama aplikasi sinkronisasi terhubung, menghapus file di foldernya juga menghapusnya di cloud. Hal yang sama berlaku untuk drive yang di-mount: drive itu menampilkan file cloud yang sebenarnya.
:::

1. Biarkan setiap aplikasi sinkronisasi selesai. Statusnya tidak boleh menampilkan apa pun yang tertunda.
2. Buka situs web cloud dan periksa apakah file terbaru Anda ada di sana.
3. Pilih satu kolom untuk setiap cloud:

| Cloud | Tetap pakai aplikasi, kosongkan ruang | Berhenti memakai aplikasi |
|---|---|---|
| Google Drive | Settings > Preferences > Folders from Drive > **Stream files**, keluar dari Drive for desktop, lalu hapus folder cermin yang lama ([Google](https://support.google.com/drive/answer/13401938)) | Lakukan hal yang sama, lalu biarkan Drive for desktop tertutup |
| OneDrive | Klik kanan folder > **Free up space** ([Microsoft](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)) | Pengaturan OneDrive > **Account** > **Unlink this PC** (**Unlink this Mac** di macOS) ([Microsoft](https://support.microsoft.com/en-us/office/turn-off-disable-or-uninstall-onedrive-f32a17ce-3336-40fe-9c38-6efb09f944b0)), lalu hapus folder lokal |
| Dropbox | Klik kanan folder > **Make online-only** ([Dropbox](https://help.dropbox.com/sync/make-files-online-only)) | Copot aplikasinya, yang membiarkan folder tetap di disk, lalu hapus folder itu ([Dropbox](https://help.dropbox.com/installs/uninstall-dropbox)) |

*Menu vendor per Desember 2026.*

**Periksa ini sebelum menghapus folder OneDrive.** Jika OneDrive mencadangkan Desktop, Dokumen, atau Gambar Anda, file tersebut berada di dalam folder OneDrive. Saat Anda menghentikan pencadangan, Windows menanyakan apakah file disimpan hanya di OneDrive atau hanya di PC Anda; di Mac, file tetap berada di folder OneDrive ([Microsoft](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)). Pindahkan dulu yang ingin Anda simpan di laptop, atau gunakan **Free up space** dan tetap pakai aplikasinya.

Sekarang ruang kosong akan bertambah setelah tempat sampah dikosongkan, dan semua file masih ada di situs web cloud.

## Pastikan berhasil

1. Buka drive yang di-mount di File Explorer atau Finder dan telusuri beberapa folder.
2. Periksa ruang kosong di disk sistem Anda sekarang dan sekali lagi setelah beberapa hari. Jika terus menyusut, turunkan **Maximum cache size**.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="File Explorer Windows terbuka pada drive yang di-mount oleh RcloneView, Home NAS Family Photos (P:), menampilkan dua belas thumbnail foto di folder 2025 Summer" class="img-large img-center" />

*Folder NAS yang di-mount di File Explorer Windows; mount cloud terbuka dengan cara yang sama. Di macOS dan Linux, mount terbuka sebagai folder.*

<RvCta title="Cloud Anda sebagai drive, bukan salinan" subtitle="RcloneView melakukan mount Google Drive, OneDrive, dan Dropbox dari satu jendela dan memungkinkan Anda menetapkan batas cache terpisah untuk masing-masing." bullets={["Mount manual gratis", "Batas ukuran cache untuk setiap mount", "Auto mount saat aplikasi dimulai (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih jauh — siapkan drive setelah komputer dimulai ulang

Mount manual harus dijalankan lagi setelah komputer dinyalakan ulang, dari **Mount Manager** atau ikon tray. Untuk melewatinya:

1. Di **General settings**, aktifkan **Launch at login**.
2. Di **Mount Manager**, lepaskan mount drive tersebut, buka menu ⋯, dan klik **Edit**.
3. Aktifkan **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari) dan simpan.

Sekarang drive akan muncul kembali setelah Anda masuk berikutnya. Jika tidak, Mount Manager menandai barisnya sebagai **Disconnected**.

Setelah salinan sinkronisasi dihapus, cloud mungkin menyimpan salinan terakhir file Anda. Cadangkan dengan job **Copy** ke disk eksternal atau cloud kedua: gratis jika Anda menjalankannya sendiri, atau setiap minggu dengan Job Scheduling (PLUS).

## Jika terjadi masalah

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Disk penuh lagi | **Maximum cache size** kosong, atau **Cache mode** adalah `full` dengan batas yang tinggi | Tetapkan ukuran yang lebih kecil dan mount ulang. Lihat [Memperbaiki error disk penuh karena cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| PDF 30 MB selalu lambat dibuka | Dalam mode `writes`, setiap pembacaan diambil dari cloud | Gunakan `full`, yang juga menyimpan apa yang Anda baca, dengan batas ukuran. Lihat [Memperbaiki file yang lambat dibuka](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| File tidak bisa dibuka di kereta atau pesawat | Mount tidak memiliki koneksi | Biarkan folder itu tetap disinkronkan, atau salin ke disk sebelum berangkat |
| Status menampilkan **Error** | rclone tidak dapat melakukan mount, misalnya karena huruf drive sudah dipakai | Baca alasannya di baris tersebut, perbaiki dengan **Edit**, lalu klik **Remount** |
| Hasil edit belum ada secara online | Laptop masuk mode tidur atau RcloneView tertutup sebelum unggahan selesai | Mount drive lagi dengan pengaturan yang sama; rclone melanjutkan unggahan yang tertunda |

## FAQ

**Bisakah saya menjalankan program atau mengedit video dari mount?** Mount cocok untuk dokumen dan foto. Untuk proyek video dan basis data, salin file kerja ke SSD dan kembalikan setelah selesai.

## Apa yang gratis dan apa yang memerlukan PLUS

- Menghubungkan cloud, mount manual, dan Mount Manager: Gratis.
- Pengaturan mode, ukuran, dan waktu simpan cache: Gratis.
- Auto mount saat aplikasi dimulai: PLUS.
- Job Copy yang Anda jalankan sendiri: Gratis. Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Mulailah dari cloud yang paling banyak memakan ruang, gunakan mount-nya selama beberapa hari, lalu hapus salinan lokal cloud tersebut. Jika Anda siap menjadikannya permanen, ikuti [Mount otomatis saat startup](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone mount](https://rclone.org/commands/rclone_mount/) · [Bantuan Google Drive: streaming dan cerminkan file](https://support.google.com/drive/answer/13401938) · [Microsoft: OneDrive Files On-Demand](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e) · [Dropbox: file hanya online](https://help.dropbox.com/sync/make-files-online-only)

---

**Panduan terkait:**

- [Mount penyimpanan cloud sebagai drive lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Mount otomatis saat startup — drive cloud yang selalu siap di RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Membuat Google Drive yang di-mount terasa seperti Drive for Desktop: pengaturan cache yang penting](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Memperbaiki error disk penuh karena cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
