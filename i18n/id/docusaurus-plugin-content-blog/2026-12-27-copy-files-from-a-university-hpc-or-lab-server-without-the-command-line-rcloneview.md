---
slug: copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview
title: "Salin File dari Klaster HPC Universitas atau Server Lab Tanpa Command Line — dengan RcloneView"
authors:
  - morgan
description: "Salin file dari klaster HPC universitas atau server lab ke laptop atau OneDrive dengan RcloneView: penyiapan SFTP atau SMB, login kunci SSH, serta seret dan lepas."
keywords:
  - salin file dari klaster HPC universitas atau server lab tanpa command line
  - unduh file dari klaster HPC ke laptop
  - GUI transfer file HPC
  - klien SFTP untuk peneliti
  - salin file server lab ke OneDrive
  - GUI login SFTP dengan kunci SSH
  - node transfer data klaster SFTP
  - salin file dari share SMB lab
  - RcloneView SFTP
tags:
  - RcloneView
  - sftp
  - smb
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Salin File dari Klaster HPC Universitas atau Server Lab Tanpa Command Line — dengan RcloneView

:::tip[Jawaban singkat]

- Tambahkan node transfer file klaster ke RcloneView sebagai remote SFTP (atau share file lab sebagai SMB), buka di samping disk Anda sendiri atau OneDrive, lalu seret hasilnya.
- Empat langkah. Siapkan: nama host transfer, port, nama pengguna, dan kunci SSH yang terdaftar di klaster. Penyalinannya sendiri tidak memerlukan terminal.
- Menghubungkan, menjelajah, pratinjau, serta seret dan lepas semuanya gratis. Mengulang penyalinan secara terjadwal memerlukan Job Scheduling (PLUS).

:::

Komputasi Anda selesai semalam, dan 40 GB hasil ada di sebuah folder di klaster. Anda perlu grafiknya di laptop sebelum rapat grup dan output mentahnya di OneDrive universitas. Panduan klaster menjawab dengan `scp` dan `rsync`, sedangkan Anda lebih suka melihat kedua folder dan menyeretnya.

<!-- truncate -->

## Sebelum memulai

- **Host transfer, bukan node login.** Banyak klaster memiliki mesin terpisah untuk memindahkan file. Pusat komputasi riset USC, misalnya, meminta penggunanya terhubung ke `hpc-transfer1.usc.edu` atau `hpc-transfer2.usc.edu` ([panduan CARC](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui), per Desember 2026). Cari "transferring data" di panduan klaster Anda, lalu catat host dan port-nya.
- **Kunci SSH yang diterima klaster.** Panduan klaster Anda menjelaskan cara membuat dan mendaftarkannya. Biasanya cukup sekali, dan mungkin memerlukan sebuah perintah.
- **Akses VPN,** jika server tidak bisa dijangkau dari luar kampus.
- **Izin untuk memindahkan data.** Panduan USC meminta pengguna sebisa mungkin tidak menyertakan informasi rahasia. Periksa aturan data Anda sendiri sebelum apa pun dipindahkan ke laptop atau cloud.
- **RcloneView 1.7 atau lebih baru** di komputer Windows, macOS, atau Linux Anda. Ini aplikasi desktop yang terhubung ke klaster dari luar, jadi tidak ada yang diinstal di klaster.

### Kata sandi, kunci, atau Duo?

Gunakan kunci jika bisa. Sebagian klaster meminta faktor kedua seperti Duo pada setiap koneksi. Alat transfer bisa membuka beberapa koneksi, dan permintaan interaktif mungkin tidak pernah sampai kepada Anda. Panduan USC menyatakan Duo wajib di sana, jadi periksa apakah klaster Anda menyediakan login berbasis kunci untuk SFTP dan apakah setelah itu masih ada permintaan.

## Langkah 1 — Tambahkan server sebagai remote

**Untuk klaster atau server lab Linux (SFTP):**

1. Di tab **Remote**, klik **+ New Remote** dan pilih **SFTP**.
2. **Remote name:** nama yang mudah Anda kenali, misalnya `Cluster`.
3. **host:** node transfer, misalnya `transfer.hpc.example.edu`. **port:** `22`, kecuali panduan Anda menyebutkan yang lain.
4. **user:** nama pengguna klaster Anda. Ini mungkin berbeda dari alamat email Anda.
5. Biarkan **pass** kosong. Klik **Show advanced options** dan masukkan path kunci privat Anda di `key_file`, misalnya `C:\Users\you\.ssh\id_ed25519` atau `~/.ssh/id_ed25519`. Pilih kunci privat, bukan file `.pub`.
6. Klik **Add Remote**.

Jika kunci Anda memiliki passphrase: per Desember 2026, [halaman SFTP rclone](https://rclone.org/sftp/) menyatakan bahwa kunci berpassphrase dalam format OpenSSH yang lebih baru hanya bisa dimuat melalui ssh-agent. Dalam hal itu, muat kunci ke agen di komputer Anda dan biarkan `key_file` dan **pass** kosong.

**Untuk share lab bergaya Windows (SMB):**

1. Klik **+ New Remote** dan pilih **SMB / CIFS**.
2. Masukkan **host**, **user**, dan **pass**. Biarkan **port** di `445`.
3. Ganti `WORKGROUP` di **domain** dengan domain universitas Anda jika bagian TI memberikannya.
4. Klik **Add Remote**.

Sekarang server akan terbuka di panel Explorer. Remote SFTP dimulai di direktori home Anda; remote SMB dimulai dengan daftar share-nya. [Panduan SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) membahas kolom dasarnya.

## Langkah 2 — Buka tempat tujuan file

1. Biarkan server di panel kanan dan buka folder hasil Anda.
2. **Ke komputer Anda:** di panel kiri, buka tab **Local Disk** dan pilih folder.
3. **Ke OneDrive:** di panel kiri, klik **+**, lalu **New Remote**, dan pilih **Microsoft OneDrive**. Masukkan nama dan klik **Add Remote**. Jendela browser terbuka; masuk dengan akun universitas Anda.
4. Buat folder untuk hasil kali ini: klik kanan dan pilih **New Folder**.

Sekarang Anda akan melihat kedua lokasi berdampingan, dengan ruang kosong di bagian atas panel jika penyimpanannya melaporkannya.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView di Windows dengan dua panel Explorer: folder Google Drive berisi 12 foto di kiri dan folder server SFTP berisi 6 foto di kanan, masing-masing dengan pohon folder dan ruang kosong" class="img-large img-center" />

Tangkapan layar memakai server SFTP demo dan Google Drive. Klaster dan OneDrive menempati dua panel yang sama.

Jika OneDrive menampilkan pesan persetujuan alih-alih memproses login, universitas Anda membatasi aplikasi luar: lihat ["Need admin approval" saat menghubungkan OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview).

## Langkah 3 — Pratinjau dan pilih yang Anda perlukan

1. Klik gambar atau PDF di panel server. Pratinjau terbuka di samping daftar, untuk file hingga 50 MB.
2. Pilih file yang akan disalin. **Ctrl + Click** memilih file satu per satu dan **Shift + Click** memilih rentang.
3. Untuk satu folder penuh, klik kanan folder itu dan pilih **Get Size** sebelum memakai disk laptop Anda.

Sekarang pilihan Anda akan tercentang di daftar.

<img src="/support/images/en/captures/windows/file-preview-win-dark-01.png" alt="RcloneView dengan satu gambar dipilih di server SFTP dan pratinjaunya terbuka di tepi kanan jendela" class="img-large img-center" />

## Langkah 4 — Seret file

1. Seret pilihan dari panel server ke panel tujuan.
2. Konfirmasi penyalinan jika muncul popup.
3. Pantau di tab **Transfer** di bagian bawah.

Di antara dua remote yang berbeda, menyeret berarti **menyalin**, dan file asli tetap di server. Di dalam remote yang sama, menyeret berarti **memindahkan** file, jadi berhati-hatilah saat kedua panel menampilkan klaster.

Sekarang Anda akan melihat entri **Copy** di tab **Transfer** dengan satu baris per file.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="RcloneView setelah penyalinan dengan seret dan lepas: kedua panel menampilkan 12 file, dan tab Transfer mencantumkan job Copy bertanda Success 100% dengan satu baris untuk setiap file" class="img-large img-center" />

Tangkapan layar menunjukkan arah sebaliknya, dari Google Drive ke server demo. Caranya sama: seret file input atau skrip dari komputer Anda ke panel server.

Saat Anda menyalin dari klaster ke OneDrive, komputer Anda yang bekerja. Biarkan tetap menyala, dan terhubung ke VPN jika diperlukan, sampai penyalinan selesai.

## Periksa apakah berhasil

1. Tab **Transfer** seharusnya menampilkan **Success** dan 100%. Filter **Failed/Canceled** seharusnya kosong.
2. Bandingkan jumlah file dan ukuran total di bagian bawah kedua panel.
3. Untuk folder besar, buka folder yang sama di kedua sisi dan klik **Compare** di tab **Home**. **Show left-only files** dan **Show right-only files** mencantumkan apa pun yang tidak ada di salah satu sisi ([Bandingkan isi folder](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
4. Lakukan ini sebelum membersihkan ruang scratch di klaster.

<RvCta title="Klaster dan laptop Anda, berdampingan" subtitle="Hubungkan node transfer lewat SFTP, pratinjau hasilnya, lalu seret ke disk Anda sendiri atau OneDrive." bullets={["Login kunci SSH dari formulir", "Seret dan lepas antara server dan cloud", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Lebih lanjut

Jika hasil baru masuk ke folder yang sama setiap hari, simpan penyalinan sebagai job. Buka kedua folder, klik **Copy** di tab **Home**, beri nama job, dan klik **Save to Jobs**. Anda bisa menjalankannya secara manual dengan gratis, dan file yang sudah ada tanpa perubahan akan dilewati.

Agar berjalan tanpa Anda, tambahkan **Job Scheduling** (PLUS — termasuk dalam uji coba gratis 14 hari) di langkah penjadwalan job. RcloneView harus sedang berjalan pada saat itu, dan login harus berfungsi tanpa permintaan apa pun, alasan lain untuk memakai kunci. Jika skrip Anda menimpa file dengan nama yang sama, **Keep old versions** (PLUS) memindahkan salinan sebelumnya ke folder bertanggal alih-alih menggantinya.

Pastikan klaster Anda mengizinkan transfer tanpa pengawasan sebelum menjadwalkan apa pun.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| **Sign-in failed**, dengan "ssh: unable to authenticate" dan "no supported methods remain" | Nama pengguna atau kata sandi salah, kunci belum terdaftar, atau server mewajibkan faktor kedua | Klik **Edit Remote** dan periksa `user` dan `key_file`. Jika klaster memerlukan Duo, tanyakan SFTP berbasis kunci ke tim dukungannya ([solusi kunci lainnya](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)) |
| Koneksi habis waktu | Anda di luar kampus tanpa VPN, atau memakai host atau port yang salah | Hubungkan VPN dan gunakan node transfer yang tercantum di dokumentasi ([solusi habis waktu](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)) |
| Kunci berfungsi di tempat lain, tetapi tidak di sini | Kunci memiliki passphrase dan memakai format OpenSSH yang lebih baru | Muat ke ssh-agent dan biarkan `key_file` kosong |
| Folder home terlihat, tetapi folder proyek tidak | Penyimpanan proyek dan scratch sering berada di luar direktori home | Tanyakan path lengkapnya dan masukkan di Path Bar; jika tidak terbuka, minta tim dukungan membuat tautan di folder home Anda |
| Beberapa file gagal, sisanya sampai | Akun Anda tidak bisa membacanya di server | Minta akses baca kepada pemiliknya, lalu salin lagi file itu |

RcloneView 1.6 dan yang lebih baru memeriksa kata sandi satu kali dan berhenti ketika server menolaknya. Aplikasi tidak terus mencoba lagi, jadi satu salah ketik tidak akan menghabiskan jatah percobaan Anda dan mengunci akun. Perbaiki entrinya sebelum mengeklik **Retry**.

## FAQ

**Bisakah saya menginstal RcloneView di klaster saja?** Tidak. Ini aplikasi desktop yang memerlukan layar. Jalankan di komputer Anda sendiri lalu hubungkan.

**Apakah aplikasi memeriksa bahwa saya terhubung ke server yang asli?** Tidak secara default. rclone tidak memvalidasi host key server kecuali Anda mengatur opsi `known_hosts_file`, seperti dijelaskan [dokumentasinya](https://rclone.org/sftp/). Atur opsi itu jika kebijakan keamanan Anda memintanya.

**Bisakah saya menyalin langsung dari satu server ke server lain?** Bisa. Buka masing-masing sebagai remote dan seret di antara panel. Datanya melewati komputer Anda.

## Apa yang gratis dan apa yang memerlukan PLUS

- Remote SFTP, SMB, dan OneDrive: gratis
- Explorer, pratinjau file, serta seret dan lepas: gratis
- Folder Compare, dan job Copy yang Anda jalankan secara manual: gratis
- Job Scheduling: PLUS
- Keep old versions: PLUS

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Setelah hasilnya keluar dari klaster, beri tempat penyimpanan kedua: [cadangkan data riset di luar lokasi dan verifikasi dengan checksum](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [USC CARC: Mentransfer data dengan antarmuka pengguna grafis](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui) · [Backend SFTP rclone](https://rclone.org/sftp/) · [Backend SMB rclone](https://rclone.org/smb/)

---

**Panduan terkait:**

- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Manajemen File dengan RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Cadangkan Data Riset ke S3 atau Backblaze B2 dan Verifikasi Setiap File dengan Checksum](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy, Sync, dan Move: Mana yang Menghapus File?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
