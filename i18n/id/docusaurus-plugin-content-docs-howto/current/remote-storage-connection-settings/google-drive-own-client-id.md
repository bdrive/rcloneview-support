---
sidebar_position: 13
description: Buat client ID OAuth Google Drive Anda sendiri di Google Cloud console dan masukkan ke RcloneView, agar remote Google Drive Anda tidak lagi memakai client ID bersama milik rclone.
keywords:
  - rcloneview
  - rclone
  - google drive
  - client_id
  - client_secret
  - OAuth
  - google cloud console
  - 403
  - rate limit
  - Remote Connection
  - remote storage
tags:
  - Remote-Storage
  - google-drive
  - OAuth
  - remote-connection
  - cloud-storage
date: 2026-12-02
author: Jay
---

# Gunakan Client ID Google Drive Anda Sendiri

Jika remote Google Drive tidak memiliki `client_id`, rclone masuk dengan **client ID bersama milik rclone**. Batas permintaan client ID tersebut dipakai bersama oleh banyak pengguna rclone, sehingga remote yang memakainya bisa lambat atau gagal dengan error **403**. Dokumentasi rclone menyebutkan bahwa client ID bersama sedang dihentikan, dan pada 26 November 2026 pembuat rclone [mengumumkan di forum rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) bahwa Google akan mempertahankannya, tetapi membatasinya dengan ketat mulai 1 April 2027.

Jika `client_id` kosong, RcloneView menampilkan pemberitahuan ini di dialog **Add Google Drive** dan **Edit Remote**:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

Panduan ini menjelaskan cara membuat client ID dan client secret Anda sendiri di Google Cloud console, memasukkannya ke RcloneView, lalu masuk kembali. Langkah 1 sampai 5 dilakukan di Google Cloud console; Langkah 6 dan 7 dilakukan di RcloneView.

Lebih suka menonton? Video 3 menit ini mengikuti setiap langkah di bawah, dengan teks bahasa Inggris.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

Langkah-langkah ini mengikuti panduan rclone [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (halaman yang dibuka oleh tautan **How to create your own client ID**) dan sesuai dengan tampilan Google Cloud console per Desember 2026. Google sesekali mengubah console-nya; jika ada label di bawah yang tidak sesuai dengan yang Anda lihat, periksa panduan rclone.

---

## Langkah 1: Buat proyek dan aktifkan Google Drive API

1. Masuk ke [Google Cloud console](https://console.cloud.google.com/). Akun Google apa pun bisa dipakai; tidak harus akun pemilik Google Drive yang ingin Anda hubungkan.
2. Buka pemilih proyek di bagian atas halaman dan buat proyek baru (atau pilih proyek yang sudah ada). Masukkan **Project name** (misalnya `rcloneview-client-id`), lalu klik **Create**. Jika Anda masuk dengan akun Google Workspace, kolom **Organization** juga ditampilkan dengan domain organisasi Anda (tangkapan layar di bawah diambil dengan akun Workspace); biarkan apa adanya. Dengan akun Google pribadi (Gmail), tidak ada kolom **Organization**; **Location** menampilkan **No organization**, dan itu juga bisa dibiarkan apa adanya.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-new-project.png" alt="Google Cloud New Project page with the project name rcloneview-client-id and the Create button" class="img-large img-center" />

3. Pastikan proyek baru sudah dipilih di bagian atas halaman. Cari **Google Drive API** di bilah pencarian, buka, lalu klik **Enable**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Google Drive API product details page with the Enable button" class="img-large img-center" />

---

## Langkah 2: Konfigurasikan layar persetujuan OAuth

1. Buka **APIs & Services** › **Credentials** (klik **Credentials** di panel kiri, bukan **Create credentials**, yang membuka wizard). Sebuah banner bertuliskan "Remember to configure the OAuth consent screen". Klik **Configure consent screen**, lalu klik **Get started**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-credentials-configure-consent-screen.png" alt="Credentials page with the banner asking to configure the OAuth consent screen and the Configure consent screen button" class="img-large img-center" />

2. Wizard **Project configuration** terbuka. Di **1 App Information**, masukkan **App name** (misalnya `rclone`), pilih **User support email** (email Anda sendiri tidak masalah), lalu klik **Next**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-app-information.png" alt="Project configuration wizard, App Information step with the App name rclone and a user support email" class="img-large img-center" />

3. Di **2 Audience**, pilih **External**, lalu klik **Next**. Jika Anda memakai akun Google Workspace dan hanya orang di organisasi Anda yang akan memakai client ID ini, Anda dapat memilih **Internal**; dengan begitu Anda tidak memerlukan pengguna uji maupun publikasi (Langkah 4).

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Project configuration wizard, Audience step with Internal and External options and External selected" class="img-large img-center" />

4. Di **3 Contact Information**, masukkan alamat email tempat Google dapat mengirim pemberitahuan tentang proyek, lalu klik **Next**.
5. Di **4 Finish**, centang **I agree to the Google API Services User Data Policy**, klik **Continue**, lalu klik **Create**.

---

## Langkah 3: Tambahkan scope Google Drive

1. Klik **Data Access** di panel kiri, lalu klik **Add or remove scopes**. Panel **Update selected scopes** terbuka.
2. Gulir ke bawah ke **Manually add scopes**, tempelkan tiga scope berikut (satu per baris atau dipisahkan koma), lalu klik **Add to table**:
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Update selected scopes panel with the three Google Drive scopes pasted into Manually add scopes" class="img-large img-center" />

3. Ketiga scope muncul di bagian atas tabel dalam keadaan sudah dicentang. Klik **Update** di bagian bawah panel.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-scopes-update.png" alt="Update selected scopes panel with the docs, drive and drive.metadata.readonly scopes checked and the Update button" class="img-large img-center" />

4. Kembali di halaman **Data Access**, scope tercantum di bawah **Your sensitive scopes** dan **Your restricted scopes**. Klik **Save** di bagian bawah halaman. Scope baru tersimpan setelah Anda mengklik **Save**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-save-scopes.png" alt="Data Access page listing the auth/docs scope under sensitive scopes and the auth/drive scopes under restricted scopes, with the Save button" class="img-large img-center" />

---

## Langkah 4: Tambahkan diri Anda sebagai pengguna uji

Lewati langkah ini jika Anda memilih **Internal** di Langkah 2.

1. Klik **Audience** di panel kiri. Di bawah **Test users**, klik **+ Add users**.
2. Masukkan alamat email akun Google pemilik Google Drive yang ingin Anda hubungkan, lalu klik **Save**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Audience page with Publishing status Testing, a greyed-out Publish app button, and the Add users panel with one test user and the Save button" class="img-large img-center" />

**Publishing status** sekarang **Testing**. Tombol **Publish app** tetap berwarna abu-abu ("To publish your app, you must complete your configuration on the Branding page") sampai Anda melengkapi halaman **Branding**: halaman beranda aplikasi, tautan kebijakan privasi, dan domain resmi (authorized domain). Lihat panduan rclone untuk detailnya. Anda dapat memakai client ID dalam status **Testing** tanpa mempublikasikan aplikasi.

:::tip Testing atau dipublikasikan
Anda dapat membiarkan aplikasi dalam status **Testing**, tetapi izin masuk Google akan kedaluwarsa setelah sekitar satu minggu dan Anda harus masuk kembali. Mempublikasikan aplikasi menghindari hal ini. Untuk penggunaan pribadi (kurang dari 100 pengguna), verifikasi aplikasi oleh Google biasanya tidak diperlukan; Anda hanya akan melihat peringatan "unverified app" saat masuk, yang dapat Anda terima.
:::

---

## Langkah 5: Buat client ID OAuth

1. Klik **Clients** di panel kiri dan buat client baru. Di halaman **Create OAuth client ID**, pilih **Desktop app** sebagai **Application type**. **Name** default (misalnya `Desktop client 1`) tidak masalah. Klik **Create**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-create-oauth-client-desktop-app.png" alt="Create OAuth client ID page with Application type Desktop app, the name Desktop client 1 and the Create button" class="img-large img-center" />

2. Dialog **OAuth client created** menampilkan **Client ID** dan **Client secret** Anda. Salin keduanya dengan tombol salin dan simpan di tempat yang aman, atau klik **Download JSON**. Lalu klik **OK**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="OAuth client created dialog with the Client ID, the masked Client secret, the warning that the secret cannot be viewed again, and the Download JSON and OK buttons" class="img-large img-center" />

:::warning Salin client secret sebelum menutup dialog
Setelah dialog **OAuth client created** ditutup, Anda tidak dapat lagi melihat atau mengunduh client secret. Client ID selalu dapat Anda temukan lagi di **Clients**, tetapi jika client secret hilang, Anda harus membuat client baru. Salin client secret atau klik **Download JSON** sebelum mengklik **OK**, dan jangan bagikan kepada orang lain.
:::

---

## Langkah 6: Masukkan client ID di RcloneView

### Untuk remote Google Drive yang sudah ada

1. Buka dialog **Edit Remote** untuk remote tersebut: di tab **Remote**, klik **Remote Manager**, lalu klik **Edit** pada kartu remote Google Drive. Anda juga dapat mengklik **ikon roda gigi** di pojok kanan atas panel Explorer yang menampilkan remote. Lihat [Mengedit Pengaturan Remote](/howto/rcloneview-basic/remote-manager#mengedit-pengaturan-remote). Dialog menampilkan pemberitahuan client ID bersama.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-shared-client-id-notice.png" alt="RcloneView Remote Manager with the Edit Google Drive dialog showing the shared client ID notice and the Show advanced options link" class="img-large img-center" />

2. Klik **`Show advanced options`**. Kolom **`client_id`** dan **`client_secret`** akan muncul.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-advanced-options.png" alt="Edit Google Drive dialog with advanced options shown, including the empty client_id and client_secret fields" class="img-large img-center" />

3. Tempelkan client ID Anda ke **`client_id`** dan client secret Anda ke **`client_secret`**. Begitu `client_id` berisi nilai, pemberitahuan client ID bersama langsung hilang.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Edit Google Drive dialog with client_id and client_secret filled in and the shared client ID notice gone" class="img-large img-center" />

4. Klik **`Save`**, lalu lanjutkan ke Langkah 7.

### Untuk remote Google Drive baru

1. Klik **`+ New Remote`** di menu **Remote** dan pilih **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Masukkan **Remote name**.
3. Klik **`Show advanced options`**. Kolom `client_id` dan `client_secret` ada di opsi lanjutan.
4. Tempelkan client ID Anda ke **`client_id`** dan client secret Anda ke **`client_secret`**.
5. Klik **`Add Remote`**, lalu lanjutkan ke Langkah 7.

---

## Langkah 7: Masuk ke Google

Login Google yang dilakukan dengan client ID bersama tidak berlaku untuk client ID Anda sendiri, sehingga remote harus masuk kembali dengan ID yang baru.

1. Saat Anda mengklik **`Save`** (atau **`Add Remote`**), browser Anda membuka halaman masuk Google, seperti saat pertama kali menambahkan remote.
2. Masuk dengan akun pemilik Google Drive (jika Anda memilih **External**, akun tersebut harus merupakan pengguna uji yang Anda tambahkan di Langkah 4) dan izinkan akses.
3. Selama aplikasi dalam status **Testing**, Google mungkin menampilkan peringatan "unverified app". Peringatan itu mengacu pada aplikasi yang Anda buat di Langkah 2. Klik **Advanced**, lalu klik **Go to rclone (unsafe)** (Google menampilkan nama aplikasi yang Anda masukkan di Langkah 2).
4. Browser menampilkan halaman sukses rclone. Anda dapat menutup tab browser dan kembali ke RcloneView.

Jika remote masih gagal setelah disimpan, tambahkan remote Google Drive baru dengan client ID dan client secret yang sama (lihat "Untuk remote Google Drive baru" di Langkah 6), lalu hapus remote lama di **Remote Manager**.

### Periksa hasilnya

Buka kembali dialog **Edit Remote**. Karena `client_id` kini berisi nilai, pemberitahuan client ID bersama tidak lagi muncul.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Edit Google Drive dialog reopened after saving, without the shared client ID notice" class="img-large img-center" />

Remote Anda sekarang memakai batas permintaannya sendiri, bukan batas yang dipakai bersama oleh banyak pengguna rclone, sehingga menjelajahi folder biasanya lebih cepat dan lebih jarang gagal dengan error **403**.

:::note Google Photos
Remote Google Photos juga memerlukan client ID sendiri, dengan prosedur yang berbeda (Photos Library API dan scope-nya). Lihat panduan rclone [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id).
:::

:::info rclone eksternal
Panduan ini mengasumsikan rclone bawaan RcloneView, yang dapat membuka browser di komputer Anda untuk masuk. Untuk rclone yang berjalan di server tanpa browser, lihat [Menambahkan Google Drive ke Rclone Eksternal di AWS EC2](/howto/remote-storage-connection-settings/ec2-google-drive-connection).
:::

---

## Panduan Terkait

- [Login Otomatis (OneDrive, Box ...)](/howto/remote-storage-connection-settings/add-oath-online-login)
- [Mengedit Pengaturan Remote](/howto/rcloneview-basic/remote-manager#mengedit-pengaturan-remote)
- [Google Shared Drive (CLI)](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
