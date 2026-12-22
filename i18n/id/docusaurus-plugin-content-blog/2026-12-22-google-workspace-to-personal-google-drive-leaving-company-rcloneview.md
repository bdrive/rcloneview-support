---
slug: google-workspace-to-personal-google-drive-leaving-company-rcloneview
title: "Dari Workspace ke Google Drive Pribadi: Salin File Anda Sebelum Akun Ditutup — Langkah demi Langkah"
authors:
  - tayson
description: "Dari Workspace ke Google Drive pribadi dengan RcloneView: salin file yang boleh Anda simpan ke Drive sendiri dan disk eksternal sekaligus sebelum akun ditutup."
keywords:
  - "Workspace ke Google Drive pribadi: salin file sebelum akun ditutup"
  - Google Workspace ke Google Drive pribadi
  - memindahkan akun kerja Google Drive ke Gmail pribadi
  - file Google Drive saat keluar dari perusahaan
  - menyalin file Google Workspace ke akun pribadi
  - tidak bisa mentransfer kepemilikan ke luar organisasi Google Drive
  - memindahkan file antara dua akun Google Drive
  - menyalin Google Drive ke dua tujuan
  - RcloneView Google Workspace
tags:
  - RcloneView
  - google-drive
  - workspace
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Dari Workspace ke Google Drive Pribadi: Salin File Anda Sebelum Akun Ditutup — Langkah demi Langkah

:::tip[Jawaban singkat]

- Google tidak mengizinkan Anda menyerahkan kepemilikan file kantor ke akun pribadi, jadi buatlah salinan: tambahkan kedua akun Google ke RcloneView, lalu **Copy** folder yang boleh Anda simpan ke Drive pribadi, dan ke disk eksternal dalam proses yang sama jika Anda ingin salinan kedua.
- Enam langkah, tanpa terminal. Anda memerlukan persetujuan perusahaan, akun kerja yang masih bisa dipakai masuk, dan admin Workspace yang tidak memblokir aplikasi pihak ketiga.
- Remote, penyalinan ke beberapa tujuan, Dry run, dan Folder Compare gratis. Mengulang penyalinan sesuai jadwal sampai hari terakhir Anda memerlukan Job Scheduling (PLUS).

:::

Anda sudah mengajukan pengunduran diri, dan di suatu tempat di Drive kantor ada barang yang memang milik Anda: slip gaji, sertifikat, surat referensi, karya portofolio yang disetujui atasan untuk Anda simpan. Saat tim IT menutup akun itu, akses Anda ikut tertutup.

<!-- truncate -->

## Mengapa Anda tidak bisa sekadar mengganti pemilik

| Cara | Kata Google | Cocok untuk tugas ini? |
|---|---|---|
| **Transfer kepemilikan** di dialog berbagi Drive | Dengan akun kantor atau sekolah, Anda hanya bisa mentransfer kepemilikan kepada orang di organisasi Anda ([Bantuan Google Drive](https://support.google.com/drive/answer/2494892)) | Tidak, alamat Gmail berada di luar organisasi |
| Admin memindahkan file | Admin dapat mengalihkan file karyawan yang keluar ke pengguna lain di organisasi, tetapi tidak ke akun eksternal ([Bantuan Google Workspace](https://support.google.com/a/answer/1247799)) | Tidak, tetapi begitulah tim Anda mempertahankan filenya |
| Google Takeout | Mengekspor data Anda sebagai arsip ([Bantuan Akun Google](https://support.google.com/accounts/answer/3024190)) | Ya, jika Anda tidak keberatan mengekstrak arsip dan mengunggahnya lagi |
| Menyalin dari akun ke akun | Anda mendapatkan file baru yang dimiliki akun pribadi Anda | Ya, dengan langkah di bawah |

Semua per Desember 2026.

## Sebelum memulai

- **Minta izin.** Ikuti kebijakan perusahaan, dan tanyakan secara tertulis kepada HR jika status sebuah folder meragukan. Data klien, kode sumber, dan dokumen internal biasanya tetap di perusahaan.
- **Buat daftar folder yang boleh Anda bawa**, misalnya `Personal/Payslips` dan `Portfolio-approved`.
- **Periksa ruang Anda.** Akun Google mencakup hingga 15 GB, dibagi antara Gmail, Drive, dan Foto ([Bantuan Google One](https://support.google.com/googleone/answer/9312312), per Desember 2026).
- **Siapkan RcloneView 1.7 atau yang lebih baru** di Windows, macOS, atau Linux, pada komputer yang boleh Anda gunakan untuk keperluan ini.

Selesaikan beberapa hari lebih awal agar ada waktu untuk memeriksa salinan atau meminta bantuan tim IT. File melewati koneksi internet komputer Anda: RcloneView membaca dari satu akun dan mengunggah ke akun lainnya.

## Langkah 1 — Hubungkan akun kerja dengan akses hanya baca

1. Di tab **Remote**, klik **New Remote** dan pilih **Google Drive**.
2. Masukkan **Remote name**, misalnya `WorkDrive`.
3. Klik **Show advanced options** dan atur opsi `scope` milik rclone ke `drive.readonly`. rclone menjelaskannya sebagai akses hanya baca ke metadata dan isi file ([dokumentasi rclone](https://rclone.org/drive/)), jadi apa pun yang Anda lakukan di RcloneView tidak dapat mengubah atau menghapus file perusahaan.
4. Klik **Add Remote**, masuk dengan akun kerja di browser, lalu izinkan akses.

Sekarang Drive kantor Anda seharusnya terlihat di panel Explorer.

**Jika Google menolak proses masuk,** kemungkinan admin Anda membatasi aplikasi pihak ketiga. Admin Workspace dapat memblokir akses aplikasi ke data Drive dan menyesuaikan pesan yang Anda lihat ([Bantuan Google Workspace](https://support.google.com/a/answer/7281227)). Minta tim IT menyetujui aplikasi itu atau memberikan filenya kepada Anda.

Dialog juga dapat memberi tahu bahwa remote ini memakai client ID bersama milik rclone. Anda boleh membiarkan `client_id` kosong untuk penyalinan kecil; untuk yang besar, [buat client ID Anda sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Langkah 2 — Hubungkan akun pribadi Anda

1. Klik **New Remote** lagi, pilih **Google Drive**, dan beri nama `MyDrive`.
2. Biarkan opsi lanjutan apa adanya; remote ini perlu menulis file.
3. Klik **Add Remote** dan pilih alamat Gmail pribadi Anda di browser. Jika browser langsung membuka akun kerja, ganti akun di halaman Google sebelum mengizinkan akses.

Sekarang Anda seharusnya memiliki dua remote. Lihat [panduan Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) untuk proses masuk secara rinci.

## Langkah 3 — Buka keduanya berdampingan dan periksa ukurannya

1. Buka `WorkDrive` di panel kiri dan `MyDrive` di panel kanan.
2. Di panel kiri, klik kanan setiap folder dalam daftar Anda dan pilih **Get Size**.
3. Bandingkan totalnya dengan ruang kosong yang ditampilkan di bilah jalur panel kanan.
4. Di panel kanan, klik kanan, pilih **New Folder**, dan beri nama, misalnya `From-Work-2026`.

Tata letaknya seperti ini, di sini dengan Google Drive di kiri dan MEGA di kanan:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView di Windows dengan folder Google Drive di panel kiri dan folder MEGA di panel kanan, masing-masing bilah jalur menampilkan ruang kosong" class="img-large img-center" />

Google Dokumen, Spreadsheet, dan Slide tidak memiliki ukuran yang bisa dibaca rclone sebelumnya ([dokumentasi rclone](https://rclone.org/drive/)), jadi sisakan sedikit ruang ekstra.

## Langkah 4 — Siapkan satu penyalinan dengan dua tujuan

1. Di tab **Home**, klik **Copy**.
2. Di **Configure Storage**, klik ikon folder di sebelah **Source** dan pilih folder dari daftar Anda, misalnya `WorkDrive:Personal`.
3. Atur **Destination** ke `MyDrive:From-Work-2026/Personal`.
4. Opsional: klik **Add Destination** dan pilih folder di disk eksternal. Satu kali jalan akan mengisi kedua tempat.
5. Klik **Next**.

Ini adalah langkah **Configure Storage** di dialog **Sync**, dengan **Add Destination** di bawah tujuan. Pilih **Copy** untuk tugas ini: peringatan oranye itu tentang Sync, yang menyamakan tujuan dengan sumber dan dapat menghapus file di sana.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Dialog Sync RcloneView di Configure Storage dengan Google Drive sebagai Source, MEGA sebagai Destination, tombol Add Destination, dan peringatan bahwa sinkronisasi dapat menghapus data di tujuan" class="img-large img-center" />

## Langkah 5 — Periksa filter, lalu lakukan Dry run

1. Di **Advanced Settings**, biarkan nilai default dan klik **Next**.
2. Di **Filtering Settings**, lihat filter bawaan **Google Docs**. Jika dicentang, file tersebut dilewatkan; hapus centangnya untuk menyertakannya.
3. Untuk mengecualikan subfolder milik perusahaan, tambahkan aturan khusus seperti `Clients/`, yang mengecualikan setiap folder dengan nama itu.
4. Klik **Dry run**, lalu **See details**, dan periksa apakah ada yang seharusnya tetap di perusahaan dalam daftar.

Sekarang Anda seharusnya melihat ringkasan seperti ini: berapa banyak yang akan ditransfer, dan 0 file yang akan dihapus.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Hasil Dry run RcloneView yang menunjukkan 7 MB akan ditransfer, 0 file dan 0 direktori akan dihapus, 10 dari 10 file, dengan See details, Cancel, dan Run" class="img-large img-center" />

Google Dokumen, Spreadsheet, dan Slide diekspor saat disalin, secara default sebagai `docx`, `xlsx`, dan `pptx` ([dokumentasi rclone](https://rclone.org/drive/)). Anda mendapatkan file yang bisa diedit, tetapi tanpa rangkaian komentar atau histori versi aslinya.

## Langkah 6 — Jalankan

1. Di hasil Dry run, klik **Run**. Job yang baru saja Anda pratinjau akan dijalankan.
2. Pantau tab **Transfer** sampai entri memiliki waktu **Completed at**.
3. Ulangi Langkah 4 dan 5 untuk folder berikutnya dalam daftar, atau klik **Save to Jobs** di dialog untuk menyimpan pengaturan bagi proses kedua.

Sekarang folder-folder itu seharusnya terlihat di Drive pribadi Anda.

## Periksa apakah berhasil

1. Buka folder kerja di kiri dan salinannya di kanan, lalu klik **Compare** di tab **Home**.
2. Aktifkan **Show left-only files**. Semua yang tercantum belum sampai: pilih lalu klik **Copy right**.
3. File Google yang diekspor bisa muncul sebagai perbedaan karena formatnya berubah. Buka dua atau tiga file untuk memastikan isinya terbaca dengan benar.
4. Lakukan hal yang sama untuk disk eksternal.

<RvCta title="Bawa file milik Anda sendiri" subtitle="Buka Google Drive kantor dan pribadi dalam satu jendela, pratinjau daftarnya, lalu salin ke Drive Anda dan disk eksternal dalam satu kali jalan." bullets={["Dua akun Google berdampingan", "Beberapa tujuan dalam satu penyalinan", "Ulangi sampai Anda keluar: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

Jika Anda masih punya beberapa minggu dan file yang disetujui masih berubah, simpan penyalinan sebagai job dan biarkan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) menjalankannya: di langkah penjadwalan job, pilih **Simple** dan **Every week**. RcloneView harus sedang berjalan pada saat itu ([panduan penjadwalan](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)).

Penyalinan berulang mengganti versi lama di Drive pribadi Anda. Untuk mempertahankannya, aktifkan **Keep old versions** (PLUS) di **Advanced Settings**; file yang diganti dipindahkan ke folder pencadangan bertanggal.

Pada hari terakhir Anda, buka **Remote Manager** dan klik **Delete** pada `WorkDrive`. Itu menghapus koneksinya, bukan file apa pun.

## Jika gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Google memblokir proses masuk akun kerja | Admin Anda membatasi aplikasi pihak ketiga | Minta tim IT menyetujuinya atau menyerahkan filenya |
| Dokumen dan Spreadsheet tidak ada di salinan | Filter bawaan **Google Docs** dicentang | Hapus centangnya dan jalankan lagi |
| Unggahan berhenti karena Drive pribadi penuh | Jatah gratis sudah habis | Kirim folder besar ke disk eksternal, atau lihat [Penyimpanan Google Penuh](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview) |
| "Google Drive daily upload limit reached" | Google mengizinkan unggahan 750 GB per pengguna dalam 24 jam ([Bantuan Google Workspace](https://support.google.com/a/answer/172541), per Desember 2026) | Jalankan lagi job sehari kemudian; file yang sudah disalin dilewati |

## FAQ

**Apakah perusahaan bisa melihat bahwa saya melakukan ini?** Anggap saja bisa. Konsol admin Google mencantumkan aplikasi pihak ketiga yang telah mengakses data organisasi ([Bantuan Google Workspace](https://support.google.com/a/answer/7281227)).

**Bagaimana dengan drive bersama?** File di dalamnya milik organisasi, jadi panduan ini tidak menyentuhnya.

## Apa yang gratis dan apa yang perlu PLUS

- Remote Google Drive, Explorer dua panel, dan **Get Size**: gratis.
- Penyalinan ke beberapa tujuan, filter, dan Dry run: gratis.
- Folder Compare dan Job History: gratis.
- Job Scheduling: PLUS.
- Keep old versions: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Agar Drive pribadi Anda tetap dicadangkan di tempat lain, siapkan job yang bisa diulang dengan [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Bantuan Google Drive: Menjadikan orang lain pemilik file Anda](https://support.google.com/drive/answer/2494892) · [Bantuan Google Workspace: Mentransfer file Drive ke pemilik baru sebagai admin](https://support.google.com/a/answer/1247799) · [Bantuan Google Workspace: Mengontrol aplikasi yang mengakses data](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Panduan Terkait:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Penyimpanan Google Penuh? Pindahkan File Drive ke Cloud Lain](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)
- [Akan keluar dari pekerjaan? Salin file OneDrive kantor Anda](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)

<CloudSupportGrid />
