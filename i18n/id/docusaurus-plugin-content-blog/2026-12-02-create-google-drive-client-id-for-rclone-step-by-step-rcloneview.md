---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Buat client ID Google Drive sendiri untuk rclone — langkah demi langkah (2026)"
authors:
  - tayson
description: "Buat client ID Google Drive sendiri untuk rclone langkah demi langkah: pengaturan Google Cloud, pengguna uji, batas 7 hari pada status Testing, dan cara memasukkannya di RcloneView."
keywords:
  - buat client ID Google Drive sendiri untuk rclone
  - client ID Google Drive rclone
  - rclone client_id client_secret
  - client ID bersama rclone dihentikan
  - klien OAuth Google Drive aplikasi desktop
  - Google OAuth Testing 7 hari token kedaluwarsa
  - rclone access_denied pengguna uji
  - rclone redirect_uri_mismatch Google Drive
  - rclone Google Drive 403 userRateLimitExceeded
  - RcloneView client ID Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Buat client ID Google Drive sendiri untuk rclone — langkah demi langkah (2026)

:::tip[Jawaban singkat]

- Buat klien OAuth bertipe **Desktop app** di konsol Google Cloud, tempelkan `client_id` dan `client_secret`-nya ke remote Google Drive Anda, lalu masuk ke Google lagi.
- 8 langkah: 5 di konsol Google Cloud, 3 di RcloneView, tanpa terminal. Siapkan akun Google dan RcloneView 1.7 atau lebih baru.
- Bagian RcloneView (pemberitahuan client ID bersama, New Remote, Edit Remote) gratis. Job Scheduling (PLUS) membantu nanti untuk penyalinan yang melebihi batas unggah harian Google.

:::

Anda menjalankan rclone dari terminal, dan remote Google Drive Anda masih memiliki `client_id` kosong, sehingga memakai client ID bersama milik rclone. Banyak pengguna berbagi batas permintaannya, jadi daftar file bisa lambat atau gagal dengan galat 403, dan kini rclone meminta semua orang membuat milik sendiri. Berikut urutannya: konsol Google Cloud lebih dulu, lalu remote yang sama di RcloneView tanpa prompt `rclone config`.

<!-- truncate -->

## Sebelum Anda mulai

- Satu akun Google untuk proyek Google Cloud (tidak harus pemilik Drive) dan email setiap akun yang Drive-nya akan Anda sambungkan.
- RcloneView 1.7 atau lebih baru di Windows, macOS, atau Linux. Tidak ada pemberitahuan di Langkah 1? Perbarui dari [halaman unduhan](https://rcloneview.com/src/download.html).
- Remote di komputer lain: **Import remotes from a file…** di Remote Manager (PLUS — termasuk dalam uji coba gratis 14 hari; Remote Import & Export juga punya uji coba 7 hari tersendiri) membaca `rclone.conf` hasil salinan.

Mengapa sekarang: per Desember 2026, [dokumentasi](https://rclone.org/drive/#making-your-own-client-id) rclone menyatakan client ID bersama sedang dihentikan ("is being retired"); pada 26 November 2026 pembuat rclone [menulis](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) bahwa Google akan membatasinya dengan ketat mulai 1 April 2027 sebagai gantinya.

Lebih suka menonton? Video 3 menit ini mengikuti langkah yang sama.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

## Langkah 1 — Temukan remote yang memakai client ID bersama

1. Buka tab **Remote**, klik **Remote Manager**, lalu klik **Edit** pada kartu remote Google Drive.
2. Cari pemberitahuan bahwa remote tidak memiliki `client_id` dan memakai client ID bersama milik rclone, beserta tautan **How to create your own client ID**. **Add Google Drive** menampilkan pemberitahuan yang sama untuk remote baru.
3. Ulangi untuk setiap remote Google Drive. Di terminal, `rclone config show gdrive:` tanpa baris `client_id` berarti hal yang sama.

Sekarang Anda punya daftarnya. Satu client ID bisa melayani semua remote, tetapi setiap remote harus masuk lagi ([pengumuman rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Dialog Add Google Drive di RcloneView yang menampilkan pemberitahuan bahwa remote memakai client ID bersama milik rclone, tautan How to create your own client ID, dan nama remote Team Drive" class="img-large img-center" />

## Langkah 2 — Buat proyek dan aktifkan Google Drive API

Langkah 2–6 mengikuti panduan kami [Gunakan Client ID Google Drive Milik Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

1. Di [konsol Google Cloud](https://console.cloud.google.com/), buka pemilih proyek dan buat proyek: masukkan **Project name** seperti `rcloneview-client-id` lalu klik **Create**.
2. Dengan proyek itu terpilih, cari **Google Drive API**, buka, lalu klik **Enable**.

Sekarang Anda akan melihat API aktif untuk proyek tersebut.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Halaman detail produk Google Drive API dengan tombol Enable" class="img-large img-center" />

## Langkah 3 — Atur layar persetujuan OAuth

1. Buka **APIs & Services** › **Credentials** (bukan **Create credentials**). Klik **Configure consent screen**, lalu **Get started**.
2. Di **App Information**, masukkan **App name** seperti `rclone`, pilih **User support email**, lalu klik **Next**.
3. Di **Audience**, pilih **External** lalu klik **Next**. Akun Google Workspace yang hanya dipakai di dalam organisasinya bisa memilih **Internal** dan melewati Langkah 5.
4. Di **Contact Information**, masukkan email Anda lalu klik **Next**. Di **Finish**, centang **I agree to the Google API Services User Data Policy**, klik **Continue**, lalu **Create**.

Sekarang Anda akan melihat nama aplikasi Anda di kiri atas konsol.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Wizard konfigurasi proyek, langkah Audience dengan opsi Internal dan External, External terpilih" class="img-large img-center" />

## Langkah 4 — Tambahkan tiga scope Google Drive

1. Klik **Data Access**, lalu **Add or remove scopes**.
2. Di **Manually add scopes**, tempelkan tiga scope di bawah, klik **Add to table**, lalu **Update**.
3. Klik **Save** di bagian bawah **Data Access**. Tanpa itu, scope tidak tersimpan.

```
https://www.googleapis.com/auth/docs
https://www.googleapis.com/auth/drive
https://www.googleapis.com/auth/drive.metadata.readonly
```

Sekarang Anda akan melihatnya di **Your sensitive scopes** dan **Your restricted scopes**.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Panel Update selected scopes dengan tiga scope Google Drive yang ditempelkan di Manually add scopes" class="img-large img-center" />

## Langkah 5 — Tambahkan diri Anda sebagai pengguna uji dan pilih status publikasi

1. Klik **Audience**. Di **Test users**, klik **+ Add users**.
2. Masukkan email setiap akun yang Drive-nya akan Anda sambungkan, lalu klik **Save**.

Sekarang Anda akan melihat **Publishing status** **Testing** dan alamat Anda tercantum.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Halaman Audience dengan Publishing status Testing, tombol Publish app yang berwarna abu-abu, dan panel Add users dengan satu pengguna uji serta tombol Save" class="img-large img-center" />

Per Desember 2026, halaman [Manage App Audience](https://support.google.com/cloud/answer/15549945) milik Google menjelaskan kedua status seperti ini:

| | Testing | In production |
|---|---|---|
| Siapa yang bisa masuk | Hanya pengguna uji yang terdaftar (hingga 100) | Akun Google mana pun |
| Masa berlaku login | 7 hari sejak persetujuan, termasuk refresh token | Tanpa kedaluwarsa 7 hari |
| Peringatan saat login | Ya | Ya, sampai Google memverifikasi aplikasi |
| Yang dibutuhkan | Satu pengguna uji | **Publish app**, setelah halaman **Branding** lengkap |

**Publish app** tetap berwarna abu-abu sampai **Branding** memiliki halaman beranda aplikasi, tautan kebijakan privasi, dan domain yang diotorisasi. Mulailah dengan **Testing**, yang langsung berfungsi, dan publikasikan nanti jika login mingguan mengganggu.

## Langkah 6 — Buat klien Desktop app dan simpan secret-nya

1. Klik **Clients** dan buat klien. Di **Create OAuth client ID**, atur **Application type** ke **Desktop app**, biarkan **Name** default, lalu klik **Create**.
2. Di **OAuth client created**, salin **Client ID** dan **Client secret**, atau klik **Download JSON**. Lalu klik **OK**.

Sekarang kedua nilai itu sudah Anda simpan di luar browser.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="Dialog OAuth client created dengan Client ID, Client secret yang disamarkan, peringatan bahwa secret tidak bisa dilihat lagi, serta tombol Download JSON dan OK" class="img-large img-center" />

Salin sebelum Anda mengklik **OK**: per Desember 2026, halaman [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) milik Google menyatakan secret "will not be visible or accessible again". Jika hilang, tambahkan secret baru ke klien, atau buat klien baru. Halaman yang sama menyebutkan bahwa Google menghapus klien yang tidak dipakai selama enam bulan.

## Langkah 7 — Masukkan client ID di RcloneView

Untuk remote yang sudah ada ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)):

1. Klik **Edit** pada kartu remote di **Remote Manager**.
2. Klik **Show advanced options**.
3. Tempelkan nilainya ke **client_id** dan **client_secret**, lalu klik **Save**.

Untuk remote baru: **+ New Remote** › **Google Drive**, masukkan **Remote name**, klik **Show advanced options**, tempelkan kedua nilai, lalu klik **Add Remote**.

Sekarang Anda akan melihat pemberitahuan menghilang begitu **client_id** terisi.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Dialog Edit Google Drive dengan client_id dan client_secret terisi dan pemberitahuan client ID bersama sudah hilang" class="img-large img-center" />

## Langkah 8 — Masuk ke Google lagi

Token yang dibuat dengan client ID bersama tidak terbawa.

1. Setelah **Save** (atau **Add Remote**), browser Anda membuka halaman login Google.
2. Pilih akun pengguna uji dari Langkah 5.
3. Google memperingatkan bahwa aplikasi belum diverifikasi. Itu adalah aplikasi yang Anda buat di Langkah 3 ([Unverified apps](https://support.google.com/cloud/answer/7454865), per Desember 2026). Klik **Advanced**, lalu **Go to rclone (unsafe)** (**App name** Anda muncul di sana), dan izinkan akses.
4. Saat halaman sukses rclone muncul, tutup tab.

Sekarang Anda akan melihat remote berfungsi di RcloneView. Di terminal, `rclone config reconnect gdrive:` melakukan hal yang sama ([dokumentasi rclone](https://rclone.org/commands/rclone_config_reconnect/)). Masih gagal? Tambahkan remote Google Drive baru dengan nilai yang sama (Langkah 7) dan hapus yang lama. Jika halaman login gagal di satu browser, seorang pengguna forum [melaporkan](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279) berhasil di browser lain.

## Pastikan berhasil

1. Buka **Edit** pada remote lagi: pemberitahuannya sudah hilang.
2. Buka remote di panel Explorer: folder Drive Anda tampil.
3. rclone di terminal memakai file konfigurasi lain? **Where are my remotes saved?** di Remote Manager menampilkan path `rclone.conf` milik RcloneView. Dengan `--config` diarahkan ke path itu, `rclone config show gdrive:` menampilkan `client_id` Anda.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Dialog Edit Google Drive yang dibuka lagi setelah disimpan, tanpa pemberitahuan client ID bersama" class="img-large img-center" />

<RvCta title="Masukkan client ID Anda lewat formulir" subtitle="RcloneView menandai remote Google Drive yang masih memakai client ID bersama milik rclone dan menerima client_id serta client_secret Anda tanpa prompt rclone config." bullets={["Pemberitahuan pada remote tanpa client_id", "Disimpan dalam file rclone.conf standar", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

Penyalinan pertama yang besar bisa berhenti di batas unggah 750 GB per hari milik Google. Batas ini dihitung per pengguna, jadi client ID Anda sendiri tidak menaikkannya (halaman [batas penggunaan](https://developers.google.com/workspace/drive/api/guides/limits) Google menyebutkannya untuk pengguna Google Workspace, per Desember 2026). RcloneView menghentikan job dengan pesan "Google Drive daily upload limit reached", dan proses berikutnya melewati file yang sudah tersalin. Job Scheduling (PLUS) bisa menjalankannya ulang setiap hari: pilih **Every day** di jadwal **Simple**.

Untuk memutar media, mount remote dengan jenis **Media streaming** (mount gratis); jendelanya juga menandai remote yang masih memakai client ID bersama. **Auto mount** (PLUS) me-mount-nya kembali saat startup.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Jendela Mount RcloneView di Windows dengan jenis Media streaming terpilih untuk Google Drive /Music, lokasi mount M:, dan banner yang menyatakan remote memakai client ID bersama milik rclone" class="img-large img-center" />

*Windows, sebelum client ID diatur: mount mendapat huruf drive M:. Di macOS dan Linux, lokasi mount berupa folder, bukan huruf drive.*

## Saat gagal

Sumber: dokumentasi Google per Desember 2026, dan laporan forum yang ditautkan.

| Gejala | Penyebab | Solusi |
|---|---|---|
| `redirect_uri_mismatch` di browser | Klien bukan klien **Desktop app**, sehingga alamat pengalihan lokal rclone tidak diizinkan ([Google](https://developers.google.com/identity/protocols/oauth2/native-app)) | Buat klien **Desktop app** (Langkah 6) |
| `Error 403: access_denied`, "can only be accessed by developer-approved testers" ([laporan](https://forum.rclone.org/t/google-api-client-will-not-authorize/33664)) | Aplikasi dalam status **Testing**, akun bukan pengguna uji | Tambahkan akun di **Test users** (Langkah 5) |
| Berfungsi seminggu, sekarang `invalid_grant` | Login pada status **Testing** kedaluwarsa setelah 7 hari | Masuk lagi (`rclone config reconnect`, atau tambahkan ulang remote seperti di Langkah 8), atau publikasikan aplikasi (Langkah 5). Lihat [Atasi Galat Token OAuth Kedaluwarsa](https://rcloneview.com/support/blog/fix-oauth-token-expired-cloud-sync-rcloneview) |
| `admin_policy_enforced`, atau "app is not approved by Advanced Protection" ([laporan](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)) | Kebijakan admin Workspace, atau Advanced Protection, yang dapat memblokir sebagian besar aplikasi non-Google ([Google](https://support.google.com/cloud/answer/15549945)) | Minta admin mengizinkan aplikasi, atau gunakan akun lain |
| `403 User Rate Limit Exceeded`, atau "Google Drive daily upload limit reached" | Dua batas terpisah: permintaan per pengguna ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)), atau unggahan 750 GB/hari | Turunkan **Number of file transfers**; untuk unggahan, jalankan ulang setelah 24 jam. Lihat [Atasi Galat 403 Google Drive](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |

## Apa yang gratis dan apa yang butuh PLUS

- New Remote, Edit Remote, dan pemberitahuan client ID bersama: gratis.
- **Where are my remotes saved?**: gratis.
- Mount, termasuk **Media streaming**: gratis.
- Job Scheduling dan Auto mount: PLUS.
- Import remotes from a file: PLUS, dengan uji coba 7 hari.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Siapkan penyalinan atau sinkronisasi yang menjadi tujuan remote ini: [Buat job Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) memandu Anda melalui dialog job, termasuk Dry Run.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [Google: Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits)

---

**Panduan terkait:**

- [Gunakan Client ID Google Drive Milik Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Tambah dan Kelola Penyimpanan Remote di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Atasi Galat 403 dan Batas Laju Google Drive: Panduan Praktis dengan RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Mount Google Drive sebagai Drive Lokal di Windows & macOS dengan RcloneView](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)
- [Cara Mencadangkan, Memigrasikan, dan Mengelola Konfigurasi Rclone dengan RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)

<CloudSupportGrid />
