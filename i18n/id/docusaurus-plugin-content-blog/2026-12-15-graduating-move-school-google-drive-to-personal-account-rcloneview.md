---
slug: graduating-move-school-google-drive-to-personal-account-rcloneview
title: "Akan Lulus? Pindahkan Google Drive Sekolah ke Akun Pribadi Sebelum Dihapus — Langkah demi Langkah"
authors:
  - morgan
description: "Akan lulus? Salin Google Drive sekolah ke akun Google pribadi dengan RcloneView sebelum sekolah menghapusnya: dua remote, satu Dry run, satu tugas Copy."
keywords:
  - Akan lulus? Pindahkan Google Drive sekolah ke akun pribadi sebelum dihapus
  - pindahkan Google Drive sekolah ke akun pribadi
  - salin Google Drive universitas ke Gmail pribadi
  - simpan file Google Drive sekolah sebelum lulus
  - transfer Google Drive dari akun sekolah ke akun pribadi
  - akun Google Drive mahasiswa dihapus setelah lulus
  - salin Google Drive antara dua akun tanpa mengunduh
  - rclone salin Google Drive sekolah ke Drive pribadi
  - RcloneView Google Drive dua akun
tags:
  - RcloneView
  - google-drive
  - education
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Akan Lulus? Pindahkan Google Drive Sekolah ke Akun Pribadi Sebelum Dihapus — Langkah demi Langkah

:::tip[Jawaban singkat]

- Hubungkan Google Drive sekolah dan Google Drive pribadi Anda sebagai dua remote di RcloneView, pratinjau transfer dengan **Dry run**, lalu jalankan satu **Copy** ke sebuah folder di Drive pribadi Anda.
- Enam langkah; penyiapan sekitar 15 menit, lalu penyalinan berjalan sendiri. Anda memerlukan kedua login Google, akun sekolah yang masih aktif, dan ruang kosong yang cukup di akun pribadi. Tanpa terminal, tanpa mengunduh ke laptop.
- Remote, tugas Copy, Dry run, dan Folder Compare gratis. Menjalankan ulang penyalinan setiap minggu sampai akun ditutup menggunakan Job Scheduling (PLUS).

:::

Akun sekolah Anda akan segera ditutup, dan Google Drive-nya menyimpan empat tahun esai, proyek akhir, dan portofolio Anda. Sebagian besar sekolah menutup akun mahasiswa sesuai jadwal tetap setelah Anda keluar, dan file ikut hilang. Karyanya milik Anda; akunnya bukan.

<!-- truncate -->

## Cara mana yang cocok untuk Anda

Google punya alat sendiri untuk ini. Jika sekolah Anda mengaktifkannya, **Transfer your content** menyalin file Drive milik Anda (dan Gmail) ke Akun Google pribadi; Google menyebutkan prosesnya bisa memakan waktu hingga seminggu ([Bantuan Akun Google](https://support.google.com/accounts/answer/6386856), per Desember 2026). Jika sekolah Anda tidak mengaktifkannya, alat ini tidak tersedia.

Gunakan RcloneView saat alat itu nonaktif, saat Anda ingin memilih folder, atau saat Anda juga ingin salinan di drive USB.

## Sebelum memulai

- **Periksa tenggat waktu Anda** di halaman TI sekolah dan mulai setidaknya dua minggu lebih awal: Drive besar butuh waktu, dan Google membatasi unggahan harian per akun.
- **Periksa aturan sekolah Anda.** Data penelitian atau file milik laboratorium mungkin bukan milik Anda. Tanyakan jika ragu.
- **Ketahui ruang penyimpanan Anda.** Akun Google pribadi mencakup hingga 15 GB, dibagi antara Gmail, Google Drive, dan Google Photos ([Bantuan Google One](https://support.google.com/googleone/answer/9312312), per Desember 2026). Jika Drive sekolah Anda lebih besar, salin hanya yang Anda perlukan, atau salin sisanya ke drive eksternal (Langkah 4 menunjukkan caranya).
- **RcloneView 1.7 atau lebih baru** di Windows, macOS, atau Linux, pada komputer yang bisa tetap menyala selama penyalinan berjalan.
- **Bagaimana data berpindah.** RcloneView membaca setiap file dari Drive sekolah dan mengunggahnya ke Drive pribadi melalui koneksi Anda. Tidak ada yang disimpan ke disk Anda.

## Langkah 1 — Hubungkan Google Drive sekolah

1. Di tab **Remote**, klik **New Remote** dan pilih **Google Drive**.
2. Masukkan **Remote name**, misalnya `SchoolDrive`.
3. Klik **Add Remote**. Browser Anda membuka halaman masuk Google.
4. Masuk dengan akun sekolah Anda (sering melalui halaman login sekolah sendiri) dan izinkan akses.

Sekarang Anda seharusnya melihat **My Drive** sekolah terbuka di panel Explorer. Jika Google menampilkan halaman yang menyatakan aplikasi diblokir, admin Google Workspace sekolah Anda membatasi aplikasi pihak ketiga mana yang boleh membuka data Drive ([Bantuan Admin Google Workspace](https://support.google.com/a/answer/7281227)). Hanya sekolah yang bisa mencabutnya; tanyakan ke TI, atau beralih ke alat transfer Google atau unduhan.

Jika dialog memperingatkan bahwa client ID bersama milik rclone bisa lambat atau mengembalikan 403, Anda bisa melanjutkan; jika penyalinan nanti mengalami error 403, lihat [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Langkah 2 — Hubungkan Google Drive pribadi

1. Klik **New Remote** lagi, pilih **Google Drive**, dan beri nama `PersonalDrive`.
2. Klik **Add Remote**. Di pemilih akun Google, pilih akun Gmail pribadi Anda. Jika browser langsung masuk ke akun sekolah, pilih gunakan akun lain, atau tempel tautan masuk ke jendela pribadi.

Sekarang Anda seharusnya memiliki kedua remote. Buka `SchoolDrive` di panel kiri dan `PersonalDrive` di panel kanan. Di sini, Google Drive ada di kiri dan remote alias MEGA di kanan:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView di Windows dalam mode gelap dengan dua panel Explorer: daftar folder root Google Drive di kiri dan daftar folder root MEGA di kanan" class="img-large img-center" />

Bilah jalur panel kanan menampilkan ruang kosong akun pribadi (`{free} free`). Di panel kiri, klik kanan folder yang akan Anda salin dan pilih **Get Size**. Jika tidak muat, tinggalkan sebagian.

## Langkah 3 — Buat folder tujuan di Drive pribadi

1. Di panel kanan, klik kanan dan pilih **New Folder**.
2. Beri nama sesuai asalnya, misalnya `School-Drive-2026`.

Sekarang Anda seharusnya melihat folder kosong itu. Folder terpisah menjaga file sekolah tetap terpisah dan memudahkan pemeriksaan di Langkah 6.

## Langkah 4 — Siapkan Copy dan jalankan Dry run

1. Di tab **Home**, klik **Copy**.
2. Di **Configure Storage**, pilih `SchoolDrive:` (atau satu folder di dalamnya) sebagai sumber dan `PersonalDrive:School-Drive-2026` sebagai tujuan. Gunakan nama tugas seperti `school-to-personal`.
3. Opsional: klik **Add Destination** dan tambahkan folder di drive eksternal. File yang sama masuk ke kedua tempat dalam satu kali jalan (1:N, gratis).
4. Klik **Next** dua kali untuk mencapai **Filtering Settings**. Jika **Google Docs** dicentang di antara filter bawaan, hapus centangnya, atau Docs, Sheets, dan Slides Anda akan dilewati.
5. Klik **Dry run**.

Langkah **Configure Storage** terlihat seperti ini. Tangkapan layar berasal dari dialog **Sync** dengan Google Drive sebagai sumber dan MEGA sebagai tujuan; dialog **Copy** memiliki langkah yang sama.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Langkah Configure Storage RcloneView di Windows dengan Google Drive sebagai Source dan MEGA sebagai Destination, dengan opsi arah dan teks peringatan di bawahnya" class="img-large img-center" />

Sekarang Anda seharusnya melihat pratinjau yang mencantumkan setiap file yang akan disalin, dan nol file yang akan dihapus. Pilih **Copy**, bukan **Sync**: Sync membuat tujuan sama dengan sumber dan bisa menghapus file di sana.

Satu hal yang perlu diketahui sebelum menjalankannya: Google Docs, Sheets, dan Slides tidak bisa berpindah antar akun sebagai file Google dalam penyalinan biasa. rclone mengekspornya, secara default sebagai `docx`, `xlsx`, dan `pptx` ([dokumentasi rclone Google Drive](https://rclone.org/drive/)). File tiba sebagai file Office yang tetap bisa Anda buka dan edit di Google Docs dari Drive pribadi, tetapi komentar dan riwayat versi tertinggal.

## Langkah 5 — Jalankan penyalinan

1. Di pratinjau Dry run, klik **Run**. Tugas yang Anda pratinjau dijalankan persis sama.
2. Ikuti kemajuannya di tab **Transfer** di bagian bawah.
3. Klik **Save to Jobs** jika Anda ingin menjalankan penyalinan yang sama lagi nanti dari **Job Manager**. Jalankan kedua hanya menyalin file baru atau yang berubah.

Sekarang Anda seharusnya melihat tugas selesai di tab **Transfer** dengan waktu **Completed at**.

<RvCta title="Simpan karya sekolah Anda setelah lulus" subtitle="Salin Google Drive sekolah langsung ke akun Google pribadi Anda dengan pratinjau Dry run terlebih dahulu, tanpa mengunduh dan mengunggah ulang secara manual." bullets={["Dua akun Google dalam satu jendela", "Dry run mencantumkan setiap file lebih dulu", "Jalankan ulang tiap minggu dengan Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Langkah 6 — Periksa bahwa berhasil

1. Pilih folder sumber sekolah di panel kiri dan `PersonalDrive:School-Drive-2026` di panel kanan.
2. Di tab **Home**, klik **Compare**.
3. Saat ringkasan muncul, aktifkan **Show left-only files**. Apa pun yang tercantum belum tiba; pilih dan klik **Copy right**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Ringkasan Comparison Completed RcloneView di Windows yang menunjukkan Left Only 10, Right Only 0, Different 0, dan Identical 27" class="img-large img-center" />

Hasil seperti ini (10 file hanya di kiri) berarti file tersebut masih perlu disalin. Docs, Sheets, dan Slides mungkin ditandai karena file hasil ekspor berbeda dari aslinya; buka salah satunya di Drive pribadi untuk memastikan file sudah tiba. **Job History** di **Job Manager** juga menampilkan jalannya tugas sebagai **Completed** beserta ukuran total dan jumlah file.

## File yang dibagikan orang lain kepada Anda

File di **Shared with me** milik orang lain, jadi penyalinan di atas melewatinya. Untuk menyimpan yang boleh Anda simpan, tambahkan remote Google Drive ketiga: di **New Remote**, klik **Show advanced options**, setel `shared_with_me` ke **true**, masuk dengan akun sekolah, lalu salin file yang Anda perlukan. [Kelola Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview) menjelaskan langkah-langkahnya.

## Lebih jauh

Menyalin di bulan April tetapi lulus di bulan Juni? Jadwalkan tugas yang disimpan dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) untuk mengambil tugas kuliah baru setiap minggu: mode **Simple**, **Every week** di langkah 4 dialog tugas. Lihat [Penjadwalan Tugas dan Eksekusi Otomatis](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). Peringatan email dengan server SMTP Anda sendiri gratis; RcloneView Email Relay (PLUS) mengirimnya tanpa server sendiri.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Google menyatakan aplikasi diblokir saat Anda masuk dengan akun sekolah | Sekolah Anda membatasi akses pihak ketiga ke Drive | Minta TI mengizinkannya, atau gunakan **Transfer your content** dari Google jika aktif |
| Remote kedua kembali membuka Drive sekolah | Browser menggunakan ulang login sekolah | Pilih akun lain di halaman Google, atau masuk dari jendela pribadi |
| Unggahan gagal dengan error kuota penyimpanan | Penyimpanan akun pribadi penuh | Salin lebih sedikit folder, atau kirim folder besar ke drive eksternal dengan **Add Destination** |
| "Google Drive daily upload limit reached" | Batas unggahan harian Google untuk satu akun | Jalankan tugas lagi keesokan harinya; file yang sudah disalin dilewati ([penjelasan batas harian](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Banyak error 403 selama penyalinan | Batas laju pada client ID bersama milik rclone | [Buat client ID Anda sendiri](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) lalu jalankan ulang |

## FAQ

**Bagaimana dengan foto saya di Google Photos sekolah?** RcloneView tidak bisa membaca pustaka Google Photos yang sudah ada: Google hanya mengizinkan aplikasi pihak ketiga melihat foto yang mereka unggah sendiri, dan remote Google Photos memerlukan OAuth client ID Anda sendiri. Ekspor pustaka dengan Google Takeout; [panduan Takeout ini](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview) menunjukkan langkah-langkahnya.

**Apakah pengaturan berbagi saya ikut pindah?** Tidak. Salinannya adalah file baru milik akun pribadi Anda; bagikan lagi di tempat yang diperlukan.

## Yang gratis dan yang memerlukan PLUS

- Remote Google Drive, Explorer, dan **Get Size**: gratis.
- Tugas Copy dengan Dry run, filter, dan tujuan 1:N: gratis.
- Folder Compare dan Job History: gratis.
- Notifikasi email dengan server SMTP Anda sendiri: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Pelajari sisa dialog tugas, termasuk menjalankan ulang tugas yang disimpan, di [Membuat tugas Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Bantuan Akun Google: Menyalin konten dari akun sekolah ke akun lain](https://support.google.com/accounts/answer/6386856) · [Bantuan Google One: Cara kerja penyimpanan Google Anda](https://support.google.com/googleone/answer/9312312) · [Bantuan Admin Google Workspace: Mengontrol aplikasi yang mengakses data Google Workspace](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Panduan Terkait:**

- [Membuat tugas Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Membandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Kelola Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Batas Unggahan Harian Google Drive Tercapai](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)
- [Membuat Client ID Google Drive untuk rclone](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
