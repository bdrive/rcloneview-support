---
slug: rcloneview-wizard-first-cloud-backup-in-minutes
title: "rclone untuk Pemula: Pencadangan Cloud Pertama Anda dalam Hitungan Menit dengan Wizard — Langkah demi Langkah di RcloneView"
authors:
  - jay
description: "rclone untuk pemula: gunakan Wizard RcloneView untuk menghubungkan Google Drive atau OneDrive, melihat pratinjau penyalinan, dan menjalankan pencadangan cloud pertama tanpa terminal."
keywords:
  - "rclone untuk pemula: pencadangan cloud pertama Anda dalam hitungan menit dengan Wizard"
  - rclone untuk pemula
  - pencadangan cloud pertama
  - GUI rclone untuk pemula
  - rclone tanpa baris perintah
  - cadangkan folder Dokumen ke Google Drive
  - cadangkan PC ke OneDrive
  - wizard penyiapan rclone
  - RcloneView Wizard
  - pratinjau dry run rclone
tags:
  - RcloneView
  - backup
  - rclone
  - guide
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone untuk Pemula: Pencadangan Cloud Pertama Anda dalam Hitungan Menit dengan Wizard — Langkah demi Langkah di RcloneView

:::tip[Jawaban singkat]

- Buka **Wizard** di tab **Home**, pilih **Backup**, masuk ke Google Drive atau OneDrive di browser, pilih folder dan tujuan, baca pratinjaunya, lalu jalankan.
- Enam langkah, tanpa terminal. Siapkan kata sandi akun cloud Anda dan tentukan satu folder. rclone sudah disertakan dalam RcloneView, jadi tidak ada lagi yang perlu dipasang.
- Wizard, pratinjau, dan pengulangan gratis. Menjalankan pencadangan sesuai jadwal adalah Job Scheduling (PLUS).

:::

Dokumen Anda ada di satu komputer, dan Anda pernah membaca bahwa rclone bisa menyalinnya ke puluhan cloud. Lalu Anda membuka manualnya. Seorang pengguna Linux [menulis di forum rclone](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) pada Juni 2026 bahwa rclone baru berhasil dijalankannya setelah dua kali gagal. Panduan ini mencadangkan satu folder nyata terlebih dahulu, dan menyisakan opsi-opsinya untuk nanti.

<!-- truncate -->

## Yang baru

Wizard adalah penyiapan terpandu yang membawa Anda dari aplikasi kosong hingga tugas selesai. Fitur ini ada di RcloneView 1.5 dan yang lebih baru di Windows, macOS, dan Linux, dan terbuka sendiri saat pertama kali Anda menjalankan aplikasi. Demo interaktif hadir di 1.6. Dengan 1.7 atau lebih baru, Anda juga bisa memulai job tersimpan langsung dari pratinjau Dry run-nya.

Ada enam tugas yang bisa dipilih: **Mount**, **Secure Your Cloud (Crypt)**, **Backup**, **Sync**, **Compare**, dan **Browse**. Panduan ini memakai **Backup**, yaitu penyalinan satu arah. File asli Anda tetap di tempatnya, dan tidak ada yang dihapus di tujuan.

## Sebelum memulai

- RcloneView 1.7 atau lebih baru, dari [halaman unduhan](https://rcloneview.com/src/download.html).
- Akun Google Drive atau OneDrive dengan ruang kosong yang cukup.
- Satu folder untuk dicadangkan. Mulailah dari yang kecil, misalnya `Documents/Taxes`.
- Tempat yang berbeda untuk salinannya. Jika folder Dokumen Anda sudah disinkronkan ke OneDrive, kirim cadangan ini ke Google Drive.

Layar pertama Wizard menyebutkan "takes about 3 minutes". Itu untuk penyiapannya; lama unggahan bergantung pada folder dan koneksi Anda.

## Langkah 1 — Buka Wizard dan pilih Backup

1. Jalankan RcloneView. Jika Wizard belum terbuka, klik **Wizard** di tab **Home**.
2. Di bawah "What would you like to do?", klik **Backup**.
3. Klik **Next**.

<img src="/support/images/en/captures/windows/wizard-win-dark-01.png" alt="Layar Welcome to RcloneView di Wizard dengan enam tugas: Mount, Secure Your Cloud (Crypt), Backup, Sync, Compare, dan Browse, dengan chip Demo dan tombol All demos" class="img-large img-center" />

Sekarang Anda akan melihat **Select Cloud Provider**. Chip **Demo** di kartu Backup membuka [panduan demo tugas ini](https://rcloneview.com/demo/backup-demo) di browser Anda.

## Langkah 2 — Pilih cloud yang akan menyimpan cadangan

1. Klik **Google Drive** atau **Microsoft OneDrive**, atau ketik nama di **Search Provider**.
2. Klik **Next**.
3. Beri koneksi nama pendek, misalnya `my-google-drive`. Dengan nama inilah cloud muncul di seluruh RcloneView. rclone menyebut koneksi seperti ini "remote".

<img src="/support/images/en/captures/windows/wizard-win-dark-02.png" alt="Langkah Select Cloud Provider di Wizard dengan kotak pencarian, tab kategori, dan kartu penyedia termasuk Google Drive, Microsoft OneDrive, dan Dropbox, serta tautan Skip remote setup" class="img-large img-center" />

Jika cloud Anda sudah terhubung sebelumnya, klik **Skip remote setup** dan lanjut ke Langkah 4.

## Langkah 3 — Masuk dan biarkan Wizard memverifikasinya

1. Lanjutkan. Browser Anda membuka halaman masuk Google atau Microsoft.
2. Masuk dengan akun yang akan menyimpan cadangan, lalu izinkan akses.
3. Kembali ke RcloneView. Wizard menguji koneksinya.

Sekarang Anda akan melihat semua pemeriksaan lolos: terhubung, terautentikasi, dan menampilkan daftar folder teratas. Kata sandi diketik di halaman penyedia sendiri, bukan di RcloneView. Selengkapnya: [Login Otomatis (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## Langkah 4 — Pilih sumber dan tujuan

1. **Sumber:** pilih disk lokal Anda, lalu buka folder yang ingin dicadangkan, misalnya `Documents/Taxes`.
2. Klik **Next**.
3. **Tujuan:** pilih cloud yang baru saja Anda hubungkan.
4. Buka folder yang akan menampung salinannya, atau buat di sana, misalnya `Backup/Taxes`.
5. Klik **Next**.

Sekarang komputer Anda seharusnya menjadi sumber dan cloud menjadi tujuan. Periksa dua kali: jika keduanya tertukar, penyalinan berjalan ke arah yang salah.

Gunakan folder tujuan terpisah untuk setiap sumber. rclone menyalin [isi folder sumber](https://rclone.org/commands/rclone_copy/), bukan foldernya sendiri, jadi dua cadangan yang diarahkan ke tempat yang sama akan bercampur.

Layar berikutnya menawarkan filter untuk ukuran file, usia, dan kedalaman folder. Biarkan nilai default dan klik **Next**.

## Langkah 5 — Baca pratinjau

Wizard kini melakukan dry run sungguhan. Wizard mencantumkan apa yang akan disalin, dan belum ada yang keluar dari komputer Anda. Perhatikan tiga hal:

- **File yang akan disalin.** Apakah jumlahnya kira-kira sesuai perkiraan Anda?
- **File yang akan dihapus.** Untuk Backup, angkanya seharusnya 0.
- **Nama-namanya.** Apakah Anda mengenalinya, atau ini folder yang salah?

Jika ada yang tidak beres, klik **Back** dan perbaiki foldernya. Anda juga bisa membatalkan pratinjau saat sedang berjalan.

## Langkah 6 — Jalankan pencadangan

1. Klik **Execute**.
2. Ikuti progresnya di tab **Transfer** di bagian bawah jendela utama.

Sekarang Anda akan melihat file dihitung satu per satu saat tiba. Wizard juga menyimpan jawaban Anda sebagai job di **Job Manager**, jadi Anda tidak perlu melewati layar-layar ini lagi untuk folder ini.

## Periksa apakah berhasil

1. Di panel Explorer, buka tab baru dengan **+** dan pilih cloud Anda.
2. Buka `Backup/Taxes`. Buka folder sumber di panel lainnya.
3. Bandingkan footer-nya: jumlah file dan ukuran total seharusnya sama. Footer hanya mencakup satu tingkat folder, jadi periksa subfolder dengan klik kanan > **Get Size** di kedua panel.
4. Klik kanan satu file di folder cloud, pilih **Download**, lalu buka.

Jika tujuan sudah berisi file lain, jumlahnya akan lebih besar. Backup membiarkan file-file itu.

<RvCta title="Selesaikan pencadangan pertama Anda hari ini" subtitle="Wizard RcloneView menghubungkan cloud Anda, menampilkan apa yang akan disalin, dan menyimpan pencadangan sebagai job yang bisa dijalankan lagi." bullets={["Masuk lewat browser untuk Google Drive dan OneDrive", "Pratinjau sebelum ada yang disalin", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih jauh

### Jalankan lagi minggu depan

1. Di tab **Home**, klik **Job Manager** dan pilih job-nya.
2. Klik **Dry run** dan baca ringkasannya.
3. Klik **Run** di pratinjau untuk memulai persis job itu.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Ringkasan Dry run di dialog Sync yang menampilkan 7 MB will be transferred, 0 files, 0 dirs will be deleted, 10/10 files will be transferred, dengan See details, Cancel, dan Run" class="img-large img-center" />

Tangkapan layar menampilkan ringkasan ini di dialog Sync dengan cloud lain. File yang tidak berubah dilewati, jadi pengulangan hanya menyalin yang baru atau diedit. Selengkapnya di [Menjalankan dan Mengelola Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

### Biarkan berjalan sendiri

Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) menjalankan job untuk Anda:

1. Di **Job Manager**, pilih job dan klik **Edit Job**.
2. Buka **Step 4: Scheduling** dan gunakan mode **Simple** untuk menjalankannya setiap hari atau setiap minggu.
3. Klik **Simulate** untuk melihat waktu proses berikutnya, lalu **Save**.

Sekarang Anda akan melihat proses berikutnya di bawah **Upcoming Schedule**. RcloneView harus sedang berjalan pada waktu itu: lihat [Penjadwalan Job dan Eksekusi Otomatis](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

**Edit Job** juga punya **Keep old versions** (PLUS), di bawah **Advanced Settings**. Jika Anda mengedit file, pencadangan berikutnya menggantikan salinan lama di cloud. Dengan opsi ini aktif, salinan lama dipindahkan dulu ke folder bertanggal.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Proses masuk selesai, tetapi pemeriksaan koneksi gagal | Anda masuk dengan akun lain atau tidak mengizinkan akses | Klik **Back** dan masuk lagi dengan akun yang benar |
| Wizard tidak menerima nama koneksi | Remote dengan nama itu sudah ada | Ketik nama baru, atau gunakan **Skip remote setup** untuk memakai yang sudah ada |
| Documents, Desktop, atau Downloads tampak kosong di Mac | macOS belum memberi RcloneView akses ke folder-folder itu | Ikuti [Folder Lokal Tidak Terlihat di Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac), lalu mulai ulang RcloneView |
| Google Drive lambat atau gagal dengan error 403 | Remote memakai client ID bersama milik rclone, yang dipakai banyak orang | Tambahkan milik Anda nanti di **Edit Remote**: [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) |
| Pratinjau mencantumkan jauh lebih banyak dari perkiraan | Sumbernya satu folder terlalu tinggi | Klik **Back** dan buka folder yang tepat |

Baris client ID penting jika Anda berencana tetap memakai Google Drive. Pembuat rclone [menulis pada November 2026](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) bahwa Google akan sangat membatasi client ID bersama itu mulai 1 April 2027.

## FAQ

**Bukankah rclone punya GUI sendiri?** Ya. Perintah [`rclone gui`](https://rclone.org/gui/) membuka halaman web di browser Anda, dan jendela terminal harus tetap terbuka selama Anda memakainya. RcloneView adalah aplikasi desktop independen yang dibangun di atas rclone, dengan Wizard ini dan job tersimpan di jendelanya sendiri.

**Sebaiknya pilih Backup atau Sync?** Backup. Sync membuat tujuan sama dengan sumber, termasuk menghapus file di sana. Lihat [Copy, Sync, atau Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview).

**Bisakah Wizard juga membuatkan drive cloud yang terbuka saat startup?** Ya. Pilih **Mount**. Mount gratis, dan sakelar **Auto mount** (PLUS) di langkah itu menghubungkan kembali drive saat RcloneView dimulai.

## Apa yang gratis dan apa yang memerlukan PLUS

- Wizard, dengan keenam tugas dan demonya: gratis.
- Dry run, dan **Run** dari pratinjaunya: gratis.
- Job tersimpan yang Anda mulai secara manual, dan Job History: gratis.
- Job Scheduling, Keep old versions, dan Auto mount: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Anda punya satu folder di cloud dan job yang bisa mengulanginya. Tambahkan folder berikutnya dengan Wizard, atau siapkan di jendela job: [Membuat Job Sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone gui](https://rclone.org/gui/) · [Forum rclone: Membuat rclone lebih ramah pengguna](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) · [Forum rclone: Pengguna Google Drive, perlu tindakan](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Panduan terkait:**

- [Membuat Job Sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Penjadwalan Job dan Eksekusi Otomatis](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copy, Sync, atau Move: Mana yang Menghapus File? (Dasar Pencadangan Cloud)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [Pencadangan 3-2-1 di Rumah: NAS Plus Satu Cloud, Disiapkan dari Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Buat Client ID Google Drive Anda Sendiri untuk rclone — langkah demi langkah (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
