---
slug: move-rclone-remotes-to-a-new-pc-import-export-rcloneview
title: "Pindahkan remote rclone Anda ke PC baru: impor / ekspor remote — langkah demi langkah"
authors:
  - robin
description: "Pindahkan remote rclone Anda ke PC baru dengan impor / ekspor remote di RcloneView: baca rclone.conf, selesaikan bentrok nama, dan masuk ulang hanya di tempat yang perlu."
keywords:
  - pindahkan remote rclone ke PC baru
  - rclone impor ekspor remote
  - pindahkan konfigurasi rclone ke mesin lain
  - salin rclone.conf ke komputer baru
  - RcloneView Import remotes from a file
  - remote rclone laptop baru Google Drive OneDrive S3
  - ekspor remote rclone tanpa kata sandi dan token
  - lokasi file konfigurasi rclone
  - empty token found rclone config reconnect
  - RcloneView Remote Manager impor
tags:
  - RcloneView
  - rclone
  - migration
  - feature
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Pindahkan remote rclone Anda ke PC baru: impor / ekspor remote — langkah demi langkah

:::tip[Jawaban singkat]

- Ambil `rclone.conf` dari mesin lama (ekspor dari RcloneView, atau salin file yang dipakai rclone CLI), lalu di PC baru buka **Remote Manager** dan pilih **Import remotes from a file…**.
- Empat langkah, tanpa terminal di PC baru. Anda memerlukan RcloneView 1.7 atau lebih baru dan akses ke file di mesin lama.
- Impor dan ekspor termasuk Remote Import & Export (PLUS, dengan uji coba 7 hari tersendiri). **Undo a recent import** dan **Where are my remotes saved?** gratis.

:::

Selama bertahun-tahun Anda menjalankan rclone dari baris perintah: remote Google Drive dengan client ID sendiri, remote OneDrive untuk kerja, bucket Amazon S3 untuk arsip. Sekarang ada PC baru di meja Anda, dan Anda tidak ingin menjalani `rclone config` tiga kali, atau belakangan mendapati file yang disalin membuat Anda melihat "empty token found". Panduan ini memindahkan semua remote sekaligus dan menunjukkan dengan tepat di mana masih perlu masuk.

<!-- truncate -->

## Yang baru

RcloneView 1.7 atau lebih baru, di Windows, macOS, dan Linux, menambahkan Remote Import & Export (PLUS — termasuk dalam uji coba gratis 14 hari, dan punya uji coba 7 hari sendiri di FREE): sebuah menu di **Remote Manager** dengan tooltip "Back up or restore remotes". Menu ini membaca file konfigurasi rclone apa pun, membandingkannya dengan remote yang sudah Anda miliki, dan membiarkan Anda memutuskan untuk tiap remote apa yang terjadi. Menu ini juga menulis remote Anda ke file, opsional tanpa kata sandi dan token. Karena RcloneView memakai format `rclone.conf` yang sama dengan rclone CLI, file dari mesin yang hanya memakai CLI dapat diimpor sama baiknya dengan file yang diekspor dari RcloneView.

## Sebelum mulai

- RcloneView 1.7 atau lebih baru terpasang di PC baru ([halaman unduhan](https://rcloneview.com/src/download.html)).
- Akses ke mesin lama, atau salinan `rclone.conf`-nya di flashdisk atau di folder yang bisa dijangkau.
- PC baru terhubung ke **Embedded Rclone** (default). Impor tidak tersedia selama RcloneView terhubung ke rclone eksternal.
- Jika konfigurasi lama dienkripsi dengan kata sandi konfigurasi, rencana untuk menghapus kata sandi itu terlebih dahulu (lihat Langkah 1).
- Sekitar sepuluh menit, ditambah satu kali masuk di browser untuk setiap remote OAuth yang Anda pilih untuk diotorisasi ulang.

## Langkah 1 — Ambil rclone.conf dari mesin lama

Pilih jalur yang sesuai dengan mesin lama.

**Jalur A — mesin lama menjalankan RcloneView 1.7 atau lebih baru**

1. Buka tab **Remote** dan klik **Remote Manager**.
2. Klik tombol menu dengan tooltip "Back up or restore remotes" lalu pilih **Export remotes to a file…**.
3. Tentukan **Leave out passwords and tokens**. Jika diaktifkan, dialog menandai file sebagai "Safe to share", tetapi setiap remote OAuth perlu masuk ulang di PC baru. Jika dimatikan, file berisi token yang berfungsi, jadi perlakukan seperti kata sandi dan hapus setelah pemindahan selesai.
4. Simpan file di tempat yang bisa dibaca PC baru.

Sekarang Anda seharusnya melihat file hasil ekspor di folder yang Anda pilih.

<img src="/support/images/en/captures/windows/remote-import-export-win-dark-01.png" alt="RcloneView di Windows: jendela Export remotes di atas Remote Manager, dengan Leave out passwords and tokens aktif dan bertanda Safe to share" class="img-large img-center" />

**Jalur B — mesin lama hanya memiliki rclone CLI**

1. Di mesin lama, jalankan `rclone config file`. Seperti dijelaskan [dokumentasi rclone](https://rclone.org/docs/#config-string), perintah ini menampilkan lokasi file konfigurasi Anda.
2. Salin `rclone.conf` tersebut ke flashdisk atau folder bersama.
3. Jika konfigurasi memiliki kata sandi konfigurasi (rclone memintanya sebelum setiap perintah), hapus dulu di `rclone config` dengan `s) Set configuration password`, lalu salin lagi. RcloneView menolak file konfigurasi terenkripsi untuk diimpor.

Sekarang Anda seharusnya memiliki `rclone.conf` teks biasa yang diawali baris seperti `[gdrive]` dan `type = drive`.

## Langkah 2 — Buka impor di PC baru

1. Di RcloneView pada PC baru, buka tab **Remote** dan klik **Remote Manager**.
2. Klik tombol menu dengan tooltip "Back up or restore remotes".
3. Pilih **Import remotes from a file…** dan pilih `rclone.conf` dari Langkah 1.

Sekarang Anda seharusnya melihat daftar yang mengelompokkan setiap remote dalam file sebagai baru, identik, atau "Same name, different settings".

## Langkah 3 — Selesaikan bentrok nama

PC baru yang bersih menampilkan semua remote sebagai baru, jadi tidak ada yang perlu diputuskan. Jika Anda sudah menambahkan satu atau dua remote secara manual, beberapa nama akan bentrok.

1. Untuk setiap remote bertanda "Same name, different settings", klik **See what's different**. Tampilan perbedaan menyembunyikan rahasia, jadi aman dilihat di layar bersama.
2. Pilih salah satu dari tiga jawaban:
   - **Keep mine** — biarkan remote di PC ini apa adanya.
   - **Use imported** — ganti dengan versi dari file.
   - **Keep both** — pertahankan milik Anda dan tambahkan yang diimpor di sebelahnya.
3. Konfirmasi impor.

Sekarang Anda seharusnya melihat remote yang diimpor sebagai kartu di **Remote Manager**, siap dibuka di panel Explorer.

## Langkah 4 — Masuk ulang di tempat token dihilangkan

Remote yang kredensialnya ikut dalam file langsung terbuka. Untuk sisanya:

1. Di **Remote Manager**, klik **Edit** pada kartu Google Drive atau OneDrive.
2. Autentikasi ulang remote dan selesaikan proses masuk di browser untuk akun tersebut. Untuk Google Drive, pertahankan `client_id` dan `client_secret` yang dibawa file agar Anda tetap memakai client ID sendiri. Jika remote tidak memilikinya, RcloneView menampilkan pemberitahuan dengan tautan **How to create your own client ID**.
3. Untuk Amazon S3, periksa kolom **Access Key ID** dan **Secret Access Key** lalu isi yang kosong.

Sekarang Anda seharusnya bisa membuka setiap remote dan menampilkan foldernya.

## Periksa apakah berhasil

- Buka setiap remote di panel Explorer. Daftar folder berarti kredensial berfungsi.
- Tidak yakin file mana yang dipakai RcloneView? Di menu yang sama, **Where are my remotes saved?** (gratis) menampilkan jalur `rclone.conf` dan menyalinnya.
- Salah mengimpor file? **Undo a recent import** (gratis) memulihkan snapshot yang disimpan RcloneView di penyimpanan aman sebelum impor.

<RvCta title="Pindahkan semua remote dalam satu kali impor" subtitle="RcloneView membaca rclone.conf yang sudah Anda miliki, menunjukkan perbedaannya, dan membiarkan Anda mempertahankan, mengganti, atau menggandakan tiap remote tanpa pertanyaan rclone config." bullets={["Import remotes from a file (PLUS)", "Undo a recent import gratis", "rclone.conf yang sama dengan rclone CLI"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih jauh

Remote hanyalah separuh dari sebuah pengaturan. Job yang tersimpan disimpan terpisah, jadi pindahkan berikutnya. Di **Job Manager**, **Export** di mesin lama menyimpan job Anda sebagai file `rclone_jobs_~.json` dan **Import** di PC baru memuatnya. Ini adalah Job Import & Export (PLUS, juga dengan uji coba 7 hari; gratis sebelum 1.7). Jika nama remote terbawa tanpa perubahan, job yang diimpor menunjuk ke remote yang benar.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Impor menolak file | Konfigurasi dienkripsi dengan kata sandi konfigurasi | Hapus kata sandi di mesin lama, salin lagi. Lihat [Atasi galat kata sandi konfigurasi rclone](https://rcloneview.com/support/blog/fix-rclone-config-password-errors-rcloneview) |
| Impor tidak tersedia di menu | RcloneView terhubung ke rclone eksternal | Kembali ke Embedded Rclone di **Settings** > **Rclone Connections** |
| `empty token found - please run "rclone config reconnect gdrive:"` | Token dihilangkan dari file, atau tidak pernah ditulis | Klik **Edit** pada remote dan masuk ulang (Langkah 4) |
| Masuk Google gagal pada remote lama | Remote memakai client ID lama atau yang sudah dihapus | Buat client ID baru: [panduan langkah demi langkah](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Remote yang diimpor menggantikan remote yang Anda inginkan | **Use imported** dipilih saat bentrok | **Undo a recent import**, lalu impor lagi dan pilih **Keep both** |

## FAQ

**Bisakah saya langsung menyalin rclone.conf ke tempatnya?** Bisa. Jawaban di forum rclone persis begitu: pasang rclone, jalankan `rclone config file`, dan letakkan file lama di jalur tersebut ([utas](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)). Impor menambahkan apa yang tidak dimiliki salinan mentah: perbandingan dengan remote yang ada, pilihan per remote, dan pembatalan.

**Apakah token yang disalin akan tetap berfungsi?** Tidak selalu. Seorang pengguna di forum rclone [melaporkan](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) bahwa remote Google Drive yang disalin tidak berfungsi di mesin baru, dan solusi yang disarankan adalah `rclone config reconnect`. Jika sebuah remote gagal setelah pemindahan, masuk ulang dari **Edit**.

## Apa yang gratis dan apa yang perlu PLUS

- Import remotes from a file / Export remotes to a file: PLUS (Remote Import & Export, uji coba 7 hari).
- Undo a recent import dan Where are my remotes saved?: gratis.
- Remote Manager, Edit Remote, dan menjelajah remote: gratis.
- Job Import & Export: PLUS (uji coba 7 hari).
- Send to Mobile: gratis.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah remote siap, cadangkan pengaturan baru itu sendiri: [Cadangkan, Pulihkan, dan Migrasikan Konfigurasi RcloneView](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview) menjelaskan cara menyimpan salinan untuk pemindahan berikutnya.

Ponsel Anda bisa memakai remote yang sama: **Send to Mobile** di tab **Remote** meneruskannya ke RcloneView Mobile melalui kode QR, tempat aplikasi gratisnya memungkinkan Anda menjelajah dan mentransfer di 68 cloud, sementara PLUS menambahkan streaming, sinkronisasi, pencadangan foto, dan pengosongan ruang. Dapatkan di [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) atau [App Store](https://apps.apple.com/app/id6773249753), dan lihat [apa yang dilakukan RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: lokasi file konfigurasi](https://rclone.org/docs/#config-string) · [forum rclone: Move rclone config to another machine](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) · [forum rclone: How to move rclone to a new PC](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)

---

**Panduan Terkait:**

- [Tambah dan Kelola Penyimpanan Remote di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Gunakan File Konfigurasi Rclone Terenkripsi](https://rcloneview.com/support/tutorials/use-encrypted-rclone-config)
- [Cadangkan, Pulihkan, dan Migrasikan Konfigurasi RcloneView — Panduan Lengkap](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)
- [Buat client ID Google Drive sendiri untuk rclone — langkah demi langkah (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
