---
slug: upload-phone-files-to-nas-or-s3-manually-free-rcloneview
title: "將手機上的照片和檔案上傳到 NAS 或 S3 儲存貯體(免費)— 使用 RcloneView Mobile 逐步操作"
authors:
  - steve
description: "使用 RcloneView Mobile 免費將手機上的照片和檔案上傳到 NAS 或 S3 儲存貯體:新增儲存空間、選擇檔案,並在 Transfers 中追蹤。"
keywords:
  - 將手機上的照片和檔案上傳到 NAS 或 S3 儲存貯體(免費)
  - 從手機上傳照片到 NAS
  - 從 iPhone 上傳檔案到 S3 儲存貯體
  - 上傳到 S3 儲存貯體的 Android App
  - 透過 WebDAV 將手機照片上傳到 Synology NAS
  - 從手機上傳照片到 Wasabi
  - 免費 S3 上傳 App iPhone Android
  - RcloneView Mobile 上傳
  - 手機到 NAS 檔案傳輸 App
tags:
  - RcloneView
  - mobile
  - nas
  - s3
  - photography
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 將手機上的照片和檔案上傳到 NAS 或 S3 儲存貯體(免費)— 使用 RcloneView Mobile 逐步操作

:::tip[快速解答]

- 把你的 NAS(WebDAV、SFTP 或 SMB)或 S3 儲存貯體(Amazon S3、Wasabi 及其他 S3 相容儲存)加入 RcloneView Mobile,開啟目標資料夾,點選上傳並選擇 **Photos & videos**、**Take photo** 或 **Files**。
- 共五個步驟。準備好 NAS 位址、使用者與密碼,或儲存貯體的存取金鑰、私密金鑰與端點。不需要帳戶,中間沒有伺服器。
- 手動上傳以及具備 **Retry** 的 **Transfers** 分頁是 Free。整個相機膠卷的自動備份是 Media Backup(PLUS)。

:::

你在外景拍攝,在手機上挑出精選:幾張照片、幾段影片,也許還有從相機匯入「檔案」App 的 RAW 檔。你希望這些原始檔放在家裡的 NAS 和異地的 S3 儲存貯體,兩份副本都由你掌控,而且不想只為了搬移它們去訂閱一個 App。

<!-- truncate -->

## 開始之前

- iOS 15.0 或更新版本的 iPhone,或 Android 7.0 或更新版本的 Android 手機。
- **NAS:** 手機能連到的檔案服務,以及對共用資料夾有寫入權限的使用者。在 Synology 上,可以是 [WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) 套件、SFTP 或 SMB。
- **儲存貯體:** 能寫入該儲存貯體的存取金鑰 ID 與私密存取金鑰,以及儲存貯體的區域與端點。
- 首次設定約五分鐘。之後每次上傳只要點三下。

## 設定

### 步驟 1 — 安裝 RcloneView Mobile

1. 從 Google Play 或 App Store 安裝 **RcloneView: Photo Backup**。
2. 開啟它。不需註冊:引導畫面提供 **Import**、**Add manually** 和 **Maybe later**。

現在你應該看到引導畫面 "Your desktop, in your hand."。

已經在 RcloneView Desktop 中加入了 NAS 和儲存貯體?點選 **Import**,然後在電腦上的 **Remote** 分頁中點選 **Send to Mobile**,掃描 QR 碼並輸入 6 位數 PIN。QR 碼 60 秒後過期。兩個遠端會一次匯入,你可以直接跳到步驟 4。

### 步驟 2 — 新增 NAS

1. 點選 **Add manually**。**Add a cloud** 選擇器涵蓋 App 支援的 68 種雲端,並以 "Frequently used"、"Object Storage"、"File Servers"、"Cloud Drives" 和 "Wrappers" 分組開啟。
2. 在 "File Servers" 下,點選你的 NAS 提供的協定。這裡使用 WebDAV。
3. 填寫表單:
   - **Remote name:** `My NAS`
   - **Url:** 含 `https://` 與 WebDAV Server 套件中設定之連接埠的 NAS 位址,格式為 `https://nas.example.com:port`
   - **User** 與 **Pass:** 可以寫入共用資料夾的 NAS 使用者
4. 點選 **Save and verify**。

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile 的 Add WebDAV 表單:Remote name 為 My NAS,Url 為 https://nas.example.com/webdav,User 為 demo,Pass 為空,以及 Advanced settings 與 Save and verify 按鈕" class="img-phone img-center" />

現在你應該在 **Home** 分頁的 "My clouds" 下看到 `My NAS`。密碼存放在 iOS Keychain 或 Android Keystore;App 不會在手機上保留 rclone.conf 檔案。

對於 SFTP,表單會要求填寫 rclone 的 `host`、`user` 和 `pass`;對於 SMB,共用名稱是路徑的第一個資料夾([rclone SFTP](https://rclone.org/sftp/)、[rclone SMB](https://rclone.org/smb/))。

### 步驟 3 — 新增 S3 儲存貯體

1. 再次開啟 **Add a cloud** 選擇器,在搜尋框輸入 `S3`,或在 "Object Storage" 下尋找。
2. 點選你的供應商卡片,例如 Amazon S3 或 Wasabi。
3. 填寫表單中顯示的欄位。它們是 rclone 的 S3 選項([rclone S3](https://rclone.org/s3/)):`access_key_id`、`secret_access_key`、`region`,若是 Wasabi 還有儲存貯體所在區域的 `endpoint`。截至 2026 年 12 月,Wasabi 的[服務 URL 清單](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)列出 US East 1 為 `s3.wasabisys.com`。
4. 為它命名,例如 `Offsite Bucket`,然後儲存。

現在你應該在 **Home** 分頁上看到 `Offsite Bucket` 位於 `My NAS` 旁邊。開啟它:你的儲存貯體會顯示為最上層資料夾。

### 步驟 4 — 開啟目標資料夾

1. 在 **Home** 點選 `My NAS`,瀏覽到這次拍攝的資料夾,例如 `Photos/2026 Summer`。
2. 如果還不存在,使用 **New folder**。

<img src="/support/images/en/captures/ios/file-browser-photos-list-ios-dark-01.png" alt="RcloneView Mobile 檔案瀏覽器位於 Home NAS WebDAV、Photos、2026 Summer,列出 IMG_2041 至 IMG_2049 的 jpg 檔案及其大小、日期與上傳按鈕" class="img-phone img-center" />

現在你應該看到資料夾內容及其大小與日期。截圖使用名為 Home NAS WebDAV 的示範遠端。

### 步驟 5 — 上傳檔案

1. 點選上傳按鈕。面板會顯示目標資料夾和三種來源。
2. 選擇來源:
   - **Photos & videos** — 從照片圖庫挑選照片和影片。
   - **Take photo** — 現在拍攝,並直接上傳到此資料夾。
   - **Files** — 從「檔案」App(iPhone)或檔案選擇器(Android)挑選文件或 RAW 檔。

<img src="/support/images/en/captures/ios/upload-source-sheet-ios-dark-01.png" alt="目標為 Home NAS WebDAV、Documents 的 RcloneView Mobile 上傳面板,含 Photos and videos、Take photo 與 Files 選項" class="img-phone img-center" />

3. 選取檔案並確認。

現在你應該在 **Transfers** 分頁中看到上傳項目位於 "Preparing" 和 "In progress",接著進入 "Recently completed"。如果資料夾中已有同名檔案,**Add numbers and continue** 會保留兩個檔案。

### 製作第二份副本

對 `Offsite Bucket` 重複步驟 4 和 5。從手機再上傳一次:檔案瀏覽器中的 **Move** 和 **Copy** 只在同一個雲端內有效,因此無法把 NAS 資料夾複製到儲存貯體。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 確認是否成功

1. 開啟 `My NAS` 和拍攝資料夾。每個檔案都應列出大小與日期。
2. 開啟 **Transfers** 分頁。"Failed" 下應該沒有任何項目。**Transfer history** 在關閉 App 後仍會保留紀錄。
3. 想與編輯分享的檔案,點選它,選擇 **Get info** 和 **Copy path**。

## iPhone 與 Android

| | iPhone | Android |
|---|---|---|
| 上傳來源 | **Photos & videos**、**Take photo**、**Files** | 相同 |
| App 中的 "My device" | 僅 App 本身的資料夾:檔案 > 我的 iPhone > RcloneView | 授予 "All files access" 後為整個共用儲存空間 |
| **Download** 儲存位置 | 檔案 App > RcloneView | Download/RcloneView |
| 取得 PLUS | App 內購買 | 授權金鑰,或從 RcloneView Desktop 以 QR 匯入 |

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| NAS 的 **Save and verify** 失敗 | URL、連接埠、使用者或密碼錯誤,或 WebDAV/SFTP/SMB 服務未開啟 | 在電腦上以同一使用者開啟同一位址,修正表單後重新驗證 |
| 在外面時上傳進入 "Failed" | NAS 位址只在家中網路可用 | 回到家中 Wi-Fi 後點選 **Retry all** |
| 儲存貯體為空或開啟時出錯 | `region` 或 `endpoint` 錯誤,或金鑰沒有寫入權限 | 從供應商的區域清單複製端點,並檢查金鑰權限 |
| 出現 "Re-authenticate" | 雲端登入已過期 | 點選它重新登入;遠端設定會保留 |
| "Media backup is a PLUS feature" | 你在 Free 下開啟了 **Media Backup**(PLUS)分頁 | 從檔案瀏覽器手動上傳仍是 Free;Media Backup(PLUS)需要 PLUS 授權 |

## 更進一步

手動上傳適合精選的拍攝內容。如果你希望每張新照片和影片都自動離開手機,那就是 **Media Backup**(PLUS):它會把相機膠卷中新的和既有的項目複製到你選定的一個資料夾,從不刪除雲端檔案,並備份 RAW+JPG 配對中的兩個檔案。之後,**Sync** 分頁中的 Sync 作業(PLUS)可以把該資料夾從 NAS 複製到儲存貯體,實現雲端到雲端複製。

## 哪些免費,哪些需要 PLUS

- 新增 NAS 或 S3 儲存貯體,以及從 RcloneView Desktop 以 QR 匯入:Free。
- 在同一個雲端內瀏覽、上傳、下載、**New folder**、重新命名、移動和複製:Free。
- **Transfers** 分頁、**Retry** 和 **Transfer history**:Free。
- Media Backup 和 Sync 作業:PLUS。

iPhone:以 App 內購買取得 PLUS。Android:使用授權金鑰,或從 RcloneView Desktop 以 QR 匯入來啟用。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

拍攝內容已經放到 NAS 和儲存貯體後,閱讀 [RcloneView Mobile:用你自己的雲端備份、串流和同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud),看看 App 還能用這兩個遠端做什麼。已經在用 RcloneView Desktop?用一個 QR 碼就能把它的所有遠端匯入手機,一個 PLUS 授權同時涵蓋兩個 App。

**取得 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源:** [rclone S3](https://rclone.org/s3/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone SMB](https://rclone.org/smb/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) · [Wasabi 服務 URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**相關指南:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [AWS S3 與 S3 相容儲存](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [自動將 Android 照片備份到 Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [RcloneView Mobile:用你自己的雲端備份、串流和同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [居家 3-2-1 備份:一台 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
