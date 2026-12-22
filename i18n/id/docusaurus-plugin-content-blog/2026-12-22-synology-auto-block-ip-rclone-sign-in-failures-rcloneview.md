---
slug: synology-auto-block-ip-rclone-sign-in-failures-rcloneview
title: "Synology Memblokir IP Anda? Hentikan Kegagalan Masuk rclone yang Berulang — Buka Blokir, Perbaiki, Hubungkan Lagi"
authors:
  - kai
description: "Synology memblokir IP Anda setelah rclone berulang kali gagal masuk? Buka blokir di DSM, perbaiki kata sandi di RcloneView, dan cegah agar tidak terulang."
keywords:
  - Synology memblokir IP Anda? Hentikan kegagalan masuk rclone yang berulang
  - blokir otomatis Synology alamat IP
  - membuka blokir alamat IP Synology
  - rclone Synology gagal masuk
  - rclone SFTP unable to authenticate Synology
  - daftar izin Synology IP
  - NAS memblokir komputer pencadangan
  - rclone kata sandi salah IP diblokir
  - RcloneView Synology NAS
tags:
  - RcloneView
  - synology
  - nas
  - sftp
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Synology Memblokir IP Anda? Hentikan Kegagalan Masuk rclone yang Berulang — Buka Blokir, Perbaiki, Hubungkan Lagi

:::tip[Jawaban singkat]

- Jeda semua yang masih memakai kata sandi lama, hapus alamat IP komputer Anda dari daftar blokir di DSM, lalu perbaiki kata sandi di RcloneView dengan **Edit Remote**.
- Lima langkah, tanpa terminal. Anda memerlukan akun administrator DSM dan perangkat kedua, karena komputer yang diblokir mungkin tidak bisa membuka DSM.
- RcloneView 1.6 atau yang lebih baru berhenti setelah satu kata sandi ditolak pada remote SFTP, FTP, WebDAV, dan SMB, sehingga tidak terus menambah kegagalan. Perlindungan itu gratis.

:::

Pada hari Jumat, seseorang mengganti kata sandi Synology di kantor. Pada hari Senin, pencadangan malam gagal, folder bersama tidak bisa dibuka dari PC pencadangan, dan NAS tampak mati dari satu komputer itu saja sementara yang lain bekerja seperti biasa. NAS baik-baik saja. NAS terlalu sering menerima kata sandi lama dan memblokir komputer yang mengirimnya.

<!-- truncate -->

## Mengapa satu kata sandi lama membuat komputer diblokir

Fitur blokir otomatis DSM memblokir alamat IP yang melampaui jumlah kegagalan masuk tertentu dalam jumlah menit tertentu. Cakupannya antara lain SSH, FTP, SMB, WebDAV, dan DSM sendiri ([Pusat Pengetahuan Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), per Desember 2026).

Alat pencadangan dapat mencapai jumlah itu tanpa ada yang menyentuh keyboard. Secara default, rclone mencoba sinkronisasi yang gagal sebanyak 3 kali ([dokumentasi rclone](https://rclone.org/docs/)), lalu skrip atau job terjadwal memulai semuanya lagi nanti.

Sejak versi 1.6, RcloneView menanganinya dengan cara berbeda: RcloneView memeriksa proses masuk dengan kata sandi satu kali, dan jika NAS menolaknya, RcloneView berhenti menghubungkan dan memberi tahu Anda. Sejak 1.7, mount dan job yang dimulai dari Mount Manager atau jendela job menyediakan tombol **Edit Remote** dan **Retry** yang sama.

## Sebelum memulai

- **Akun administrator DSM**, atau orang yang memilikinya.
- **Perangkat kedua** dengan alamat IP berbeda, misalnya PC kantor lain, untuk membuka DSM.
- **Nama pengguna dan kata sandi NAS saat ini** untuk pencadangan Anda.
- **Alamat IP komputer yang diblokir**, dari pengaturan jaringannya. Jika Anda terhubung lewat internet, yang dilihat NAS adalah alamat publik kantor atau rumah Anda.
- **RcloneView 1.7 atau yang lebih baru** di komputer Windows, macOS, atau Linux. Ini aplikasi desktop yang mengakses NAS melalui jaringan; Anda tidak memasangnya di Synology.

## Langkah 1 — Hentikan semua yang masih memakai kata sandi lama

Jika Anda membuka blokir lebih dulu, percobaan berikutnya bisa langsung mengembalikan Anda ke daftar.

1. Di RcloneView, batalkan job yang sedang berjalan untuk NAS ini di tab **Transfer**.
2. Di tab **Remote**, buka **Mount Manager** dan lepaskan drive yang mengarah ke NAS.
3. Jeda skrip rclone, tugas terjadwal, dan alat sinkronisasi lain di komputer yang sama yang masuk ke NAS.
4. Jika yang diblokir adalah alamat publik, lakukan hal yang sama di setiap perangkat di balik koneksi itu. Semuanya berbagi satu alamat, jadi perangkat mana pun dapat memicunya.

Sekarang seharusnya tidak ada lagi yang mencoba menjangkau NAS dari komputer itu.

## Langkah 2 — Hapus alamat IP Anda dari daftar blokir DSM

Langkah-langkah ini mengikuti halaman bantuan Synology untuk DSM 7:

1. Dari perangkat kedua, masuk ke DSM sebagai administrator.
2. Buka **Control Panel** > **Security** > **Protection**.
3. Klik **Allow/Block List** dan buka tab **Block List**.
4. Pilih alamat IP komputer Anda dan klik **Remove**.

Sekarang daftar itu seharusnya tidak memuat alamat Anda. Lihat juga **Enable block expiration**: dengan nilai di **Unblock after (days)**, blokir berikutnya akan hilang sendiri setelah sekian hari.

Jika alamat Anda tidak ada dalam daftar, penyebabnya bukan blokir otomatis. Buka [Memperbaiki kesalahan koneksi SFTP ditolak dan waktu habis](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview) sebagai gantinya.

## Langkah 3 — Temukan remote yang kata sandinya ditolak

1. Di RcloneView, klik **Remote Manager** di tab **Remote**.
2. Cari kartu yang bertuliskan **Sign-in failed** di tempat grafik penyimpanan seharusnya berada.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager RcloneView dengan tiga remote yang berfungsi menampilkan grafik penyimpanan dan remote SFTP Office NAS menampilkan ikon gembok serta Sign-in failed" class="img-large img-center" />

3. Klik **Open** di kartu itu untuk membaca alasannya. Panel Explorer menampilkan pesan dari rclone, dengan **Edit Remote** dan **Retry** di bawahnya.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Panel Explorer RcloneView untuk Office NAS yang menampilkan Sign-in failed, pesan ssh: unable to authenticate, attempted methods none password, serta tombol Edit Remote dan Retry" class="img-large img-center" />

Ini contoh SFTP; kata-katanya berbeda menurut protokol dan server. "Unable to authenticate" berarti NAS menjawab dan menolak kata sandi. Waktu habis berarti NAS sama sekali tidak menjawab, dan seperti itulah alamat yang diblokir bisa terlihat: seorang pengguna di forum rclone [melaporkan hanya kesalahan waktu habis](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905) setelah penyedia hostingnya memblokir IP-nya.

Jangan klik **Retry** dulu. Dengan kata sandi salah yang sama, itu hanya menambah satu kegagalan masuk lagi.

## Langkah 4 — Perbaiki kata sandi

1. Klik **Edit Remote** (atau **Edit** pada kartu di **Remote Manager**).
2. Periksa **user**. Isinya harus nama akun NAS, bukan nama pengguna komputer Anda.
3. Ketik kata sandi baru di **pass**.
4. Cocokkan **host** dan **port** dengan tabel di bawah, lalu klik **Save**.

| Koneksi | Yang dimasukkan | Port yang biasa |
|---|---|---|
| SFTP | **host**: alamat NAS, misalnya `192.168.1.20` | 22 |
| SMB / CIFS | **host**: alamat NAS; **domain**: `WORKGROUP` kecuali kantor Anda memakai yang lain | 445 |
| WebDAV | **url**: alamat lengkap beserta portnya, misalnya `https://abc.synology.me:5006` | Di dalam URL |

Jika DSM memakai port lain, masukkan port itu. Formulir **Add SFTP** memiliki kolom yang sama:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Formulir Add SFTP RcloneView dengan Remote name Synology SFTP, host 192.168.1.20, port 22, user demo, dan kolom pass kosong" class="img-large img-center" />

Buka lagi remote itu, atau klik **Retry** jika pesannya masih tampil. Sekarang folder NAS seharusnya terlihat. Ulangi untuk setiap remote dengan lencana **Sign-in failed**: satu NAS sering memiliki remote SFTP dan remote SMB, masing-masing dengan kata sandi tersimpan sendiri. Rincian kolom: [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp), [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav).

## Langkah 5 — Cegah komputer pencadangan diblokir lagi

Pilih yang cocok untuk kantor Anda:

- **Tambahkan komputer ke daftar izin.** Di jendela DSM yang sama, buka tab **Allow List**, klik **Create** > **Add IP address**, dan masukkan alamatnya. Lakukan ini hanya untuk komputer tepercaya dengan alamat tetap.
- **Gunakan SMB di dalam kantor.** Menurut Synology, klien SMB melakukan percobaan masuk dengan sendirinya, sehingga blokir otomatis melewatkan beberapa kegagalan SMB pertama dari setiap alamat dan hanya memblokir alamat publik ([halaman yang sama](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)). Untuk menambahkannya, klik **New Remote**, pilih **SMB / CIFS**, isi formulir, lalu klik **Add Remote**:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Formulir Add SMB / CIFS RcloneView dengan Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, kolom pass kosong, dan domain WORKGROUP" class="img-large img-center" />

- **Beri pencadangan akun NAS tersendiri,** agar penggantian kata sandi oleh rekan kerja tidak memengaruhinya.

Biarkan blokir otomatis tetap aktif: fitur ini mencegah orang asing menebak kata sandi.

## Periksa apakah berhasil

1. Buka remote di Explorer dan masuk ke folder bersama. File-filenya seharusnya tercantum.
2. Di **Remote Manager**, kartu itu seharusnya tidak lagi bertuliskan **Sign-in failed**.
3. Klik **Job Manager**, pilih job pencadangan Anda, dan klik **Run**. Lalu klik ikon **History**: proses terbaru seharusnya bertuliskan **Completed**.
4. Aktifkan lagi skrip dan alat sinkronisasi lain satu per satu, dengan kata sandi baru. Periksa ulang daftar blokir DSM keesokan harinya.

<RvCta title="Jangan sampai satu kata sandi lama mengunci Anda" subtitle="RcloneView memeriksa kata sandi NAS satu kali, berhenti jika ditolak, dan menunjukkan remote mana yang perlu diperbaiki." bullets={["Berfungsi dengan SFTP, FTP, WebDAV, dan SMB", "Lencana Sign-in failed di Remote Manager", "Pencadangan NAS malam hari: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

Pencadangan malam yang gagal bisa tidak disadari selama berhari-hari. Agar lebih cepat mengetahuinya:

- Jalankan pencadangan NAS dengan Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari), agar setiap proses tercatat di Job History. RcloneView harus sedang berjalan pada saat itu; lihat [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- Kirim hasil job ke ponsel atau kotak masuk Anda. Email melalui server SMTP Anda sendiri gratis; Remote Control (PLUS) melaporkan status job di Slack, Discord, atau Telegram.

## Jika gagal

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| **Sign-in failed** lagi setelah Anda mengetik kata sandi baru | Nama pengguna salah, atau akun tidak memiliki akses ke layanan itu | Periksa **user**, lalu tanyakan kepada administrator apakah akun itu boleh memakai SFTP, SMB, atau WebDAV |
| Diblokir lagi dalam hitungan menit | Program atau perangkat lain masih mengirim kata sandi lama | Ulangi Langkah 1, termasuk perangkat yang berbagi alamat publik |
| Waktu habis, tetapi alamat Anda tidak ada di daftar blokir | Layanan nonaktif, atau terhalang firewall atau port yang salah | Lihat [Memperbaiki kesalahan deteksi dan koneksi Synology NAS](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| Alamat diizinkan, tetapi akun ditolak | Perlindungan Akun DSM yang terpisah memblokir klien tak tepercaya setelah gagal masuk ([Synology](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account)) | Administrator dapat mencabutnya di **Manage Protected Accounts** pada tab **Account** |
| Server selain NAS Anda memblokir Anda meski kata sandinya benar | Terlalu banyak permintaan, bukan kegagalan masuk | Tambahkan `--tpslimit 1` ke **Global Rclone Flags** di Settings → **Embedded Rclone**. [Pengguna forum di atas](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905) melaporkan tidak diblokir lagi dengan opsi itu, tetapi remote lain juga menjadi lebih lambat |

## FAQ

**Apakah perlindungan ini mencakup perintah rclone yang saya jalankan dalam skrip?** Tidak. Ini bagian dari RcloneView, jadi perbarui kata sandi di skrip sebelum mengaktifkannya lagi.

**Apakah kunci SSH bisa menghindari masalah ini?** Untuk SFTP, kunci menggantikan kata sandi, sehingga penggantian kata sandi tidak lagi membuat remote gagal. Opsi kunci ada di **Show advanced options**; [Memperbaiki kesalahan autentikasi kunci publik SFTP](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview) membahas kekeliruan yang umum.

## Apa yang gratis dan apa yang perlu PLUS

- Remote SFTP, SMB, dan WebDAV: gratis.
- Perlindungan kegagalan masuk dengan **Edit Remote** dan **Retry**: gratis.
- Menjalankan job secara manual, Job History, dan email melalui server SMTP Anda sendiri: gratis.
- Job Scheduling: PLUS.
- Remote Control (Slack, Discord, Telegram): PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Sekarang tinjau pencadangannya sendiri: [Integrasi Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) membahas mulai dari menghubungkan NAS sampai menyalin foldernya ke cloud.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Synology: Perlindungan (Blokir Otomatis)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [Synology: Akun](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account) · [Synology: Spesifikasi Keamanan & Perlindungan Masuk](https://www.synology.com/en-us/dsm/7.4/software_spec/signin_protection) · [rclone: Flag global dan percobaan ulang](https://rclone.org/docs/)

---

**Panduan Terkait:**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Mencadangkan NAS ke Beberapa Cloud](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [Notifikasi job melalui email SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
