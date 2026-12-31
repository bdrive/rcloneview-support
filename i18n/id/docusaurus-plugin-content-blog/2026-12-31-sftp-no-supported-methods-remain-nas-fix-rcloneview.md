---
slug: sftp-no-supported-methods-remain-nas-fix-rcloneview
title: "SFTP \"unable to authenticate ... no supported methods remain\" — Perbaikan untuk NAS dan Server"
authors:
  - morgan
description: "SFTP menampilkan unable to authenticate, no supported methods remain? Baca tanda kurung siku pada error, lalu perbaiki kata sandi atau kunci SSH NAS Anda di RcloneView."
keywords:
  - 'SFTP "unable to authenticate ... no supported methods remain"'
  - 'ssh handshake failed unable to authenticate'
  - 'attempted methods none password'
  - 'attempted methods none publickey'
  - 'rclone SFTP no supported methods remain'
  - 'login SFTP Synology gagal'
  - 'rclone SFTP key_file'
  - 'kata sandi atau kunci SSH untuk SFTP NAS'
  - 'RcloneView SFTP gagal masuk'
tags:
  - RcloneView
  - sftp
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SFTP "unable to authenticate ... no supported methods remain" — Perbaikan untuk NAS dan Server

:::tip[Jawaban singkat]

- Server menjawab, tetapi menolak login Anda. Lihat kata dalam kurung siku setelah "attempted methods": `password` berarti kata sandi ditolak, `publickey` berarti kunci ditolak, dan `none` saja berarti server tidak menerima jenis login yang Anda atur.
- Buka **Edit Remote** di RcloneView, perbaiki **user** dan **pass** atau beralih ke file kunci, lalu buka lagi remote-nya. Memperbaiki kata sandi tidak memerlukan terminal.
- Remote SFTP dan perlindungan kegagalan masuk gratis.

:::

Anda sedang menghubungkan komputer ke NAS lewat SFTP agar bisa menyalin foldernya ke cloud. Alamatnya benar, NAS menyala, tetapi tetap muncul baris panjang yang berakhir dengan "no supported methods remain". Mencoba lagi dengan data yang sama tidak membantu, dan pada NAS hal itu bisa membuat komputer Anda diblokir.

<!-- truncate -->

## Arti "unable to authenticate ... no supported methods remain"

Pesan lengkapnya seperti ini:

```text
NewFs: couldn't connect SSH: ssh: handshake failed: ssh: unable to authenticate, attempted methods [none password], no supported methods remain
```

SFTP berjalan di atas SSH, dan baris ini berasal dari rclone, mesin di dalam RcloneView. Komputer Anda sudah mencapai server, jadi host dan port memang mengarah ke layanan SSH. Yang gagal adalah login: semua metode yang bisa ditawarkan remote Anda sudah habis dicoba.

rclone bisa masuk dengan kata sandi, file kunci, atau ssh-agent ([dokumentasi SFTP rclone](https://rclone.org/sftp/), per Desember 2026). Kurung siku menunjukkan apa yang sudah dicoba. Kami memeriksa setiap kasus dengan rclone 1.76 pada server uji:

| Di dalam kurung siku | Yang terjadi | Lanjut ke |
|---|---|---|
| `[none password]`, kadang diikuti `keyboard-interactive` | Kata sandi dikirim dan ditolak | Langkah 2 dan 3 |
| `[none publickey]` | Kunci ditawarkan dan ditolak | Langkah 4 |
| `[none]` | Server tidak menerima jenis yang Anda atur, misalnya kata sandi pada server yang hanya menerima kunci | Langkah 4 |

`none` selalu ada. Itu permintaan pembuka yang menanyakan apa yang diterima server.

## Penyebab dan perbaikan

| Penyebab | Cara memeriksa | Perbaikan |
|---|---|---|
| Kata sandi salah atau sudah lama | Masuk ke halaman web NAS dengan akun yang sama | Ketik lagi di **pass** (Langkah 2) |
| Nama pengguna salah | **user** menampilkan nama pengguna komputer Anda | Masukkan nama akun NAS (Langkah 2) |
| Akun tidak boleh memakai SFTP | Akun lain bisa terhubung | Izinkan di NAS (Langkah 3) |
| Server hanya menerima kunci | Kurung siku menampilkan `[none]` | Tambahkan file kunci (Langkah 4) |
| Server tidak mengenali kunci Anda | Kurung siku menampilkan `[none publickey]` | Daftarkan kunci publik untuk akun itu (Langkah 4) |
| Kata sandi ditempel langsung ke `rclone.conf` atau file Docker | Remote tidak dibuat lewat formulir | Masukkan di **Edit Remote**, atau proses dulu dengan `rclone obscure` |
| Server hanya mengizinkan jaringan tertentu | Berhasil dari satu jaringan, tetapi tidak dari jaringan lain | Minta administrator mengizinkan alamat Anda |

Dua yang terakhir berasal dari kasus nyata. Seorang pemilik Synology [meng-encode kata sandi dengan base64](https://forum.rclone.org/t/cannot-mount-sftp-volume-with-docker-compose/53016) untuk volume Docker, lalu disarankan memakai `rclone obscure`. Di utas lain, seorang pengguna forum rclone melaporkan bahwa [mengizinkan jaringannya di sisi server SFTP](https://forum.rclone.org/t/unable-to-connect-to-sftp-no-supported-methods-remain/52976) menghilangkan error, meskipun log menunjuk ke kata sandi.

## Perbaiki langkah demi langkah

Anda memerlukan nama akun NAS atau server, kata sandi atau kunci privatnya, dan RcloneView 1.7 atau yang lebih baru di komputer Anda sendiri. RcloneView adalah aplikasi desktop yang terhubung lewat jaringan; jangan memasangnya di NAS.

### Langkah 1 — Baca pesannya, dan jangan klik Retry dulu

1. Buka remote SFTP di panel Explorer. Kata sandi yang ditolak menampilkan **Sign-in failed** dengan pesan rclone di bawahnya.
2. Catat kata di dalam kurung siku.

Sekarang Anda seharusnya melihat **Edit Remote** dan **Retry** di bawah pesan.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Panel Explorer RcloneView untuk remote SFTP Office NAS yang menampilkan Sign-in failed, pesan ssh: unable to authenticate, attempted methods none password, no supported methods remain, serta tombol Edit Remote dan Retry" class="img-large img-center" />

Setiap percobaan ulang dengan kata sandi yang sama adalah satu login gagal lagi. Fitur blokir otomatis (Auto Block) Synology memblokir alamat IP setelah terlalu banyak kegagalan ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), per Desember 2026). RcloneView 1.6 dan yang lebih baru memeriksa kata sandi satu kali dan berhenti jika ditolak. Alat lain di komputer yang sama mungkin terus mencoba, jadi jeda dulu.

### Langkah 2 — Perbaiki nama pengguna dan kata sandi

1. Klik **Edit Remote**.
2. Periksa **user**. Secara default rclone mengisi nama pengguna komputer Anda, yang sering kali bukan akun NAS.
3. Kosongkan **pass** dan ketik kata sandi secara manual. Kata sandi hasil salinan bisa membawa spasi di akhir.
4. Periksa **host** dan **port**. Default SFTP adalah `22`, tetapi NAS mungkin memakai port lain.
5. Simpan perubahan dan buka lagi remote-nya.

Sekarang Anda seharusnya melihat folder NAS. Kolomnya sama dengan formulir **Add SFTP**:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Formulir Add SFTP di RcloneView dengan Remote name Synology SFTP, host 192.168.1.20, port 22, user demo, kolom pass kosong berketerangan SSH password, leave blank to use ssh-agent, dan tautan Show advanced options" class="img-large img-center" />

Untuk koneksi baru, ikuti [panduan penyiapan SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

### Langkah 3 — Izinkan akun memakai SFTP di NAS

Jika kata sandi berfungsi di halaman web NAS tetapi tidak di sini, periksa hak akun. Di Synology DSM 7:

1. Buka **Control Panel** > **File Services** > **FTP** dan cari bagian SFTP. **Enable SFTP service** harus dicentang, dan port harus sama dengan remote Anda.
2. Buka **Control Panel** > **User & Group**, pilih akunnya, lalu klik **Edit**.
3. Pastikan akun tidak dinonaktifkan dan izin aplikasinya membolehkan SFTP. Jika akun berada di beberapa grup, cari penolakan (Deny): [di Synology, penolakan lebih diutamakan daripada izin](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_user_create).

Sekarang Anda seharusnya bisa membuka remote dengan **Retry**. Pada server Linux, tanyakan kepada administrator tentang `PasswordAuthentication` dan `AllowUsers`. Yang pertama mengaktifkan atau menonaktifkan login dengan kata sandi, dan yang kedua membatasi siapa yang boleh masuk ([manual sshd_config](https://man.openbsd.org/sshd_config)).

### Langkah 4 — Cara lain: masuk dengan kunci

Gunakan cara ini jika kurung siku menampilkan `[none]` atau `[none publickey]`.

1. Pastikan kunci **publik** (file `.pub`) terdaftar di server untuk akun di **user**. [Tutorial pasangan kunci](https://kb.synology.com/en-us/DSM/tutorial/How_to_log_in_to_DSM_with_key_pairs_as_admin_or_root_permission_via_SSH_on_computers) dari Synology menunjukkannya untuk akun administrator. Proses itu memang memakai terminal.
2. Di **Edit Remote**, kosongkan **pass** dan klik **Show advanced options**.
3. Di `key_file`, masukkan path lengkap kunci **privat**, misalnya `C:\Users\you\.ssh\id_rsa` atau `~/.ssh/id_rsa`.
4. Simpan perubahan dan buka lagi remote-nya.

Sekarang Anda seharusnya melihat folder Anda. Jika pesannya berubah menjadi "no key found", path itu mengarah ke file `.pub` atau ke file yang bukan kunci.

Jika kunci Anda memiliki frasa sandi, masukkan di `key_file_pass`. [Dokumentasi rclone](https://rclone.org/sftp/) (per Desember 2026) menyatakan bahwa kunci berfrasa sandi dalam format OpenSSH yang lebih baru tidak bisa dipakai, meskipun satu kunci berhasil dibuka dalam pengujian kami dengan rclone 1.76. Jika kunci Anda ditolak, muat ke ssh-agent di komputer Anda dan biarkan **pass** dan `key_file` kosong. Di Windows, satu-satunya agen yang didukung rclone adalah Pageant dari PuTTY.

## Pastikan sudah teratasi

1. Buka remote dan masuk ke folder bersama. File-filenya seharusnya tampil.
2. Di tab **Remote**, buka **Remote Manager**. Remote yang kata sandinya ditolak memiliki badge **Sign-in failed** di tempat remote lain menampilkan penyimpanannya. Remote Anda seharusnya tidak lagi memilikinya.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager RcloneView: MEGA, Google Drive, dan Home NAS menampilkan cincin penggunaan penyimpanan, sedangkan remote SFTP Office NAS menampilkan ikon gembok dan Sign-in failed, badge yang perlu dicari" class="img-large img-center" />

3. Salin satu file kecil ke NAS lalu kembali lagi. Ini membuktikan bahwa akun bisa menulis, bukan hanya membaca.

<RvCta title="Lihat mengapa NAS menolak login Anda" subtitle="RcloneView menampilkan pesan asli rclone dengan tombol Edit Remote di sebelahnya, dan berhenti setelah satu kata sandi ditolak." bullets={["Remote SFTP, FTP, WebDAV, dan SMB", "File kunci atau kata sandi dalam satu formulir", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah agar tidak terulang

- **Buat akun NAS terpisah untuk menyalin.** Dengan begitu, mengganti kata sandi Anda sendiri tidak memutus remote.
- **Perbarui setiap remote setelah mengganti kata sandi.** Remote SFTP dan SMB untuk NAS yang sama masing-masing menyimpan salinannya sendiri.
- **Dapatkan pemberitahuan saat gagal.** Jika Anda menyalin NAS pada malam hari dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari), aktifkan juga notifikasi email. Notifikasi ini gratis dengan server SMTP Anda sendiri. Remote Control (PLUS) mengirim status job ke Slack, Discord, atau Telegram.

## Masih bermasalah?

1. Di pengaturan, buka **Embedded Rclone** dan centang **Enable rclone Logging**.
2. Atur **Log level** ke **DEBUG** dan mulai ulang rclone bawaan.
3. Buka remote satu kali, lalu klik **Open log folder**.
4. Hapus nama host dan nama pengguna, lalu kirim baris di sekitar "handshake failed" ke [forum.rcloneview.com](https://forum.rcloneview.com).

Minta juga log dari servernya sendiri. Log itu biasanya mencatat alasan login ditolak, sesuatu yang tidak pernah terlihat oleh klien.

## FAQ

**Login yang sama berhasil di WinSCP. Mengapa di sini tidak?** Bandingkan apa yang dikirim setiap aplikasi: nama pengguna, port, dan apakah WinSCP memakai kunci tersimpan. Periksa juga apakah keduanya berjalan di komputer yang sama, karena server yang hanya mengizinkan alamat tertentu memperlakukan dua mesin secara berbeda.

**Saya sudah terhubung, tetapi perintah rclone gagal secara aneh di Synology saya. Mengapa?** Awali path dengan garis miring, seperti pada `rclone lsd "Synology SFTP:/"`. [Dokumentasi rclone](https://rclone.org/sftp/) menyebut Synology sebagai server yang memerlukan `/` di awal.

**Apakah "connection refused" masalah yang sama?** Tidak. Dalam kasus itu, login bahkan belum dimulai. Lihat [Memperbaiki Error Koneksi SFTP Ditolak dan Timeout](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview).

## Apa yang gratis dan apa yang perlu PLUS

- Remote SFTP dengan kata sandi atau kunci: gratis.
- Perlindungan kegagalan masuk, **Edit Remote**, dan **Retry**: gratis.
- Notifikasi email melalui server SMTP Anda sendiri: gratis.
- Job Scheduling: PLUS.
- Remote Control (Slack, Discord, Telegram): PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah NAS terhubung, manfaatkan: [Integrasi Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) menunjukkan cara menyalin foldernya ke cloud.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber (per Desember 2026):** [rclone: SFTP](https://rclone.org/sftp/) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: Perlindungan (blokir otomatis)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [OpenSSH: sshd_config](https://man.openbsd.org/sshd_config)

---

**Panduan terkait:**

- [Penyiapan remote SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Synology Memblokir IP Anda? Buka Blokir, Perbaiki, Hubungkan Lagi](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)
- [Pencadangan 3-2-1 di Rumah: NAS Plus Satu Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
