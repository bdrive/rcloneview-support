---
slug: move-onedrive-work-account-files-to-personal-onedrive-rcloneview
title: "Akan keluar dari pekerjaan? Salin file OneDrive kantor ke OneDrive pribadi (tanpa mengunduh) — langkah demi langkah"
authors:
  - robin
description: "Akan keluar dari pekerjaan? Salin file OneDrive kantor ke OneDrive pribadi dengan RcloneView: dua remote berdampingan, satu Dry run, lalu satu job Copy. Tanpa klien sinkronisasi."
keywords:
  - 'Akan keluar dari pekerjaan? Salin file OneDrive kantor ke OneDrive pribadi (tanpa mengunduh)'
  - salin OneDrive for Business ke OneDrive pribadi
  - pindahkan file dari OneDrive kantor ke OneDrive pribadi
  - transfer akun kerja OneDrive ke akun pribadi
  - OneDrive bisnis ke OneDrive pribadi tanpa mengunduh
  - simpan file saat keluar kerja OneDrive
  - salin antara dua akun OneDrive
  - rclone copy OneDrive bisnis ke pribadi
  - RcloneView OneDrive dua akun
tags:
  - RcloneView
  - onedrive
  - microsoft-365
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Akan keluar dari pekerjaan? Salin file OneDrive kantor ke OneDrive pribadi (tanpa mengunduh) — langkah demi langkah

:::tip[Jawaban singkat]

- Tambahkan OneDrive kantor dan OneDrive pribadi Anda sebagai dua remote di RcloneView, pratinjau dengan **Dry run**, lalu jalankan satu **Copy** dari folder kantor ke sebuah folder di akun pribadi Anda.
- Lima langkah, sekitar 15 menit penyiapan ditambah waktu transfer. Anda memerlukan kedua login Microsoft, dan akun kantor harus masih aktif. Tanpa terminal, dan tidak ada yang disimpan ke hard disk Anda.
- Kedua remote, job Copy, Dry run, filter, dan Folder Compare gratis. Menjalankan ulang setiap malam sampai hari terakhir Anda memakai Job Scheduling (PLUS).

:::

Masa pemberitahuan Anda sudah dimulai, dan OneDrive kantor Anda menyimpan bertahun-tahun materi milik Anda sendiri: CV, sertifikat pelatihan, catatan pribadi, mungkin sampai 300 GB. Cara yang disarankan Microsoft adalah menyinkronkan kedua akun ke PC lalu menyalin dari folder ke folder, yang membutuhkan ruang disk kosong sebesar itu dan banyak kesabaran. Berikut cara menyalin dari cloud ke cloud dari satu jendela.

<!-- truncate -->

## Sebelum memulai

- **Periksa dulu kebijakan data pemberi kerja Anda.** Salin hanya yang menjadi milik Anda. Halaman Microsoft sendiri menyebutkan bahwa dokumen yang berisi informasi rahasia atau kekayaan intelektual tetap menjadi milik pemberi kerja dan tidak boleh disalin kecuali diizinkan oleh kebijakan atau hukum ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31), per Desember 2026). Jika ragu, tanyakan ke tim TI atau HR.
- **Lakukan sebelum hari terakhir Anda.** Setelah akun kantor dinonaktifkan, RcloneView tidak bisa lagi masuk ke akun itu.
- **RcloneView 1.7 atau lebih baru** di Windows, macOS, atau Linux, pada komputer yang bisa tetap menyala selama transfer.
- **Akun Microsoft pribadi** dengan ruang OneDrive kosong yang cukup untuk yang Anda salin.
- **Pahami jalur penyalinannya.** Ini bukan salinan sisi server antar-akun Microsoft. RcloneView membaca setiap file dari akun kantor dan mengunggahnya ke akun pribadi melalui koneksi internet komputer Anda. File tidak disimpan di disk Anda, tetapi koneksi Anda membawa data dua kali (unduh dan unggah).

## Langkah 1 — Tambahkan OneDrive kantor sebagai remote

1. Di tab **Remote**, klik **+ New Remote** dan pilih **Microsoft OneDrive**.
2. Masukkan **Remote name** seperti `WorkOneDrive` (tanpa spasi agar rapi di nama job).
3. Klik **Add Remote**. Browser Anda membuka halaman masuk Microsoft.
4. Masuk dengan akun kantor Anda dan terima izinnya.

Sekarang remote seharusnya terbuka di panel Explorer dengan file kantor Anda. Jika Microsoft malah menampilkan "Need admin approval", tenant Anda memblokir persetujuan pengguna; lihat [perbaikan untuk "Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). [Panduan Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) menjelaskan alur OAuth secara rinci.

## Langkah 2 — Tambahkan OneDrive pribadi sebagai remote kedua

1. Klik **+ New Remote** lagi dan pilih **Microsoft OneDrive**.
2. Beri nama `PersonalOneDrive` dan klik **Add Remote**.
3. Di halaman masuk Microsoft, pilih akun pribadi Anda. Jika browser langsung memasukkan Anda dengan akun kantor, pilih gunakan akun lain, atau salin tautan masuk ke jendela browser pribadi.

Sekarang Anda seharusnya memiliki dua remote. Buka remote kantor di panel kiri dan remote pribadi di panel kanan, tampilan dua panel yang sama seperti yang ditunjukkan di sini dengan cloud lain:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView di Windows dalam mode gelap dengan dua panel Explorer berdampingan, daftar folder root Google Drive di kiri dan daftar folder root MEGA di kanan" class="img-large img-center" />

Bilah jalur (breadcrumb) panel kanan menampilkan ruang kosong OneDrive pribadi Anda ("`{size} free`"). Di panel kiri, klik kanan folder yang akan Anda salin dan pilih **Get Size** untuk membandingkan.

## Langkah 3 — Buat folder tujuan di OneDrive pribadi

1. Di panel kanan, klik kanan dan pilih **New Folder**.
2. Beri nama sesuai asal file, misalnya `From-Contoso-Work`.

Sekarang Anda seharusnya melihat folder kosong di OneDrive pribadi. Menyimpan salinan di foldernya sendiri berarti tidak ada file pribadi yang tertimpa.

Untuk beberapa file saja, Anda bisa berhenti di sini: seret file dari panel kiri ke folder ini. Antar-remote yang berbeda, seret dan lepas adalah penyalinan, jadi file asli di kantor tetap di tempatnya ([panduan File Management](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)). Untuk seluruh folder, gunakan job Copy (Langkah 4): job ini menampilkan pratinjau dulu dan menyimpan catatan.

## Langkah 4 — Siapkan Copy dan pratinjau dengan Dry run

1. Di tab **Home**, klik **Copy**.
2. Di **Configure Storage**, pilih folder kantor sebagai sumber (misalnya `WorkOneDrive:Documents/Personal`) dan `PersonalOneDrive:From-Contoso-Work` sebagai tujuan.
3. Klik **Next** ke **Advanced Settings** dan biarkan nilai default.
4. Klik **Next** ke **Filtering Settings**. Di filter khusus, kecualikan apa pun yang menjadi milik pemberi kerja, misalnya aturan folder seperti `Clients/` (semua folder `Clients`) atau jenis file seperti `.pst`.
5. Klik **Dry run**.

Langkah **Configure Storage** terlihat seperti ini. Tangkapan layar diambil di dialog **Sync** dengan Google Drive dan MEGA; dialog **Copy** memiliki langkah yang sama, dengan dua remote OneDrive Anda sebagai gantinya.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Langkah Configure Storage RcloneView di Windows dengan Google Drive sebagai Source, MEGA sebagai Destination, serta arah sinkronisasi dan teks peringatan di bawahnya" class="img-large img-center" />

Sekarang Anda seharusnya melihat pratinjau: daftar file yang akan disalin dan jumlah file yang akan dihapus, yang harus nol untuk Copy. Periksa daftar itu untuk hal yang bersifat rahasia sebelum melanjutkan. Gunakan **Copy**, bukan **Sync**, untuk tugas ini: Sync membuat tujuan sama persis dengan sumber dan menghapus file di tujuan yang tidak ada di sumber.

## Langkah 5 — Jalankan penyalinan

1. Di pratinjau Dry run, klik **Run**. Yang dijalankan persis job yang Anda pratinjau.
2. Pantau tab **Transfer** di bagian bawah: progres, kecepatan, dan jumlah file.
3. Untuk menjalankan ulang penyalinan yang sama nanti (misalnya setelah merapikan terakhir), simpan penyiapan sebagai job dengan **Save to Jobs** dan jalankan lagi dari **Job Manager**. Proses ulang melewati file yang sudah ada dan tidak berubah.

Sekarang Anda seharusnya melihat transfer selesai di tab **Transfer**, dengan waktu selesai di **Completed at**.

<RvCta title="Salin antara dua akun OneDrive" subtitle="Buka OneDrive kantor dan pribadi berdampingan di RcloneView dan salin seluruh folder setelah pratinjau Dry run, tanpa klien sinkronisasi dan tanpa ruang disk lokal." bullets={["Dua remote OneDrive dalam satu jendela", "Dry run menampilkan setiap file lebih dulu", "Jalankan ulang tiap malam dengan Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Periksa apakah berhasil

1. Di tab **Home**, klik **Compare** dan bandingkan folder sumber kantor dengan `PersonalOneDrive:From-Contoso-Work`.
2. Aktifkan **Show left-only files** dan **Show different files**. Hasil kosong berarti semuanya sudah sampai; file yang tercantum bisa disalin dengan **Copy right**.
3. Di **Job Manager**, klik ikon **History** di samping job: proses menampilkan **Completed** dengan ukuran total dan jumlah file.

Microsoft memperlakukan salinan sebagai file baru, sehingga detail seperti "Date created" dan "Modified By" tidak dipertahankan, dan apa pun yang pernah Anda bagikan dari akun kantor harus dibagikan ulang dari akun pribadi ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)).

## Lebih lanjut

Jika Anda masih bekerja beberapa minggu lagi, jadwalkan job yang disimpan dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) agar file pribadi baru diambil setiap malam sampai hari terakhir Anda. Langkah 4 dialog job mengatur mode **Simple**, misalnya **Every day**; lihat [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). Aktifkan peringatan email di Settings → **Interfaces & Notifications** dengan **Own SMTP Server** (gratis), atau RcloneView Email Relay (PLUS) jika Anda tidak punya server SMTP, agar Anda tahu jika ada malam yang gagal.

## Jika gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| "Need admin approval" di browser saat menambahkan remote kantor | Tenant Anda tidak mengizinkan pengguna memberi persetujuan ke aplikasi | Admin harus menyetujui; lihat [perbaikan persetujuan admin](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| Browser masuk ke akun yang salah | Browser sudah masuk dengan akun kantor | Pilih akun lain di halaman Microsoft, atau gunakan jendela pribadi, lalu tambahkan remote lagi |
| Beberapa file gagal dan Job History menampilkan **Errored** dengan kesalahan panjang jalur | Jalur lengkap di OneDrive pribadi lebih panjang dari yang diizinkan OneDrive | Gunakan nama folder tujuan yang lebih pendek; lihat [kesalahan jalur OneDrive terlalu panjang](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview) |
| Proses melambat atau melaporkan kesalahan 429 | Microsoft membatasi lalu lintas yang padat | Turunkan **Number of file transfers** di **Advanced Settings**; lihat [kesalahan throttling 429 OneDrive](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview) |
| Remote kantor tidak bisa dimuat setelah hari terakhir Anda | Akun kantor telah dinonaktifkan | Tidak ada yang bisa diperbaiki dari sisi Anda; salin sebelum Anda pergi |

## FAQ

**Bisakah saya memindahkan alih-alih menyalin, agar tidak ada yang tertinggal di kantor?** Salin dulu dan periksa dengan Folder Compare. Menghapus file dari akun kantor adalah keputusan pemberi kerja, jadi tanyakan ke TI sebelum menghapus apa pun di sana.

**Bisakah saya menyalin file ke Google Drive atau drive USB?** Bisa. Tambahkan remote tersebut (atau pilih folder lokal) sebagai tujuan di Langkah 4; langkah-langkahnya tetap sama.

## Apa yang gratis dan apa yang perlu PLUS

- Dua remote OneDrive, Explorer, serta seret dan lepas: gratis.
- Job Copy dengan Dry run, filter, dan Job History: gratis.
- Folder Compare: gratis.
- Notifikasi email dengan server SMTP sendiri: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Simpan penyalinan sebagai job dan pelajari bagian lain dialog job di [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Microsoft Support: Menyalin, mentransfer, atau mengimpor file ke OneDrive pribadi Anda](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)

---

**Panduan Terkait:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Memperbaiki kesalahan jalur OneDrive terlalu panjang](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)
- [Notifikasi job melalui email SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
