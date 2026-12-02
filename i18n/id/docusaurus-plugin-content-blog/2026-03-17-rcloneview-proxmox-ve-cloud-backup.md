---
slug: rcloneview-proxmox-ve-cloud-backup
title: "Jalankan RcloneView di Proxmox VE — Pencadangan Cloud untuk Virtual Machine dan Container Anda"
authors:
  - tayson
description: "Proxmox VE menghosting VM dan container Anda. Tambahkan RcloneView untuk mencadangkan data VM, pustaka ISO, dan konfigurasi ke penyimpanan cloud untuk pemulihan bencana offsite."
keywords:
  - proxmox cloud backup
  - proxmox rclone
  - proxmox offsite backup
  - proxmox ve cloud sync
  - proxmox backup s3
  - proxmox google drive backup
  - proxmox rcloneview
  - proxmox vm backup cloud
  - proxmox disaster recovery
  - proxmox cloud storage
tags:
  - RcloneView
  - platform
  - docker
  - backup
  - disaster-recovery
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Jalankan RcloneView di Proxmox VE — Pencadangan Cloud untuk Virtual Machine dan Container Anda

> Proxmox VE mencadangkan VM secara lokal. Namun pencadangan lokal tidak dapat bertahan dari kegagalan hardware, kebakaran, atau pencurian. Tambahkan RcloneView untuk mengirim pencadangan VM Anda ke penyimpanan cloud demi pemulihan bencana yang lengkap.

Proxmox VE adalah salah satu hypervisor open-source paling populer, menjalankan virtual machine dan container LXC untuk home lab maupun lingkungan produksi. Proxmox Backup Server bawaannya menangani pencadangan lokal dengan sangat baik, namun pencadangan yang hanya lokal saja belumlah lengkap. RcloneView menambahkan lapisan cloud — mengirim pencadangan VM, pustaka ISO, dan hasil ekspor konfigurasi ke S3, B2, Google Drive, atau penyedia cloud apa pun.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Mengapa Perlu Pencadangan Cloud untuk Proxmox?

Pencadangan lokal Proxmox melindungi dari kerusakan VM dan penghapusan tidak sengaja. Pencadangan cloud melindungi dari:

- **Kegagalan hardware** — seluruh server mati
- **Ransomware** — pencadangan lokal ikut terenkripsi bersama VM
- **Bencana fisik** — kebakaran, banjir, pencurian
- **Kegagalan situs** — datacenter atau home lab hilang

## Opsi Penerapan

RcloneView adalah aplikasi GUI desktop untuk Windows, macOS, dan Linux. Aplikasi ini memerlukan desktop grafis, sehingga tidak berjalan sebagai container Docker atau LXC headless di host Proxmox. Sebagai gantinya, gunakan pengaturan berikut:

### rclone di container LXC, RcloneView di desktop Anda

Buat container LXC kecil yang memiliki akses ke penyimpanan cadangan Anda, instal rclone di dalamnya, lalu mulai daemon remote control dengan `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Di RcloneView pada komputer Anda, buka **Settings > Rclone Connections > New Connection**, masukkan `http://<container-ip>:5572` dengan nama pengguna dan kata sandi yang sama, tekan **Test Connection**, lalu simpan. Transfer kemudian berjalan di dalam container, tepat di samping cadangan Anda. Pastikan port 5572 hanya dapat dijangkau dari jaringan lokal Anda.

### VM desktop Linux

Build Linux RcloneView (x86_64 dan ARM64) berjalan di VM yang memiliki lingkungan desktop. Buat VM desktop Linux, beri akses ke penyimpanan cadangan Anda, lalu gunakan RcloneView melalui konsol Proxmox atau sesi remote desktop.

### RcloneView di workstation Anda

Anda juga dapat menjalankan RcloneView di komputer sendiri dan menjangkau penyimpanan cadangan Proxmox sebagai remote SFTP.

RcloneView memulai job terjadwal sendiri, jadi apa pun pengaturan yang Anda pilih, biarkan aplikasi tetap berjalan untuk jadwal malam Anda.

## Alur Kerja Utama

### Sinkronisasi pencadangan VM ke cloud

Arahkan RcloneView ke penyimpanan pencadangan Proxmox Anda dan sinkronkan ke cloud:

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Proxmox backup to cloud" class="img-large img-center" />

### Jadwalkan pencadangan offsite setiap malam

Setelah Proxmox membuat pencadangan lokal, RcloneView mengirimkannya ke cloud:

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule Proxmox cloud backup" class="img-large img-center" />

### Cadangkan pustaka ISO

Koleksi ISO dan template container Anda sulit untuk dibuat ulang. Cadangkan ke penyimpanan cloud.

### Verifikasi integritas pencadangan

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify Proxmox backup" class="img-large img-center" />

### Enkripsi data VM yang sensitif

Pencadangan VM dapat berisi data sensitif. Gunakan remote crypt untuk mengenkripsi sebelum diunggah.

## Strategi yang Disarankan

| Jenis Data | Tingkat Cloud | Retensi |
|-----------|-----------|-----------|
| Pencadangan VM (terbaru) | S3 / B2 | 7 hari terakhir |
| Pencadangan VM (arsip) | S3 Glacier | 90 hari terakhir |
| Pustaka ISO | B2 | Permanen |
| Konfigurasi Proxmox | Google Drive | 30 hari terakhir |

## Memulai

1. **Siapkan RcloneView** — `rclone rcd` di container LXC dengan RcloneView terhubung dari desktop Anda, VM desktop Linux, atau SFTP dari workstation Anda.
2. **Tambahkan akun cloud** untuk tujuan pencadangan.
3. **Buat job sinkronisasi** yang mengarah ke penyimpanan pencadangan Anda.
4. **Jadwalkan setelah pencadangan lokal** selesai.
5. **Verifikasi secara berkala** dengan Folder Comparison.

Pencadangan lokal menyelamatkan Anda dari kesalahan. Pencadangan cloud menyelamatkan Anda dari bencana.

---

**Panduan Terkait:**

- [Menjalankan Rclone di Docker, Dikonfigurasi dengan RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Lindungi dari Ransomware](https://rcloneview.com/support/blog/protect-cloud-storage-ransomware-backup-rcloneview)
- [Enkripsi Pencadangan Cloud](https://rcloneview.com/support/blog/encrypt-cloud-backups-crypt-remote-guide-rcloneview)

<CloudSupportGrid />
