---
slug: cancelling-dropbox-copy-everything-out-and-verify-rcloneview
title: "Mau Berhenti Berlangganan Dropbox? Salin Semuanya Dulu dan Pastikan Tidak Ada yang Hilang"
authors:
  - robin
description: "Mau berhenti berlangganan Dropbox? Salin setiap folder ke Google Drive atau OneDrive dengan RcloneView, lalu gunakan Folder Compare gratis untuk membuktikan tidak ada yang hilang sebelum menutup akun."
keywords:
  - "berhenti Dropbox salin semuanya dulu dan pastikan tidak ada yang hilang"
  - "salin semua file Dropbox sebelum berhenti berlangganan"
  - "pindahkan Dropbox ke Google Drive sebelum berhenti"
  - "Dropbox ke OneDrive untuk usaha kecil"
  - "verifikasi migrasi Dropbox tanpa file hilang"
  - "bandingkan folder Dropbox dan Google Drive"
  - "rclone copy Dropbox GUI"
  - "keluar dari Dropbox tanpa kehilangan file"
  - "daftar periksa ekspor Dropbox"
tags:
  - RcloneView
  - dropbox
  - google-drive
  - onedrive
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mau Berhenti Berlangganan Dropbox? Salin Semuanya Dulu dan Pastikan Tidak Ada yang Hilang

:::tip[Jawaban singkat]

- Salin seluruh Dropbox Anda ke Google Drive atau OneDrive dengan satu job Copy, lalu jalankan Folder Compare pada kedua folder. Saat ringkasan menunjukkan **Left Only 0** dan **Different 0**, semuanya sudah sampai.
- 6 langkah, tanpa terminal: hubungkan kedua cloud, buat job Copy, pratinjau, jalankan, bandingkan, lengkapi yang kurang.
- Remote, job Copy, Dry Run, Folder Compare, dan Job History gratis. Mengecualikan folder dari pemeriksaan memerlukan Compare & Filter (PLUS); menjalankan ulang setiap malam hingga peralihan memerlukan Job Scheduling (PLUS).

:::

Anda mengelola kantor kecil, perpanjangan Dropbox sudah dekat, dan tim sudah bekerja di Google Workspace atau Microsoft 365. Tidak ada staf yang mengurus IT, dan ketakutan sebenarnya bukan proses penyalinannya: melainkan baru tahu tiga bulan kemudian bahwa satu folder klien tidak pernah ikut pindah.

<!-- truncate -->

## Sebelum mulai

- **RcloneView 1.7 atau lebih baru** di satu komputer Windows, macOS, atau Linux. File berpindah Dropbox → komputer ini → cloud baru, jadi biarkan komputer tetap menyala dan online selama penyalinan.
- **Login Dropbox** dari akun pemilik file, dan login untuk tujuan (Google Drive atau OneDrive).
- **Folder tujuan** di cloud baru, misalnya `Dropbox-Archive` di tingkat teratas Google Drive. Menyimpan salinan di folder tersendiri membuat pemeriksaan di Langkah 5 lebih rapi.
- **Waktu.** Mulailah setidaknya seminggu sebelum tanggal perpanjangan: akun besar bisa memakan waktu berjam-jam atau berhari-hari, dan Anda perlu ruang untuk menjalankan ulang dan memeriksa.

## Langkah 1 — Hubungkan Dropbox dan cloud baru

1. Di tab **Remote**, klik **+ New Remote**.
2. Di tab **Provider**, pilih **Dropbox**. Masukkan nama remote seperti `OfficeDropbox`. Akun pribadi atau standar tidak memerlukan opsi apa pun.
3. Buka langkah **Save** dan klik **Save**. Jendela browser terbuka: masuk ke Dropbox dan izinkan akses.
4. Ulangi untuk tujuan: **Google Drive** (beri nama `OfficeGDrive`) atau **Microsoft OneDrive**.

Sekarang Anda akan melihat kedua remote di **Remote Manager**, dan masing-masing terbuka di panel Explorer. Jika Anda memakai Dropbox for Business, setel `dropbox_business` ke `true` di **Advanced Options** pada tab **Options**, seperti yang ditunjukkan [panduan Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## Langkah 2 — Buat satu job Copy dari Dropbox ke folder arsip

Gunakan **Copy**, bukan **Sync**. Copy hanya menambah dan memperbarui file di tujuan. Hal ini penting selama masa transisi: jika seseorang merapikan Dropbox pada malam sebelum peralihan, Sync akan ikut menghapus file tersebut di arsip Anda.

1. Buka `OfficeDropbox` di panel kiri dan `OfficeGDrive:Dropbox-Archive` di panel kanan.
2. Di tab **Home**, klik **Copy**. Dialog job terbuka di **Configure Storage** dengan kedua folder sudah terisi.
3. Periksa sumber (root Dropbox, atau folder tim yang Anda tinggalkan) dan tujuannya.
4. Masukkan **Job Name** hanya dengan huruf, angka, `-`, atau `_`, misalnya `dropbox-exit`.
5. Klik **Next**. Di **Advanced Settings**, biarkan nilai bawaan untuk proses pertama. Klik **Next** melewati **Filtering Settings**, lalu **Save to Jobs**.

Sekarang Anda akan melihat `dropbox-exit` di **Job Manager**. Panduan [Membuat job sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) menjelaskan setiap kolom di halaman-halaman ini.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Dialog job RcloneView di Windows pada langkah Configure Storage, dengan Google Drive sebagai sumber, remote alias sebagai tujuan, serta pengaturan arah dan peringatannya" class="img-large img-center" />

*Yang ditampilkan adalah remote demo. Job Copy Anda memakai halaman Configure Storage yang sama, dengan Dropbox di kiri dan folder arsip Anda di kanan.*

## Langkah 3 — Pratinjau dengan Dry run, lalu jalankan

1. Di **Job Manager**, pilih `dropbox-exit` dan klik **Dry run**.
2. Baca pratinjaunya: daftar file yang akan disalin. Job Copy tidak mencantumkan apa pun untuk dihapus. Klik **See details** jika Anda ingin melihat daftar file lengkap.
3. Jika sudah benar, klik **Run** di pratinjau. Job yang dijalankan persis sama dengan yang Anda pratinjau.

Sekarang Anda akan melihat job di tab **Transfer**, dengan progres, jumlah file, dan ukuran. Jika Anda menyalin ke Google Drive dan job berhenti dengan **Google Drive daily upload limit reached**, itu adalah batas unggah harian Google (sekitar 750 GB). Jalankan job lagi keesokan harinya: file yang sudah disalin akan dilewati.

## Langkah 4 — Baca hasilnya di Job History

1. Di **Job Manager**, klik ikon **History** di samping job.
2. Periksa proses terakhir: **Status** harus **Completed**, dengan **Files** dan **Total Size** terisi.
3. Buka detail proses tersebut. **Changed Items** mencantumkan setiap file beserta tindakannya. Cari baris yang ditandai **Failed**.

Status **Completed** berarti job sudah selesai, bukan berarti setiap folder penting sudah ada di arsip. Langkah berikutnya yang memeriksanya.

## Langkah 5 — Bandingkan Dropbox dengan arsip

Folder Compare gratis, dan memeriksa hasilnya dari luar alih-alih memercayai laporan job itu sendiri.

1. Buka `OfficeDropbox` di kiri dan `OfficeGDrive:Dropbox-Archive` di kanan, pada tingkat yang sama dengan yang Anda salin.
2. Di tab **Home**, klik **Compare**.
3. Tunggu ringkasan **Comparison Completed**. Ringkasan ini menghitung file **Left Only**, **Right Only**, **Different**, dan **Identical**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Ringkasan Comparison Completed RcloneView: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

Bacalah seperti ini:

- **Left Only** = file yang masih hanya ada di Dropbox. Angka inilah yang harus mencapai 0.
- **Different** = file ada di kedua sisi tetapi ukurannya berbeda.
- **Right Only** = file yang hanya ada di arsip. Itu wajar jika Anda sendiri menambahkan file di sana.

Perbandingan memeriksa nama dan ukuran. Menurut [tabel ringkasan](https://rclone.org/overview/) rclone (per Desember 2026), Dropbox dan Google Drive (atau OneDrive) menyimpan jenis hash yang berbeda, sehingga perbandingan hash di antara keduanya tidak punya apa pun untuk dicocokkan.

Pada contoh di atas, masih ada 10 file yang belum ada di sisi kanan.

## Langkah 6 — Lengkapi yang kurang dan bandingkan lagi

1. Di tampilan Compare, klik **Show left-only files** dan **Show different files** untuk menyembunyikan semua yang sudah cocok.
2. Pilih file (Ctrl+Klik atau Shift+Klik), lalu klik **Copy →** untuk menyalinnya ke arsip. File yang sudah disalin ditandai sama.
3. Jalankan **Compare** lagi.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Tampilan Compare RcloneView dengan tiga file Music dan file summer_010 sampai summer_012 ditandai Left Only dengan panah hijau, dan sisanya identik" class="img-large img-center" />

Sekarang Anda akan melihat **Left Only 0** dan **Different 0**. Jika banyak file yang kurang, menjalankan ulang job `dropbox-exit` lebih cepat daripada memilihnya satu per satu. Lihat [Membandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) untuk setiap tombol di tampilan ini.

<RvCta title="Tinggalkan Dropbox dengan bukti, bukan harapan" subtitle="RcloneView menyalin Dropbox Anda ke Google Drive atau OneDrive dalam satu job lalu membandingkan kedua sisi, sehingga Anda melihat angka nol sebelum berhenti berlangganan." bullets={["Job Copy dengan pratinjau Dry Run, gratis", "Folder Compare menghitung file yang hilang, gratis", "Kecualikan folder dari pemeriksaan (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Pastikan berhasil

Sebelum berhenti berlangganan, Anda ingin melihat tiga hal di layar:

1. **Job History**: proses terakhir `dropbox-exit` berstatus **Completed** tanpa baris **Failed** di **Changed Items**.
2. **Ringkasan Compare**: **Left Only 0** dan **Different 0** untuk folder yang Anda pindahkan.
3. **Pemeriksaan acak**: buka beberapa file di arsip dari panel Explorer, terutama file terbaru dan file besar.

Jalankan job dan perbandingan sekali lagi pada hari peralihan, setelah tim berhenti menyimpan ke Dropbox. Proses berikutnya hanya menyalin file baru dan yang berubah, jadi putaran terakhir ini singkat.

## Lebih lanjut

Beberapa folder sengaja Anda tinggalkan: folder pribadi lama, area coretan. Folder ini akan muncul sebagai **Left Only** di setiap perbandingan. Compare & Filter (PLUS — termasuk dalam uji coba gratis 14 hari) memungkinkan Anda mengecualikannya sehingga ringkasan hanya menghitung yang memang ingin Anda pindahkan:

1. Di layar Compare, klik ikon **Filter**.
2. Ketik aturan folder, misalnya `Old-Scratch/`, lalu klik **Add**. Aturan itu muncul di kategori **Others**.
3. Centang, klik **OK**, lalu jalankan perbandingan lagi.

Jika transisi memakan waktu beberapa minggu, Job Scheduling (PLUS) dapat menjalankan ulang `dropbox-exit` setiap malam agar arsip tetap terbaru hingga peralihan: edit job, buka langkah **Scheduling**, pilih **Simple** dan **Every day**, lalu klik **Simulate** untuk memeriksa waktunya. RcloneView harus berjalan agar job terjadwal dapat dimulai.

## Saat gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Pemberitahuan `too_many_requests` di log dan job lambat | Dropbox menolak terlalu banyak permintaan atau operasi tulis sekaligus, dan rclone menunggu 15 atau terkadang 300 detik sebelum melanjutkan ([dokumentasi rclone Dropbox](https://rclone.org/dropbox/)) | Turunkan **Number of file transfers** di **Advanced Settings** lalu jalankan ulang. Lihat [Memperbaiki error batas laju Dropbox](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview) |
| Dokumen Dropbox Paper tampil sebagai **Different** atau tiba sebagai `.html` / `.md` | Dokumen Paper diekspor rclone dalam format lain (`--dropbox-export-formats`, bawaan `html,md`) | Memang begitu. Buka file hasil ekspor untuk memastikan isinya ada |
| File yang dibagikan orang lain kepada Anda tidak ada | File yang dibagikan satu per satu tidak ada di folder Anda sendiri; rclone hanya menjangkaunya dalam mode baca-saja `shared_files` | Minta file tersebut ke pemiliknya, atau tambahkan folder bersama ke Dropbox Anda sebelum menyalin |
| **Google Drive daily upload limit reached** | Batas unggah harian Google di tujuan | Jalankan ulang job keesokan harinya; file yang sudah disalin dilewati |
| Job berstatus **Errored** | Sebagian file gagal (jaringan, berganti nama saat disalin) | Buka **Changed Items**, lalu jalankan ulang job dan bandingkan lagi |

## FAQ

**Apakah aplikasi desktop Dropbox harus terpasang?** Tidak. RcloneView masuk ke Dropbox lewat browser dan membaca file langsung dari cloud, jadi tidak ada yang perlu disinkronkan ke hard drive terlebih dahulu.

**Bisakah saya juga menyimpan salinan di drive eksternal?** Bisa. **Add Destination** di halaman **Configure Storage** memberi job Copy tujuan kedua (gratis). Bandingkan masing-masing dengan Dropbox secara terpisah.

## Apa yang gratis dan apa yang butuh PLUS

- Remote Dropbox, Google Drive, dan OneDrive: Gratis.
- Job Copy, Dry Run, dan Job History: Gratis.
- Folder Compare dan menyalin file yang kurang darinya: Gratis.
- Compare & Filter (mengecualikan folder dari pemeriksaan): PLUS.
- Job Scheduling (menjalankan ulang setiap malam hingga peralihan): PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah perbandingan menunjukkan nol, arahkan tim ke folder baru dan biarkan arsip dalam mode baca-saja untuk sementara. Jika Anda juga menginginkan salinan kedua yang independen, [Memeriksa dan memverifikasi integritas file cloud](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview) menunjukkan cara membandingkannya dengan cara yang sama.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: backend Dropbox](https://rclone.org/dropbox/) · [rclone: Ikhtisar sistem penyimpanan cloud](https://rclone.org/overview/)

---

**Panduan Terkait:**

- [Membandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Membuat job sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Memperbaiki error batas laju dan API Dropbox](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)
- [Memeriksa dan memverifikasi integritas file cloud](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Migrasi Dropbox Business ke Google Workspace](https://rcloneview.com/support/blog/migrate-dropbox-business-to-google-workspace-rcloneview)

<CloudSupportGrid />
