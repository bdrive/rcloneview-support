---
slug: smb-attempted-logon-is-invalid-nas-fix-rcloneview
title: "SMB \"The attempted logon is invalid\" Saat Menghubungkan ke NAS — Perbaiki Pengguna, Kata Sandi, atau Domain"
authors:
  - robin
description: "SMB \"The attempted logon is invalid\" pada NAS berarti server menolak pengguna, kata sandi, atau domain. Temukan kolom yang salah dan perbaiki di RcloneView."
keywords:
  - 'SMB "The attempted logon is invalid" saat menghubungkan ke NAS'
  - 'couldn''t connect SMB response error'
  - 'kesalahan autentikasi SMB rclone'
  - 'rclone SMB bad username or authentication information'
  - 'STATUS_LOGON_FAILURE NAS'
  - 'domain WORKGROUP rclone SMB'
  - 'login SMB Synology gagal'
  - 'share SMB berfungsi di Windows tetapi tidak di rclone'
  - 'remote SMB RcloneView'
tags:
  - RcloneView
  - smb
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SMB "The attempted logon is invalid" Saat Menghubungkan ke NAS — Perbaiki Pengguna, Kata Sandi, atau Domain

:::tip[Jawaban singkat]

- NAS menjawab dan menolak login. Buka **Edit Remote**, isi akun NAS di **user**, ketik ulang kata sandinya yang sebenarnya di **pass**, dan kembalikan **domain** ke `WORKGROUP` kecuali NAS Anda sudah bergabung ke domain Windows.
- Empat langkah. Siapkan nama pengguna dan kata sandi NAS, serta login administrator jika akunnya sendiri perlu diubah.
- Semua dalam perbaikan ini gratis, termasuk perlindungan yang mencegah RcloneView mengulang kata sandi yang ditolak.

:::

Anda sedang menambahkan NAS ke RcloneView agar folder-foldernya punya salinan kedua di cloud. Alamatnya benar, share terbuka dengan baik di Windows atau Finder, tetapi koneksi tetap berakhir dengan kesalahan logon. Itu mempersempit penyebabnya: jaringan berfungsi, dan salah satu dari tiga kolom login tidak cocok dengan yang diharapkan NAS.

<!-- truncate -->

## Arti "The attempted logon is invalid"

Pesan lengkap dari rclone, mesin di dalam RcloneView, terlihat seperti ini:

```
couldn't connect SMB: response error: The attempted logon is invalid. This is either due to a bad username or authentication information.
```

Paruh keduanya adalah jawaban dari server sendiri. Microsoft mencantumkan teks itu sebagai status `0xC000006D`, `STATUS_LOGON_FAILURE` ([nilai NTSTATUS Microsoft](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55), per Desember 2026). Jadi Anda tidak perlu lagi memeriksa kabel, firewall, dan port 445: sebuah mesin di alamat itu menerima login Anda dan menolaknya.

Kesalahan ini muncul saat Anda membuka remote, atau saat mount atau job mencoba memakainya. Di RcloneView 1.6 atau yang lebih baru, panel kemudian menampilkan **Sign-in failed**, alasannya, serta tombol **Edit Remote** dan **Retry**.

Dua pesan yang mirip memerlukan perbaikan lain:

- "The user account has been automatically locked because too many invalid logon attempts…" berarti akun terkunci. Buka kuncinya di NAS terlebih dahulu.
- "The specified share name cannot be found on the remote server" berarti login berhasil dan nama share di jalurnya salah.

## Penyebab dan perbaikan

| Penyebab | Cara memeriksa | Perbaikan |
|---|---|---|
| Kata sandi salah atau sudah lama | Masuk ke halaman web NAS dengan akun yang sama | Ketik ulang di **pass** (Langkah 2) |
| **user** kosong atau berisi nama pengguna komputer Anda | Lihat kolom **user**; jika kosong, rclone memakai nama pengguna saat ini ([rclone SMB](https://rclone.org/smb/)) | Isi nama akun NAS |
| **domain** tidak cocok | Cari `localhost`, nama PC, atau domain perusahaan lama | Isi `WORKGROUP`, nilai default rclone, atau domain Windows Anda yang sebenarnya |
| Kata sandi di `rclone.conf` diketik secara manual | Anda, atau sebuah skrip, mengedit file itu | Ketik ulang kata sandi di formulir, bukan di file |
| Akun tidak diizinkan memakai SMB | Login yang sama juga gagal dari Windows atau Finder | Izinkan SMB untuk akun itu di NAS (Langkah 4) |
| Anda mencoba terhubung tanpa login | **user** dan **pass** sama-sama kosong | Gunakan akun; untuk akses tamu, isi `guest` dengan kata sandi kosong |

## Perbaiki langkah demi langkah

RcloneView adalah aplikasi desktop yang mengakses NAS melalui jaringan. Langkah-langkah ini dijalankan di komputer Anda, bukan di NAS.

### Langkah 1 — Buka remote yang ditolak

1. Di tab **Remote**, klik **Remote Manager**.
2. Cari kartu bertuliskan **Sign-in failed**. Jika Anda punya beberapa remote NAS, kartu ini menunjukkan login mana yang ditolak.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager RcloneView dengan kartu MEGA, Google Drive, dan Home NAS yang menampilkan cincin penggunaan, serta Office NAS dengan ikon gembok dan Sign-in failed" class="img-large img-center" />

3. Klik **Open** untuk membaca alasannya di panel Explorer, lalu klik **Edit Remote**.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Panel Explorer RcloneView dengan ikon gembok, Sign-in failed, alasan proses masuk ditolak, serta tombol Edit Remote dan Retry" class="img-large img-center" />

Tangkapan layar ini menampilkan remote SFTP. Remote SMB menampilkan layar yang sama, dengan pesan logon di atas sebagai pengganti teks SSH.

Sekarang pengaturan remote seharusnya terlihat. Cara lain untuk membukanya ada di [Menambahkan dan Mengelola Penyimpanan Remote](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).

### Langkah 2 — Perbaiki user, pass, dan domain

Inilah kolom-kolom remote SMB, di sini pada formulir untuk remote baru:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Formulir Add SMB / CIFS RcloneView dengan Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, kolom pass kosong, domain WORKGROUP, dan tombol Add Remote" class="img-large img-center" />

1. **host**: hanya alamat atau nama NAS, misalnya `192.168.1.20`. Jangan sertakan `smb://`, garis miring terbalik, dan nama share.
2. **port**: `445`, kecuali Anda mengubahnya di NAS.
3. **user**: akun yang dibuat di NAS, misalnya `backup`. Nama pengguna Windows atau Mac hanya berfungsi jika NAS memiliki akun dengan nama dan kata sandi yang sama.
4. **pass**: kosongkan lalu ketik kata sandi yang sebenarnya. Jangan tempelkan nilai teracak dari `rclone.conf`.
5. **domain**: `WORKGROUP` untuk NAS rumah atau kantor kecil dengan akun lokal. Jika NAS sudah bergabung ke domain Windows, isi nama domain itu.
6. Klik **Save**.

Sekarang Anda seharusnya kembali ke RcloneView dengan login yang sudah diperbarui.

Dua laporan di forum rclone ternyata disebabkan oleh kata sandi dan domain. Seorang pengguna mendapati kata sandinya [belum diproses dengan obscure di file konfigurasi](https://forum.rclone.org/t/authentication-error-if-i-try-to-connect-an-smb-server/43061), padahal bentuk itulah yang dibutuhkan rclone. Pengguna lain, yang memulai dengan `domain = localhost`, bisa membuka share di Windows tetapi tidak di rclone, dan akhirnya [melaporkan masalah domain](https://forum.rclone.org/t/smb-share-working-in-windows-but-not-rclone/47320) sebagai penyebabnya.

### Langkah 3 — Coba login yang sama di luar RcloneView

Jika logon masih ditolak, cari tahu apakah masalahnya pada akun atau pada remote.

- **Windows:** buka Command Prompt dan jalankan baris di bawah dengan alamat, share, dan akun Anda sendiri. Tanda `*` membuat Windows meminta kata sandi ([Microsoft: net use](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/gg651155%28v=ws.11%29), per Desember 2026).

```
net use \\192.168.1.20\backup * /user:backup
```

- **macOS:** di Finder, pilih **Go** > **Connect to Server**, masukkan `smb://192.168.1.20`, dan masuk dengan akun yang sama ([Apple: Menghubungkan ke server](https://support.apple.com/guide/mac-help/connect-mac-shared-computers-servers-mchlp1140/mac), per Desember 2026).

Ketik loginnya, jangan mengandalkan share yang sudah terbuka: jendela itu mungkin memakai akun lain yang tersimpan.

Jika login ini berhasil, kembali ke Langkah 2 dan bandingkan **user** dan **domain** huruf demi huruf. Jika ini juga gagal, lanjutkan ke Langkah 4.

### Langkah 4 — Periksa akun di NAS

Di Synology dengan DSM 7 (menu per Desember 2026), sebagai administrator:

1. Buka **Control Panel** > **File Services** dan pastikan **Enable SMB service** dicentang ([Synology: Pengaturan SMB](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings)).
2. Buka **Control Panel** > **Application Privileges**, pilih SMB, lalu klik **Edit**. Akun itu harus memiliki **Allow**; **Deny** pada pengguna atau grup lebih diutamakan ([Synology: Hak Akses Aplikasi](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)).
3. Jika Anda ragu dengan kata sandinya, tetapkan yang baru untuk akun ini dan ulangi Langkah 2.

Di NAS merek lain, periksa tiga hal yang sama: layanan SMB aktif, akun aktif, dan akun diizinkan memakai SMB.

## Pastikan sudah teratasi

1. Buka lagi remote itu, atau klik **Retry** jika pesannya masih tampil.
2. Tingkat teratas seharusnya menampilkan share NAS sebagai folder. Masuk ke salah satunya dan pastikan Anda melihat file.
3. Di **Remote Manager**, lencana **Sign-in failed** seharusnya sudah hilang.
4. Salin satu file kecil dari NAS ke folder lokal. Jika login berhasil tetapi satu share tetap tertutup, akun itu tidak punya izin untuk share tersebut.

<RvCta title="Lihat login NAS mana yang ditolak" subtitle="RcloneView menampilkan alasan NAS menolak kata sandi Anda dan membawa Anda ke kolom yang perlu diperbaiki." bullets={["Satu pemeriksaan, lalu berhenti menyambung ulang", "Remote SMB, SFTP, FTP, dan WebDAV", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah agar tidak terulang

- **Buat akun NAS khusus untuk pencadangan.** Dengan begitu, mengganti kata sandi Anda sendiri tidak lagi membuat remote gagal.
- **Perbarui setiap remote setelah kata sandi diganti.** Satu NAS bisa memiliki remote SMB dan remote SFTP, masing-masing dengan kata sandi tersimpan sendiri.
- **Dapatkan pemberitahuan saat proses gagal.** Jika Anda menyalin NAS ke cloud dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari), tidak ada yang mengawasi pada pukul 2 pagi. Aktifkan notifikasi email: server SMTP Anda sendiri gratis, dan RcloneView Email Relay (PLUS) tidak memerlukan pengaturan SMTP.

Jika NAS berhenti merespons setelah banyak percobaan gagal, itu masalah lain: lihat [Synology Memblokir IP Anda?](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)

## Masih bermasalah?

1. Buka Settings > **Embedded Rclone** dan centang **Enable rclone Logging**.
2. Atur tingkat log ke **DEBUG** dan klik **Restart Embedded Rclone**. Ini menghentikan mount dan transfer yang sedang berjalan.
3. Buka remote SMB sekali untuk memunculkan kesalahannya lagi.
4. Klik **Open log folder** dan cari baris yang berisi `couldn't connect SMB`.

Kirim baris itu, model NAS Anda, dan nilai **domain** ke [forum RcloneView](https://forum.rcloneview.com). Hapus dulu nama pengguna dan alamatnya.

## FAQ

**Share terbuka di Windows. Mengapa di sini tidak?** Windows mungkin masuk dengan kredensial tersimpan atau domain lain. Bandingkan akun yang dipakainya dengan **user** dan **domain** di remote.

**Bisakah saya memakai SFTP atau WebDAV sebagai gantinya?** Ya, jika NAS menyediakannya. Keduanya gratis di RcloneView dan tidak punya kolom **domain** yang bisa salah diisi: [pengaturan SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

## Apa yang gratis dan apa yang perlu PLUS

- Remote SMB, SFTP, dan WebDAV: gratis.
- Perlindungan kegagalan masuk dengan **Edit Remote** dan **Retry**: gratis.
- Notifikasi email melalui server SMTP Anda sendiri: gratis.
- Job Scheduling dan RcloneView Email Relay: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah share terbuka, beri mereka salinan kedua itu: [Pencadangan 3-2-1 di Rumah](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) membahas dari remote NAS sampai salinan di cloud.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Microsoft: nilai NTSTATUS](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55) · [rclone: SMB](https://rclone.org/smb/) · [Synology: Pengaturan SMB](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings) · [Synology: Hak Akses Aplikasi](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)

---

**Panduan Terkait:**

- [Integrasi Synology NAS: Deteksi Otomatis, Pengaturan, dan Transfer File](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Menambahkan dan Mengelola Penyimpanan Remote di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Pencadangan 3-2-1 di Rumah: Satu NAS Plus Satu Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Mount SFTP dan SMB sebagai Drive Lokal](https://rcloneview.com/support/blog/mount-sftp-smb-local-drive-rcloneview)

<CloudSupportGrid />
