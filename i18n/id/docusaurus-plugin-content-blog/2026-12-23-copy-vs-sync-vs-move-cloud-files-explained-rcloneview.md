---
slug: copy-vs-sync-vs-move-cloud-files-explained-rcloneview
title: "Copy vs Sync vs Move: Mana yang Menghapus File? (Dasar-Dasar Pencadangan Cloud)"
authors:
  - morgan
description: "Copy vs Sync vs Move: Copy tidak menghapus apa pun, Sync menghapus di tujuan, Move menghapus di sumber. Pratinjau dulu dengan Dry run di RcloneView."
keywords:
  - "Copy vs Sync vs Move: mana yang menghapus file? (dasar-dasar pencadangan cloud)"
  - "copy vs sync pencadangan cloud"
  - "apakah sync menghapus file"
  - "rclone copy vs sync"
  - "sync menghapus file saya"
  - "dasar-dasar pencadangan cloud"
  - "pencadangan Google Drive ke OneDrive"
  - "rclone move vs copy"
  - "dry run sinkronisasi cloud"
  - "job copy RcloneView"
tags:
  - RcloneView
  - sync
  - copy
  - backup
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copy vs Sync vs Move: Mana yang Menghapus File? (Dasar-Dasar Pencadangan Cloud)

:::tip[Jawaban singkat]

- **Copy** tidak menghapus apa pun. **Sync** menghapus file di tujuan yang tidak ada di sumber. **Move** menghapus file dari sumber setelah file tiba.
- Untuk pencadangan, gunakan **Copy**. Panduan di bawah terdiri dari lima langkah dengan Google Drive dan OneDrive, tanpa terminal, dan menunjukkan apa yang akan dihapus Sync sebelum apa pun terjadi.
- Copy, Sync satu arah, dan Dry run adalah Free. Menyimpan versi lama dari setiap file yang diubah atau dihapus adalah Keep old versions (PLUS).

:::

Anda ingin salinan kedua foto Google Drive di OneDrive, lalu ditawari tiga operasi yang semuanya terdengar seperti "taruh file saya di sana". Salah pilih, dan bersih-bersih di satu sisi bisa mengosongkan cadangan di sisi lain. Halaman ini menunjukkan operasi mana yang menghapus apa, lalu mengajak Anda mencoba masing-masing pada folder kecil.

<!-- truncate -->

## Mana yang menghapus file?

| | Copy | Sync (satu arah) | Move |
|---|---|---|---|
| File baru di sumber | Ditambahkan ke tujuan | Ditambahkan ke tujuan | Ditambahkan ke tujuan |
| File yang berubah di sumber | Ditimpa di tujuan | Ditimpa di tujuan | Ditimpa di tujuan |
| File yang ada di tujuan dan tidak ada di sumber | Dipertahankan | **Dihapus** | Dipertahankan |
| File di sumber sesudahnya | Dipertahankan | Dipertahankan | **Dihapus** |
| Gunakan untuk | Pencadangan | Cermin yang persis sama | Memindahkan file untuk seterusnya |

Begini rclone, mesin di dalam RcloneView, mendefinisikannya: [copy](https://rclone.org/commands/rclone_copy/) "tidak menghapus file dari tujuan", [sync](https://rclone.org/commands/rclone_sync/) membuat tujuan sama dengan sumber "termasuk menghapus file jika perlu", dan [move](https://rclone.org/commands/rclone_move/) menghilangkan file asli setelah mentransfernya.

Inilah artinya sebulan kemudian. Anda mencadangkan `Photos/2025 Summer` dari Google Drive ke OneDrive, lalu tidak sengaja menghapus 40 foto dari Google Drive:

- Jalankan **Copy** lagi: 40 foto itu masih ada di OneDrive.
- Jalankan **Sync** lagi: 40 foto itu juga dihapus dari OneDrive.

Copy punya satu celah. Copy tetap menimpa. Jika sebuah foto rusak atau salah diedit di Google Drive, Copy berikutnya mengganti versi yang baik di OneDrive. Bagian "Langkah lebih jauh" membahasnya.

## Sebelum mulai

- RcloneView 1.7 atau yang lebih baru di Windows, macOS, atau Linux.
- Google Drive dan OneDrive sudah ditambahkan sebagai remote. Masing-masing cukup masuk lewat browser: [Login Otomatis (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).
- Folder uji kecil di Google Drive, misalnya `Photos/2025 Summer` berisi selusin foto.
- Folder kosong di OneDrive dengan nama yang sama, misalnya `Backup/2025 Summer`. rclone mentransfer isi folder sumber, bukan foldernya, jadi beri setiap cadangan folder tersendiri.

## Langkah 1 — Buka kedua folder berdampingan

1. Di panel Explorer kiri, klik tab **+**, buka Google Drive, dan masuk ke `Photos/2025 Summer`.
2. Di panel kanan, buka OneDrive dan masuk ke `Backup/2025 Summer`.

Sekarang Anda seharusnya melihat foto di kiri dan folder kosong di kanan. Tab kiri menjadi sumber dan tab kanan menjadi tujuan, jadi periksa sisinya sebelum melanjutkan.

## Langkah 2 — Cadangkan dengan Copy

1. Di tab **Home**, klik **Copy**.
2. Di **Configure Storage**, pastikan **Source** adalah Google Drive dan **Destination** adalah OneDrive.
3. Klik **Next**, lalu **Dry run**. Belum ada yang ditransfer.
4. Baca ringkasannya. Untuk Copy, jumlah file yang akan dihapus seharusnya 0.
5. Klik **Run**. Yang dijalankan persis job yang Anda pratinjau.

Sekarang Anda seharusnya melihat job di tab **Transfer** di bagian bawah jendela, dan foto-fotonya di panel kanan setelah selesai.

## Langkah 3 — Siapkan Sync, tetapi jangan jalankan

Untuk melihat bedanya, beri Sync sesuatu untuk dihapus.

1. Di OneDrive, tambahkan file tambahan apa saja ke `Backup/2025 Summer`, misalnya `only-in-backup.jpg`.
2. Di tab **Home**, klik **Sync**. Periksa lagi **Source** dan **Destination**.
3. Biarkan **Sync direction** pada **Modifying destination only**. Inilah sinkronisasi satu arah.
4. Baca pemberitahuan oranye: "Performing a sync operation may delete existing data in the destination folder." (Operasi sinkronisasi dapat menghapus data yang ada di folder tujuan.)

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Dialog Sync di Configure Storage dengan Google Drive sebagai Source, MEGA sebagai Destination, Modifying destination only terpilih, dan pemberitahuan oranye bahwa sinkronisasi dapat menghapus data yang ada di folder tujuan" class="img-large img-center" />

Sekarang Anda seharusnya melihat kedua folder Anda di dialog. Tangkapan layar memakai MEGA sebagai tujuan; milik Anda bertuliskan OneDrive. Panduan **Sinkronisasi Remote Storage Secara Instan** menjelaskan [setiap kolom di dialog ini](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages).

## Langkah 4 — Baca baris penghapusan di Dry run

1. Klik **Next**, lalu **Dry run**.
2. Cari baris yang berakhir dengan "will be deleted".
3. Klik **See details** untuk melihat daftar file menurut nama.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Hasil Dry run bertuliskan 7 MB will be transferred, 0 files, 0 dirs will be deleted, dan 10/10 files will be transferred, dengan See details, Cancel, dan Run" class="img-large img-center" />

Proses di tangkapan layar tidak punya apa pun untuk dihapus, jadi tertulis "0 files, 0 dirs will be deleted". Pada milik Anda sekarang seharusnya terlihat 1 file: `only-in-backup.jpg`. Itulah seluruh perbedaan antara Copy dan Sync.

4. Klik **Cancel** untuk mempertahankan file itu. Klik **Run** hanya jika Anda ingin OneDrive menjadi cermin yang persis sama dan setiap nama di daftar itu boleh hilang.

## Langkah 5 — Pindahkan file dengan hati-hati

Move dipakai untuk memindahkan file, bukan mencadangkannya: sesudahnya hanya ada satu salinan, di tempat baru.

- **Langsung:** klik kanan file dan pilih **Cut**, lalu klik kanan di panel lain dan pilih **Paste**.
- **Dengan pemeriksaan di antaranya:** jalankan **Copy** seperti di Langkah 2, bandingkan kedua folder dengan **Compare** di tab **Home**, lalu hapus sendiri file aslinya bila tidak ada yang kurang.

Sekarang Anda seharusnya melihat file di tujuan dan tidak lagi di sumber. Untuk apa pun yang tidak tergantikan, pilih cara kedua.

Menyeret file punya aturan sendiri. Di antara dua remote yang berbeda, menyeret berarti **menyalin**. Di dalam remote yang sama, menyeret berarti **memindahkan**.

## Periksa apakah berhasil

1. Buka tab **Transfer**. Copy seharusnya menunjukkan **Success** pada 100%, dengan satu baris untuk setiap file.
2. Bandingkan bagian bawah kedua panel. Jumlah file dan ukuran total seharusnya sama setelah Copy; file uji tambahan dari Langkah 3 menambah satu di sisi OneDrive.
3. Untuk melihat kembali nanti, simpan job dengan **Save to Jobs**, jalankan dari **Job Manager**, dan buka **History** di sana. Kolom **Job Type** memberi tahu apakah suatu proses adalah Copy atau Sync.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="Folder Google Drive di kiri dan folder Home NAS di kanan, keduanya berisi 12 file dan 13.7 MB, serta job Copy bertanda Success pada 100% di tab Transfer" class="img-large img-center" />

Tangkapan layar menunjukkan Copy ke NAS yang sudah selesai. Copy ke OneDrive ditampilkan dengan cara yang sama.

<RvCta title="Lihat penghapusan sebelum terjadi" subtitle="Pratinjau Copy atau Sync antara dua cloud di RcloneView, baca daftar file yang akan dihapus, lalu jalankan persis job itu." bullets={["Dry run menampilkan salinan dan penghapusan", "Run memulai job yang Anda pratinjau", "Gratis di Windows, macOS, dan Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Langkah lebih jauh

**Keep old versions** (PLUS — termasuk dalam uji coba gratis 14 hari) menutup celah penimpaan. File yang akan ditimpa atau dihapus oleh suatu proses dipindahkan ke folder bercap waktu.

1. Buka lagi **Copy** atau **Sync** dan masuk ke **Advanced Settings**.
2. Aktifkan **Keep old versions**.
3. Periksa **Backup folder**. Folder ini tidak boleh tumpang tindih dengan folder tujuan.
4. Opsional: aktifkan **Auto-clean old versions** dan atur **Versions to keep**, misalnya `10`.

<img src="/support/images/en/captures/windows/backup-versioning-win-dark-01.png" alt="Advanced Settings di dialog Sync dengan Keep old versions aktif, Backup folder di Home NAS, Auto-clean old versions aktif, dan Versions to keep diatur ke 10" class="img-large img-center" />

Sekarang Anda seharusnya melihat contoh path dengan tanggal dan waktu di bawah kolom folder. Setelah proses berikutnya yang mengubah sesuatu, file yang diganti ada di folder itu.

Setelah pencadangan berjalan sesuai keinginan, Job Scheduling (PLUS) dapat menjalankan job yang tersimpan setiap hari atau setiap minggu, sehingga tidak lagi bergantung pada ingatan Anda.

## Jika gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| "Job copy saya menghapus file" | Job itu kemungkinan adalah Sync. Di [sebuah utas forum rclone](https://forum.rclone.org/t/rclone-copy-deleting-data-in-destination/35702), pengembang rclone menunjukkan bahwa log yang diposting pengguna sebagai "copy" berasal dari sync | Periksa **Job Type** di **History** job tersebut, lalu buat ulang dengan **Copy** |
| Dry run ingin menghapus jauh lebih banyak dari perkiraan | Sumber satu tingkat terlalu dalam, atau tujuan juga berisi folder lain | Klik **Cancel**, dan beri sumber folder tujuan tersendiri |
| Sync membiarkan file lama: `not deleting files as there were IO errors` | rclone [melewatkan penghapusan](https://rclone.org/commands/rclone_sync/) jika ada kesalahan apa pun selama proses. Seorang [pengguna forum](https://forum.rclone.org/t/sync-not-removing-deleted-files/30865) melaporkan kesalahan ini dengan yang tampaknya hanya satu file tak terbaca | Temukan file yang gagal di tab **Log**, perbaiki atau kecualikan, lalu jalankan Sync lagi |
| Cadangan menyimpan file yang sudah lama Anda hapus | Memang begitu cara kerja Copy | Hapus secara manual di tujuan, atau gunakan Sync setelah Dry run |

## FAQ

**Bisakah file yang dihapus Sync dikembalikan?** Sering kali bisa, jika Anda bertindak cepat. Secara default rclone mengirim file yang dihapus ke tempat sampah di [Google Drive](https://rclone.org/drive/#deleting-files) dan [OneDrive](https://rclone.org/onedrive/#deleting-files). Per Desember 2026, [Google Drive](https://support.google.com/drive/answer/2375102) mengosongkan tempat sampahnya setelah 30 hari, dan [OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) pribadi menyimpan file yang dihapus selama 30 hari. Penyimpanan lain mungkin tidak punya tempat sampah sama sekali, jadi anggap penghapusan oleh Sync bersifat permanen.

**Apa fungsi Bidirection?** Menggabungkan perubahan dari kedua sisi, termasuk penghapusan. Sinkronisasi dua arah masih Beta, jadi jangan gunakan untuk satu-satunya cadangan Anda.

**Apakah Sync pernah cocok untuk pencadangan?** Untuk cermin yang harus persis sama dengan sumber, ya. Padukan dengan Keep old versions, atau simpan Copy terpisah.

## Apa yang gratis dan apa yang memerlukan PLUS

- Copy, Sync satu arah, dan Cut/Paste antar-cloud: Free.
- Dry run, dan Run dari pratinjaunya: Free.
- Compare dan Job History: Free.
- Keep old versions: PLUS.
- Job Scheduling: PLUS.

Fitur PLUS termasuk dalam uji coba gratis 14 hari. Lihat [harga](https://rcloneview.com/src/pricing.html).

## Langkah berikutnya

Folder uji Anda sudah dicadangkan, jadi ulangi Langkah 2 untuk folder yang penting dan simpan masing-masing sebagai job: [Membuat Sync Job](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) menunjukkan caranya. Jika foto di ponsel Anda juga perlu dicadangkan, RcloneView Mobile ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)) dapat [mencadangkannya ke cloud milik Anda sendiri](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) dengan Media Backup (PLUS).

**[Unduh RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis di Windows, macOS, dan Linux.

**Sumber:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone sync](https://rclone.org/commands/rclone_sync/) · [rclone move](https://rclone.org/commands/rclone_move/) · [Bantuan Google Drive: Menghapus file di Google Drive](https://support.google.com/drive/answer/2375102)

---

**Panduan Terkait:**

- [Sinkronisasi Remote Storage Secara Instan](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Menjalankan dan Mengelola Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Pencadangan 3-2-1 di Rumah: Satu NAS Plus Satu Cloud, Diatur dari Desktop Anda](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Penyimpanan Google penuh? Pindahkan file Drive ke cloud lain — salin, verifikasi, lalu hapus](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)

<CloudSupportGrid />
