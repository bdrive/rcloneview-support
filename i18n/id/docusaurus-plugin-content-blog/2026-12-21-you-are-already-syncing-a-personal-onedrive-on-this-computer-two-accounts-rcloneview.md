---
slug: you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview
title: "\"You are already syncing a personal OneDrive on this computer\" — tetap buka OneDrive pribadi kedua"
authors:
  - jay
description: "Atasi \"You are already syncing a personal OneDrive on this computer\": tambahkan OneDrive pribadi kedua ke RcloneView sebagai remote tersendiri dan mount sebagai drive."
keywords:
  - '"You are already syncing a personal OneDrive on this computer" - tetap buka OneDrive pribadi kedua'
  - dua akun OneDrive pribadi di satu PC
  - akun OneDrive pribadi kedua Windows
  - OneDrive hanya satu akun pribadi
  - mount OneDrive kedua sebagai huruf drive
  - buka dua akun OneDrive sekaligus
  - rclone OneDrive mount Windows
  - RcloneView OneDrive mount
  - beberapa akun Microsoft OneDrive desktop
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - mount
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "You are already syncing a personal OneDrive on this computer" — tetap buka OneDrive pribadi kedua

:::tip[Jawaban singkat]

- Aplikasi OneDrive hanya menerima satu akun Microsoft pribadi per pengguna. Biarkan apa adanya, tambahkan akun pribadi kedua ke RcloneView sebagai remote OneDrive tersendiri, lalu mount ke huruf drive lain.
- Dua bagian, sekitar sepuluh klik: login di browser untuk akun kedua, lalu mount. Anda memerlukan kata sandi akun kedua dan satu huruf drive yang kosong. Tanpa terminal.
- Menambahkan remote dan mount secara manual adalah Free. Mount ulang otomatis setiap kali aplikasi dimulai adalah Auto mount (PLUS).

:::

Anda punya dua akun Microsoft pribadi: mungkin alamat Hotmail lama berisi foto keluarga bertahun-tahun dan akun Outlook.com yang Anda pakai sekarang. Aplikasi OneDrive sudah memakai salah satunya. Saat Anda mencoba menambahkan yang kedua, OneDrive menghentikan Anda dengan "You are already syncing a personal OneDrive on this computer", dan berganti akun berarti memutus tautan akun pertama.

<!-- truncate -->

## Arti "You are already syncing a personal OneDrive on this computer"

Pesan ini muncul di aplikasi desktop OneDrive saat Anda membuka **Settings** > **Account** > **Add an account** dan login dengan akun Microsoft pribadi kedua. Tidak ada yang rusak. Per Desember 2026, halaman Microsoft [menambahkan akun](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) menyebutkan bahwa Anda bisa memiliki beberapa akun kerja atau sekolah "tetapi hanya satu akun OneDrive Pribadi", baik di Windows maupun Mac.

RcloneView tidak mengubah aplikasi OneDrive maupun batas tersebut. RcloneView berkomunikasi dengan OneDrive melalui backend OneDrive milik rclone sendiri, sehingga setiap akun yang Anda tambahkan menjadi remote terpisah dengan login sendiri. Dua akun pribadi adalah dua remote berdampingan, dan masing-masing bisa di-mount sebagai drive sendiri.

## Penyebab dan solusi

| Penyebab | Cara memeriksa | Solusi |
|---|---|---|
| Aplikasi OneDrive sudah memegang akun pribadi | OneDrive **Settings** > **Account** menampilkan akun pribadi | Biarkan. Tambahkan akun kedua ke RcloneView dan mount (langkah di bawah) |
| Anda butuh kedua akun di File Explorer sekaligus | Anda berganti pengguna Windows atau tab browser sepanjang hari | Mount akun kedua ke huruf drive sendiri, misalnya `O:` |
| Anda butuh file akun kedua secara offline | Anda bekerja di laptop tanpa internet | Mount mengambil file sesuai kebutuhan. Sebagai gantinya, salin folder yang diperlukan ke folder lokal dengan job Sync (lihat FAQ) |
| Anda hanya sesekali membuka akun kedua | Beberapa unduhan per bulan | onedrive.com di jendela browser pribadi sudah cukup; tidak perlu pengaturan |

## Atasi langkah demi langkah

Langkah-langkah ini mengikuti panduan kami [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) dan [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive). Anda memerlukan RcloneView 1.7 atau yang lebih baru di Windows, macOS, atau Linux; tangkapan layar berasal dari Windows.

### Langkah 1 — Keluarkan browser dari akun pertama

1. Buka browser default Anda dan kunjungi onedrive.com.
2. Jika menampilkan akun yang sudah dipakai aplikasi OneDrive, keluar (sign out).

Sekarang Anda seharusnya melihat halaman login Microsoft tanpa akun yang terisi. Ini penting karena RcloneView membuka login di browser default Anda, dan browser yang masih login bisa langsung melanjutkan dengan akun pertama.

### Langkah 2 — Tambahkan akun pribadi kedua sebagai remote baru

1. Di RcloneView, buka tab **Remote** dan klik **New Remote**.
2. Pilih **Microsoft OneDrive** dari daftar penyedia. Tab **personal** mempersempit daftar.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Daftar penyedia New Remote RcloneView di Windows dengan tab kategori all, personal, s3_compatible, servers, virtual, dan business" class="img-large img-center" />

3. Di **Remote name**, ketik nama yang membedakan akun, misalnya `OneDrive-Family`. Biarkan **Show advanced options** tertutup.
4. Klik **Add Remote**. Browser Anda membuka halaman login Microsoft.
5. Login dengan akun pribadi **kedua** dan setujui izinnya.

Sekarang Anda seharusnya melihat `OneDrive-Family` terbuka di panel Explorer RcloneView, menampilkan folder akun kedua. Akun pertama di aplikasi OneDrive tidak tersentuh.

### Langkah 3 — Mount akun kedua ke huruf drive yang kosong

1. Di panel `OneDrive-Family`, buka folder yang ingin dijadikan tingkat teratas drive, atau tetap di root untuk seluruh akun.
2. Klik ikon **Mount folder** di toolbar panel. Jendela mount terbuka dengan path remote sudah terisi.
3. Pilih kartu **Standard** ("For opening and saving files, such as documents and photos").
4. Buka **Mount location** dan pilih huruf yang tidak dipakai, misalnya `O:`. Huruf yang sudah dipakai disk lokal dan mount lain ditandai dalam daftar.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Dropdown Mount location di Windows yang mencantumkan huruf drive, dengan C: dan D: sebagai drive lokal dan M: sudah dipakai mount Google Drive" class="img-large img-center" />

5. Di **Volume name**, ketik `OneDrive Family` agar File Explorer menampilkan label yang mudah dibaca.
6. Klik **Save and mount**.

Sekarang Anda seharusnya melihat `O:` di File Explorer di samping folder OneDrive biasa Anda. Di macOS dan Linux, **Mount location** berupa path folder, bukan huruf; gunakan **Browse** untuk memilih folder kosong.

Biarkan **Cache mode** pada nilai default-nya, `writes`. File yang Anda buka diambil dari cloud sesuai kebutuhan, dan file yang Anda simpan ditulis ke cache lokal terlebih dahulu lalu diunggah.

## Pastikan sudah teratasi

1. Buka tab **Remote** dan klik **Mount Manager**.
2. Cari baris `OneDrive-Family`. **Status**-nya harus **Mounted** dan **Mount point** harus menampilkan `O:`.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager di Windows dengan dua baris berstatus Mounted: Google Drive:/Music di M: dengan tag Media streaming, dan Home NAS:/Family Photos di P:" class="img-large img-center" />

Tangkapan layar menampilkan dua remote lain; daftar Anda menampilkan `OneDrive-Family` di `O:`.

3. Buka `O:` di File Explorer dan buka satu foto atau dokumen. File seharusnya terbuka setelah unduhan singkat.
4. Simpan file uji kecil ke `O:`, lalu periksa onedrive.com saat login dengan akun kedua. File seharusnya muncul di sana.

Kedua akun pribadi kini terbuka di komputer yang sama: yang pertama di aplikasi OneDrive, yang kedua sebagai `O:`.

<RvCta title="Dua OneDrive pribadi di satu PC" subtitle="Tambahkan setiap akun Microsoft sebagai remote tersendiri di RcloneView dan mount yang kedua ke huruf drive, tanpa menyentuh aplikasi OneDrive." bullets={["Login OneDrive di browser Anda", "Mount manual ke huruf kosong mana pun", "Auto mount saat startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cegah lain kali

Mount manual hilang setelah restart sampai Anda me-mount-nya lagi dari **Mount Manager** atau ikon tray. Agar `O:` kembali dengan sendirinya, aktifkan **Auto mount** (PLUS — termasuk dalam uji coba gratis 14 hari) untuk mount ini:

1. Di **Mount Manager**, buka menu ⋯ pada baris `OneDrive-Family` dan pilih **Edit**.
2. Aktifkan **Auto mount** dan klik **Save**.

Sekarang Anda seharusnya melihat baris itu ditandai di kolom **Auto**. Jika RcloneView dimulai dan mount tidak ada, Mount Manager menandainya **Disconnected** ("Auto mount is on, but this is not mounted") agar Anda bisa melihatnya. Aktifkan **Launch at login** di pengaturan umum agar aplikasi, beserta mount-nya, dimulai saat Anda login ke Windows.

## FAQ

**Apakah ini menyinkronkan file akun kedua ke PC saya seperti aplikasi OneDrive?** Tidak. Mount bukan sinkronisasi offline: file tetap di cloud dan diunduh saat Anda membukanya. Untuk salinan offline beberapa folder, buat job Sync satu arah (Free) dari `OneDrive-Family` ke folder lokal. Menjalankan job itu sesuai jadwal adalah Job Scheduling (PLUS).

**Bisakah saya menambahkan akun pribadi ketiga atau keempat?** Bisa. Setiap akun adalah satu remote lagi dengan nama dan huruf drive sendiri.

**Bisakah saya menyalin file antara kedua akun?** Bisa. Buka kedua remote di dua panel dan seret file, atau buat job Copy.

## Masih bermasalah?

Jika login atau mount gagal, kumpulkan log:

1. Buka **Settings** > **Embedded Rclone** dan centang **Enable rclone Logging**.
2. Setel **Log level** ke **DEBUG**, lalu klik **Restart Embedded Rclone**.
3. Ulangi langkah yang gagal.
4. Klik **Open log folder** dan kirim file log terbaru ke rcloneview@bdrive.com, atau posting baris error di [forum RcloneView](https://forum.rcloneview.com).

## Apa yang gratis dan apa yang perlu PLUS

- New Remote dengan login OneDrive di browser: Free.
- Mount manual, Mount Manager, dan menu mount di tray: Free.
- Job Sync satu arah dan Copy, dijalankan manual: Free.
- Auto mount saat startup: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Dengan kedua akun terbuka, Anda bisa memindahkan file dari satu akun ke akun lain folder demi folder. [Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) menunjukkan cara mengganti nama atau mengedit remote nanti.

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [Dukungan Microsoft: cara menambahkan akun di Microsoft OneDrive](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) · [Backend OneDrive rclone](https://rclone.org/onedrive/)

---

**Panduan Terkait:**

- [Mount penyimpanan cloud sebagai drive lokal](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Login otomatis (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Pindahkan file akun kerja OneDrive ke OneDrive pribadi Anda](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [Atasi Auto mount yang tidak berjalan saat startup](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Membuat Google Drive yang di-mount terasa seperti Drive for Desktop: pengaturan cache](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)

<CloudSupportGrid />
