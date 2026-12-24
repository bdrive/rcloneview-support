---
slug: fusermount3-not-found-in-path-linux-mount-fix-rcloneview
title: "\"fusermount3\": executable file not found in $PATH — Perbaiki Mount rclone di Linux"
authors:
  - robin
description: "Perbaiki error mount rclone \"fusermount3\": executable file not found in $PATH di Linux: pasang fuse3, periksa PATH, lalu mount lagi di RcloneView."
keywords:
  - '"fusermount3": executable file not found in $PATH'
  - perbaiki mount rclone di Linux
  - failed to mount FUSE fs fusermount exec
  - pasang fuse3 untuk rclone
  - fusermount3 not found
  - rclone mount fuse3 Ubuntu
  - rclone mount Google Drive Linux
  - mount folder SFTP di Linux dengan GUI
  - RcloneView Mount Manager Linux
tags:
  - RcloneView
  - linux
  - mount
  - troubleshooting
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "fusermount3": executable file not found in $PATH — Perbaiki Mount rclone di Linux

:::tip[Jawaban singkat]

- Pasang paket `fuse3` (di Debian atau Ubuntu: `sudo apt install fuse3`), lalu mount lagi. Remote Anda dan proses masuknya bukan penyebab masalah.
- Tiga langkah dan tiga perintah terminal singkat. Anda memerlukan hak `sudo` di komputer tempat rclone berjalan.
- Mount secara manual dan **Remount** di RcloneView gratis. Auto mount (PLUS) mengembalikan mount saat RcloneView dimulai.

:::

Anda memakai Linux di desktop, Google tidak menyediakan aplikasi desktop Drive untuk Linux ([Bantuan Google Drive](https://support.google.com/drive/answer/2375082), per Desember 2026), dan rclone rencananya akan menampilkan Drive atau server SFTP Anda di pengelola file. Remote menampilkan daftar file tanpa masalah, tetapi mount berhenti dengan satu baris tentang program yang belum pernah Anda dengar. Penyebabnya biasanya satu paket yang belum terpasang.

<!-- truncate -->

## Arti "fusermount3: executable file not found in $PATH"

Pesan lengkapnya biasanya seperti ini:

```text
Fatal error: failed to mount FUSE fs: fusermount: exec: "fusermount3": executable file not found in $PATH
```

FUSE memungkinkan pengguna biasa memasang sistem file tanpa menjadi root. `fusermount3` adalah program pembantu kecil yang melakukan pemasangan itu ([halaman manual Debian](https://manpages.debian.org/bookworm/fuse3/fusermount3.1.en.html)). rclone meminta Linux menjalankannya, dan Linux tidak menemukan program dengan nama itu di folder yang tercantum dalam `$PATH`.

Error ini sering muncul setelah pembaruan. rclone memindahkan mount Linux-nya dari FUSE 2 ke FUSE 3 pada versi 1.62 ([changelog rclone](https://rclone.org/changelog/)), sehingga komputer yang hanya memiliki `fusermount` lama tidak bisa mount lagi. Pengguna di forum rclone mengalaminya [di Ubuntu 22.04 dengan Dropbox](https://forum.rclone.org/t/fusermount3-not-found-in-path/37977) dan [di server tepat setelah upgrade](https://forum.rclone.org/t/rclone-1-62-2-fatal-error-failed-to-mount-fuse-fs/37073).

Anda bisa menemuinya di dua tempat:

- **Di terminal**, setelah `rclone mount`, termasuk tab **Terminal** di RcloneView.
- **Di Mount Manager RcloneView**, tempat mount yang gagal berstatus **Error** dengan alasan dari rclone di sebelahnya.

**Mount type** RcloneView di Linux secara default adalah `nfsmount`, yang terpasang melalui server NFS lokal, sedangkan `rclone mount` menggunakan FUSE ([dokumentasi rclone](https://rclone.org/commands/rclone_mount/)). RcloneView tetap mencantumkan FUSE sebagai persyaratan mount di Linux, dengan fuse3 yang disarankan, jadi pasanglah dalam kedua kasus.

## Penyebab dan perbaikan

| Penyebab | Cara memeriksa | Perbaikan |
|---|---|---|
| Paket `fuse3` belum terpasang | `command -v fusermount3` tidak menampilkan apa pun | Pasang `fuse3` (Langkah 2) |
| Hanya FUSE 2 yang terpasang | `command -v fusermount` menampilkan path, `command -v fusermount3` tidak | Pasang `fuse3`; paket lama tidak cukup |
| rclone berjalan di mesin lain atau di dalam kontainer | Footer RcloneView menampilkan alamat server selain `127.0.0.1`, atau Anda menjalankan rclone dengan Docker | Pasang `fuse3` di tempat rclone berjalan, bukan di tempat Anda mengeklik |
| `fuse3` sudah terpasang, tetapi rclone mendapat `$PATH` yang lebih pendek | Perintahnya berfungsi di terminal, tetapi skrip atau layanan gagal | Tambahkan folder yang berisi `fusermount3` ke `PATH` skrip atau layanan tersebut |
| Sistem terlalu lama untuk menyediakan `fuse3` | Pengelola paket menyatakan tidak ada kandidat instalasi | Upgrade sistem, atau gunakan Langkah 4 |

## Perbaiki langkah demi langkah

### Langkah 1 — Pastikan fusermount3 memang tidak ada

1. Buka terminal di komputer tempat rclone berjalan. Di RcloneView, Anda dapat menggunakan tab **Terminal** di bagian bawah jendela.
2. Jalankan:

```bash
command -v fusermount3
```

Sekarang Anda seharusnya melihat path seperti `/usr/bin/fusermount3` atau tidak ada output sama sekali. Tidak ada output berarti programnya tidak ada: lanjutkan ke Langkah 2. Jika Anda mendapat path, langsung ke Langkah 3.

### Langkah 2 — Pasang paket fuse3

1. Jalankan perintah untuk distribusi Anda:

| Distribusi | Perintah |
|---|---|
| Debian, Ubuntu, dan turunannya | `sudo apt update && sudo apt install fuse3` |
| Fedora dan turunannya | `sudo dnf install fuse3` |
| Arch dan turunannya | `sudo pacman -S fuse3` |

2. Periksa hasilnya:

```bash
fusermount3 -V
```

Sekarang Anda seharusnya melihat baris dengan nomor versi yang dimulai dengan 3. Paket ini bernama `fuse3` di [Debian](https://packages.debian.org/stable/fuse3), [Fedora](https://packages.fedoraproject.org/pkgs/fuse3/fuse3/), dan [Arch](https://archlinux.org/packages/extra/x86_64/fuse3/) (per Desember 2026). Di distribusi lain, cari `fuse3` di pengelola paket Anda.

### Langkah 3 — Mount lagi di RcloneView

Jika mount sudah ada:

1. Di tab **Remote**, klik **Mount Manager**.
2. Temukan baris dengan status **Error** dan klik **Remount**.

Jika sebelumnya Anda memakai `rclone mount` dan menginginkan hal yang sama tanpa mengetik ulang flag:

1. Di **Mount Manager**, klik **New mount**.
2. Pilih remote Google Drive atau SFTP Anda, dan gunakan **Browse** untuk memilih folder di dalamnya.
3. Pilih jenis mount **Standard**.
4. Atur **Mount location** ke folder kosong milik Anda, misalnya `/home/you/GoogleDrive`.
5. Klik **Save and mount**.

Sekarang Anda seharusnya melihat baris itu berubah menjadi **Mounted**. RcloneView membaca jenis `rclone.conf` yang sama dengan baris perintah; untuk menemukan file yang digunakannya, buka **Remote Manager** dan pilih **Where are my remotes saved?** dari menunya. Jendela mount dibahas di [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Langkah 4 — Jalur alternatif: Anda tidak bisa memasang fuse3

Ini terjadi pada rilis lama dan pada sebagian sistem NAS. Ada dua jalan keluar:

- **Mount di desktop Anda, bukan di NAS.** Tambahkan NAS sebagai [remote SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) dan mount di komputer Linux yang memiliki `fuse3`. Tidak ada yang berubah di NAS.
- **Tautan dari program pembantu lama ke nama baru.** Pengguna di forum rclone [melaporkan bahwa cara ini berhasil](https://forum.rclone.org/t/synoloy-nas-does-not-support-fuse3/36944) di Synology, tetapi balasan dari milis FUSE yang mereka kutip menyatakan bahwa ini bukan solusi yang didukung. Anggap ini sebagai solusi sementara di mesin yang tidak masalah jika rusak.

Sekarang Anda seharusnya memiliki mount yang berfungsi di setidaknya satu mesin, tanpa mengubah remote itu sendiri.

## Pastikan sudah diperbaiki

1. Di **Mount Manager**, baris itu menampilkan **Mounted** dan baris ringkasannya diakhiri dengan "0 need attention".
2. Buka menu **⋯** di baris itu dan klik **Open folder**. Pengelola file Anda menampilkan file cloud.
3. Salin file teks kecil ke folder itu, tunggu beberapa detik, lalu segarkan remote yang sama di Explorer RcloneView. File itu tercantum di sana.

<RvCta title="Lihat mengapa mount Linux gagal" subtitle="RcloneView menampilkan semua mount Anda dalam satu tabel, menunjukkan alasan error dari rclone, dan memungkinkan Anda mount ulang dengan satu klik." bullets={["Mount Manager dengan Error dan Remount", "Build native .deb, .rpm, dan AppImage", "Auto mount saat aplikasi dimulai (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Jika kemudian muncul pesan lain

Setelah error ini teratasi, error lain bisa muncul. Berikut yang biasanya menyusul (detail pihak ketiga per Desember 2026):

| Pesan atau gejala | Penyebab | Perbaikan |
|---|---|---|
| `fusermount3: mount failed: Permission denied` | Pembatasan AppArmor pada versi Ubuntu yang lebih baru, menurut [dokumentasi rclone](https://rclone.org/commands/rclone_mount/) | Dokumentasi menyarankan `sudo aa-disable /usr/bin/fusermount3` (dari `apparmor-utils`). Perintah ini menghapus profil AppArmor untuk program tersebut, jadi gunakan hanya jika Anda melihat pesan ini |
| Mount hanya gagal saat **Allow other** aktif | FUSE menolak opsi itu sampai sistem mengizinkannya | Nonaktifkan **Allow other**, atau hapus `#` sebelum `user_allow_other` di `/etc/fuse.conf`, seperti [yang dilakukan seorang pengguna forum](https://forum.rclone.org/t/rclone-mount-fails-with-daemon-mode/44106) |
| `AppImages require FUSE to run` | AppImage itu sendiri memerlukan FUSE 2, pustaka yang terpisah | Di Ubuntu 22.04 dan yang lebih baru, pasang `libfuse2` (`libfuse2t64` di 24.04) di samping `fuse3` ([dokumentasi AppImage](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)), atau gunakan `.deb` atau `.rpm` |

## Cegah untuk lain kali

- **Pasang `fuse3` bersama aplikasinya.** Di komputer baru, tambahkan sebelum mount pertama. RcloneView juga memerlukan GTK+ 3 dan sesi desktop di X11 atau Wayland; aplikasi ini tidak berjalan di server tanpa layar.
- **Pertahankan `fuse3` saat membersihkan paket.** Jika ada yang menawarkan untuk menghapusnya, ingat bahwa mount Anda bergantung padanya.
- **Biarkan mount kembali dengan sendirinya.** Edit mount dan aktifkan **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari), lalu aktifkan **Launch at login** di Settings → **General**. Jika mount otomatis gagal, Mount Manager menampilkan **Disconnected** atau **Error**, bukan meninggalkan Anda dengan folder kosong tanpa penjelasan.

## Masih bermasalah?

1. Buka Settings → **Embedded Rclone** dan centang **Enable rclone Logging**.
2. Atur **Log level** ke **DEBUG** dan klik **Restart Embedded Rclone**. Memulai ulang akan menghentikan mount dan transfer yang sedang berjalan.
3. Coba mount lagi.
4. Klik **Open log folder** dan cari baris di sekitar "failed to mount".

Kirim baris-baris itu, distribusi Anda, dan versinya ke [forum.rcloneview.com](https://forum.rcloneview.com). Hapus nama akun dan token terlebih dahulu.

## FAQ

**Apakah saya juga perlu memasang rclone?** Tidak. RcloneView sudah menyertakan rclone sendiri. Hanya paket FUSE yang berasal dari distribusi Anda.

**Apakah saya harus menambahkan remote Google Drive lagi?** Tidak. Error ini menyangkut program di komputer Anda, jadi remote dan proses masuknya tetap seperti semula.

**Bisakah saya mendapatkan RcloneView dari AUR, Snap, atau Flathub?** Tidak. Unduh `.deb`, `.rpm`, atau `.AppImage` dari rcloneview.com.

## Apa yang gratis dan apa yang memerlukan PLUS

- Mount dan unmount secara manual: Gratis.
- Mount Manager dengan alasan error dan **Remount**: Gratis.
- Terminal bawaan dan logging rclone: Gratis.
- Auto mount saat aplikasi dimulai: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah mount berfungsi, tentukan seberapa banyak yang disimpan di cache lokal: [Pengaturan Cache yang Penting](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview) membahas nilai-nilai untuk Google Drive yang di-mount.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [dokumentasi rclone mount](https://rclone.org/commands/rclone_mount/) · [changelog rclone](https://rclone.org/changelog/) · [halaman manual fusermount3](https://manpages.debian.org/bookworm/fuse3/fusermount3.1.en.html) · [AppImage: FUSE](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)

---

**Panduan Terkait:**

- [Mount Penyimpanan Cloud sebagai Drive Lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Auto Mount saat Startup — Drive Cloud yang Selalu Siap di RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Perbaiki Ikon System Tray yang Hilang di Linux](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview)
- [Perbaiki Pembukaan File yang Lambat di Mount Cloud](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
