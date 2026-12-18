---
slug: cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview
title: "Pindahkan Foto Pernikahan Musim Lalu dari NAS ke Cold Storage dengan Template Cold archive — Pratinjau Dulu, Lalu Pindahkan"
authors:
  - tayson
description: "Pindahkan foto pernikahan musim lalu dari Synology NAS ke Backblaze B2 atau Wasabi dengan template batch Cold archive di RcloneView, pratinjau Dry Run, dan pemeriksaan gratis."
keywords:
  - Pindahkan foto pernikahan musim lalu dari NAS ke cold storage dengan template Cold archive
  - arsipkan foto pernikahan lama dari NAS ke cloud
  - template batch Cold archive RcloneView
  - pindahkan file RAW lama dari Synology ke Backblaze B2
  - pindahkan folder pernikahan lama ke Wasabi
  - kosongkan ruang NAS fotografer pernikahan
  - rclone move file lebih lama dari N hari GUI
  - template batch job untuk memindahkan file lama
  - verifikasi arsip sebelum menghapus dari NAS
tags:
  - RcloneView
  - photography
  - synology
  - backblaze-b2
  - wasabi
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Pindahkan Foto Pernikahan Musim Lalu dari NAS ke Cold Storage dengan Template Cold archive — Pratinjau Dulu, Lalu Pindahkan

:::tip[Jawaban singkat]

- Muat template **Cold archive (move old files only)** di Batch Job (PLUS), arahkan langkahnya ke folder musim lalu di NAS dan ke bucket Backblaze B2 atau Wasabi, pratinjau dengan **Dry Run**, lalu klik **Run**.
- Enam langkah, tanpa terminal. Siapkan login NAS, kunci bucket, dan path folder musim.
- Batch Jobs beserta templatenya adalah PLUS (uji coba 7 hari di FREE). Menghubungkan NAS dan bucket, Dry Run pada job Copy, Folder Compare, dan Job History gratis, jadi arsip yang sama juga bisa dibuat secara manual.

:::

Musim ini sudah diserahkan, galeri sudah online, dan NAS penuh dengan RAW pilihan dari pasangan yang mungkin baru menghubungi Anda lagi saat meminta album ulang tahun pernikahan. Anda ingin memindahkan musim lalu dari NAS ke bucket yang Anda kendalikan, tanpa kehilangan satu pun file yang belum sampai di sana.

<!-- truncate -->

## Yang baru

RcloneView 1.7 menambahkan template ke Batch Jobs (PLUS — uji coba 7 hari dengan lisensi FREE) di Windows, macOS, dan Linux. Salah satunya, **Cold archive (move old files only)**, dijelaskan di kartunya sebagai "Automatically move files older than N days to cheaper storage" dan dimuat sebagai satu langkah. Batch Jobs keluar dari Beta di 1.7; jika uji coba berakhir, batch job yang tersimpan tetap ada tetapi terkunci.

## Sebelum mulai

- **RcloneView 1.7 atau lebih baru** di komputer desktop dalam jaringan NAS. RcloneView adalah aplikasi GUI yang menjangkau NAS lewat jaringan; aplikasi ini tidak dipasang di NAS.
- **Folder musim** di NAS, misalnya `photo/Weddings/2025`. Simpan setiap musim di foldernya sendiri agar arsip punya batas yang jelas.
- **Sebuah bucket** di Backblaze B2 atau Wasabi beserta kuncinya: **Application Key ID** dan **Application Key** B2 ([Backblaze: membuat kunci aplikasi](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)), atau access key dan secret key Wasabi ([Wasabi: membuat access key](https://docs.wasabi.com/docs/creating-a-new-access-key)).
- **Periksa tanggalnya.** Lihat kolom **Modified** folder musim di RcloneView. Aturan usia menilai file berdasarkan tanggal itu; jika alat impor Anda memberi tanggal hari penyalinan pada file, file akan terlihat baru.
- **Ketentuan penyimpanan Anda.** Berapa lama Anda menyimpan file RAW ditentukan oleh kontrak klien. Artikel ini memindahkan file; artikel ini tidak memutuskan apa yang dihapus.

## Langkah 1 — Hubungkan NAS

1. Pastikan **Auto-detect Synology NAS** aktif di pengaturan **General**. NAS Anda muncul di daftar yang terdeteksi beserta nama dan IP-nya.
2. Pilih NAS tersebut dan pilih metode koneksi: **WebDAV** (default), **SMB**, **FTP**, atau **SFTP**.
3. Masukkan URL dan port (WebDAV) atau host dan port, serta **Username** dan **Password** DSM Anda. Ganti nama remote, misalnya `StudioNAS`, lalu simpan.

Sekarang Anda seharusnya melihat share NAS saat membuka `StudioNAS` di panel Explorer. Semua metode ditunjukkan di [Integrasi Synology NAS dengan RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer).

## Langkah 2 — Hubungkan Backblaze B2 atau Wasabi

1. Di tab **Remote**, klik **+ New Remote**.
2. **B2:** ketik `b2` di **Search Provider**, pilih **Backblaze B2**, masukkan **Remote name** seperti `B2Archive`, tempel Key ID di **account** dan Application Key di **key**, lalu klik **Add Remote**.
3. **Wasabi:** cari `wasabi`, pilih **S3**, atur **provider** ke Wasabi, masukkan **Access Key ID**, **Secret Access Key**, dan **endpoint** untuk region bucket Anda, beri nama remote `WasabiArchive`, lalu simpan.

Sekarang Anda seharusnya melihat remote di **Remote Manager**, dan bucket terbuka sebagai folder. Tampilan setiap kolom: [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) dan [AWS S3 dan yang kompatibel dengan S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Langkah 3 — Muat template Cold archive

1. Di tab **Home**, buka menu **Job Manager** (▾) dan pilih **Add Batch Job**.
2. Di panel **Templates** sebelah kiri, ketik `cold` di **Search templates...**, atau filter berdasarkan kategori.
3. Klik **Cold archive (move old files only)**. Kartunya menampilkan "1 steps".

Sekarang Anda seharusnya melihat editor Batch Job dengan satu langkah di baris langkah, diikuti **Add step** dan **Schedule**.

<img src="/support/images/en/captures/windows/batch-jobs-win-dark-01.png" alt="Editor Batch Job RcloneView di Windows dengan panel Templates yang mencantumkan Drop folder to Upload and cleanup, Safe Sync, Cleanup history, Cold archive (move old files only), Multi-cloud dual backup, dan Media server automation, serta langkah Copy Folder dengan kolom Source dan Destination" class="img-large img-center" />

Tangkapan layar menampilkan job lain yang dimuat (langkah Copy Folder); kartu **Cold archive** adalah yang keempat dalam daftar.

## Langkah 4 — Arahkan langkah ke musim lalu

1. Masukkan **Job name**, misalnya `weddings-2025-archive`.
2. Di tab **Basic** pada langkah, klik **Select** di bawah **Source** dan pilih `StudioNAS` dengan path `photo/Weddings/2025`.
3. Klik **Select** di bawah **Destination** dan pilih `B2Archive` (atau `WasabiArchive`) dengan path seperti `wedding-archive/2025`.
4. Gulir ke **Expected rclone CLI Preview** di bagian bawah dan baca perintahnya. Itulah perintah rclone yang akan dijalankan langkah ini, termasuk aturan usia yang diterapkan template. Opsi rclone untuk "hanya file yang lebih lama dari ini" adalah `--min-age` ([pemfilteran rclone](https://rclone.org/filtering/)); jika usia yang ditampilkan bukan yang Anda inginkan, sesuaikan di langkah sebelum melanjutkan.

Sekarang Anda seharusnya melihat sumber, tujuan, dan aturan usia bersama-sama di baris pratinjau.

## Langkah 5 — Pratinjau dengan Dry Run

1. Klik **Dry Run** di toolbar editor.
2. Baca daftarnya. Daftar seharusnya hanya berisi file musim lalu, dan tidak ada pekerjaan musim ini.

Belum ada yang dipindahkan. Jika daftarnya salah, perbaiki langkahnya (lihat Saat gagal) lalu jalankan **Dry Run** lagi.

## Langkah 6 — Jalankan pemindahan

1. Klik **Save**, lalu **Run**. Agar bisa tetap bekerja selama unggahan berjalan, pilih **Run in background** dan pantau di tab **Transfer**.
2. Pantau progres langkah sampai langkah selesai.

move milik rclone menyalin setiap file dan menghapus aslinya hanya jika salinan tidak mengalami error ([rclone move](https://rclone.org/commands/rclone_move/)). File yang gagal tetap di NAS; gunakan **Retry Failed Steps** untuk mengirimnya lagi.

<RvCta title="Arsipkan musim yang selesai dalam satu batch" subtitle="RcloneView memuat template Cold archive, menampilkan perintah rclone yang persis, dan memungkinkan Anda meninjau setiap file sebelum meninggalkan NAS." bullets={["Template Cold archive (PLUS)", "Dry Run sebelum file apa pun dipindahkan", "Backblaze B2, Wasabi, dan Synology NAS"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Periksa bahwa berhasil

1. Buka `B2Archive:wedding-archive/2025`. Folder setiap pasangan seharusnya ada di sana.
2. Jika Anda juga menyalin kartu ke drive eksternal pada hari pemotretan, buka folder 2025 drive itu di kiri dan arsip di kanan, lalu klik **Compare** di tab **Home**. **Show left-only files** mencantumkan apa pun yang ada di drive tetapi tidak pernah sampai ke bucket; jika kosong, arsip sudah lengkap. Folder Compare gratis; lihat [Membandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).
3. Kembali ke NAS, `photo/Weddings/2025` hanya berisi apa yang ditinggalkan aturan usia. Folder kosong bisa tetap ada: move milik rclone membiarkannya kecuali `--delete-empty-src-dirs` diatur ([rclone move](https://rclone.org/commands/rclone_move/)).

## Lebih lanjut

Klik **Save as Template** untuk memakai batch ini lagi musim depan dari **My Templates** dengan tahun yang diganti. Agar batch membuktikan arsipnya sendiri, klik **Add step**, atur **Operation** ke **Check**, dan bandingkan folder musim di drive eksternal Anda dengan folder arsip. Sejak 1.7, langkah Check gagal jika ada file yang berbeda ([rclone check](https://rclone.org/commands/rclone_check/) membandingkan ukuran dan hash dan tidak pernah mengubah sisi mana pun).

## Tidak punya PLUS? Lakukan dengan job gratis

1. Di tab **Home**, klik **Copy**. Sumber `StudioNAS:photo/Weddings/2025`, tujuan `B2Archive:wedding-archive/2025`, isi **Job Name**, lalu **Save to Jobs**.
2. Di **Job Manager**, klik **Dry run**, periksa daftarnya, lalu klik **Run** dari pratinjau.
3. Jalankan **Compare** antara folder NAS dan arsip. Setelah tidak ada lagi file yang hanya ada di kiri, hapus sendiri folder musim di NAS.

Job Copy, Dry Run, Folder Compare, dan Job History gratis. [Membuat job Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) menjelaskan setiap kolom.

## Saat gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| **Dry Run** tidak mencantumkan file apa pun | Tanggal Modified file lebih baru daripada aturan usia | Periksa kolom **Modified**; sesuaikan usia di langkah, atau gunakan cara gratis Copy lalu Compare |
| **Dry Run** mencantumkan folder musim ini | **Path** sumber terlalu tinggi (misalnya `photo/Weddings`) | Atur path ke folder musim itu sendiri |
| **Sign-in failed** pada remote NAS | Kata sandi DSM diubah atau salah ketik | Klik **Edit Remote**, perbaiki kata sandi, lalu **Retry** |
| Langkah B2 gagal di awal | Application key tidak punya akses ke bucket itu | Buat kunci dengan akses ke bucket lalu edit remote. Lihat [Memperbaiki error unggah Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Batch membuka dialog lisensi | Uji coba Batch Jobs 7 hari telah berakhir | Aktifkan PLUS untuk membuka kunci batch yang tersimpan, atau gunakan cara gratis di atas |

## FAQ

**Apakah template akan menghapus file saya jika unggahan gagal?** Tidak. File yang gagal disalin tetap di sumber; hanya file yang berhasil disalin yang dihapus dari NAS.

## Apa yang gratis dan apa yang butuh PLUS

- Menambahkan NAS (deteksi otomatis) dan bucket B2 atau Wasabi: Gratis
- Job Copy, Dry Run, Folder Compare, dan Job History: Gratis
- Batch Jobs, termasuk template **Cold archive**, **Save as Template**, dan langkah Check: PLUS (uji coba 7 hari di FREE; PLUS juga termasuk dalam uji coba gratis 14 hari saat pertama kali dipasang)

Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah musim lalu diarsipkan, beri musim ini salinan di luar lokasi sejak hari pertama: [Pencadangan 3-2-1 di rumah: NAS ditambah satu cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) menyiapkan job malam hari. Merekam klip di balik layar dengan ponsel? RcloneView Mobile menjelajah dan mentransfer di 68 cloud secara gratis, dan dengan PLUS menambahkan streaming, sinkronisasi, pencadangan foto, dan pengosongan ruang ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753); [apa yang dilakukannya](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone move](https://rclone.org/commands/rclone_move/) · [pemfilteran rclone](https://rclone.org/filtering/) · [rclone check](https://rclone.org/commands/rclone_check/) · [Backblaze: membuat kunci aplikasi](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: membuat access key](https://docs.wasabi.com/docs/creating-a-new-access-key)

---

**Panduan terkait:**

- [Integrasi Synology NAS dengan RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Verifikasi integritas file cloud dengan fitur Check dan Compare RcloneView](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Pencadangan 3-2-1 di rumah: NAS ditambah satu cloud, diatur dari desktop Anda](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Penyimpanan cloud untuk fotografer pernikahan — cadangkan dan kirim dengan RcloneView](https://rcloneview.com/support/blog/cloud-storage-wedding-photography-rcloneview)

<CloudSupportGrid />
