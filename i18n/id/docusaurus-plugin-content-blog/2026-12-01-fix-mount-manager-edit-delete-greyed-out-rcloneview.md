---
slug: fix-mount-manager-edit-delete-greyed-out-rcloneview
title: "Mengatasi Edit dan Delete Tidak Aktif di Mount Manager — Ubah Pengaturan Mount di RcloneView"
authors:
  - steve
description: "Edit atau Delete tidak aktif di Mount Manager RcloneView? Pelajari mengapa drive yang di-mount terkunci, cara unmount dengan aman, dan cara mengubah pengaturan cache serta drive."
keywords:
  - RcloneView Mount Manager
  - edit mount tidak aktif
  - tidak bisa menghapus mount RcloneView
  - ubah pengaturan mount
  - unmount drive cloud
  - pengaturan mount rclone GUI
  - ubah mode cache VFS
  - pemecahan masalah drive cloud
  - tombol Open mount nonaktif
tags:
  - RcloneView
  - troubleshooting
  - tips
  - mount
  - vfs
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mengatasi Edit dan Delete Tidak Aktif di Mount Manager — Ubah Pengaturan Mount di RcloneView

> Jika tombol Edit atau Delete tidak merespons di Mount Manager, mount masih aktif — unmount terlebih dahulu, ubah pengaturannya, lalu mount kembali.

Anda membuka Mount Manager untuk mengganti mode cache drive cloud atau memberinya huruf drive lain, tetapi tombol **Edit** dan **Delete** dinonaktifkan. Tidak ada yang rusak: RcloneView mengunci konfigurasi mount selama mount tersebut aktif. Panduan ini menjelaskan aturannya, cara aman menerapkan perubahan, dan kasus terkait ketika **Open** tidak aktif. Berbeda dengan alat yang hanya bisa mount, RcloneView juga melakukan sinkronisasi dan membandingkan folder — dengan lisensi FREE.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Mengapa Tombol Dinonaktifkan

Mount Manager menampilkan tindakan yang berbeda bergantung pada status setiap mount. Entri **Mounted** menyediakan **Unmount** dan **Open** (buka di file explorer). Entri **Unmounted** menyediakan **Mount**, **Edit**, dan **Delete**. Jadi Edit dan Delete dinonaktifkan selama drive di-mount, dan Open dinonaktifkan selama drive di-unmount.

Penguncian ini mencegah target, mode cache, atau path remote dari drive yang sedang berjalan diubah ketika ada file yang terbuka. Bayangkan seorang editor video yang membuka proyek dari drive `S:` yang di-mount: mengubah pengaturan cache di tengah sesi dapat membuat file yang setengah tertulis berada dalam keadaan tidak konsisten.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mount Manager in RcloneView showing mounted and unmounted drives" class="img-large img-center" />

## Unmount dengan Aman, Lalu Edit

1. Tutup file dan aplikasi yang menggunakan drive yang di-mount, dan biarkan unggahan yang tertunda selesai. Dengan mode cache default **writes**, file yang baru disimpan mungkin masih diunggah di latar belakang, jadi beri waktu agar selesai sebelum unmount.
2. Di Mount Manager, pilih drive lalu klik **Unmount**. Anda juga dapat mengalihkannya dari menu Mount pada ikon system tray.
3. Entri kini ditampilkan sebagai Unmounted, dan **Edit** serta **Delete** menjadi tersedia.
4. Klik **Edit**, ubah yang diperlukan, lalu klik **Save and mount** untuk memasang kembali drive dengan pengaturan baru.

Jika Unmount gagal karena masih ada file yang terbuka, tutup aplikasi yang menahannya (terminal yang berada di folder yang di-mount juga termasuk) lalu coba lagi.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a cloud folder from the Remote Explorer in RcloneView" class="img-large img-center" />

## Pengaturan yang Layak Ditinjau Sekalian

Dialog edit adalah saat yang tepat untuk meninjau opsi yang paling sering menyebabkan keluhan mount:

- **Cache mode** — off, minimal, writes (default), atau full. Aplikasi yang memerlukan akses acak ke file besar sering bekerja lebih baik dengan full.
- **Maximum cache size** — kosong secara default (default rclone, tanpa batas). Tetapkan ukuran seperti `10G` jika cache memenuhi disk lokal Anda.
- **Folder listing cache time** — mengatur berapa lama daftar folder dianggap valid; turunkan jika file cloud baru muncul terlambat.
- **Read only** — berguna untuk drive arsip yang tidak boleh diubah.
- **Mount location** — huruf drive di Windows, atau path kustom di macOS dan Linux.
- **Auto mount** — memasang ulang drive saat startup (lisensi PLUS).

<img src="/support/images/en/blog/new-remote.png" alt="Reviewing remote and mount configuration in RcloneView" class="img-large img-center" />

## Kapan Delete Menjadi Pilihan yang Tepat

Menghapus entri mount hanya menghapus konfigurasi mount — bukan remote dan bukan file cloud Anda. Jika Anda tidak lagi memerlukan sebuah drive, unmount lalu hapus entrinya agar Mount Manager tetap rapi. Anda dapat membuatnya kembali dari Remote Explorer kapan saja.

## Memulai

1. **Unduh RcloneView** dari [rcloneview.com](https://rcloneview.com/src/download.html).
2. Buka **Mount Manager** dari tab Remote dan periksa status drive yang ingin diubah.
3. Tutup file yang terbuka, lalu **Unmount** drive untuk membuka kunci Edit dan Delete.
4. Edit pengaturan dan klik **Save and mount** untuk menerapkannya.

Setelah memahami aturan mounted/unmounted, mengubah pengaturan drive cloud menjadi tugas rutin, bukan tebak-tebakan.

---

**Panduan Terkait:**

- [Mengatasi Konflik Huruf Drive Mount — Pemecahan Masalah Penyimpanan Cloud Windows dengan RcloneView](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Mount Read-Only — Lindungi File Cloud dari Perubahan Tidak Sengaja di RcloneView](https://rcloneview.com/support/blog/read-only-mount-protect-cloud-files-rcloneview)
- [Auto Mount saat Startup — Drive Cloud yang Selalu Siap di RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
