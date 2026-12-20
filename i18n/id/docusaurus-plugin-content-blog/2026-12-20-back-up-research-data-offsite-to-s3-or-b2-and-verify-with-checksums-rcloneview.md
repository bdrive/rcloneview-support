---
slug: back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview
title: "Cadangkan Data Riset ke Luar Lokasi di S3 atau Backblaze B2 dan Verifikasi Setiap File dengan Checksum — Tanpa Command Line"
authors:
  - alex
description: "Cadangkan data riset ke luar lokasi di Amazon S3 atau Backblaze B2 dengan RcloneView, lalu verifikasi setiap file dengan checksum memakai Enable checksum dan Folder Compare berbasis hash."
keywords:
  - cadangkan data riset ke luar lokasi di S3 atau Backblaze B2 dan verifikasi setiap file dengan checksum
  - pencadangan data riset di luar lokasi
  - verifikasi pencadangan dengan checksum
  - pencadangan data lab ke Amazon S3
  - pencadangan data riset Backblaze B2
  - verifikasi pencadangan cloud MD5 SHA1
  - aturan 3-2-1 data riset
  - perbandingan folder dengan hash
  - GUI checksum rclone
  - RcloneView data riset
tags:
  - RcloneView
  - backup
  - amazon-s3
  - backblaze-b2
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cadangkan Data Riset ke Luar Lokasi di S3 atau Backblaze B2 dan Verifikasi Setiap File dengan Checksum — Tanpa Command Line

:::tip[Jawaban singkat]

- Salin folder data ke bucket S3 atau B2 dengan job Copy yang mengaktifkan **Enable checksum**, lalu jalankan **Compare** dengan **Use hashes for comparison** untuk memastikan setiap file cocok berdasarkan hash.
- Empat langkah, tanpa terminal. Siapkan: bucket beserta kunci aksesnya, data di disk lokal atau server lab yang dapat dijangkau lewat SFTP, dan RcloneView 1.7 atau lebih baru.
- Job Copy, Enable checksum, Folder Compare dengan hash, Dry Run, dan Job History gratis. Eksekusi setiap malam memakai Job Scheduling (PLUS); menyimpan versi yang ditimpa memakai Keep old versions (PLUS).

:::

Keluaran instrumen lab Anda, skrip analisis, dan dataset di balik makalah tahun depan berada di satu workstation atau satu server lab. Dua panduan manajemen data universitas memberi saran yang sama: simpan tiga salinan di dua jenis penyimpanan, salah satunya di luar lokasi ([Indiana University](https://rdc.iu.edu/faqs/storage-compute-analysis/best-practices-for-backing-up-research-data/), [University of Cambridge](https://data.cam.ac.uk/data-management-guide/looking-after-your-data)). Indiana University menambahkan: uji secara rutin bahwa data dapat dipulihkan. Artikel ini membangun salinan di luar lokasi dan pemeriksaan "apakah benar-benar lengkap".

<!-- truncate -->

## Sebelum memulai

- **Persetujuan penyimpanan.** Lokasi di luar situs harus sesuai dengan klasifikasi keamanan data Anda dan merupakan layanan yang disetujui institusi Anda. Tanyakan kepada kantor data riset atau keamanan TI sebelum mengunggah data sensitif. Artikel ini tidak membuat klaim kepatuhan apa pun untuk S3 atau B2.
- **Bucket dan kunci.** Amazon S3: Access Key ID, Secret Access Key, dan region bucket ([panduan kunci AWS](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)). Backblaze B2: Application Key ID dan Application Key ([panduan B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
- **Sumber.** Folder di workstation Anda, drive eksternal, atau server lab yang Anda hubungkan lewat **SFTP** ([panduan SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- **RcloneView 1.7 atau lebih baru** di Windows, macOS, atau Linux. Percobaan ulang job dan Run dari Dry Run berfungsi sejak 1.7.
- **Waktu.** Sekitar 15 menit penyiapan. Unggahan pertama dataset besar bisa memakan waktu berjam-jam atau berhari-hari; pemeriksaan hash setelahnya membaca setiap file lagi.

## Mengapa checksum memerlukan hash yang sama di kedua sisi

Pemeriksaan checksum hanya berfungsi jika kedua ujung dapat melaporkan **jenis** hash yang sama. rclone menyatakannya langsung: untuk memverifikasi checksum antara dua sistem penyimpanan, "they must support a common hash type" ([rclone overview](https://rclone.org/overview/)). Per Desember 2026, tabel itu mencantumkan:

| Penyimpanan | Hash yang dapat dibaca rclone |
|---|---|
| Disk lokal | Semua jenis |
| Server SFTP | MD5, SHA-1 (jika server mengizinkan) |
| Amazon S3 | MD5 |
| Backblaze B2 | SHA-1 |
| Share SMB | Tidak ada |

Disk lokal atau SFTP dan S3 sama-sama memiliki MD5; disk lokal atau SFTP dan B2 sama-sama memiliki SHA-1. Share SMB tidak memiliki hash, sehingga perbandingan hash dari SMB tidak dapat membuktikan apa pun; salinlah dari server lab lewat SFTP, atau dari disk lokal. Untuk file besar, rclone menyimpan hash sebagai metadata tambahan saat mengunggah: `X-Amz-Meta-Md5chksum` di S3 ([rclone S3](https://rclone.org/s3/)) dan `large_file_sha1` di B2 ([rclone B2](https://rclone.org/b2/)). Objek yang diunggah seseorang dengan alat lain mungkin tidak memilikinya, jadi cadangkan dengan alat yang sama dengan yang Anda pakai untuk memverifikasi.

## Langkah 1 — Tambahkan bucket sebagai remote

1. Klik **+ New Remote**.
2. Pilih **Amazon S3** (atau **Backblaze B2**) di tab **Provider**.
3. Masukkan kunci (dan region untuk S3) di tab **Options**, beri nama remote, mis. `lab-offsite`, lalu klik **Save**.
4. Jika data berada di server lab, tambahkan dengan cara yang sama sebagai remote **SFTP**.

Sekarang Anda akan melihat `lab-offsite` di panel Explorer, dengan bucket Anda tercantum. Buat folder seperti `lab-backup/2026` di dalamnya.

## Langkah 2 — Buat job Copy dengan Enable checksum

1. Buka folder data di panel kiri dan `lab-backup/2026` di panel kanan.
2. Klik **Copy** di tab **Home**. Copy tidak pernah menghapus apa pun di bucket.
3. **Configure Storage:** beri nama job `lab-offsite-copy` (hanya huruf, angka, `-`, dan `_`).
4. **Advanced Settings:** centang **Enable checksum**. rclone lalu membandingkan file berdasarkan hash dan ukuran, bukan waktu modifikasi dan ukuran. Biarkan **Retry the entire operation if it fails this many times** pada nilai bawaan 3.

<img src="/support/images/en/howto/rcloneview-basic/sync-advanced-settings-details.png" alt="Langkah Advanced Settings job RcloneView dengan jumlah transfer, opsi Enable checksum, dan jumlah percobaan ulang" class="img-large img-center" />

5. **Filtering Settings:** kecualikan data sementara yang tidak Anda perlukan di luar lokasi, mis. folder `tmp/`. Biarkan kosong untuk mencadangkan semuanya ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)).
6. Klik **Save to Jobs**.

Sekarang Anda akan melihat `lab-offsite-copy` di **Job Manager**.

## Langkah 3 — Dry run, lalu jalankan

1. Di **Job Manager**, pilih job dan klik **Dry run**. Periksa bahwa jumlah file dan ukurannya sesuai dengan folder data.
2. Klik **Run** di pratinjau untuk memulai penyalinan sebenarnya.

Sekarang Anda akan melihat progres, kecepatan, dan jumlah file di tab **Transfer**. Biarkan komputer tetap menyala sampai selesai.

## Langkah 4 — Verifikasi setiap file dengan perbandingan hash

Setelah penyalinan selesai, periksa secara terpisah dari job:

1. Biarkan folder data di kiri dan `lab-backup/2026` di kanan.
2. Klik **Compare** di tab **Home** dengan **Use hashes for comparison** aktif, sehingga file dibandingkan berdasarkan hash, bukan ukuran ([Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
3. Baca ringkasan **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Ringkasan Comparison Completed RcloneView di Windows: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

Hasil yang Anda inginkan: **Left Only 0** dan **Different 0**, dengan setiap file dihitung identik. Pada contoh di atas, 10 file hanya ada di kiri, jadi belum sampai ke tujuan.

4. Jika ada yang hanya di kiri atau berbeda, klik **Show left-only files** dan **Show different files** untuk menampilkannya, lalu jalankan ulang job.

## Periksa bahwa berhasil

1. Buka **Job Manager** dan klik ikon **History** di samping `lab-offsite-copy`.
2. Eksekusi terakhir harus bertuliskan **Completed**. Buka detailnya: **Changed Items** mencantumkan setiap file sebagai Transferred, dan baris Failed adalah yang perlu diselidiki ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
3. Jalankan job sekali lagi. Jika tidak ada yang berubah, eksekusi mentransfer 0 file.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Jendela Job history di RcloneView untuk job pencadangan dengan satu eksekusi Manual bertanda completed, 0 B dan 0 files, serta tombol filter tanggal" class="img-large img-center" />

4. Lakukan uji pemulihan: salin satu subfolder dari bucket ke folder lokal kosong dan buka beberapa file.

<RvCta title="Pencadangan riset di luar lokasi, diperiksa dengan hash" subtitle="Salin data lab ke S3 atau Backblaze B2 dan pastikan setiap file dengan Folder Compare berbasis hash, tanpa menulis perintah rclone." bullets={["Enable checksum gratis di setiap job", "Bandingkan dengan hash, bukan hanya ukuran", "Eksekusi tiap malam dengan Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

Pencadangan yang bergantung pada ingatan Anda untuk mengklik Run akan terlewat di semester yang sibuk. **Job Scheduling** (PLUS — termasuk dalam uji coba gratis 14 hari) menjalankan `lab-offsite-copy` setiap malam dari Langkah 4 dialog job, dan **Simulate** menampilkan waktu eksekusi berikutnya. Jika Anda beralih ke Sync satu arah agar bucket mencerminkan penggantian nama dan pembersihan, aktifkan **Keep old versions** (PLUS): file yang akan ditimpa atau dihapus dipindahkan ke folder cadangan bercap waktu, dan **Versions to keep** memangkas yang lama. Untuk pemeriksaan hash tanpa pengawasan setelah setiap eksekusi, alur kerja **Batch Jobs** (PLUS, uji coba 7 hari) dapat merangkai langkah Copy Folder dengan langkah **Check**, yang gagal ketika ada file berbeda.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Compare menampilkan file berbeda setelah penyalinan | Sumber berubah selama penyalinan, atau kedua sisi tidak memiliki jenis hash yang sama | Jalankan ulang job, lalu bandingkan lagi; salin dari SFTP atau disk lokal, bukan SMB |
| Perbandingan hash berjalan tetapi tidak membuktikan apa pun | Sumber adalah share SMB (tanpa hash) | Tambahkan server lab sebagai SFTP, atau salin dari disk lokal |
| Akses ditolak saat menampilkan atau menulis ke bucket | Kunci tidak memiliki izin untuk bucket itu, atau region salah | Perbaiki izin kunci atau region dan edit remote ([galat akses S3](https://rcloneview.com/support/blog/fix-s3-access-denied-permission-errors-rcloneview)) |
| Job History menampilkan **Errored** | Jaringan terputus saat unggahan panjang | Job mengulang seluruh eksekusi hingga 3 kali; jalankan lagi dan hanya file yang belum ada yang dikirim |
| Beberapa file tampil sebagai **Failed** di Changed Items | Izin atau file yang tidak dapat dibaca di sumber | Pastikan akun Anda dapat membaca file tersebut di sumber, lalu jalankan job lagi ([galat B2](https://rcloneview.com/support/blog/fix-backblaze-b2-sync-errors-rcloneview)) |

## FAQ

**Apakah Enable checksum memperlambat pencadangan?** Fitur ini membaca dan membandingkan hash setiap file, jadi pada dataset besar perkirakan fase pemeriksaan lebih lama daripada eksekusi yang hanya membandingkan ukuran.

**Apakah kecocokan hash menjamin integritas?** Ini memastikan salinan di bucket cocok dengan sumber berdasarkan hash tersebut pada saat pemeriksaan, selama kedua sisi memiliki jenis hash yang sama. Ini tidak menggantikan uji pemulihan atau aturan retensi institusi Anda.

**Bisakah saya memakai OneDrive?** Jika institusi Anda menyetujui OneDrive, langkah yang sama berlaku. Periksa tabel overview rclone untuk jenis hash yang dimiliki kedua sisi sebelum mengandalkan perbandingan.

## Yang gratis dan yang memerlukan PLUS

- Job Copy dan Sync yang dijalankan manual, dengan Enable checksum: Gratis
- Folder Compare dengan Use hashes for comparison: Gratis
- Dry Run dan Job History dengan Changed Items: Gratis
- Job Scheduling dan Keep old versions: PLUS
- Batch Jobs (dengan langkah Check): PLUS, dengan uji coba 7 hari

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah perbandingan hash pertama bersih, jadwalkan job agar salinan di luar lokasi tetap terbaru; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) menjelaskan penjadwal langkah demi langkah.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone overview (jenis hash)](https://rclone.org/overview/) · [Backend Amazon S3 rclone](https://rclone.org/s3/) · [Backend Backblaze B2 rclone](https://rclone.org/b2/)

---

**Panduan Terkait:**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [AWS S3 dan Penyimpanan yang Kompatibel dengan S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Pencadangan 3-2-1 di Rumah: Satu NAS Ditambah Satu Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Atasi Galat Checksum Mismatch Sinkronisasi Cloud di RcloneView](https://rcloneview.com/support/blog/fix-cloud-sync-checksum-mismatch-rcloneview)
- [Verifikasi Integritas File Cloud dengan Fitur Check dan Compare RcloneView](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)

<CloudSupportGrid />
