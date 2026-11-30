---
slug: fix-linux-system-tray-icon-missing-rcloneview
title: "Mengatasi Ikon System Tray yang Hilang di Linux — Pulihkan Akses Latar Belakang di RcloneView"
authors:
  - alex
description: "Ikon tray RcloneView tidak muncul di Linux? Periksa pustaka AppIndicator, dukungan tray pada desktop Anda, dan pengaturan Start minimized untuk mengembalikan tray dan mount."
keywords:
  - ikon tray rcloneview hilang linux
  - ikon system tray linux tidak muncul
  - libayatana-appindicator3
  - libappindicator3 linux
  - rcloneview start minimized linux
  - rclone gui system tray linux
  - perbaikan ikon tray appindicator
  - pemecahan masalah rcloneview linux
  - sinkronisasi cloud latar belakang linux
tags:
  - RcloneView
  - troubleshooting
  - tips
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mengatasi Ikon System Tray yang Hilang di Linux — Pulihkan Akses Latar Belakang di RcloneView

> Saat ikon tray RcloneView tidak muncul di Linux, penyebabnya hampir selalu pustaka indikator yang belum terpasang, desktop tanpa dukungan tray, atau kombinasi pengaturan yang menyembunyikan jendela.

Ikon system tray RcloneView punya banyak fungsi. Dari ikon ini Anda dapat memeriksa drive yang di-mount, mengaktifkan atau menonaktifkan mount, memulai mount baru, dan membuka kembali jendela utama sementara tugas tetap berjalan di latar belakang. Di Linux, ikon tray bergantung pada tumpukan AppIndicator dan D-Bus, bukan pada satu API universal, sehingga instalasi baru pada desktop minimal terkadang tidak menampilkan ikon sama sekali. Perbaikan di bawah ini hanya butuh beberapa menit dan tidak menyentuh remote maupun tugas Anda.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Pasang Pustaka AppIndicator yang Dibutuhkan RcloneView

RcloneView adalah aplikasi desktop Flutter. Di Linux, aplikasi ini membutuhkan GTK+ 3.0, server tampilan X11 atau Wayland yang sedang berjalan, dan pustaka indikator untuk tray: **libayatana-appindicator3-1** atau **libappindicator3-1**. Tanpa salah satunya, jendela utama masih bisa terbuka, tetapi ikon tray tidak punya tempat untuk mendaftar.

Pasang salah satu paket tersebut dengan manajer paket distribusi Anda, lalu tutup RcloneView sepenuhnya dan jalankan lagi. Paket .deb dan .rpm dari [rcloneview.com](https://rcloneview.com/src/download.html) dipasang langsung, bukan melalui repositori paket, sehingga sebuah dependensi bisa saja tidak ada di sistem yang dirampingkan meskipun aplikasinya sendiri terpasang dengan baik. Basis pengujian RcloneView adalah Ubuntu 22.04 LTS. Pada distribusi lain, periksa nama paket indikator di repositori distribusi Anda.

<img src="/support/images/en/blog/new-remote.png" alt="Jendela utama RcloneView yang berjalan di desktop Linux" class="img-large img-center" />

## Pastikan Desktop Anda Benar-benar Menampilkan Ikon Tray

Beberapa lingkungan desktop dan pengelola jendela tidak menampilkan ikon AppIndicator secara bawaan dan perlu mengaktifkan ekstensi tray, applet panel, atau modul bilah status terlebih dahulu. Jika ikon tray aplikasi lain juga hilang, masalahnya ada pada sesi desktop, bukan RcloneView. Aktifkan dukungan indikator atau status-notifier di lingkungan Anda, keluar lalu masuk kembali, kemudian jalankan ulang RcloneView.

Tes cepat: jika jendela utama terbuka dan Anda dapat menggunakan mount dari **Mount Manager**, aplikasinya sendiri sehat dan hanya tray yang hilang.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mengelola mount dari Mount Manager saat ikon tray tidak tersedia" class="img-large img-center" />

## Waspadai Jebakan "Start minimized"

Di Settings > General, **Start minimized** menjalankan RcloneView langsung ke tray, dan **Launch at login** memulainya secara otomatis saat login. Jika ikon tray tidak dapat muncul, kedua pengaturan ini bersama-sama membuat aplikasi tampak tidak pernah berjalan, karena aplikasi berjalan tanpa jendela dan tanpa ikon. Jalankan RcloneView dari menu aplikasi. Jika tetap tidak ada jendela yang muncul, matikan **Start minimized** sampai tray berfungsi. Demikian pula, selama tray belum ada, aktifkan **Quit on close** agar tombol tutup benar-benar keluar dari aplikasi alih-alih menyembunyikannya di tempat yang tidak bisa Anda jangkau.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Memeriksa Job History untuk memastikan tugas latar belakang berjalan di RcloneView" class="img-large img-center" />

## Pastikan Tugas Latar Belakang Tetap Berjalan

Tugas tetap berjalan baik ikon tray muncul maupun tidak. Buka **Job History** untuk memastikan eksekusi terbaru selesai dengan status Completed. Jika Anda memerlukan log untuk permintaan dukungan, aktifkan logging rclone di Settings > Embedded Rclone dan atur level log ke DEBUG.

## Memulai

1. **Unduh RcloneView** dari [rcloneview.com](https://rcloneview.com/src/download.html).
2. Pasang libayatana-appindicator3-1 atau libappindicator3-1 dan pastikan sesi desktop GTK+ 3 sedang berjalan.
3. Aktifkan dukungan tray atau indikator pada desktop Anda, lalu jalankan ulang RcloneView.
4. Nyalakan kembali **Start minimized** hanya setelah ikon tray muncul.

RcloneView me-mount dan menyinkronkan 90+ penyedia dari satu jendela di Windows, macOS, dan Linux, dan tray membuat semua itu hanya berjarak satu klik.

---

**Panduan Terkait:**

- [System Tray dan Sinkronisasi Latar Belakang — Jaga Tugas Cloud Tetap Berjalan di RcloneView](https://rcloneview.com/support/blog/system-tray-background-sync-rcloneview)
- [RcloneView di Debian Linux — Sinkronisasi dan Pencadangan Penyimpanan Cloud](https://rcloneview.com/support/blog/rcloneview-debian-linux-cloud-sync)
- [Memasang dan Menggunakan RcloneView di Linux Mint untuk Sinkronisasi Cloud](https://rcloneview.com/support/blog/rcloneview-linux-mint-cloud-sync)

<CloudSupportGrid />
