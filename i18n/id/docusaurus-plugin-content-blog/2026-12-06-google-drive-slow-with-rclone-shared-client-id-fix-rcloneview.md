---
slug: google-drive-slow-with-rclone-shared-client-id-fix-rcloneview
title: "Google Drive Lambat atau 403 di rclone? Penyebabnya Kemungkinan Client ID Anda — Solusi untuk Plex dan Jellyfin"
authors:
  - tayson
description: "Google Drive lambat atau 403 di rclone saat dipakai Plex atau Jellyfin? Bedakan dua penyebab 403, atur client ID Anda sendiri di RcloneView, lalu mount ulang untuk streaming."
keywords:
  - "Google Drive lambat atau 403 di rclone"
  - rclone client ID bersama lambat
  - rclone Google Drive 403 rateLimitExceeded
  - userRateLimitExceeded unggah Google Drive
  - Plex Google Drive mount rclone lambat
  - Jellyfin Google Drive rclone 403
  - rclone client_id sendiri Google Drive
  - RcloneView mount Media streaming
  - Google Drive batas unggah 750 GB per hari
  - RcloneView client ID Google Drive
tags:
  - RcloneView
  - google-drive
  - plex
  - mount
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive Lambat atau 403 di rclone? Penyebabnya Kemungkinan Client ID Anda — Solusi untuk Plex dan Jellyfin

:::tip[Jawaban singkat]

- Jika daftar folder sangat lambat atau gagal dengan 403 saat Plex atau Jellyfin memindai Google Drive yang di-mount, remote tersebut hampir pasti memakai client ID bersama milik rclone. Isi `client_id` dan `client_secret` Anda sendiri, masuk lagi, lalu mount ulang.
- 5 langkah, tanpa terminal: satu di Google Cloud console, empat di RcloneView 1.7 atau lebih baru.
- 403 yang hanya muncul saat unggahan besar (`userRateLimitExceeded`, atau batas 750 GB per hari) adalah batas yang berbeda; client ID Anda sendiri tidak menghapusnya.
- Pemberitahuan client ID, Edit Remote, dan mount (termasuk **Media streaming**) gratis. Auto mount (PLUS) memasang kembali drive setelah reboot.

:::

Pustaka film Anda ada di Google Drive, di-mount dengan rclone agar Plex atau Jellyfin bisa membacanya. Belakangan ini pemindaian pustaka butuh waktu sangat lama, poster dimuat satu per satu, dan log server menampilkan error 403. Sebelum mengubah pengaturan cache, periksa client ID mana yang dipakai remote tersebut untuk masuk.

<!-- truncate -->

## Sebelum memulai

- RcloneView 1.7 atau lebih baru di Windows, macOS, atau Linux, dengan remote Google Drive yang sudah ditambahkan.
- Akun Google untuk Google Cloud console. Akun ini tidak harus pemilik Drive.
- Hentikan pemindaian Plex atau Jellyfin selama Anda bekerja: remote harus masuk lagi ke Google, dan Anda akan me-mount ulang pustaka di Langkah 5.
- Mount di Windows memerlukan WinFsp; di Linux memerlukan FUSE (disarankan fuse3).

## Langkah 1 — Ketahui 403 mana yang Anda alami

Google Drive mengembalikan 403 untuk dua batas yang berbeda. [Referensi error](https://developers.google.com/workspace/drive/api/guides/handle-errors) Google (per Desember 2026) membedakannya: `rateLimitExceeded` berarti batas laju *proyek* tercapai, dan `userRateLimitExceeded` berarti batas *per pengguna* tercapai.

| Kapan terjadi | Kemungkinan penyebab | Apakah client ID sendiri memperbaikinya? |
|---|---|---|
| Menghubungkan, menampilkan daftar folder, memindai pustaka, membuka mount | Remote memakai client ID bersama milik rclone, sehingga kuota "proyek"-nya dipakai bersama oleh semua pengguna rclone yang mengosongkan `client_id` | Ya |
| Mengunggah banyak media baru sekaligus | `userRateLimitExceeded`, atau batas unggah 750 GB per hari untuk akun Anda | Tidak — tunggu lalu jalankan lagi |

Untuk memeriksa remote:

1. Di tab **Remote**, klik **Remote Manager**, lalu klik **Edit** pada kartu remote Google Drive.
2. Lihat bagian atas dialog. Sebuah pemberitahuan menyatakan bahwa remote memakai client ID bersama milik rclone, yang bisa lambat atau mengembalikan 403, dengan tautan **How to create your own client ID**.

Sekarang Anda tahu kasus mana yang Anda alami. Ada pemberitahuan dan masalah saat pemindaian: lanjutkan ke Langkah 2. Tidak ada pemberitahuan dan error hanya saat mengunggah: langsung ke "Jika gagal".

Pemberitahuan yang sama muncul di dialog **Add Google Drive** saat Anda membuat remote Google Drive tanpa client ID:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Dialog Add Google Drive RcloneView di Windows yang menampilkan pemberitahuan bahwa remote memakai client ID bersama milik rclone, tautan How to create your own client ID, dan nama remote Team Drive" class="img-large img-center" />

Mengapa ini penting sekarang: [dokumentasi](https://rclone.org/drive/#making-your-own-client-id) rclone menyebutkan bahwa client ID bersama akan dihentikan, dan pada 26 November 2026 pembuat rclone [melaporkan di forum rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) bahwa Google justru akan membatasinya dengan ketat mulai 1 April 2027. Server media yang memindai ribuan folder akan merasakannya lebih dulu.

## Langkah 2 — Buat client ID di Google Cloud console

Panduan lengkap dengan tangkapan layar ada di panduan kami [Menggunakan Client ID Google Drive Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id). Versi singkatnya, dengan label console per Desember 2026:

1. Di [Google Cloud console](https://console.cloud.google.com/), buat proyek dan aktifkan **Google Drive API**.
2. Di **APIs & Services** › **Credentials**, klik **Configure consent screen**, lalu **Get started**. Masukkan **App name**, pilih **External** di bawah **Audience**, dan klik **Create**.
3. Di **Data Access**, klik **Add or remove scopes** dan tambahkan `https://www.googleapis.com/auth/docs`, `https://www.googleapis.com/auth/drive`, dan `https://www.googleapis.com/auth/drive.metadata.readonly`. Klik **Save**.
4. Di **Audience**, tambahkan akun Google pemilik Drive sebagai pengguna uji.
5. Di **Clients**, buat client dengan **Application type** **Desktop app**. Salin **Client ID** dan **Client secret** sebelum Anda mengklik **OK**: secret tidak dapat dilihat lagi.

Sekarang kedua nilai seharusnya sudah tersimpan di tempat yang aman.

Server media berjalan tanpa pengawasan, jadi perhatikan status publikasi. [Dokumentasi rclone](https://rclone.org/drive/#making-your-own-client-id) menyebutkan (per Desember 2026) bahwa aplikasi yang dibiarkan dalam status **Testing** izin masuknya kedaluwarsa setelah seminggu. Untuk server yang harus terus membaca selama berbulan-bulan, publikasikan aplikasinya, atau rencanakan untuk masuk lagi setiap minggu.

## Langkah 3 — Tempel client ID ke remote

1. Buka **Remote Manager** dan klik **Edit** pada remote lagi.
2. Klik **Show advanced options**.
3. Tempel client ID ke **client_id** dan secret ke **client_secret**.
4. Klik **Save**.

Pemberitahuan client ID bersama langsung hilang begitu **client_id** berisi nilai. RcloneView menulis kedua nilai ke `rclone.conf` Anda, sehingga baris perintah rclone yang memakai file konfigurasi yang sama juga ikut menggunakannya.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Dialog Edit Google Drive dengan client_id dan client_secret terisi dan pemberitahuan client ID bersama sudah hilang" class="img-large img-center" />

## Langkah 4 — Masuk lagi ke Google

Token yang diterbitkan untuk client ID bersama tidak berfungsi dengan client ID Anda.

1. Setelah **Save**, browser Anda membuka halaman masuk Google. Pilih akun yang Anda tambahkan sebagai pengguna uji.
2. Google memperingatkan bahwa aplikasi belum diverifikasi; itu adalah aplikasi yang Anda buat di Langkah 2. Klik **Advanced**, lalu tautan untuk melanjutkan ke aplikasi Anda, dan izinkan akses.
3. Tutup tab saat halaman sukses rclone muncul.

Sekarang Anda seharusnya bisa membuka remote di panel Explorer dan melihat folder pustaka Anda. Jika remote lama masih gagal, klik **+ New Remote** di tab **Remote**, pilih **Google Drive** dari daftar penyedia, masukkan **Remote name**, buka **Show advanced options**, tempel dua nilai yang sama, lalu klik **Add Remote**. Setelah itu hapus remote lama.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Dialog New Remote RcloneView di Windows dengan daftar penyedia dan tab kategorinya" class="img-large img-center" />

## Langkah 5 — Mount ulang pustaka untuk streaming

1. Di tab **Remote**, klik **Mount Manager**. Jika mount lama dari remote ini sedang berjalan, lepaskan dulu.
2. Klik **New mount** dan pilih remote serta folder pustaka (misalnya `/Movies`) dengan **Browse**.
3. Pilih kartu **Media streaming**, bukan **Standard**. Kartu ini mengisi nilai cache dan read-ahead untuk Plex, Jellyfin, dan pemutar video, me-mount dalam mode baca saja, dan menentukan ukuran cache maksimum dari ruang disk kosong Anda.
4. Periksa **Mount location**: huruf drive di Windows, folder di macOS dan Linux.
5. Klik **Save and mount**.

Sekarang mount seharusnya tercantum sebagai **Mounted** di Mount Manager dengan tag "Media streaming". Arahkan pustaka Plex atau Jellyfin Anda ke huruf drive atau folder tersebut.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Jendela Mount RcloneView di Windows dengan jenis Media streaming dipilih untuk Google Drive /Music, lokasi mount drive M:, dan banner client ID bersama masih tampil karena remote belum memiliki client_id" class="img-large img-center" />

*Tangkapan layar Windows, diambil sebelum client ID diatur: mount mendapat huruf drive M:. Di macOS dan Linux, lokasi mount adalah folder, bukan huruf drive, dan macOS selalu memakai nfsmount untuk Media streaming.*

## Periksa apakah berhasil

1. Buka lagi **Edit** pada remote: tidak ada pemberitahuan client ID bersama.
2. Buka mount di pengelola file dan jelajahi beberapa folder.
3. Mulai pemindaian pustaka. Perhatikan Mount Manager: barisnya harus tetap **Mounted**. Status **Error** menampilkan alasan dari rclone dengan tombol **Remount**.

<RvCta title="Perbaiki client ID, lalu streaming" subtitle="RcloneView menunjukkan remote Google Drive mana yang masih memakai client ID bersama milik rclone dan me-mount remote yang sudah diperbaiki dengan nilai cache yang siap untuk streaming." bullets={["Pemberitahuan pada remote dengan client_id kosong", "Jenis mount Media streaming, gratis", "Auto mount saat startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

Server media pasti akan reboot, dan Plex menemukan folder kosong jika drive belum kembali. **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari) me-mount ulang pustaka saat RcloneView dimulai; aktifkan di pengaturan mount, dan Mount Manager menandai mount yang seharusnya aktif tetapi tidak sebagai **Disconnected**.

Jika Anda juga rutin menyalin unduhan baru ke Drive, Batch Jobs (PLUS, dengan uji coba 7 hari tersendiri) menyertakan templat "Media server automation (Plex/Jellyfin)".

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| `403 User Rate Limit Exceeded` saat mengunggah | Batas per pengguna ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)) | Turunkan **Number of file transfers** di Advanced Settings pekerjaan dan jalankan lagi nanti. Lihat [Memperbaiki error 403 Google Drive](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |
| "Google Drive daily upload limit reached" | 750 GB per hari per pengguna ([Google](https://developers.google.com/workspace/drive/api/guides/limits), dinyatakan untuk pengguna Workspace) | Jalankan lagi setelah 24 jam; RcloneView melewati file yang sudah disalin |
| Berjalan seminggu, lalu error masuk | Aplikasi dalam status **Testing**: izin kedaluwarsa setelah seminggu | Masuk lagi, atau publikasikan aplikasinya |
| `redirect_uri_mismatch` di browser | Client bukan client **Desktop app** | Lihat [Memperbaiki redirect_uri_mismatch](https://rcloneview.com/support/blog/google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview) |
| Pemutaran tersendat, disk cache penuh | Cache terlalu besar untuk disk | Lihat [Memperbaiki error disk penuh pada cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |

## FAQ

**Bisakah saya memakai satu client ID untuk beberapa remote?** Bisa. Setiap remote harus masuk lagi dengan client ID tersebut.

**Mengapa tidak menambah cache saja?** Cache membantu membaca file yang sudah pernah Anda buka. Pemindaian menampilkan daftar folder melalui API, dan permintaan itu dihitung terhadap kuota client ID.

**Apakah Media streaming membuat Plex bisa menulis file?** Tidak. Mode ini me-mount dalam baca saja. Gunakan mount **Standard** atau pekerjaan salin untuk unggahan.

## Apa yang gratis dan apa yang memerlukan PLUS

- Pemberitahuan client ID bersama, New Remote, dan Edit Remote: gratis.
- Mount, termasuk jenis **Media streaming**, dan Mount Manager: gratis.
- Auto mount: PLUS.
- Batch Jobs: PLUS, dengan uji coba 7 hari.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah client ID diatur dan pustaka di-mount, sesuaikan pemutaran: [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) membahas Mount Manager dan menu tray.

Ingin pustaka yang sama di ponsel Anda? RcloneView Mobile menjelajah dan mentransfer di 68 cloud secara gratis, dan menambahkan streaming, sinkronisasi, pencadangan foto, serta mengosongkan ruang dengan PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Lihat [RcloneView Mobile: cadangkan, streaming, dan sinkronkan dengan cloud Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: Membuat client_id sendiri](https://rclone.org/drive/#making-your-own-client-id) · [Google Drive API: Mengatasi error](https://developers.google.com/workspace/drive/api/guides/handle-errors) · [Google Drive API: Batas penggunaan](https://developers.google.com/workspace/drive/api/guides/limits) · [Forum rclone: pengumuman client ID](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Panduan terkait:**

- [Menggunakan Client ID Google Drive Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Buat client ID Google Drive sendiri untuk rclone — langkah demi langkah](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Memperbaiki buffering Plex dengan RcloneView](https://rcloneview.com/support/blog/plex-buffering-fix-rcloneview)
- [Memperbaiki error disk penuh pada cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
