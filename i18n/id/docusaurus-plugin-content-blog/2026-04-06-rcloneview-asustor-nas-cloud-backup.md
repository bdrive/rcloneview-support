---
slug: rcloneview-asustor-nas-cloud-backup
title: "Gunakan RcloneView dengan NAS ASUSTOR untuk Pencadangan Cloud Otomatis"
authors:
  - tayson
description: "Perangkat NAS ASUSTOR dapat menjalankan rclone di Docker. Hubungkan RcloneView di komputer Anda ke sana untuk menyiapkan pencadangan cloud terjadwal dan memantau transfer yang berjalan di NAS."
keywords:
  - rcloneview asustor nas
  - asustor nas cloud backup
  - asustor docker rclone
  - asustor cloud sync alternative
  - asustor nas rclone gui
  - asustor automated backup cloud
  - asustor mount cloud storage
  - asustor nas s3 backup
  - asustor cloud file manager
  - rcloneview nas setup
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-backup
  - guide
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Gunakan RcloneView dengan NAS ASUSTOR untuk Pencadangan Cloud Otomatis

> NAS ASUSTOR Anda berjalan 24/7 — biarkan NAS menangani pekerjaan berat pencadangan cloud. Jalankan rclone di NAS dan kelola dari RcloneView di komputer Anda, dengan pencadangan terjadwal dan pemantauan transfer real-time.

Perangkat NAS ASUSTOR dilengkapi prosesor Intel atau ARM, menjalankan OS ADM (ASUSTOR Data Master), dan mendukung Docker melalui aplikasi Portainer atau baris perintah. RcloneView sendiri adalah aplikasi desktop untuk Windows, macOS, dan Linux, bukan image Docker, sehingga tidak berjalan di NAS. Yang berjalan di NAS adalah rclone biasa: mulai daemon remote control rclone di sebuah container, hubungkan RcloneView ke sana, dan pencadangan Anda ke Backblaze B2, Google Drive, atau S3 berjalan di NAS sementara Anda mengelolanya dari GUI dua panel yang familier.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Mengapa Menjalankan Pencadangan Cloud di NAS Anda

Menjalankan pencadangan cloud langsung di NAS memiliki beberapa keunggulan dibandingkan menjalankannya di workstation:

- **Transfer berjalan di NAS** — setelah job dimulai, rclone di NAS membaca dan mengunggah data; komputer Anda mengirim perintah dan menampilkan progres.
- **Akses data NAS secepat LAN** — tidak perlu menarik file melalui jaringan ke PC sebelum mengunggah. NAS membaca langsung dari disknya sendiri.
- **Remote tersimpan di NAS** — remote cloud yang Anda tambahkan selama terhubung disimpan di konfigurasi rclone pada NAS.
- **Tidak membebani workstation** — alihkan biaya CPU dan bandwidth dari transfer besar ke NAS.

Satu hal tetap berada di komputer Anda: RcloneView itu sendiri. Ini adalah GUI tempat Anda mengelola job, dan RcloneView yang memulai job terjadwal, jadi biarkan tetap berjalan di komputer yang selalu menyala.

## Kompatibilitas NAS ASUSTOR

Menjalankan rclone di Docker memerlukan model ASUSTOR dengan:

- Prosesor berbasis **Intel** (x86_64): seri AS31, AS32, AS33, AS52, AS54, AS61, AS62, AS63, AS64, AS65, AS67, Lockerstor, Lockerstor Pro, dan Flashstor.
- Prosesor berbasis **ARM**: seri Drivestor dan Drivestor Pro (varian ARM AS11, AS33) — verifikasi dukungan Docker untuk model spesifik Anda.
- **ADM 4.0 atau lebih baru** dengan Docker (Portainer) terinstal dari App Central.
- **Minimal 2 GB RAM** direkomendasikan (4 GB+ untuk transfer besar secara bersamaan).
- **Komputer Windows, macOS, atau Linux** yang menjalankan RcloneView untuk mengelola NAS.

## Menjalankan rclone di ASUSTOR melalui Docker

RcloneView adalah aplikasi desktop untuk Windows, macOS, dan Linux. Aplikasi ini tidak didistribusikan sebagai image Docker, jadi container yang Anda jalankan di NAS adalah rclone biasa, dan RcloneView di komputer Anda terhubung ke sana.

### Langkah 1 — Instal Docker dari App Central

1. Buka **App Central** di antarmuka web ADM Anda.
2. Cari **Portainer** (atau Docker-CE jika tersedia).
3. Instal dan jalankan aplikasi Portainer.

### Langkah 2 — Deploy container rclone

Buat container baru di Portainer, atau gunakan SSH untuk men-deploy dari baris perintah dengan image resmi rclone `rclone/rclone`, yang dijalankan dalam mode remote control:

```bash
docker run -d \
  --name rclone-rcd \
  -p 5572:5572 \
  -v /volume1/Docker/rclone/config:/config/rclone \
  -v /volume1:/data/volume1 \
  --restart unless-stopped \
  rclone/rclone:latest \
  rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572
```

Pemetaan volume utama:

- `/volume1/Docker/rclone/config` — menyimpan konfigurasi remote rclone Anda secara permanen.
- `/volume1` — mengekspos volume NAS utama Anda ke rclone di `/data/volume1` untuk operasi pencadangan.

Gunakan kata sandi yang kuat dan pastikan port 5572 hanya dapat dijangkau dari jaringan lokal Anda.

### Langkah 3 — Hubungkan RcloneView ke NAS

Di komputer Anda, buka RcloneView dan masuk ke **Settings > Rclone Connections > New Connection**. Masukkan nama tampilan, `http://your-nas-ip:5572` sebagai alamat remote, serta nama pengguna dan kata sandi dari perintah di atas. Tekan **Test Connection**, simpan, lalu hubungkan.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView new remote setup while connected to an ASUSTOR NAS" class="img-large img-center" />

## Menghubungkan Remote Cloud

Saat RcloneView terhubung ke NAS, tambahkan penyedia penyimpanan cloud Anda:

### Pengaturan umum untuk pencadangan NAS

- **Backblaze B2** — hemat biaya untuk pencadangan NAS berskala besar dengan harga $6/TB/bulan.
- **Wasabi** — penyimpanan kompatibel S3 dengan tarif flat tanpa biaya egress.
- **Google Drive** — sinkronkan folder penting antara NAS dan Drive.
- **Amazon S3** — daya tahan setara enterprise dengan kelas penyimpanan yang fleksibel.
- **SFTP** — cadangkan ke server remote atau NAS kedua.

Setiap remote disimpan di konfigurasi rclone pada NAS. Layanan yang kompatibel dengan S3 hanya memerlukan kunci API. Untuk penyedia OAuth seperti Google Drive dan OneDrive, NAS tidak memiliki browser untuk langkah login, jadi ikuti [Menambahkan Google Drive ke Rclone Eksternal Tanpa Browser](https://rcloneview.com/support/howto/remote-storage-connection-settings/ec2-google-drive-connection) dan tambahkan token sebagai gantinya.

## Menjadwalkan Pencadangan Otomatis

Menjalankan rclone di NAS berarti pencadangan itu sendiri berjalan di sana, dekat dengan data. Berikut cara menyiapkannya:

### Membuat tugas pencadangan

1. Buka explorer dua panel di RcloneView.
2. Atur panel kiri ke folder NAS sebagaimana terlihat oleh container rclone (misalnya, `/data/volume1/Photos`).
3. Atur panel kanan ke remote cloud Anda (misalnya, `backblaze-b2:nas-backup/photos/`).
4. Pilih **Sync** untuk mencerminkan folder NAS ke cloud, atau **Copy** untuk menambahkan file baru tanpa menghapus data yang telah dihapus.
5. Simpan operasi sebagai tugas bernama.

<img src="/support/images/en/howto/rcloneview-basic/job-run-click.png" alt="Run a backup job on ASUSTOR NAS with RcloneView" class="img-large img-center" />

### Menjadwalkan tugas

Atur job agar berjalan otomatis (Penjadwalan Job adalah fitur PLUS, dan RcloneView memulai job terjadwal sendiri, jadi biarkan tetap berjalan — misalnya di system tray):

- **Setiap hari pukul 02:00** — lakukan pencadangan pada jam penggunaan rendah untuk menghindari dampak pada performa NAS.
- **Sinkronisasi penuh mingguan** — sinkronisasi menyeluruh pada akhir pekan saat permintaan bandwidth paling rendah.
- **Sesuai permintaan** — picu pencadangan secara manual sebelum melakukan perubahan besar.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule automated cloud backups on ASUSTOR NAS" class="img-large img-center" />

## Me-mount Penyimpanan Cloud

Mount bekerja di komputer tempat RcloneView berjalan: dengan rclone bawaan, Mount Manager me-mount remote sebagai drive atau folder lokal di komputer tersebut. Ini berguna untuk:

- **Mengakses file arsip** tanpa mengunduhnya secara manual.
- **Streaming media** dari penyimpanan cloud dengan jenis mount Media streaming.
- **Membuka file cloud** langsung di aplikasi desktop Anda.

Panduan ini tidak membahas cara me-mount penyimpanan cloud ke sistem file NAS untuk aplikasi NAS.

## Memantau Transfer

Saat tugas pencadangan berjalan, pemantauan transfer RcloneView menampilkan progres secara real-time:

- File yang sedang ditransfer
- Kecepatan transfer dan estimasi waktu selesai (ETA)
- Kesalahan dan percobaan ulang
- Jumlah file yang telah selesai

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitor NAS cloud backup progress in RcloneView" class="img-large img-center" />

Periksa riwayat tugas untuk memastikan pencadangan terjadwal berhasil diselesaikan. Jika tugas gagal (pemadaman jaringan, kredensial kedaluwarsa), RcloneView mencatat kesalahan tersebut untuk keperluan troubleshooting.

## Praktik Terbaik untuk Pencadangan NAS ASUSTOR

- **Mulai dengan data terpenting Anda** — foto, dokumen, dan basis data terlebih dahulu. Pustaka media dapat menyusul.
- **Gunakan batas bandwidth** selama jam kerja untuk menghindari kejenuhan koneksi internet Anda: atur `--bwlimit 10M` di opsi tugas.
- **Aktifkan versioning** pada penyimpanan cloud Anda untuk melindungi dari ransomware atau penimpaan file yang tidak disengaja.
- **Cadangkan konfigurasi rclone Anda** — folder `/volume1/Docker/rclone/config` di NAS berisi kredensial cloud Anda. Salin ke lokasi kedua.
- **Pantau kesehatan disk** — pencadangan cloud tidak akan membantu jika disk NAS gagal sebelum pencadangan berjalan. Gunakan peringatan Storage Manager pada ADM.

## Memulai

1. **Instal Portainer** dari ASUSTOR App Central.
2. **Deploy container rclone** (`rclone/rclone` yang menjalankan `rclone rcd`) dengan pemetaan volume di atas.
3. **Hubungkan RcloneView** di komputer Anda melalui Settings > Rclone Connections.
4. **Tambahkan remote cloud Anda** — Backblaze B2, S3, Google Drive, atau penyedia lain yang didukung.
5. **Buat dan jadwalkan job pencadangan** untuk share NAS terpenting Anda.
6. **Periksa riwayat job setiap minggu** untuk memastikan semuanya berjalan lancar.

NAS ASUSTOR Anda sudah melindungi data secara lokal dengan RAID. Menjalankan rclone di NAS dengan RcloneView sebagai panel kontrol menambahkan perlindungan offsite yang sesungguhnya, dengan transfer berjalan di NAS itu sendiri.

---

**Panduan Terkait:**

- [Jembatan Cloud-ke-NAS: Cadangkan ke Synology](https://rcloneview.com/support/blog/cloud-to-synology-nas-with-rcloneview)
- [Gunakan RcloneView dengan TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup)
- [Otomatiskan Pencadangan Cloud Harian](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)

<CloudSupportGrid />
