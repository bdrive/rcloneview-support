---
slug: rcloneview-openmediavault-nas-cloud-backup
title: "Gunakan RcloneView dengan OpenMediaVault — Pencadangan Cloud untuk NAS DIY Anda"
authors:
  - tayson
description: "OpenMediaVault mengubah PC apa pun menjadi NAS. Hubungkan RcloneView ke share OMV Anda untuk menyinkronkannya ke penyimpanan cloud demi pencadangan offsite dan manajemen multi-cloud."
keywords:
  - openmediavault cloud backup
  - openmediavault rclone
  - omv cloud sync
  - openmediavault s3 backup
  - omv rcloneview
  - openmediavault offsite backup
  - omv google drive
  - openmediavault docker rclone
  - diy nas cloud backup
  - omv backup solution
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

# Gunakan RcloneView dengan OpenMediaVault — Pencadangan Cloud untuk NAS DIY Anda

> OpenMediaVault (OMV) memberi Anda NAS yang tangguh dengan perangkat keras hemat biaya. Namun penyimpanan lokal saja tidak cukup aman. Tambahkan RcloneView untuk mendorong data NAS Anda ke cloud demi pemulihan bencana.

OpenMediaVault adalah OS NAS pilihan utama bagi para pembangun DIY — jalankan di PC lama, Raspberry Pi, atau perangkat keras khusus. OMV menyediakan RAID, berbagi SMB/NFS, dan antarmuka web. Yang tidak disediakannya adalah pencadangan cloud. RcloneView mengisi kekosongan itu dari desktop Anda, terhubung ke share OMV dan menyinkronkannya ke lebih dari 70 penyedia cloud.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Mengapa OMV + RcloneView?

Fitur bawaan OMV menangani penyimpanan lokal dengan baik, tetapi integrasi cloud-nya terbatas. RcloneView menambahkan:

- **70+ penyedia cloud** — Google Drive, S3, B2, Wasabi, dan lainnya
- **Manajemen file visual** — jelajahi NAS berdampingan dengan penyimpanan cloud
- **Pencadangan terjadwal** — perlindungan offsite otomatis
- **Verifikasi** — Folder Comparison memastikan integritas pencadangan
- **Enkripsi** — remote crypt untuk pencadangan pribadi

## Cara Menghubungkan RcloneView ke OMV

RcloneView adalah aplikasi desktop untuk Windows, macOS, dan Linux, bukan image Docker, sehingga tidak berjalan di dalam OMV itu sendiri. Pilih salah satu dari dua pengaturan berikut:

- **Share sebagai remote (paling sederhana)** — jalankan RcloneView di komputer Anda dan tambahkan folder share OMV sebagai remote SMB atau SFTP.
- **rclone di OMV** — OMV mendukung Docker melalui plugin omv-extras. Jalankan image resmi rclone `rclone/rclone` dengan folder share Anda dipasang sebagai volume, lalu mulai dengan `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Setelah itu tambahkan di RcloneView melalui **Settings > Rclone Connections > New Connection** dengan `http://<omv-ip>:5572` serta nama pengguna dan kata sandi yang sama, tekan **Test Connection**, lalu simpan. Transfer kemudian berjalan di NAS. Pastikan port 5572 hanya dapat dijangkau dari jaringan lokal Anda.

RcloneView memulai job terjadwal sendiri, jadi biarkan tetap berjalan di komputer yang selalu menyala.

## Alur Kerja Utama

### Cadangkan share ke cloud

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="OMV to cloud backup" class="img-large img-center" />

### Jadwalkan pencadangan offsite setiap malam

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule OMV backup" class="img-large img-center" />

### Verifikasi integritas pencadangan

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify OMV backup" class="img-large img-center" />

### Enkripsi data sensitif

Gunakan remote crypt untuk mengenkripsi pencadangan sebelum meninggalkan jaringan Anda.

## Pengaturan yang Disarankan

| Share OMV | Tujuan Pencadangan | Jadwal |
|-----------|-------------------|----------|
| Documents | Google Drive | Setiap 6 jam |
| Photos | Backblaze B2 | Setiap malam |
| Media | Wasabi | Setiap malam |
| System config | B2 | Mingguan |

## Memulai

1. **Instal RcloneView** di komputer Windows, macOS, atau Linux Anda.
2. **Hubungkan share OMV Anda** sebagai remote SMB atau SFTP — atau jalankan `rclone rcd` dengan image Docker rclone di OMV (Docker melalui omv-extras) dan tambahkan di Rclone Connections.
3. **Tambahkan akun cloud** dan buat job pencadangan.
4. **Jadwalkan dan verifikasi**.

NAS DIY, pencadangan cloud dengan kualitas profesional.

---

**Panduan Terkait:**

- [Menjalankan Rclone di Docker, Dikonfigurasi dengan RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Padukan RcloneView dengan TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [Gunakan RcloneView dengan Unraid](https://rcloneview.com/support/blog/run-rcloneview-unraid-server-cloud-sync)

<CloudSupportGrid />
