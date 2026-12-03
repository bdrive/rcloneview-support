---
slug: need-admin-approval-onedrive-business-rclone-fix-rcloneview
title: "\"Need admin approval\" saat menghubungkan OneDrive for Business — Atasi dengan Persetujuan Admin atau Aplikasi Sendiri"
authors:
  - morgan
description: "Atasi \"Need admin approval\" saat menghubungkan OneDrive for Business ke rclone atau RcloneView: persetujuan admin tenant, atau pendaftaran aplikasi Entra milik sendiri."
keywords:
  - '"Need admin approval" saat menghubungkan OneDrive for Business'
  - rclone OneDrive Need admin approval
  - OneDrive for Business rclone persetujuan admin
  - Microsoft Entra berikan persetujuan admin rclone
  - rclone OneDrive client ID sendiri tenant
  - rclone onedrive auth_url token_url ID tenant
  - OneDrive Business pendaftaran aplikasi single tenant
  - alur kerja persetujuan admin Approval required
  - RcloneView OneDrive for Business
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - enterprise
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Need admin approval" saat menghubungkan OneDrive for Business — Atasi dengan Persetujuan Admin atau Aplikasi Sendiri

:::tip[Jawaban singkat]

- Pesan ini berasal dari tenant Microsoft 365 Anda, bukan dari rclone: pengguna tidak boleh memberi persetujuan sendiri untuk aplikasi tersebut. Admin tenant harus memberi persetujuan untuk aplikasi itu, atau mendaftarkan aplikasi milik organisasi dan memberikan ID-nya kepada Anda.
- Jalur A adalah satu tindakan admin ditambah satu kali coba ulang. Jalur B adalah pendaftaran aplikasi singkat di Microsoft Entra, lalu empat kolom di **Show advanced options** RcloneView, tanpa terminal.
- Menambahkan remote, menjelajah, dan job Copy atau Sync manual itu gratis. Menjadwalkan pencadangan setelahnya adalah Penjadwalan Job (PLUS).

:::

Anda adalah admin TI, atau orang yang harus meminta kepada admin. Rekan kerja menambahkan remote OneDrive for Business, browser membuka halaman masuk Microsoft, dan alih-alih layar persetujuan, muncul "Need admin approval". Aplikasi lain di akun yang sama tetap berjalan, jadi seolah-olah rclone rusak. Tidak: kebijakan persetujuan tenant sedang menjalankan tugasnya, dan perbaikannya ada di pusat admin Microsoft Entra.

<!-- truncate -->

## Arti "Need admin approval"

Saat Anda mengklik **Add Remote** untuk remote OneDrive, rclone membuka halaman masuk OAuth Microsoft dan meminta izin Microsoft Graph yang didelegasikan. Menurut [dokumentasi OneDrive](https://rclone.org/onedrive/) rclone, permintaan bawaannya adalah `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access`. Tanpa `client_id`, rclone memakai client ID yang digunakan bersama oleh semua pengguna rclone.

Per Desember 2026, [ikhtisar persetujuan](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) Microsoft menjelaskan pengaturan tenant yang hanya mengizinkan pengguna menyetujui aplikasi dari penerbit terverifikasi atau aplikasi yang terdaftar di tenant, dan hanya untuk izin yang diklasifikasikan admin sebagai berdampak rendah, atau sama sekali tidak. Jika aplikasi atau izinnya berada di luar kebijakan itu, pengguna melihat "Need admin approval". Jika alur kerja persetujuan admin aktif, halaman justru menampilkan "Approval required" dengan tombol **Request approval**.

Seorang pengguna di forum rclone [melaporkan](https://forum.rclone.org/t/need-admin-approval-when-setting-up-onedrive-business/53092) bahwa admin universitasnya mengatakan ada perubahan dari sisi Microsoft yang membuat penyiapan baru memerlukan persetujuan, sementara remote yang disetujui sebelumnya tetap berfungsi. Ini sesuai dengan yang dilihat banyak admin: remote lama baik-baik saja, remote baru gagal.

RcloneView tidak dapat melewati kebijakan tenant, dan tidak menyertakan pendaftaran aplikasi Microsoft sendiri. Perbaikannya selalu merupakan keputusan admin.

## Penyebab dan perbaikan

| Penyebab | Cara memeriksa | Perbaikan |
|---|---|---|
| Persetujuan pengguna dimatikan untuk tenant | Admin: **Entra ID** > **Enterprise apps** > **Consent and permissions** menunjukkan bahwa pengguna tidak dapat memberi persetujuan | Jalur A: admin memberi persetujuan untuk seluruh tenant, atau Jalur B |
| Pengguna hanya boleh menyetujui penerbit terverifikasi atau aplikasi yang terdaftar di tenant | Halaman yang sama menampilkan opsi "verified publishers, for selected permissions" | Jalur B: aplikasi yang terdaftar di tenant Anda sendiri |
| Izin yang diminta tidak diklasifikasikan berdampak rendah | Kebijakan mengizinkan persetujuan pengguna, tetapi hanya untuk izin tertentu | Jalur A (admin menyetujui izin tersebut) atau Jalur B dengan persetujuan admin yang sudah diberikan |
| Aplikasi Anda sendiri tidak memiliki `Sites.Read.All` | **API permissions** aplikasi tidak mencantumkannya | Tambahkan, atau setel `disable_site_permission` milik rclone ke `true` di **Show advanced options** ([dokumentasi rclone](https://rclone.org/onedrive/)) |

## Perbaiki langkah demi langkah

### Langkah 1 — Ulangi error dan catat isi halaman

1. Di RcloneView, buka tab **Remote** dan klik **+ New Remote**, lalu pilih **Microsoft OneDrive**.
2. Masukkan **Remote name**, misalnya `Work OneDrive`.
3. Klik **Add Remote**. Browser Anda membuka halaman masuk Microsoft.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formulir Add Microsoft OneDrive dengan nama remote Work OneDrive, Show advanced options, serta tombol Cancel dan Add Remote" class="img-large img-center" />

4. Masuk dengan akun kerja. Sekarang Anda melihat "Need admin approval" atau, jika tenant Anda menjalankan alur kerja persetujuan admin, "Approval required". Pada kasus kedua, ketik alasan dan klik **Request approval**; peninjau akan menerima email.

Kirim tangkapan layar halaman itu kepada admin. Mereka memerlukan nama aplikasi yang ditampilkan.

### Langkah 2 — Jalur A: admin memberi persetujuan untuk seluruh tenant

Langkah-langkah ini mengikuti panduan Microsoft [Memberikan persetujuan admin](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) per Desember 2026. Admin memerlukan setidaknya peran Cloud Application Administrator.

1. Masuk ke pusat admin Microsoft Entra.
2. Buka **Entra ID** > **Enterprise apps** > **All applications** dan cari nama aplikasi dari Langkah 1. Aplikasi hanya tercantum jika sudah disediakan di tenant, misalnya setelah ada pengguna yang menyetujuinya.
3. Buka aplikasi, pilih **Permissions** di bawah **Security**, tinjau daftarnya, lalu klik **Grant admin consent**.
4. Jika permintaan masuk melalui alur kerja, admin dapat menyetujuinya dari daftar permintaan tertunda ([meninjau permintaan persetujuan admin](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)).

Banyak organisasi tidak mau menyetujui aplikasi yang client ID-nya dipakai bersama oleh semua pengguna rclone. Jika organisasi Anda menolak, gunakan Jalur B.

### Langkah 3 — Jalur B: daftarkan aplikasi milik organisasi Anda

Admin membuat aplikasi di tenant Anda sendiri, mengikuti langkah [Creating Client ID for OneDrive Business](https://rclone.org/onedrive/) dari rclone:

1. Di portal Azure, buka **App registration** dan buat aplikasi. Untuk jenis akun, pilih **Accounts in this organizational directory only** (Single tenant).
2. Di **Redirect URI**, pilih **Web** dan ketik `http://localhost:53682/`. Klik **Register** dan salin **Application (client) ID**.
3. Di **Certificates & secrets**, klik **New client secret**, atur masa berlaku, dan segera salin **Value** rahasia tersebut. Anda tidak dapat melihatnya lagi nanti.
4. Di **API permissions**, klik **Add a permission** > **Microsoft Graph** > izin yang didelegasikan, lalu tambahkan `Files.Read`, `Files.ReadWrite`, `Files.Read.All`, `Files.ReadWrite.All`, `offline_access`, `User.Read`, dan `Sites.Read.All`.
5. Masih di **API permissions**, klik **Grant admin consent** agar pengguna tidak ditanya lagi.
6. Catat ID tenant Anda (ID direktori organisasi Anda).

Sekarang Anda seharusnya memiliki empat hal: client ID, client secret, ID tenant, dan persetujuan yang sudah diberikan pada aplikasi.

### Langkah 4 — Jalur B: masukkan aplikasi di RcloneView

1. Untuk remote baru: tab **Remote** > **+ New Remote** > **Microsoft OneDrive**, masukkan **Remote name**, lalu klik **Show advanced options**. Untuk remote yang sudah ada: tab **Remote** > **Remote Manager**, klik **Edit** pada kartunya, lalu **Show advanced options** (lihat [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)).
2. Isi kolom-kolomnya:

```
client_id     = <Application (client) ID>
client_secret = <client secret Value>
auth_url      = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize
token_url     = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token
```

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="Add Microsoft OneDrive dengan opsi lanjutan ditampilkan: kolom client_id, client_secret, token, auth_url, token_url, client_credentials, dan region" class="img-large img-center" />

3. Klik **Add Remote** (untuk remote yang sudah ada, simpan dialog **Edit Remote**) dan masuk dengan akun kerja di browser.

Sekarang Anda seharusnya melihat layar persetujuan aplikasi Anda sendiri, atau tidak ada permintaan sama sekali jika admin sudah memberi persetujuan di Langkah 3, dan remote baru terbuka di panel Explorer.

Formulir ini sama dengan yang diisi `rclone config`, sehingga menulis `rclone.conf` yang sama. Bedanya, Anda memasukkan nilai ke kolom berlabel alih-alih menjawab pertanyaan secara berurutan.

## Pastikan sudah teratasi

1. Di panel Explorer, buka remote OneDrive dan jelajahi beberapa folder. Bilah jalur (breadcrumb) menampilkan ruang kosong drive.
2. Jalankan uji kecil: di tab **Home**, klik **Copy**, pilih folder lokal sebagai sumber dan folder uji di OneDrive sebagai tujuan, lalu klik **Dry run**. Pratinjau mencantumkan apa yang akan ditransfer. Klik **Run** untuk menyalin sungguhan.
3. Perhatikan tab **Transferring** di bagian bawah jendela. Setelah penyalinan selesai, tab itu menampilkan waktu **Completed at**.

<RvCta title="Selesaikan persetujuan sekali, lalu otomatiskan" subtitle="RcloneView mengubah ID tenant, client ID, dan secret menjadi empat kolom formulir dan menjalankan job pencadangan OneDrive Anda dari jendela yang sama." bullets={["Kolom lanjutan untuk client_id, auth_url, token_url", "Pratinjau Dry run sebelum setiap penyalinan", "Jalan setiap malam dengan Penjadwalan Job (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah terulang

- **Pantau masa berlaku client secret.** Saat secret kedaluwarsa, proses masuk gagal lagi. Catat tanggalnya di kalender tim dan perbarui di **Edit** > **Show advanced options**.
- **Pratinjau sebelum mencerminkan.** Dry run gratis; gunakan setiap kali Anda mengubah sumber atau tujuan job.
- **Jadwalkan pencadangan.** Penjadwalan Job (PLUS — termasuk dalam uji coba gratis 14 hari) menjalankan job setiap hari dari langkah **Scheduling** di dialog job. Lihat [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Dapatkan pemberitahuan saat gagal.** Notifikasi Email melalui server SMTP Anda sendiri gratis. RcloneView Email Relay (PLUS) mengirimkannya tanpa penyiapan SMTP.

## FAQ

**Bisakah saya melewati permintaan ini tanpa admin?** Tidak dengan proses masuk biasa. Tenant yang menentukan siapa yang boleh memberi persetujuan, dan RcloneView tidak dapat mengubahnya.

**Mengapa aplikasi lain di akun saya tetap berfungsi?** Aplikasi itu sudah disetujui sebelumnya, oleh Anda atau admin, atau meminta izin yang lebih sedikit. Persetujuan berlaku per aplikasi.

**Bisakah admin mencadangkan OneDrive setiap pengguna tanpa setiap orang masuk?** rclone mendukung alur OAuth client credentials dengan izin aplikasi Graph: setel `client_credentials` ke `true` dan masukkan `tenant` di opsi lanjutan, lalu berikan `drive_id` tiap pengguna. Dokumentasi rclone menjelaskan penyiapannya dan memperingatkan bahwa siapa pun yang memiliki client ID dan secret dapat mengakses file-file tersebut.

## Masih bermasalah?

Kumpulkan log: **Settings** > **Embedded Rclone** > aktifkan **Enable rclone Logging**, setel **Log level** ke `DEBUG`, mulai ulang rclone bawaan, tambahkan remote lagi, lalu gunakan **Open log folder** untuk menemukan filenya. Unggah ke [forum RcloneView](https://forum.rcloneview.com) setelah menghapus rahasia.

## Apa yang gratis dan apa yang memerlukan PLUS

- New Remote, Edit Remote, dan opsi lanjutan: Gratis.
- Job Copy dan Sync yang dijalankan manual, serta Dry run: Gratis.
- Notifikasi Email dengan SMTP sendiri: Gratis.
- Penjadwalan Job: PLUS.
- RcloneView Email Relay: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah remote terhubung, siapkan pencadangannya: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) memandu dialog job langkah demi langkah.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: OneDrive](https://rclone.org/onedrive/) · [Microsoft: Ikhtisar persetujuan pengguna dan admin](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Microsoft: Memberikan persetujuan admin untuk seluruh tenant](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) · [Microsoft: Mengonfigurasi alur kerja persetujuan admin](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)

---

**Panduan Terkait:**

- [Login Otomatis (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Menambahkan dan Mengelola Penyimpanan Remote di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [SharePoint untuk Pengguna Bisnis Microsoft 365](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-sharepoint-for-business)
- [Kelola File OneDrive dan Sinkronisasi Cloud dengan RcloneView](https://rcloneview.com/support/blog/manage-onedrive-cloud-sync-backup-rcloneview)
- [Sinkronkan OneDrive ke AWS S3 — Pencadangan Cloud-ke-Cloud Perusahaan dengan RcloneView](https://rcloneview.com/support/blog/sync-onedrive-to-s3-enterprise-backup-rcloneview)
- [Perbaiki Error Sinkronisasi Folder Bersama OneDrive — Atasi dengan RcloneView](https://rcloneview.com/support/blog/fix-onedrive-shared-folder-sync-errors-rcloneview)

<CloudSupportGrid />
