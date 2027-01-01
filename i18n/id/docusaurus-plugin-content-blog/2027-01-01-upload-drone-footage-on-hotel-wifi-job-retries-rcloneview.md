---
slug: upload-drone-footage-on-hotel-wifi-job-retries-rcloneview
title: "Mengunggah Footage Drone atau GoPro lewat Wi-Fi Hotel? Biarkan Pekerjaan Mencoba Ulang Sendiri"
authors:
  - robin
description: "Unggah footage drone atau GoPro lewat Wi-Fi hotel dengan pekerjaan Copy RcloneView yang mencoba ulang sendiri setelah koneksi putus. Atur percobaan, jeda, dan cloud kedua."
keywords:
  - mengunggah footage drone atau GoPro lewat Wi-Fi hotel
  - unggah footage drone ke Google Drive
  - unggah video GoPro ke cloud saat bepergian
  - unggahan terus gagal di Wi-Fi hotel
  - coba ulang unggahan cloud yang gagal secara otomatis
  - rclone retries-sleep GUI
  - cadangkan kartu SD ke SSD dan cloud
  - alur kerja pencadangan video perjalanan
  - salin footage ke Google Drive dan OneDrive
  - percobaan ulang pekerjaan RcloneView
tags:
  - RcloneView
  - feature
  - video-production
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mengunggah Footage Drone atau GoPro lewat Wi-Fi Hotel? Biarkan Pekerjaan Mencoba Ulang Sendiri

:::tip[Jawaban singkat]

- Unggah dengan pekerjaan Copy tersimpan, bukan dengan menyeret file. Di RcloneView 1.7 atau lebih baru, pekerjaan yang gagal berjalan lagi dengan sendirinya, melewati klip yang sudah disalin, dan mengirim sisanya.
- 5 langkah, tanpa terminal: kartu ke SSD, hubungkan cloud, buat pekerjaan Copy, atur percobaan ulang dan jeda di antaranya, jalankan. Siapkan SSD portabel dan login cloud Anda.
- Pekerjaan Copy, percobaan ulang, tujuan cloud kedua, Dry Run, dan Job History gratis. Memulai unggahan pada jam tertentu memerlukan Job Scheduling (PLUS).

:::

Anda pulang setelah seharian menerbangkan drone dengan kartu penuh, sebuah laptop, dan koneksi yang putus setiap kali gedung ramai. Anda memulai unggahan, tidur, lalu bangun dan mendapati pekerjaan gagal setelah satu jam. Sementara itu, pengambilan gambar besok membutuhkan kartu-kartu itu dalam keadaan kosong.

<!-- truncate -->

## Apa yang baru

Mulai versi 1.7, RcloneView di Windows, macOS, dan Linux menjalankan ulang sendiri pekerjaan Sync atau Copy yang gagal. Setelannya adalah **Retry the entire operation if it fails this many times**, dan tetap berlaku meskipun Anda tidak pernah menyentuhnya, dengan nilai default 3. Selama pekerjaan menunggu percobaan berikutnya, muncul `Retrying in {n}s`.

Kolom ini sudah ada di versi lama tetapi tidak berfungsi di sana, jadi perbarui dulu. Percobaan ulang tidak berlaku untuk sinkronisasi dua arah.

Setiap percobaan melewati klip yang sudah tiba utuh. Klip yang terputus dikirim lagi dari awal, bukan dari titik berhentinya.

## Sebelum memulai

- **RcloneView 1.7 atau lebih baru** di laptop.
- **SSD portabel** dengan ruang untuk footage hari itu, dan pembaca kartu.
- **Akun Google Drive atau OneDrive** dengan ruang kosong yang cukup. Hubungkan sebelum perjalanan jika bisa.
- **Daya listrik dan tanpa mode tidur.** Laptop yang tidur tidak mengunggah apa pun, jadi colokkan dan matikan mode tidur otomatis untuk malam itu.

Jangan memformat kartu mana pun sebelum Langkah 1 diperiksa.

## Langkah 1 — Salin kartu ke SSD dan periksa

1. Masukkan kartu dan sambungkan SSD. Di RcloneView, buka folder footage kartu di panel kiri.
2. Di panel kanan, buka SSD dan buat folder untuk hari itu, misalnya `Footage/2027-01-01-coast`.
3. Pilih klip di sebelah kiri, klik kanan dan pilih **Copy**, lalu klik kanan di panel kanan dan pilih **Paste**. Jangan menyeretnya: kartu dan SSD sama-sama termasuk disk lokal Anda, dan menyeret di dalam satu penyimpanan memindahkan file dari kartu.
4. Saat tab **Transfer** menunjukkan penyalinan selesai, klik **Compare** di tab **Home**. Opsi **Use hashes for comparison** memeriksa isi, bukan ukuran.
5. Aktifkan **Show left-only files** dan **Show different files**.

Sekarang seharusnya tidak ada file dalam daftar, artinya setiap klip di kartu sudah ada di SSD. Di Mac, jika SSD tidak muncul, buka `/Volumes` ([panduan](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Langkah 2 — Hubungkan Google Drive atau OneDrive

1. Di tab **Remote**, klik **New Remote** dan pilih **Google Drive** atau **Microsoft OneDrive**.
2. Masukkan nama, misalnya `TripDrive`, lalu simpan.
3. Masuk di halaman yang terbuka di browser dan izinkan akses.

Sekarang folder cloud seharusnya terlihat di panel Explorer. Detailnya ada di [panduan login otomatis](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

Untuk Google Drive, RcloneView menampilkan pemberitahuan jika remote tidak memiliki client ID sendiri, karena client ID bersama milik rclone bisa lambat atau mengembalikan error 403. Sebelum perjalanan, [buat milik Anda sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Langkah 3 — Buat pekerjaan Copy

Pilih **Copy**, bukan **Sync**. Sync membuat tujuan sama dengan sumber, jadi begitu Anda mengosongkan SSD untuk perjalanan berikutnya, Sync akan menghapus klip yang sama dari cloud. Copy hanya menambah dan memperbarui.

1. Buka folder `Footage` di SSD di sebelah kiri dan folder cloud untuk perjalanan ini di sebelah kanan. Dengan begitu pekerjaan yang sama juga mengambil footage besok.
2. Di tab **Home**, klik **Copy**.
3. Di bawah **Configure Storage**, periksa **Source** dan **Destination**.
4. Opsional: klik **Add Destination** dan pilih folder di cloud kedua. Ini gratis, tetapi setiap klip lalu diunggah sekali per cloud. Dengan koneksi lemah, selesaikan satu cloud dulu dan tambahkan yang lain di rumah.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Dialog Sync RcloneView di Windows pada langkah 1 Configure Storage, dengan baris Source dan Destination, tombol folder, dan tombol Add Destination" class="img-large img-center" />

Tangkapan layar menunjukkan dialog Sync dengan dua folder cloud. Di pekerjaan Copy Anda, **Source** adalah folder di SSD.

## Langkah 4 — Atur percobaan ulang dan jeda

1. Klik **Next** untuk membuka **Advanced Settings** dan gulir ke bawah ke **Error control**.
2. Di **Retry the entire operation if it fails this many times**, masukkan `10` untuk malam dengan Wi-Fi buruk. Kolom kosong memakai nilai default rclone, yaitu 3.
3. Di **Custom Flags**, tambahkan jeda antarpercobaan:

```
--retries-sleep 2m
```

4. Di bagian lebih atas pada halaman yang sama, turunkan **Number of file transfers** menjadi `1` atau `2`. Dengan begitu lebih sedikit klip yang sedang dikirim saat koneksi putus, sehingga lebih sedikit yang mulai dari awal.
5. Klik **Save to Jobs** dan beri nama pekerjaan, misalnya `trip-upload` (hanya huruf, angka, `-`, dan `_`).

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="Advanced Settings RcloneView di macOS yang digulir ke Error control, dengan kolom Retry the entire operation if it fails this many times menampilkan default rclone 3 dan kotak Custom Flags di bawahnya" class="img-large img-center" />

Secara default rclone tidak memberi jeda antarpercobaan ([dokumentasi rclone](https://rclone.org/docs/#retries-int), per Januari 2027), jadi gangguan singkat bisa menghabiskan semuanya sekaligus. Dua menit memberi koneksi waktu untuk kembali.

Sekarang `trip-upload` seharusnya terlihat di **Job Manager**. Kolom lainnya dijelaskan di [Membuat pekerjaan sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

## Langkah 5 — Pratinjau, jalankan, dan tinggalkan

1. Di **Job Manager**, pilih pekerjaan dan klik **Dry run**. Pratinjau mencantumkan klip yang akan disalin, jadi folder yang salah ketahuan sekarang, bukan besok pagi.
2. Klik **Run** di pratinjau.
3. Buka tab **Transfer** di bagian bawah dan periksa apakah klip pertama bergerak.

Sekarang progres, jumlah file, dan ukuran seharusnya terlihat. Setelah percobaan gagal, tertulis `Retrying in {n}s`. Biarkan saja: ✕ di sebelahnya membatalkan seluruh proses.

## Periksa bahwa berhasil

1. Pagi harinya, buka **Job Manager** dan klik ikon **History** di sebelah pekerjaan. **Status** seharusnya **Completed**.
2. Buka detail proses itu. **Changed Items** mencantumkan setiap klip sebagai **Transferred** atau **Failed**.
3. Jika statusnya **Errored**, jalankan pekerjaan lagi. Klip yang sudah ada di cloud dilewati.
4. Untuk pemeriksaan terakhir, buka folder SSD dan folder cloud berdampingan lalu klik **Compare**. Tidak ada file yang hanya ada di kiri atau yang berbeda berarti unggahan lengkap.

Footage hari itu sekarang ada di SSD dan di cloud, dan kartu boleh diformat.

<RvCta title="Biarkan unggahan yang gagal mencoba ulang sendiri" subtitle="RcloneView menjalankan lagi pekerjaan Copy yang gagal setelah Wi-Fi putus dan melewati klip yang sudah tiba." bullets={["Percobaan ulang pekerjaan berfungsi di 1.7 atau lebih baru", "Dua cloud dari satu pekerjaan Copy", "Job Scheduling untuk unggahan malam hari (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

- **Mulai saat jaringan sepi.** Dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari), klik **Edit Job**, buka langkah **Scheduling**, aktifkan **Enable schedule**, pilih **Simple** dan **Every day**, lalu tentukan jam yang sepi. RcloneView harus sedang berjalan pada waktu itu. Lihat [panduan penjadwalan](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Terima hasilnya di ponsel.** Remote Control (PLUS) mengirim pesan status pekerjaan ke Telegram, Slack, atau Discord. Lihat [panduan Telegram](https://rcloneview.com/support/tutorials/telegram-remote-control).

## Saat gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Setiap percobaan gagal dalam hitungan menit | Wi-Fi meminta Anda masuk lagi di halaman webnya | Buka browser, masuk, lalu jalankan pekerjaan lagi |
| Pekerjaan berakhir **Errored** padahal percobaan ulang sudah diatur | Gangguan berlangsung lebih lama daripada semua percobaan dan jeda digabung | Naikkan jumlah percobaan atau `--retries-sleep`, lalu jalankan lagi |
| Klip besar yang sama selalu mulai dari awal | Koneksi tidak pernah bertahan cukup lama untuk file itu | Atur **Number of file transfers** ke `1`, atau simpan klip itu untuk koneksi yang lebih baik |
| "Google Drive daily upload limit reached" | Google mengizinkan unggahan 750 GB per pengguna dalam 24 jam ([Google](https://support.google.com/a/answer/172541), per Januari 2027) | RcloneView menghentikan pekerjaan. Jalankan lagi [setelah batasnya diperbarui](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |

## FAQ

**Bolehkah saya memformat kartu setelah klip ada di SSD?** Boleh, tetapi SSD lalu menjadi satu-satunya salinan Anda sampai unggahan selesai. Jika punya kartu cadangan, pakai yang baru keesokan harinya dan simpan kartu yang penuh sampai pekerjaan menampilkan **Completed**.

## Apa yang gratis dan apa yang memerlukan PLUS

- Pekerjaan Copy, percobaan ulang pekerjaan, dan flag kustom: Gratis
- Tujuan kedua dalam pekerjaan yang sama (1:N): Gratis
- Dry Run, Job History, dan Folder Compare: Gratis
- Job Scheduling: PLUS
- Remote Control (Telegram, Slack, Discord): PLUS

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah footage ada di cloud, Anda bisa [mengirimnya ke Google Drive editor Anda](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview) tanpa mengunduhnya lagi.

Untuk klip yang sudah Anda pindahkan ke ponsel, ada RcloneView Mobile: versi gratis mencakup penelusuran dan transfer di 68 cloud, dan PLUS menambahkan streaming, sinkronisasi, pencadangan foto, serta pengosongan ruang. Baca [apa yang bisa dilakukannya](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) atau dapatkan di [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [dokumentasi rclone: retries](https://rclone.org/docs/#retries-int) · [Bantuan Admin Google Workspace: batas penyimpanan dan unggahan](https://support.google.com/a/answer/172541)

---

**Panduan terkait:**

- [Membuat pekerjaan sinkronisasi](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Menjalankan dan mengelola pekerjaan](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Kirim Footage Mentah ke Google Drive Editor Video Anda Tanpa Mengunduhnya Dulu](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Cadangkan Rekaman Mentah Channel YouTube Anda ke Backblaze B2 atau Wasabi Setiap Malam](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Alternatif Langganan GoPro: Cadangkan Klip di Ponsel ke Cloud Anda Sendiri](https://rcloneview.com/support/blog/gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview)

<CloudSupportGrid />
