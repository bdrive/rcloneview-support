---
slug: google-drive-daily-upload-limit-reached-750gb-rcloneview
title: "Google Drive \"User rate limit exceeded\" Setelah 750 GB: Penjelasan Batas Unggah Harian — dan Cara Menyelesaikan Unggahan"
authors:
  - tayson
description: "\"User rate limit exceeded\" di Google Drive setelah 750 GB adalah batas unggah harian. Pelajari cara RcloneView menghentikan, melanjutkan, dan menjadwalkan unggahan RAW berukuran besar."
keywords:
  - 'Google Drive "User rate limit exceeded" setelah 750 GB: penjelasan batas unggah harian'
  - batas unggah harian Google Drive 750 GB
  - '"User rate limit exceeded" rclone Google Drive'
  - userRateLimitExceeded 403 unggah Google Drive
  - batas unggah harian Google Drive tercapai
  - batas rclone 750GB per hari
  - unggah perpustakaan foto besar ke Google Drive
  - lanjutkan unggahan Google Drive keesokan hari rclone
  - jadwalkan pencadangan Google Drive dengan RcloneView
  - cadangkan file RAW ke Google Drive
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - photography
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "User rate limit exceeded" Setelah 750 GB: Penjelasan Batas Unggah Harian — dan Cara Menyelesaikan Unggahan

:::tip[Jawaban singkat]

- Jika error mulai muncul setelah sekitar 750 GB dalam satu hari, Anda telah mencapai batas unggah harian Google Drive. Tidak ada yang bisa menaikkannya: tunggu hingga batas diperbarui (dalam 24 jam), lalu jalankan job yang sama lagi. File yang sudah tersalin akan dilewati.
- RcloneView 1.7 atau yang lebih baru menghentikan job dengan "Google Drive daily upload limit reached" alih-alih mencoba ulang selama berhari-hari. Menjalankan ulang cukup satu klik; untuk membagi perpustakaan besar ke beberapa hari, gunakan jadwal. Tanpa terminal.
- Penanganan batas, percobaan ulang job, Dry Run, dan Job History gratis. Menjalankan job setiap malam memerlukan Job Scheduling (PLUS), yang termasuk dalam uji coba gratis 14 hari.

:::

Anda memotret satu musim pernikahan dalam RAW, NAS Anda menyimpan file aslinya, dan Anda ingin salinan kedua di Google Drive. Unggahan pertama sebesar 2 TB berjalan lancar selama berjam-jam, lalu setiap file gagal dengan `User rate limit exceeded` dan bilah progres hampir tidak bergerak. Anda tidak mengubah apa pun, dan file-filenya tidak bermasalah: Google punya batas harian, dan Anda baru saja mencapainya.

<!-- truncate -->

## Arti "User rate limit exceeded"

Google mengembalikan `Error 403: User rate limit exceeded` (reason `userRateLimitExceeded`) dalam dua situasi berbeda, dan solusinya bergantung pada situasi yang Anda alami:

1. **Batas unggah harian.** Bantuan admin Google menyatakan bahwa setiap pengguna "dapat mengunggah dan menyalin 750 GB ke Drive dalam 24 jam", bahwa pengguna yang mencapainya "tidak dapat mengunggah atau menyalin file lagi hingga batas diperbarui", dan bahwa "hanya file pertama yang melampaui batas yang selesai diunggah" ([Bantuan Admin Google Workspace: Batas penyimpanan dan unggahan](https://support.google.com/a/answer/172541), per Desember 2026). Dokumentasi Drive rclone juga menjelaskan batas 750 GiB per hari yang sama ([rclone: Google Drive](https://rclone.org/drive/)).
2. **Terlalu banyak permintaan API.** Remote yang memakai client ID bersama rclone berbagi kuota permintaan dengan banyak pengguna rclone lain, sehingga bisa terkena batas laju pada volume berapa pun.

Di [utas forum rclone](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956) yang melatarbelakangi pencarian ini, salinan seorang pengguna berhenti dengan pesan persis ini dan kecepatan transfer tetap nol bahkan setelah rclone diperlambat. Seorang anggota forum berpengalaman menunjuk kuota unggah harian 750 GB dan menambahkan bahwa Google tidak akan menaikkannya atas permintaan: Anda harus menunggu hingga diperbarui.

Sebelum 1.7, job yang mencapai batas bisa terus mencoba ulang lama setelah batas tercapai. Sejak versi 1.7, RcloneView mengenali batas harian Google, menghentikan job, dan menampilkan dialog **Google Drive daily upload limit reached**, yang menjelaskan bahwa menjalankan job lagi nanti akan melewati file yang sudah tersalin.

## Penyebab dan solusi

| Penyebab | Cara memeriksa | Solusi |
|---|---|---|
| Batas unggah harian 750 GB tercapai | Error mulai setelah unggahan besar; file yang ditransfer dalam 24 jam terakhir berjumlah sekitar 750 GB; RcloneView menampilkan **Google Drive daily upload limit reached** | Tunggu hingga 24 jam, lalu jalankan job yang sama lagi (Langkah 1–3). Untuk perpustakaan besar, jalankan sekali sehari (Langkah 4) |
| Batas laju API pada client ID bersama rclone | Error muncul lebih awal, pada volume kecil; **Edit Remote** menampilkan pemberitahuan tentang client ID bersama rclone | Buat client ID sendiri ([panduan](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)), lalu jalankan job lagi |
| Akun Google yang sama juga mengunggah dari tempat lain | PC lain, Drive for desktop, atau pencadangan ponsel mengunggah ke akun yang sama pada hari yang sama | 750 GB berlaku per pengguna, jadi jeda unggahan lain atau masukkan ke rencana harian Anda |
| Satu file lebih besar dari sisa batas hari ini | Satu file video atau arsip yang sangat besar di antrean | Hanya file pertama yang melampaui batas yang selesai; biarkan job berhenti, dan proses berikutnya melanjutkan file yang tersisa |

## Perbaiki langkah demi langkah

Langkah-langkah ini mengikuti job seorang fotografer yang menyalin folder NAS berisi file RAW ke Google Drive. Label diambil dari panduan [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) kami.

### Langkah 1 — Baca pesan berhenti dan catat waktunya

1. Saat job berhenti, baca dialognya. **Google Drive daily upload limit reached** memastikan penyebab 1 dari tabel.
2. Catat waktunya. Batas diperbarui dalam 24 jam, jadi rencanakan proses berikutnya besok pada jam yang sama atau lebih lambat.
3. Jangan langsung memulai job lagi. Percobaan tambahan terhadap batas yang sudah habis tidak memindahkan data.

Sekarang Anda akan melihat job berhenti, dengan file yang sudah diunggah sejauh ini sudah ada di Google Drive.

### Langkah 2 — Periksa pengaturan percobaan ulang job

Sejak 1.7, pengaturan percobaan ulang benar-benar menjalankan ulang job Sync atau Copy yang gagal. Ini membantu untuk error jaringan singkat, bukan untuk batas harian, jadi biarkan nilai default.

1. Buka **Job Manager** di tab **Home**, pilih job, lalu klik **Edit Job**.
2. Klik **Next** untuk masuk ke **Advanced Settings** dan gulir ke **Error control**.
3. Biarkan **Retry the entire operation if it fails this many times** kosong untuk memakai default rclone yaitu 3, atau ketik angka.
4. Klik **Save**.

Sekarang Anda akan melihat kolom percobaan ulang seperti pada tangkapan layar: kosong dengan default rclone 3 berwarna abu-abu.

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="Dialog Sync RcloneView di macOS pada langkah Advanced Settings dengan Detect renamed files dan Keep old versions nonaktif, serta kolom Retry the entire operation if it fails this many times di Error control yang kosong dengan default rclone 3" class="img-large img-center" />

### Langkah 3 — Jalankan job lagi setelah batas diperbarui

1. Keesokan harinya, buka **Job Manager**, pilih job yang sama, lalu klik **Dry run**.
2. Periksa pratinjaunya: file yang sudah sampai di Google Drive tidak tercantum untuk disalin, hanya sisanya.
3. Klik **Run** di pratinjau untuk memulai persis job yang Anda pratinjau.

Sekarang Anda akan melihat transfer berlanjut dari titik proses terakhir berhenti di tab **Transfer**. Untuk perpustakaan 2 TB, ini berarti tiga atau empat kali proses, satu per hari.

### Langkah 4 — Bagi perpustakaan besar ke beberapa hari dengan jadwal

Untuk arsip berukuran beberapa terabyte, biarkan RcloneView memulai job setiap malam.

1. Di **Job Manager**, pilih job dan klik **Edit Job**, lalu buka langkah **Scheduling**. Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) menjalankan job tersimpan sesuai jadwal.
2. Aktifkan **Enable schedule** dan pilih **Simple**.
3. Pilih **Every day** dan waktu ketika tidak ada yang membutuhkan bandwidth unggah, misalnya 02:00.
4. Klik **Simulate** untuk melihat waktu proses berikutnya, lalu klik **Save**.

Sekarang Anda akan melihat kalender proses berikutnya, seperti pada tangkapan layar (diambil dari job lain, Summer Photos Backup).

<img src="/support/images/en/captures/macos/schedule-simple-mac-dark-01.png" alt="Langkah Scheduling di Edit Job RcloneView pada macOS dengan Enable schedule aktif, mode Simple diatur ke Every day pukul 02:00, dan hasil Simulate yang menampilkan kalender tiga bulan dan sepuluh waktu proses berikutnya" class="img-large img-center" />

Setiap proses malam mengunggah hingga mencapai batas atau selesai, lalu malam berikutnya melanjutkan. RcloneView harus berjalan agar job terjadwal dapat dijalankan, dan job tersebut berjalan dari jendela utama. Lihat [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

Tidak punya PLUS? Bagi saja perpustakaannya: satu job tersimpan per folder tahun (2023, 2024, 2025), masing-masing di bawah 750 GB, dan jalankan satu per hari secara manual.

<RvCta title="Selesaikan unggahan Google Drive selama beberapa hari" subtitle="RcloneView berhenti di batas unggah harian Google alih-alih mencoba ulang berhari-hari, dan proses berikutnya melewati file yang sudah tersalin." bullets={["Berhenti dengan dialog batas harian", "Dry Run menunjukkan yang tersisa", "Proses malam dengan Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Pastikan sudah teratasi

1. Buka **Job Manager** dan klik ikon riwayat di samping job.
2. Lihat proses terbaru di Job History. Detailnya mencantumkan **Changed Items** dengan Action **Transferred**.
3. Ketika sebuah proses tidak punya apa-apa lagi untuk disalin, **Dry run** job tidak mencantumkan file untuk ditransfer. Arsip RAW Anda kini ada di dua tempat: di NAS dan di Google Drive.

## Cegah lain kali

- **Anggarkan unggahan pertama.** Bagi ukuran perpustakaan dengan sekitar 700 GB untuk memperkirakan jumlah hari, dan beri tahu klien atau tim kapan salinan kedua selesai.
- **Gunakan client ID sendiri.** Ini menghilangkan penyebab 2 dari tabel; ikuti [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).
- **Dapatkan pemberitahuan saat proses selesai.** Email Notifications melalui server SMTP Anda sendiri gratis. Tanpa server SMTP, RcloneView Email Relay (PLUS) yang mengirimkannya; email untuk proses terjadwal memerlukan Job Scheduling.
- **Jaga perubahan harian tetap kecil.** Setelah unggahan pertama, proses malam hanya menyalin sesi pemotretan baru.

## Masih bermasalah?

Jika error muncul pada volume kecil atau job tidak pernah berhenti dengan dialog batas harian, kumpulkan log:

1. Buka Settings → **Embedded Rclone** dan aktifkan **Enable rclone Logging**.
2. Atur **Log level** ke DEBUG.
3. Klik **Restart Embedded Rclone**.
4. Jalankan job lagi hingga error muncul.
5. Klik **Open log folder**, lalu kirim file ke rcloneview@bdrive.com atau unggah, tanpa data rahasia, di [forum RcloneView](https://forum.rcloneview.com).

## FAQ

**Bisakah saya meminta Google menaikkan batas 750 GB?** Tidak. Di utas forum, jawabannya adalah Google tidak mengubahnya atas permintaan; batas itu hanya diperbarui.

**Apakah mengunduh dari Google Drive ikut dihitung?** Batas 750 GB berlaku untuk mengunggah dan menyalin ke Drive. Mengunduh ke NAS Anda adalah arah sebaliknya dan tidak termasuk.

## Apa yang gratis dan apa yang memerlukan PLUS

- Berhenti di batas unggah harian Google Drive dan melewati file yang sudah tersalin pada proses berikutnya: Gratis.
- **Retry the entire operation if it fails this many times**, Dry Run, dan Job History: Gratis.
- Email Notifications dengan server SMTP Anda sendiri: Gratis. RcloneView Email Relay: PLUS.
- Job Scheduling (proses setiap malam): PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Atur job agar berjalan setiap malam dan biarkan menyelesaikan arsip; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) membahas opsi penjadwalan dan cara memeriksa proses terjadwal.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

Jika Anda juga memotret dengan ponsel, RcloneView Mobile menjelajah dan mentransfer di 68 cloud secara gratis, dan menambahkan streaming, sinkronisasi, pencadangan foto, dan mengosongkan ruang dengan PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Baca [cara RcloneView Mobile mencadangkan ponsel Anda ke cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Sumber:** [Bantuan Admin Google Workspace: Batas penyimpanan dan unggahan](https://support.google.com/a/answer/172541) · [rclone: Google Drive](https://rclone.org/drive/) · [Forum rclone: Error 403 User rate limit exceeded](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)

---

**Panduan Terkait:**

- [Membuat job Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Penjadwalan job dan eksekusi otomatis](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Google Drive lambat atau 403 dengan rclone? Kemungkinan karena client ID Anda](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [Pencadangan 3-2-1 di rumah: NAS plus satu cloud, diatur dari desktop Anda](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Notifikasi job lewat email SMTP — tetap tahu status sinkronisasi](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
