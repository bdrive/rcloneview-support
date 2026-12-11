---
slug: media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview
title: "Mount rclone untuk Plex dan Jellyfin tanpa tersendat: mount Media streaming — Google Drive, B2 atau SFTP"
authors:
  - morgan
description: "Siapkan mount rclone untuk Plex dan Jellyfin di RcloneView dengan jenis mount Media streaming: nilai cache dan read-ahead terisi otomatis, hanya-baca, tanpa flag yang perlu diketik."
keywords:
  - mount rclone untuk Plex dan Jellyfin tanpa tersendat
  - mount Media streaming RcloneView
  - mount rclone Plex tersendat
  - mount rclone Jellyfin buffering
  - pengaturan mount Google Drive untuk Plex
  - mount Backblaze B2 untuk Jellyfin
  - mount SFTP untuk pustaka Plex
  - rclone vfs read ahead Plex
  - Mount Manager RcloneView
  - mount cloud hanya-baca untuk server media
tags:
  - RcloneView
  - mount
  - plex
  - media
  - feature
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mount rclone untuk Plex dan Jellyfin tanpa tersendat: mount Media streaming — Google Drive, B2 atau SFTP

:::tip[Jawaban singkat]

- Di RcloneView 1.7 atau lebih baru, pilih **Media streaming** saat membuat mount. Opsi ini mengisi nilai cache dan read-ahead untuk pemutar video dan me-mount folder sebagai hanya-baca, jadi Anda tidak perlu menyetel flag VFS secara manual.
- Empat langkah di Mount Manager, tanpa terminal: pilih folder remote, pilih **Media streaming**, tentukan lokasi mount, lalu **Save and mount**. Remote (Google Drive, Backblaze B2 atau SFTP) harus sudah ditambahkan.
- Mount dan Mount Manager gratis. Me-mount ulang setiap kali komputer menyala memerlukan **Auto mount** (PLUS).

:::

Anda menyimpan pustaka film dan serial di Google Drive, bucket Backblaze B2, atau mesin yang Anda akses lewat SFTP, dan Plex atau Jellyfin membacanya melalui mount rclone. Episode melompat, berhenti untuk buffering, atau butuh setengah menit untuk mulai, dan setiap thread forum menjawab dengan daftar flag `--vfs-*` yang berbeda.

<!-- truncate -->

## Yang baru

Di RcloneView 1.7 atau lebih baru pada Windows, macOS, dan Linux, jendela mount baru dan edit mount dibuka dengan dua kartu. **Standard** adalah "For opening and saving files, such as documents and photos". **Media streaming** mengisi nilai cache dan read-ahead "so Plex, Jellyfin and video players can read videos without stuttering". Opsi ini juga me-mount sebagai hanya-baca dan menentukan ukuran cache maksimum dari ruang kosong di disk Anda. Mount Manager menandai mount ini dengan tag "Media streaming". Kedua kartu gratis di Windows, macOS, dan Linux.

Yang diubah oleh preset adalah jalur baca. rclone membaca `--buffer-size` ditambah `--vfs-read-ahead` byte di depan pemutar, yang pertama di memori dan yang kedua di disk ([dokumentasi rclone mount](https://rclone.org/commands/rclone_mount/), per Desember 2026). Kartu Media streaming mengisi nilai cache dan read-ahead untuk Anda. Untuk fungsi setiap mode cache, baca [Optimalkan Performa Plex dengan VFS Cache RcloneView](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview); artikel ini hanya membahas penyiapan.

## Sebelum memulai

- RcloneView 1.7 atau lebih baru, terpasang di komputer yang sama dengan Plex Media Server atau Jellyfin. Mount adalah folder lokal atau huruf drive, jadi server media harus berada di komputer yang sama. RcloneView adalah aplikasi desktop dan memerlukan layar; di server tanpa layar (headless), gunakan command line rclone di server itu.
- Remote yang berisi pustaka Anda, sudah ditambahkan: Google Drive (masuk lewat browser), Backblaze B2 (Application Key ID dan Application Key, lihat [panduan Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)) atau SFTP (host dan login SSH, lihat [panduan SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- Ruang disk kosong untuk cache. Preset menentukan ukuran cache dari ruang itu, jadi disk sistem yang hampir penuh hanya menyisakan sedikit ruang.
- Sekitar lima menit.

## Langkah 1 — Buka Mount Manager dan mulai mount baru

1. Klik tab **Remote**, lalu **Mount Manager**.
2. Klik **New mount**.
3. Pilih remote, lalu gunakan **Browse** untuk memilih folder pustaka, misalnya `Movies` atau `Music`.

Sekarang Anda akan melihat jendela mount dengan jalur remote sudah terisi. Anda juga bisa mulai dari explorer: pilih folder dan klik ikon Mount di toolbar panel, seperti yang ditunjukkan [panduan mount](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Langkah 2 — Pilih Media streaming

1. Di bagian atas jendela, klik kartu **Media streaming**.
2. Biarkan kolom cache dan read-ahead seperti yang diisi preset. Kolom kosong menampilkan nilai bawaan rclone dalam warna abu-abu; Anda tidak perlu mengetik apa pun.

Sekarang Anda akan melihat **Media streaming** terpilih dan **Read only** aktif.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="Jendela mount RcloneView di macOS dengan jenis Media streaming terpilih untuk Plex dan Jellyfin, hanya-baca dengan nilai cache dan read-ahead terisi, Google Drive /Music dengan lokasi mount /Users/Shared/RcloneView/Music, dan pemberitahuan tentang client ID bersama" class="img-large img-center" />

Remote Google Drive dengan `client_id` kosong menampilkan pemberitahuan di tangkapan layar: client ID bersama milik rclone bisa lambat atau mengembalikan 403. Pustaka media mendaftar banyak folder, jadi ikuti [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) sebelum mengarahkan Plex ke mount.

## Langkah 3 — Tentukan lokasi mount

1. Di **Mount location**, biarkan **Auto** untuk huruf drive di Windows, atau pilih salah satu dari daftar. Di macOS dan Linux, klik **Browse** dan pilih folder kosong seperti `/Users/Shared/RcloneView/Movies`.
2. Untuk pustaka SFTP yang menerima file baru, setel **Refresh new files** di pengaturan mount, agar episode baru muncul tanpa me-mount ulang. Di Windows, opsi ini tidak tersedia saat cmount berjalan sebagai proses terpisah.

Sekarang Anda akan melihat jalur sebenarnya (dan di Windows nama drive di Explorer) di bawah **Mount location**. Di macOS, Media streaming selalu memakai nfsmount, jadi tidak ada lagi yang perlu dipasang.

## Langkah 4 — Simpan dan mount

1. Klik **Save and mount**.

Sekarang Anda akan melihat baris di Mount Manager dengan status **Mounted** dan tag "Media streaming".

## Periksa apakah berhasil

1. Di Mount Manager, baca baris ringkasan: "\{n\} mounts · \{m\} mounted · 0 need attention".
2. Klik **⋯** pada baris itu, lalu **Open folder**. Folder pustaka Anda terbuka di Finder atau File Explorer.
3. Gunakan **⋯** → **Copy path**, lalu tempel jalur itu ke daftar folder pustaka Plex atau Jellyfin Anda.
4. Putar satu file panjang dari awal sampai akhir, lalu lompat maju sekali.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="Mount Manager RcloneView di macOS menampilkan Google Drive:/Music dengan tag Media streaming yang di-mount ke /Users/Shared/RcloneView/Music dan Home NAS:/Family Photos, keduanya Mounted dengan nfsmount, serta ringkasan 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

Jika mount terputus, statusnya berubah menjadi **Error** dengan alasan dari rclone dan waktunya, dan tombol **Remount** memulihkannya.

<RvCta title="Mount pustaka media Anda untuk Plex" subtitle="RcloneView mengisi nilai cache dan read-ahead untuk pemutaran video saat Anda memilih Media streaming, sehingga pustaka ter-mount tanpa flag VFS yang ditulis manual." bullets={["Jenis mount Media streaming, hanya-baca", "Mount Manager menampilkan status dan Remount", "Auto mount saat startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

- **Siapkan pustaka sebelum server media menyala.** Aktifkan **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari) di jendela mount. Mount Manager lalu menampilkan **Disconnected** ("Auto mount is on, but this is not mounted") setiap kali mount hilang, sehingga server yang reboot semalam mudah diketahui. [Auto Mount saat Startup](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview) menjelaskan langkahnya.
- **Memindahkan server ke PC lain?** Di Remote Manager, buka menu dengan tooltip "Back up or restore remotes" dan gunakan **Export remotes to a file…** (Remote Import & Export (PLUS), uji coba 7 hari), lalu **Import remotes from a file…** di mesin baru. Simpan file itu secara pribadi kecuali Anda mencentang **Leave out passwords and tokens**.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| Plex tidak bisa menambah file atau menghapus media | Mount Media streaming memang hanya-baca | Tambahkan file dengan explorer atau tugas sinkronisasi, atau buat mount **Standard** kedua untuk menulis |
| Status **Error** di Mount Manager | Koneksi terputus; alasan dari rclone ditampilkan | Klik **Remount**; untuk SFTP dengan **Sign-in failed**, gunakan **Edit Remote**, lalu **Retry** |
| Daftar Google Drive lambat atau mengembalikan 403 | Remote memakai client ID bersama milik rclone | [Buat client ID Anda sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) dan masukkan di Edit Remote |
| Plex menampilkan pustaka kosong setelah reboot | Mount belum ter-mount saat server menyala | Mount dari Mount Manager, lalu pindai ulang; atau aktifkan Auto mount (PLUS) |
| Tersendat hanya di satu perangkat | Mungkin bukan mount-nya: dalam satu [thread forum rclone](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148), log menunjukkan pemutaran dari cache dan penulisnya kemudian mencurigai pemutar di browser | Uji file yang sama di pemutar kedua sebelum mengubah pengaturan mount |

## FAQ

**Masih buffering. Apakah mount-nya bermasalah?** Periksa dulu di mana waktu habis. Dalam satu [thread forum rclone](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367), log menunjukkan file sudah ada di cache, sehingga masalahnya bergeser ke server, jaringan ke pemutar, atau transcoding. Periksa apakah Plex melakukan direct play atau transcoding, dan apakah server dan pemutar berjauhan.

**Bisakah saya mengubah nilai yang diisi preset?** Bisa. Pengaturan dikelompokkan menjadi Basic, Cache, Playback, Folder listing, Writing, Permissions, dan Other, dan setiap kolom tetap bisa diedit.

**Apakah ini juga berfungsi dengan Jellyfin dan pemutar lain?** Ya. Mount adalah folder atau drive biasa, jadi server media apa pun di komputer itu bisa membacanya.

## Apa yang gratis dan apa yang memerlukan PLUS

- Jenis mount Media streaming dan mount manual: Gratis.
- Mount Manager, **Remount**, **Open folder**, dan **Copy path**: Gratis.
- Auto mount saat startup: PLUS.
- Remote Import & Export: PLUS (uji coba 7 hari).

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah pemutaran stabil, sesuaikan cache dengan disk dan ukuran pustaka Anda melalui [Optimalkan Performa Plex dengan VFS Cache RcloneView](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview). Ingin pustaka yang sama di ponsel? RcloneView Mobile melakukan streaming video dari cloud Anda (PLUS) dan memungkinkan Anda menjelajah dan mentransfer di 68 cloud secara gratis: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [apa yang dilakukannya](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [dokumentasi rclone mount](https://rclone.org/commands/rclone_mount/) · [forum rclone: mount VFS tersendat saat pemutaran Plex](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) · [forum rclone: banyak buffering pada Plex melalui mount rclone](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)

---

**Panduan terkait:**

- [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Optimalkan Performa Plex dengan VFS Cache RcloneView — Pemutaran Cloud yang Lancar](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)
- [Auto Mount saat Startup — Drive Cloud Selalu Siap di RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Perbaiki Auto Mount yang Tidak Berjalan saat Startup — Pulihkan Drive Cloud dengan RcloneView](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
