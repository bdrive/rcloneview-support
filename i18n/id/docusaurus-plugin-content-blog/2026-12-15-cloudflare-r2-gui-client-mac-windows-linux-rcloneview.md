---
slug: cloudflare-r2-gui-client-mac-windows-linux-rcloneview
title: "Klien GUI Cloudflare R2 untuk Mac, Windows, dan Linux — Jelajahi, Mount, dan Unggah ke Bucket"
authors:
  - casey
description: "Gunakan RcloneView sebagai klien GUI Cloudflare R2 di Mac, Windows, dan Linux: hubungkan dengan token API, jelajahi bucket, mount satu bucket sebagai drive, dan atur unggahan besar."
keywords:
  - Klien GUI Cloudflare R2 untuk Mac, Windows, dan Linux
  - klien GUI Cloudflare R2
  - aplikasi desktop Cloudflare R2
  - jelajahi bucket Cloudflare R2
  - mount Cloudflare R2 sebagai drive
  - pengelola file Cloudflare R2
  - rclone Cloudflare R2 GUI
  - Cloudflare R2 SignatureDoesNotMatch rclone
  - unggah file besar ke Cloudflare R2
tags:
  - RcloneView
  - cloudflare-r2
  - object-storage
  - s3-compatible
  - mount
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Klien GUI Cloudflare R2 untuk Mac, Windows, dan Linux — Jelajahi, Mount, dan Unggah ke Bucket

:::tip[Jawaban singkat]

- RcloneView terhubung ke Cloudflare R2 melalui backend S3 milik rclone: masukkan Access Key ID dan Secret Access Key dari token API R2 serta endpoint akun Anda ke sebuah formulir, dan bucket Anda terbuka di penjelajah file.
- Lima langkah, sekitar 10 menit, di Windows, macOS, atau Linux. Anda memerlukan akun Cloudflare dengan R2, token API, dan Account ID. Tanpa terminal dan tanpa prompt `rclone config`.
- Menjelajah, mengunggah, me-mount bucket, dan mengatur unggahan per tugas gratis. Mount otomatis saat startup (PLUS) dan unggahan terjadwal dengan Job Scheduling (PLUS) adalah fitur berbayar.

:::

Anda mengirim aset statis, checkpoint model, atau dump database tiap malam ke R2, dan dasbor Cloudflare cukup untuk satu file tetapi lambat untuk folder berisi 4.000 file. CLI bisa dipakai, tetapi Anda hanya ingin melihat bucket, menyeret file masuk dan keluar, dan membuka objek tanpa menulis flag.

<!-- truncate -->

## Sebelum memulai

- **Akun Cloudflare dengan R2 aktif** dan setidaknya satu bucket.
- **Account ID Anda**, ditampilkan di tab **Settings** bucket di bawah **S3 API** pada dasbor Cloudflare.
- **RcloneView 1.7 atau lebih baru.** Windows: installer x64. macOS: 12.7 atau lebih baru, Intel dan Apple Silicon. Linux: x86_64 atau aarch64 dengan desktop (X11 atau Wayland) dan GTK 3. Mount di Linux memerlukan FUSE (disarankan fuse3).
- **Sekitar 10 menit.** Sebagian besar untuk membuat token di Langkah 1.

## Langkah 1 — Buat token API R2

1. Di dasbor Cloudflare, buka **R2 Object Storage** → **Overview** dan klik **Manage** di samping **API Tokens**.
2. Klik **Create API Token** dan beri nama seperti `rcloneview-laptop`.
3. Pilih izin. **Admin Read & Write** dapat menampilkan daftar dan membuat bucket. **Object Read & Write** membatasi token untuk membaca, menulis, dan menampilkan daftar objek di bucket yang Anda pilih ([dokumentasi Cloudflare R2](https://developers.cloudflare.com/r2/api/tokens/), per Desember 2026).
4. Klik **Create API Token** dan salin **Access Key ID** serta **Secret Access Key**. Secret hanya ditampilkan sekali.

Sekarang Anda seharusnya memiliki tiga nilai: Access Key ID, Secret Access Key, dan endpoint `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`. Bucket yang dibuat di yurisdiksi EU menggunakan `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com` sebagai gantinya ([lokasi data Cloudflare R2](https://developers.cloudflare.com/r2/reference/data-location/), per Desember 2026). [Panduan kredensial Cloudflare R2](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) menunjukkan setiap layar dasbor.

## Langkah 2 — Tambahkan remote R2 di RcloneView

1. Di tab **Remote**, klik **New Remote** dan pilih **Cloudflare R2**. Formulir **Add Cloudflare R2** terbuka dengan **provider** sudah disetel ke **Cloudflare**.
2. Masukkan **Remote name**, misalnya `R2`.
3. Tempel key ke **access_key_id** dan secret ke **secret_access_key**.
4. Masukkan endpoint akun Anda di **endpoint**.

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-01.png" alt="Formulir Add Cloudflare R2 di RcloneView pada macOS dengan Remote name Cloudflare R2, provider Cloudflare, kolom access_key_id dan secret_access_key kosong, dropdown endpoint, Show advanced options, serta tombol Cancel dan Add Remote" class="img-large img-center" />

5. Jika token Anda menggunakan **Object Read & Write**, klik **Show advanced options** dan setel opsi rclone `no_check_bucket` ke `true`. Dokumentasi rclone menyebutkan token tingkat objek mungkin memerlukannya agar unggahan berfungsi ([dokumentasi S3 rclone](https://rclone.org/s3/)). Daftar lanjutan juga berisi opsi backend S3 rclone lainnya, seperti `upload_concurrency` (default 4) dan `force_path_style`:

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-02.png" alt="Formulir Add Cloudflare R2 dengan opsi lanjutan ditampilkan, digulir ke upload_concurrency dengan nilai default 4, di antara role_external_id dan force_path_style yang disetel ke true" class="img-large img-center" />

6. Klik **Add Remote**.

Sekarang Anda seharusnya melihat remote baru terbuka di panel Explorer, menampilkan bucket Anda. RcloneView menulis remote ke `rclone.conf` yang sama dengan yang dibaca CLI rclone, sehingga `rclone lsf R2:` di terminal juga melihatnya. Untuk formulir S3 umum, lihat [AWS S3 dan Kompatibel S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Langkah 3 — Jelajahi bucket dan pindahkan file

1. Buka `R2` di panel kiri dan folder lokal (atau cloud lain) di panel kanan.
2. Klik dua kali bucket untuk membukanya. Dengan token **Object Read & Write**, daftar bucket bisa tetap kosong karena token tidak dapat menampilkan daftar bucket; ketik `R2:your-bucket` di bilah jalur dan tekan Enter.
3. Seret file dari panel kanan ke dalam bucket. Antar remote yang berbeda, seret dan lepas menyalin, sehingga file sumber tetap di tempatnya.
4. Klik kanan objek mana pun untuk **Download**, **Rename**, **Delete**, atau **Get Size**. Klik kanan bilah jalur dan pilih **Copy Full Path (with Remote)** untuk menyalin `R2:bucket/path` agar dipakai dengan CLI.

Tata letak dua panel terlihat seperti ini; di sini Google Drive di kiri dan remote alias MEGA di kanan, dan dengan R2 serta disk lokal Anda hasilnya sama:

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="RcloneView di macOS dalam mode gelap dengan dua panel Explorer: folder Clients Google Drive di kiri dan folder Clients MEGA di kanan, masing-masing dengan tiga folder klien" class="img-large img-center" />

Sekarang Anda seharusnya melihat objek yang diunggah di daftar bucket beserta ukuran dan tanggal modifikasinya. Memilih satu gambar atau PDF membuka panel pratinjau. [Panduan Manajemen File](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage) membahas setiap aksi klik kanan.

## Langkah 4 — Mount bucket sebagai drive

1. Buka bucket di Explorer dan klik ikon **Mount** di toolbar panel.
2. Pilih **Standard** ("For opening and saving files, such as documents and photos").
3. Atur **Mount location**: **Auto** atau huruf drive di Windows; jalur folder di macOS dan Linux (gunakan **Browse**).
4. Klik **Save and mount**.

Sekarang Anda seharusnya melihat bucket di File Explorer, Finder, atau pengelola file Linux Anda, dan **Mount Manager** menampilkannya sebagai **Mounted**. Mode cache default, **writes**, memungkinkan editor menyimpan file seperti biasa. Mount manual gratis; [panduan mount](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) menjelaskan setiap opsi.

<RvCta title="Bucket R2 Anda di penjelajah file" subtitle="Hubungkan Cloudflare R2 dengan formulir token, seret file masuk dan keluar, dan mount bucket sebagai drive di Windows, macOS, atau Linux." bullets={["rclone.conf yang sama dengan CLI rclone", "Mount manual gratis", "Mount otomatis saat startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Langkah 5 — Unggah folder besar dengan tugas Copy

Menyeret cukup untuk beberapa file. Untuk folder rilis atau cadangan 40 GB, gunakan tugas agar Anda mendapat pratinjau, percobaan ulang, dan catatan.

1. Di tab **Home**, klik **Copy**.
2. Di **Configure Storage**, pilih folder lokal sebagai sumber dan `R2:your-bucket/backups` sebagai tujuan.
3. Di **Advanced Settings**, atur **Upload concurrency** jika perlu. Ini menyetel `upload_concurrency` rclone hanya untuk tugas ini, sehingga Anda bisa menurunkannya untuk koneksi yang tidak stabil tanpa mengubah remote. **Retry the entire operation if it fails this many times** default-nya 3.
4. Klik **Dry run**, periksa daftarnya, lalu klik **Run**.

Sekarang Anda seharusnya melihat tugas di tab **Transfer** dengan progres, kecepatan, dan jumlah file, serta waktu **Completed at** saat selesai.

## Periksa bahwa berhasil

1. Letakkan folder sumber lokal di panel kiri dan tujuan R2 di panel kanan.
2. Di tab **Home**, klik **Compare**, lalu aktifkan **Show left-only files** dan **Show different files**.
3. Daftar kosong berarti setiap file tiba dengan ukuran yang sama. Di **Job Manager**, riwayat tugas menampilkan **Completed** beserta ukuran total dan jumlah file.

## Lebih jauh

Jadikan unggahan berjalan tiap malam dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari): simpan tugas dengan **Save to Jobs**, lalu pilih mode **Simple** → **Every day** di langkah 4 dialog tugas ([Penjadwalan Tugas dan Eksekusi Otomatis](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)). Aktifkan Auto mount (PLUS) di pengaturan mount agar bucket di-mount setiap kali RcloneView dimulai.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| `SignatureDoesNotMatch ... status code: 403` pada file besar sementara file kecil berhasil diunggah | Unggahan multipart gagal di tengah jalan | Turunkan **Upload concurrency** di tugas dan jalankan ulang. Di forum rclone, [seorang pengguna melaporkan](https://forum.rclone.org/t/still-getting-the-signaturedoesnotmatch-problem-with-cloudflare-r2/41778) bahwa beralih dari Wi-Fi ke koneksi kabel memperbaikinya. Selengkapnya di [Memperbaiki error unggahan Cloudflare R2](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview) |
| Remote terbuka tetapi tidak menampilkan bucket, atau muncul error akses | Token adalah **Object Read & Write** dan tidak dapat menampilkan daftar bucket | Ketik `R2:your-bucket` di bilah jalur (Langkah 3) |
| Menjelajah berhasil tetapi unggahan gagal dengan error akses | Token tingkat objek tanpa `no_check_bucket` | Edit remote, **Show advanced options**, setel `no_check_bucket` ke `true` |
| Bucket yang terlihat di dasbor tidak ditemukan | Bucket berada di yurisdiksi EU | Ubah **endpoint** ke alamat `.eu.r2.cloudflarestorage.com` |
| Mount gagal di Linux | FUSE tidak ada | Instal fuse3 dari distribusi Anda, lalu mount lagi |

## FAQ

**Bisakah saya menjalankannya di server tanpa tampilan (headless)?** Tidak. RcloneView adalah GUI desktop. Di server, jalankan rclone itu sendiri dan hubungkan RcloneView ke sana dari desktop Anda melalui **Rclone Connections**.

**Apakah juga bisa untuk Amazon S3 atau Backblaze B2?** Ya. Tambahkan masing-masing sebagai remote tersendiri dan salin antar panel, seperti di [Kelola S3, Wasabi, dan Cloudflare R2 secara terpusat](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview).

## Yang gratis dan yang memerlukan PLUS

- Remote R2, Explorer, seret dan lepas, pratinjau: gratis.
- Mount manual dan Mount Manager: gratis.
- Tugas Copy dengan Dry run, **Upload concurrency**, dan Folder Compare: gratis.
- Mount otomatis saat startup: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Pindah dari penyimpanan objek lain? [Migrasi Amazon S3 ke Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview) menggunakan remote yang baru saja Anda tambahkan sebagai tujuan.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Cloudflare R2: token API](https://developers.cloudflare.com/r2/api/tokens/) · [Cloudflare R2: lokasi data](https://developers.cloudflare.com/r2/reference/data-location/) · [Cloudflare R2: rclone](https://developers.cloudflare.com/r2/examples/rclone/) · [rclone: Amazon S3 (bagian Cloudflare R2)](https://rclone.org/s3/)

---

**Panduan Terkait:**

- [Cara Mendapatkan Kredensial dan Endpoint Cloudflare R2](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)
- [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Memperbaiki Error Unggahan Cloudflare R2](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview)
- [Migrasi Amazon S3 ke Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)
- [Kelola S3, Wasabi, dan Cloudflare R2 secara Terpusat](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)

<CloudSupportGrid />
