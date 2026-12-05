---
slug: google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview
title: "\"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) dengan client ID Anda sendiri — Solusi untuk Google Drive"
authors:
  - steve
description: "Atasi \"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) saat RcloneView masuk ke Google Drive dengan client ID Anda sendiri."
keywords:
  - '"Access blocked: This app''s request is invalid" (Error 400: redirect_uri_mismatch) dengan client ID Anda sendiri'
  - rclone redirect_uri_mismatch Google Drive
  - Error 400 redirect_uri_mismatch rclone
  - rclone http://127.0.0.1:53682/ URI pengalihan
  - Google Drive client ID sendiri aplikasi desktop
  - Access blocked This app's request is invalid rclone
  - RcloneView Google Drive client_id client_secret
  - jenis klien OAuth di konsol Google Cloud rclone
  - atasi galat masuk Google Drive di RcloneView
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Access blocked: This app's request is invalid" (Error 400: redirect_uri_mismatch) dengan client ID Anda sendiri — Solusi untuk Google Drive

:::tip[Jawaban singkat]

- Google menolak proses masuk karena klien OAuth yang Anda buat tidak menerima alamat tujuan pengembalian rclone, `http://127.0.0.1:53682/`. Biasanya klien dibuat sebagai "Web application" alih-alih **Desktop app**.
- Solusi: buat klien **Desktop app** baru (atau tambahkan `http://127.0.0.1:53682/` ke URI pengalihan resmi klien Web), tempelkan **client_id** dan **client_secret** yang baru ke RcloneView, lalu masuk lagi. Sekitar enam langkah, tanpa terminal.
- Menambah dan mengedit remote gratis. Pencadangan terjadwal di atasnya menggunakan Job Scheduling (PLUS).

:::

Anda sudah melakukan hal yang benar: RcloneView memperingatkan bahwa remote Google Drive Anda memakai client ID bersama milik rclone, jadi Anda membuat client ID sendiri di konsol Google Cloud. Anda menempelkan ID dan secret, mengeklik **Save**, dan alih-alih layar persetujuan Google, browser menampilkan "Access blocked: This app's request is invalid" dengan "Error 400: redirect_uri_mismatch". Tidak ada yang salah dengan Drive Anda atau RcloneView; hanya satu pengaturan di sisi Google yang perlu diubah.

<!-- truncate -->

## Arti "Access blocked: This app's request is invalid"

Saat Anda menyimpan remote Google Drive, rclone bawaan RcloneView memulai proses masuk. Ia membuka halaman Google di browser Anda dan meminta Google mengirimkan hasilnya ke listener kecil di komputer Anda sendiri. rclone mencetak alamat tersebut di log-nya: `Make sure your Redirect URL is set to "http://127.0.0.1:53682/" in your custom config` ([forum rclone](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852)).

Google memeriksa alamat itu terhadap klien OAuth yang ID-nya Anda masukkan. Per Desember 2026, [panduan OAuth untuk aplikasi desktop](https://developers.google.com/identity/protocols/oauth2/native-app) dari Google menyatakan bahwa URI pengalihan harus sama persis dengan salah satu URI pengalihan resmi klien, dan bahwa `redirect_uri_mismatch` juga muncul jika URI pengalihan tidak valid untuk jenis klien tersebut. Alamat loopback seperti `http://127.0.0.1:port` adalah metode yang dijelaskan Google untuk klien desktop.

Jadi galat ini menyangkut klien yang Anda buat, bukan file Drive Anda. Dengan `client_id` kosong, rclone memakai client ID bersama milik rclone, itulah sebabnya remote bisa masuk sebelum Anda mengubahnya. RcloneView tidak menyertakan client ID Google sendiri.

## Penyebab dan perbaikan

| Penyebab | Cara memeriksa | Perbaikan |
|---|---|---|
| Klien dibuat dengan jenis aplikasi "Web application" dan tanpa URI pengalihan | Konsol Google Cloud > **Clients**: jenis klien adalah Web application | Buat klien **Desktop app** (Langkah 3), atau tambahkan URI pengalihan (Langkah 4) |
| URI pengalihan pada klien Web tidak tepat: `https`, `localhost`, port hilang, atau garis miring akhir hilang | URI yang tercantum berbeda dari `http://127.0.0.1:53682/` | Ubah menjadi tepat `http://127.0.0.1:53682/` (Langkah 4) |
| Client ID di RcloneView milik klien atau proyek lain | `client_id` di **Show advanced options** tidak cocok dengan klien yang Anda edit | Salin lagi **Client ID** dan **Client secret** dari klien yang sama (Langkah 5) |
| Proses masuk berjalan di mesin lain (rclone di server) | Anda memakai rclone eksternal, bukan rclone bawaan | Lihat FAQ di bawah; pengalihan memerlukan browser di mesin tempat rclone berjalan |

## Perbaiki langkah demi langkah

### Langkah 1 — Temukan client ID yang dipakai remote

1. Di tab **Remote**, klik **Remote Manager**, lalu klik **Edit** pada kartu remote Google Drive.
2. Klik **Show advanced options**.
3. Catat nilai di **client_id**. Nilainya berakhiran `.apps.googleusercontent.com`.

Sekarang Anda tahu ID yang akan dicari di konsol Google Cloud.

### Langkah 2 — Periksa jenis klien di konsol Google Cloud

1. Masuk ke [konsol Google Cloud](https://console.cloud.google.com/) dan pilih proyek tempat Anda membuat klien.
2. Buka **Clients** di panel kiri, halaman tempat Anda membuat klien.
3. Temukan klien dengan ID tersebut dan buka.

Sekarang Anda bisa melihat apakah itu klien Desktop atau klien Web application. Klien Web adalah penyebab yang umum; pengguna di [utas forum aslinya](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637) disarankan untuk mengatur URI pengalihan ke `http://127.0.0.1:53682/`.

### Langkah 3 — Jalur A: buat klien Desktop app (disarankan)

Inilah yang digunakan [panduan rclone](https://rclone.org/drive/#making-your-own-client-id) dan panduan kami [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

1. Di **Clients**, buat klien baru. Di halaman **Create OAuth client ID**, atur **Application type** ke **Desktop app**. **Name** bawaan sudah cukup.
2. Klik **Create**.
3. Di dialog **OAuth client created**, salin **Client ID** dan **Client secret**, atau klik **Download JSON**, lalu klik **OK**. Secret tidak dapat dilihat lagi setelah dialog ditutup.

Sekarang Anda akan melihat klien Desktop baru di daftar. Hapus klien Web lama nanti, setelah remote berfungsi.

### Langkah 4 — Jalur B: tambahkan URI pengalihan ke klien Web

Gunakan ini jika Anda ingin mempertahankan klien Web application yang ada.

1. Buka klien dan temukan URI pengalihan resminya.
2. Tambahkan nilai ini dengan tepat, lengkap dengan `http`, alamat IP, port, dan garis miring akhir:

```
http://127.0.0.1:53682/
```

3. Simpan klien.

Sekarang Anda akan melihat URI tercantum pada klien. ID dan secret-nya tetap sama, jadi lompat ke Langkah 6.

### Langkah 5 — Tempelkan ID dan secret baru ke RcloneView

1. Buka lagi dialog **Edit Remote** untuk remote tersebut (Langkah 1) dan klik **Show advanced options**.
2. Ganti **client_id** dan **client_secret** dengan nilai dari Langkah 3. Salin keduanya dari klien yang sama.
3. Klik **Save**.

Menyiapkan remote baru? Klik **New Remote** di tab **Remote**, pilih **Google Drive**, masukkan **Remote name**, lalu isi dua kolom yang sama di bawah **Show advanced options** sebelum Anda mengeklik **Add Remote**. Selama `client_id` kosong, formulir menampilkan pemberitahuan client ID bersama:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Formulir Add Google Drive dengan nama remote Team Drive, pemberitahuan tentang client ID bersama milik rclone, dan tautan How to create your own client ID" class="img-large img-center" />

Sekarang browser Anda membuka halaman masuk Google.

### Langkah 6 — Masuk lagi

1. Masuk dengan akun Google pemilik Drive. Jika audiens layar persetujuan Anda adalah External dan aplikasi berada dalam status Testing, akun tersebut harus ada di daftar pengguna uji aplikasi.
2. Jika Google menampilkan peringatan "aplikasi belum diverifikasi", klik **Advanced**, lalu **Go to rclone (unsafe)**; Google menampilkan nama aplikasi yang Anda pilih.
3. Izinkan akses.

Sekarang Anda akan melihat halaman sukses rclone di browser. Tutup tab dan kembali ke RcloneView.

## Pastikan sudah teratasi

- Remote terbuka di panel Explorer dan menampilkan folder Drive Anda.
- Buka **Edit Remote** lagi: dengan `client_id` terisi, pemberitahuan client ID bersama tidak muncul lagi.
- Jalankan uji kecil, misalnya **Copy** satu folder dengan **Dry run** terlebih dulu, lalu periksa hasilnya di **Job History**.

<RvCta title="Masuk dengan client ID Google Anda sendiri" subtitle="RcloneView menunjukkan kapan remote Google Drive masih memakai client ID bersama dan menerima client_id serta client_secret lewat formulir, bukan prompt rclone config." bullets={["Pemberitahuan pada remote dengan client_id kosong", "client_id dan client_secret di opsi lanjutan", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah lain kali

- **Pilih Desktop app** untuk klien rclone. Panduan aplikasi desktop Google menjelaskan alamat loopback sebagai metode pengalihan untuk jenis klien tersebut, sehingga tidak ada URI pengalihan yang bisa salah ketik.
- **Perhatikan kedaluwarsa dalam status Testing.** Dokumentasi rclone mencatat bahwa selama aplikasi tetap dalam status Testing, izin Google kedaluwarsa setelah sekitar satu minggu. Remote yang berfungsi minggu lalu dan kini gagal diperbarui memerlukan proses masuk baru, bukan klien baru; lihat [Atasi Token OAuth yang Kedaluwarsa](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview).
- **Ketahui saat pencadangan berhenti.** Jika tugas Job Scheduling (PLUS — termasuk dalam uji coba gratis 14 hari) mencadangkan Drive ini setiap malam, proses masuk yang kedaluwarsa membuatnya gagal. Email Notifications melalui server SMTP Anda sendiri gratis; RcloneView Email Relay (PLUS) mengirimkannya tanpa pengaturan SMTP.

## FAQ

**Bisakah saya kembali ke client ID bersama untuk sementara?** Ya: kosongkan **client_id** dan **client_secret**, lalu masuk lagi. Pada 26 November 2026, pembuat rclone [mengumumkan](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) bahwa Google akan mempertahankan client ID bersama tetapi membatasinya dengan ketat mulai 1 April 2027, jadi anggap ini sementara.

**Browser saya mengatakan tidak dapat terhubung ke 127.0.0.1:53682.** Itu masalah yang berbeda: browser berjalan di mesin yang berbeda dari rclone. Seorang pengguna di forum rclone disarankan menjalankan browser di mesin tempat rclone berjalan, atau menggunakan [penyiapan jarak jauh rclone](https://rclone.org/remote_setup/). Dengan rclone bawaan RcloneView, browser terbuka di komputer Anda sendiri.

**Apakah akun Google di konsol harus memiliki Drive tersebut?** Tidak. Panduan rclone menyatakan bahwa akun Google mana pun dapat membuat klien; pemilik Drive masuk di Langkah 6.

## Masih belum berhasil?

Kumpulkan log: **Settings** > **Embedded Rclone** > aktifkan **Enable rclone Logging**, atur **Log level** ke `DEBUG`, klik **Restart Embedded Rclone**, coba masuk lagi, lalu gunakan **Open log folder** untuk menemukan file-nya. Kirimkan, tanpa client ID dan secret, ke [forum RcloneView](https://forum.rcloneview.com).

## Apa yang gratis dan apa yang memerlukan PLUS

- New Remote, Edit Remote, **Show advanced options**, dan pemberitahuan client ID bersama: gratis.
- Tugas Copy yang dijalankan manual, Dry Run, dan Job History: gratis.
- Email Notifications dengan SMTP Anda sendiri: gratis.
- Job Scheduling: PLUS.
- RcloneView Email Relay: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Jika Anda belum menyelesaikan layar persetujuan dan cakupan, ikuti [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) mulai dari Langkah 2; panduan itu membahas setiap layar secara berurutan.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: OAuth 2.0 untuk Aplikasi iOS & Desktop](https://developers.google.com/identity/protocols/oauth2/native-app) · [forum rclone: pemberitahuan URL pengalihan](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852) · [forum rclone: utas Access blocked](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)

---

**Panduan Terkait:**

- [Gunakan Client ID Google Drive Anda Sendiri](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Tambah dan Kelola Penyimpanan Remote di RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Atasi Galat 403 dan Batas Laju Google Drive: Panduan Praktis dengan RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Kelola File Google Drive dan Sinkronisasi Cloud dengan RcloneView](https://rcloneview.com/support/blog/manage-google-drive-cloud-sync-backup-rcloneview)
- [Atasi Token OAuth Kedaluwarsa untuk Penyimpanan Cloud — Sambungkan Ulang dengan RcloneView](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)

<CloudSupportGrid />
