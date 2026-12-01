---
slug: run-rcloneview-unraid-server-cloud-sync
title: "Gunakan RcloneView dengan Unraid — Pencadangan Cloud dan Sinkronisasi Multi-Cloud untuk Server Anda"
authors:
  - tayson
description: "Unraid membuat server rumahan dan bisnis kecil menjadi mudah. Hubungkan RcloneView ke share Unraid Anda untuk menyinkronkannya ke penyimpanan cloud demi pencadangan offsite dan manajemen multi-cloud."
keywords:
  - unraid cloud backup
  - unraid rclone
  - unraid cloud sync
  - unraid rcloneview
  - unraid s3 backup
  - unraid google drive
  - unraid offsite backup
  - unraid docker cloud sync
  - unraid backup solution
  - unraid multi cloud
tags:
  - RcloneView
  - nas
  - docker
  - platform
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Gunakan RcloneView dengan Unraid — Pencadangan Cloud dan Sinkronisasi Multi-Cloud untuk Server Anda

> Unraid sangat andal untuk penyimpanan lokal. Namun parity drive tidak melindungi dari kebakaran, pencurian, atau ransomware. Tambahkan RcloneView untuk mencadangkan share Anda ke cloud dengan file manager visual.

Unraid adalah salah satu platform server rumah dan bisnis kecil yang paling populer. Penyimpanan berbasis parity-nya melindungi dari kegagalan drive, tetapi perlindungan lokal saja tidak cukup. Untuk keamanan data yang sesungguhnya, Anda memerlukan pencadangan offsite. RcloneView, aplikasi desktop yang terhubung ke server Unraid Anda, menambahkan manajemen cloud visual dan pencadangan terjadwal ke server tersebut.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Mengapa Unraid + RcloneView?

Community Apps Unraid mencakup plugin rclone dasar, tetapi seringkali hanya berbasis CLI atau terbatas cakupannya. RcloneView menyediakan:

- **File browser visual** — lihat share Unraid Anda berdampingan dengan penyimpanan cloud
- **70+ penyedia cloud** — hubungkan ke cloud apa pun dari server Unraid Anda
- **Pencadangan terjadwal** — otomatiskan perlindungan offsite
- **Perbandingan Folder** — verifikasi integritas pencadangan
- **Pencadangan terenkripsi** — remote crypt menjaga privasi data

## Cara RcloneView Terhubung ke Unraid

RcloneView adalah aplikasi desktop untuk Windows, macOS, dan Linux. Aplikasi ini tidak didistribusikan sebagai image Docker atau aplikasi Unraid dan tidak dapat berjalan headless di server, jadi hubungkan ke Unraid dengan salah satu dari dua cara berikut:

- **Share sebagai remote (paling sederhana)** — jalankan RcloneView di komputer Anda dan tambahkan share Unraid sebagai remote SMB atau SFTP. Tidak ada yang diinstal di server.
- **rclone di Unraid** — jalankan rclone biasa di container Docker pada Unraid (misalnya image resmi `rclone/rclone`) dengan share dipetakan sebagai volume, lalu mulai dengan `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Di RcloneView, buka **Settings > Rclone Connections > New Connection**, masukkan `http://<unraid-ip>:5572` dengan nama pengguna dan kata sandi yang sama, tekan **Test Connection**, lalu simpan. Transfer kemudian berjalan di server. Pastikan port 5572 hanya dapat dijangkau dari jaringan lokal Anda.

RcloneView memulai job terjadwal sendiri, jadi biarkan tetap berjalan di komputer yang selalu menyala (aplikasi bisa berada di system tray).

## Alur Kerja Utama

### Cadangkan share ke cloud

Buka share Unraid Anda di satu panel, penyimpanan cloud di panel lainnya. Buat job pencadangan untuk data penting:

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Unraid to cloud backup" class="img-large img-center" />

### Jadwalkan pencadangan offsite setiap malam

Atur pencadangan otomatis yang berjalan setiap malam saat server Anda dalam kondisi idle:

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule Unraid backups" class="img-large img-center" />

### Verifikasi integritas pencadangan

Parity melindungi data lokal. Gunakan Perbandingan Folder untuk memverifikasi pencadangan cloud:

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify Unraid backup" class="img-large img-center" />

### Enkripsi data sensitif

Gunakan remote crypt untuk mengenkripsi pencadangan sebelum meninggalkan server Anda. Penyedia cloud Anda tidak akan pernah melihat data yang tidak terenkripsi.

### Strategi pencadangan multi-cloud

Cadangkan ke dua penyedia untuk perlindungan maksimal:

| Share | Pencadangan Utama | Pencadangan Sekunder |
|-------|---------------|-----------------|
| Documents | Google Drive | Backblaze B2 |
| Media | Backblaze B2 | Wasabi |
| Photos | Google Drive | S3 |
| Appdata | B2 | S3 Glacier |

## Pantau Pencadangan Anda

Periksa riwayat job untuk memastikan pencadangan berhasil diselesaikan:

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Monitor backup jobs" class="img-large img-center" />

## Memulai

1. **Instal RcloneView** di komputer Windows, macOS, atau Linux Anda.
2. **Hubungkan share Anda** sebagai remote SMB atau SFTP, atau hubungkan ke `rclone rcd` di Unraid melalui Rclone Connections.
3. **Tambahkan akun cloud** di remote manager.
4. **Buat job pencadangan** untuk share yang penting.
5. **Jadwalkan dan verifikasi** dengan Perbandingan Folder.

Parity melindungi dari kegagalan drive. Pencadangan cloud melindungi dari segala hal lainnya.

---

**Panduan Terkait:**

- [Menjalankan Rclone di Docker, Dikonfigurasi dengan RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Padukan RcloneView dengan TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [Cadangkan NAS ke Beberapa Cloud](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)

<CloudSupportGrid />
