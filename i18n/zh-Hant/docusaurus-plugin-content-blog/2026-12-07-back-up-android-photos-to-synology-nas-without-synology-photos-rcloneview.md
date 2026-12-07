---
slug: back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview
title: "將 Android 照片自動備份到 Synology NAS（不需要 Synology Photos）— 透過 SMB、SFTP 或 WebDAV"
authors:
  - casey
description: "使用 RcloneView Mobile 透過 SMB、SFTP 或 WebDAV 將 Android 照片自動備份到 Synology NAS — 不需要 Synology Photos，只要一個共用資料夾和這個 App。"
keywords:
  - 將 Android 照片自動備份到 Synology NAS（不需要 Synology Photos）
  - Android 照片備份到 Synology NAS
  - 不用 Synology Photos 備份 Android 照片
  - 透過 SMB 備份 Android 照片
  - 透過 SFTP 備份 Android 照片
  - 透過 WebDAV 備份 Android 照片
  - Synology NAS 照片備份 Android App
  - RcloneView Mobile Media Backup NAS
  - 手機自動備份到家用 NAS
tags:
  - RcloneView
  - mobile
  - android
  - synology
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 將 Android 照片自動備份到 Synology NAS（不需要 Synology Photos）— 透過 SMB、SFTP 或 WebDAV

:::tip[快速解答]

- RcloneView Mobile 透過 SMB、SFTP 或 WebDAV 直接連線到 Synology 上的共用資料夾，**Media Backup**（PLUS）會在背景將新舊照片與影片複製到那裡。除了檔案服務，NAS 上不需安裝任何東西。
- 六個步驟：在 DSM 中準備使用者和資料夾、啟用 PLUS、新增 NAS，然後選擇資料夾、版面配置和規則。請準備好 NAS 位址、使用者名稱與密碼。
- 新增與瀏覽 NAS 免費。Media Backup 屬於 PLUS；在 Android 上可透過授權金鑰，或從 RcloneView Desktop 以 QR 匯入來啟用。

:::

你的 Synology 上已經存放家庭文件和舊筆電的備份，你也想把手機相簿放進去，而不必安裝一套相片管理套件。你需要在手機連上家中 Wi-Fi 時，Android 手機上的每張新照片和每段新影片都自動複製到 NAS 資料夾中。

<!-- truncate -->

## 開始之前

- 一支 Android 7.0 或更新版本的 Android 手機。
- 家用網路中的一台 Synology NAS，以及它的本機位址（例如 `192.168.1.20`）或主機名稱。
- 一個可寫入某個共用資料夾的 DSM 使用者。使用專用使用者和類似 `phone-backup` 的資料夾，可讓備份與其他資料分開。
- 在 DSM 中開啟一種檔案服務：SMB、SFTP 或 WebDAV（見下表）。
- PLUS 授權：Media Backup（PLUS）需要它，且 App 內沒有試用。
- 第一次執行會上傳整個相簿：請在 Wi-Fi 下、手機充電時開始。

備份會將一般檔案寫入共用資料夾。NAS 上不需要 Synology Photos 或其他套件。

## 選擇手機連線到 NAS 的方式

RcloneView Mobile 透過 rclone 的協定後端連線到 NAS，這些後端屬於其支援的 68 個雲端。請選擇你的 NAS 已經提供的那一種。

| 協定 | 在 DSM 中開啟 | App 表單要求填寫的內容 |
|---|---|---|
| SMB | SMB 服務（[Synology：Windows/macOS 檔案服務](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_winmacnfs_winmac)）。如果你的電腦已經能開啟 NAS 共用資料夾，表示它已開啟 | `host`、`user`、`pass`；共用名稱是路徑中的第一個資料夾（[rclone SMB](https://rclone.org/smb/)） |
| SFTP | SFTP 服務（[Synology：SFTP](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_ftp_sftp)） | `host`、`user`、`pass`，若改過連接埠還需 `port`（[rclone SFTP](https://rclone.org/sftp/)） |
| WebDAV | WebDAV Server 套件（[Synology：WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)） | **Url**、**User**、**Pass**（[rclone WebDAV](https://rclone.org/webdav/)） |

像 `192.168.1.20` 這樣的本機位址只能在家用網路內連到 NAS。在其他地方進行的上傳會失敗並等待 **Retry**，這正適合每晚回家的手機。

## 開始設定

### 步驟 1 — 在 NAS 上準備使用者和資料夾

1. 在 DSM 中為備份建立共用資料夾，例如 `phone-backup`。
2. 授予你的 DSM 使用者對它的讀取/寫入權限。
3. 開啟你在上方選擇的檔案服務。

現在你應該能在電腦上用該使用者的密碼開啟 `phone-backup`。

### 步驟 2 — 安裝 App 並啟用 PLUS

1. 從 Google Play 安裝 **RcloneView: Photo Backup**。
2. 在 **Settings** 中開啟 License Management，使用 **Register license**（你的電子郵件和 16 位元金鑰）。如果你電腦上的 RcloneView Desktop 已有 PLUS，**Import QR from desktop** 會把授權連同遠端一併帶過來。

現在你應該會在 **Settings** 中看到你的授權，而不是 "Using RcloneView for free"。

### 步驟 3 — 新增 NAS

1. 在導覽畫面點選 **Add manually**，或稍後開啟 **Add a cloud** 選擇器。
2. 在 "File Servers" 下尋找，或在搜尋框中輸入 `WebDAV`、`SFTP` 或 `SMB`。
3. 為遠端命名，例如 `My NAS`，並依表格填寫欄位。WebDAV 的 **Url** 是 NAS 位址加上 WebDAV Server 連接埠和 `https://`。
4. 點選 **Save and verify**。

現在你應該會在 **Home** 分頁的 "My clouds" 下看到 `My NAS`。開啟它並瀏覽到 `phone-backup`，確認該使用者能看到這個資料夾。

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile 的 Add WebDAV 表單，遠端名稱為 My NAS，Url 為 https://nas.example.com/webdav，使用者為 demo，Pass 欄位空白，並有 Advanced settings 與 Save and verify 按鈕" class="img-phone img-center" />

截圖中的位址僅為範例。密碼會儲存在 Android Keystore 中。

RcloneView Desktop 裡已經有這台 NAS？改選 **Import**，掃描 **Send to Mobile** 的 QR 碼並輸入 6 位數 PIN。這樣就不用手動輸入位址和密碼。

### 步驟 4 — 將 Media Backup 指向 NAS 資料夾

1. 點選 **Media Backup** 分頁，瀏覽介紹頁面並允許存取照片和影片。
2. 在 "Where do we back up?" 下選擇 `My NAS`。
3. 在共用資料夾中設定備份資料夾，例如 `phone-backup/media-backup`（使用 SMB 時，共用名稱排在最前面）。

現在你應該看到 NAS 已選取，預覽中顯示完整的目標路徑。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 畫面，已選取 Home NAS WebDAV 遠端，同時列出 SFTP Server、S3 Archive 與 Encrypted NAS，備份資料夾為 media-backup，並顯示路徑預覽" class="img-phone img-center" />

截圖使用的是名為 Home NAS WebDAV 的示範遠端；你的清單中會顯示 `My NAS`。一支手機只有一個備份目標。在這裡選擇 NAS，需要第二份副本時再從 NAS 往外複製（見進一步操作）。

### 步驟 5 — 選擇資料夾版面配置

1. 在 "Folder layout" 下保持 **Year / Month folders**。

現在你應該在摘要中看到該版面配置；NAS 上會產生 `2026/12` 這樣的資料夾。

### 步驟 6 — 設定備份規則並開始

1. 在 "Backup rules" 下，保持 **Only on Wi-Fi** 開啟，**Minimum battery** 為 30%。
2. 保持 **Photos** 與 **Videos** 開啟；如需截圖也可開啟。
3. 點選 **Start backup**。

現在你應該會看到 App 掃描相簿時顯示 "Looking through your media"，接著顯示上傳數量。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile 的 Backup rules 畫面，Only on Wi-Fi 開啟，Minimum battery 為 30%，Photos 與 Videos 開啟，Screenshots 關閉，並有 Start backup 按鈕" class="img-phone img-center" />

檔案會以原始格式抵達 NAS：HEIC 不會被轉換，RAW+JPG 成對檔案都會上傳。

## 讓它在背景持續執行

在 Android 上，離開 App 後 Media Backup 會以前景服務繼續執行。手機製造商的電池管理仍可能將其停止，因此請依 App 提示將 App 的電池使用設為 **Unrestricted**。如果一天沒有進度，你會收到提醒 "Backup hasn't progressed for a day"。

## 檢查是否成功

1. 在 **Home** 分頁開啟 `My NAS`，進入 `Year / Month` 資料夾。最新的照片應該在那裡。
2. 在 **Media Backup** 分頁的 "Check backup integrity" 下點選 **Run check now**。App 會比較手機上的媒體與 NAS 上的副本。
3. 開啟 **Monthly auto check**，讓比較自動重複進行。

現在你應該看到 `All items verified ({count})`。"Missing files detected" 表示有些項目沒有送達；檢查會重新上傳它們。

**取得 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone 與 Android

| | Android | iPhone |
|---|---|---|
| 背景備份 | 前景服務；將電池使用設為 **Unrestricted** | 由 iOS 決定 App 何時執行，因此大部分上傳在 App 開啟時進行 |
| 照片存取 | 讀取含位置資訊的原始檔 | 若授予有限存取，則顯示 "Only the photos you selected will be backed up" |
| 取得 PLUS | 授權金鑰，或從 RcloneView Desktop 以 QR 匯入 | App 內購買、授權金鑰或 QR 匯入 |

## 進一步操作

- **Free up space**（PLUS，位於 Media Backup 內）只有在每張照片與其 NAS 副本一致後才會從手機刪除。需要 Android 11+。點選 **Start check**，再點選 `Remove {count} ({size})`；刪除的項目會在系統垃圾桶和 App 的 **Trash** 中保留 30 天。
- **異地副本：** **Sync** 分頁中的 Sync 工作（PLUS）可以將 NAS 上的 `phone-backup` 複製到 Backblaze B2 等雲端。選擇 **Backup** 作為操作，目標端就不會有任何內容被刪除。

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| **Save and verify** 失敗 | 位址、連接埠或密碼錯誤，或檔案服務已關閉 | 在 DSM 中檢查服務，並用同一使用者從電腦登入試試 |
| 外出時上傳失敗 | NAS 位址是家用網路位址 | 回家後點選 **Retry**，或保持 **Only on Wi-Fi** 開啟讓它自動補上 |
| 螢幕關閉後上傳停止 | 電池管理暫停了 App | 將電池使用設為 **Unrestricted** |
| "Media backup is a PLUS feature" | 手機上沒有 PLUS 授權 | 使用 **Register license**，或從 RcloneView Desktop 匯入 QR 碼 |
| 部分項目顯示失敗原因 | 使用者沒有該資料夾的寫入權限 | 授予 DSM 使用者對共用資料夾的讀取/寫入權限，然後點選 **Retry** |

## 常見問題

**在手機上刪除照片後，NAS 上的也會消失嗎？** 不會。Media Backup 只會複製（"We never delete cloud files"）。

**Live Photos 會保留嗎？** 只備份靜態影像。

## 免費功能與需要 PLUS 的功能

- 新增 NAS、從桌面以 QR 匯入以及瀏覽檔案：免費。
- Media Backup 與 Check backup integrity：PLUS。
- Free up space：PLUS（Android 11+）。
- Sync 分頁中的 Sync 工作：PLUS。

iPhone：透過 App 內購買取得 PLUS。Android：使用授權金鑰，或從 RcloneView Desktop 以 QR 匯入來啟用。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

照片已經在 NAS 上了，再在家外保留一份副本：[居家 3-2-1 備份：一台 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) 說明如何在電腦上完成設定。

**取得 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源：** [rclone SMB](https://rclone.org/smb/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone WebDAV](https://rclone.org/webdav/) · [Synology：WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**相關指南：**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [居家 3-2-1 備份：一台 NAS 加一個雲端，從桌面端設定](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView Mobile：用你自己的雲端備份、串流和同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Synology → 雲端，輕鬆完成：用 RcloneView 進行異地備份與同步](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
