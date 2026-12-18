---
slug: gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview
title: "GoPro 訂閱替代方案：把手機裡的影片片段備份到你自己的雲 — Google Drive、OneDrive 或 Backblaze B2"
authors:
  - kai
description: "GoPro 訂閱替代方案：RcloneView Mobile 把手機裡的運動相機片段備份到 Google Drive、OneDrive 或 Backblaze B2，並進行校驗。"
keywords:
  - GoPro 訂閱替代方案 把手機裡的影片片段備份到你自己的雲
  - GoPro 訂閱替代方案
  - 將手機中的 GoPro 片段備份到 Google Drive
  - 將運動相機影片備份到 OneDrive
  - 將手機影片備份到 Backblaze B2
  - 無需訂閱備份運動相機素材
  - Android iPhone 自動備份影片到自己的雲
  - RcloneView Mobile Media Backup 影片
  - 在雲端校驗手機影片備份
tags:
  - RcloneView
  - mobile
  - backup
  - google-drive
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# GoPro 訂閱替代方案：把手機裡的影片片段備份到你自己的雲 — Google Drive、OneDrive 或 Backblaze B2

:::tip[快速回答]

- 先從相機的應用把片段儲存到手機相簿，然後讓 RcloneView Mobile 的 **Media Backup**（PLUS）把每一張新照片和每一段新影片複製到 Google Drive、OneDrive 或 Backblaze B2 中的一個資料夾。
- 在手機上五步完成：啟用 PLUS、新增雲、選擇資料夾、佈局和規則。**Check backup integrity**（PLUS）確認每個片段都已到達。
- 新增雲和瀏覽雲是免費的。iPhone：應用內購買。Android：授權金鑰，或從 RcloneView Desktop 掃碼匯入。[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

你用運動相機拍攝，透過相機的應用把精彩片段傳到手機上，而唯一的另一份副本放在你正考慮退訂的訂閱雲裡。你希望這些片段存放在你已經付費或自己掌控的儲存中，並且能在 4K 檔案傳到一半就斷線的酒店和營地 Wi-Fi 上完成上傳。

<!-- truncate -->

## 開始之前

- **片段必須在手機相簿中。** Media Backup（PLUS）讀取 iPhone 的照片和 Android 的相簿。請從 GoPro Quik 應用（或 DJI 的應用）把每個片段儲存或匯出到那裡。RcloneView 不會連線相機或 GoPro 的雲，也無法從中匯入。
- **準備退訂？** 退訂前請檢視 GoPro 的條款，瞭解存放在他們雲中的素材會怎樣。
- 執行 iOS 15 或更高版本，或 Android 7.0 或更高版本的**手機**。
- **雲帳戶：** Google Drive、OneDrive，或帶有 **Application Key ID** 和 **Application Key** 的 Backblaze B2 儲存桶（[Backblaze：建立應用金鑰](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)）。
- **PLUS 授權。** Media Backup 需要它，且應用沒有應用內試用。

## 設定

### 第 1 步 — 安裝應用並啟用 PLUS

1. 從 Google Play 或 App Store 安裝 **RcloneView: Photo Backup**。
2. iPhone：在應用內購買 PLUS（「Plus Yearly」或「Plus Lifetime」）。Android：開啟 **Settings** › License Management，使用 **Register license**（電子郵件和 16 位金鑰）或 **Import QR from desktop**。

現在 **Settings** 中應顯示你的授權，而不是「Using RcloneView for free」。

### 第 2 步 — 新增你的雲

1. 在引導介面點按 **Add manually**，或從 **Home** 開啟 **Add a cloud** 選擇器。
2. **Google Drive 或 OneDrive：** 在搜尋框中輸入名稱，選中它，然後在應用內瀏覽器中登入。
3. **Backblaze B2：** 搜尋 `b2`，選中它，把 Key ID 填入 `account`，Application Key 填入 `key`（[rclone B2](https://rclone.org/b2/)）。
4. 為遠端命名，例如 `ClipsB2`，然後儲存。

現在應能在 **Home** 選項卡的「My clouds」下看到該雲。該應用無需中間伺服器即可直接連線 68 個雲。已經在 RcloneView Desktop 中設定好了？改為點按 **Import**，掃描 **Send to Mobile** 二維碼並輸入 6 位 PIN；無需再次登入。

手機上的 Google Drive 透過 rclone 的共享 OAuth 客戶端登入，因此我們無法保證該登入能穩定保持多久。如果想要一個無需操心的歸檔，B2 使用的是金鑰。

### 第 3 步 — 選擇目標資料夾

1. 開啟 **Media Backup** 選項卡，完成介紹頁面，並允許存取照片和影片。
2. 在「Where do we back up?」下選擇你的雲並輸入資料夾，例如 `action-cam`。

現在應能看到已選中的雲和資料夾。每部手機只有一個備份目標，所以請選擇你想保留的雲。

### 第 4 步 — 選擇資料夾佈局

1. 在「Folder layout」下保持 **Year / Month folders**。

現在摘要中應顯示該佈局。七月的旅行會存到 `2026/07`。

### 第 5 步 — 設定規則並開始

1. 在「Backup rules」下保持 **Only on Wi-Fi** 開啟（預設），這樣 4K 片段永遠不會消耗移動資料。
2. 將 **Minimum battery** 保持在 30%。
3. 保持 **Videos** 開啟。如果只想要片段，就關閉 **Photos**；截圖預設關閉。
4. 點按 **Start backup**。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile 的 Backup rules 介面：Only on Wi-Fi 開啟，Minimum battery 30%，Photos 和 Videos 開啟，Screenshots 關閉，以及 Start backup 按鈕" class="img-phone img-center" />

現在應用掃描相簿時應顯示「Looking through your media」，隨後顯示上傳數量。新的和已有的片段都會以原始格式上傳。

## 用旅途中的 Wi-Fi 上傳大片段

- **上傳失敗：** Media Backup 會用通俗的語言說明每次失敗的原因，並提供 **Retry**。連上更好的 Wi-Fi 後點按它。
- **暫停：** 你可以隨時暫停備份，即使它正在等待 Wi-Fi 或充電。
- **停滯：** 如果一整天都沒有進展，你會收到「Backup hasn't progressed for a day」。
- **Android：** 備份會在後臺持續執行。如果手機廠商的電池管理器把它停掉，請將應用的電池使用設為 **Unrestricted**。
- **iPhone：** iOS 決定應用何時可以在後臺工作，因此大部分上傳都在應用開啟時進行。旅途中，請在手機夜間充電時連上 Wi-Fi 並開啟應用。

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile 的 Media backup 介面，顯示 DONE 48 of 48 items、使用 Year / Month 資料夾和 Photos + Videos 的目標資料夾、Done 48、Pending 0、Errors 0、備份規則以及 Check backup integrity 卡片" class="img-phone img-center" />

截圖使用的是演示用的 WebDAV 目標；你的介面會顯示你的雲和資料夾。**Done**、**Pending** 和 **Errors** 讓你一眼看出是否還有片段在排隊。

**獲取 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 檢查是否成功

1. 在 **Home** 選項卡上開啟你的雲，進入 `action-cam/2026/…`。你的片段應該在那裡。
2. 在 **Media Backup** 選項卡上點按 **Check backup integrity**（PLUS），然後點按 **Run check now**。應用會比較手機上的媒體和雲端。
3. 開啟 **Monthly auto check**。

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="完整性檢查後顯示 All items verified (48) 訊息的 RcloneView Mobile Media backup 介面" class="img-phone img-center" />

現在應能看到「All items verified (N)」。「Missing files detected」表示有些片段沒有到達；檢查會重新上傳它們。

## iPhone 與 Android

| | Android | iPhone |
|---|---|---|
| 後臺備份 | 持續執行；將電池使用設為 **Unrestricted** | 視時機而定；大部分上傳在應用開啟時進行 |
| 照片存取 | 讀取帶位置資料的原件 | 如果授予了有限存取，顯示「Only the photos you selected will be backed up」 |
| 獲取 PLUS | 授權金鑰，或從 RcloneView Desktop 掃碼匯入 | 應用內購買、授權金鑰或掃碼匯入 |

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 某個片段一直沒有出現在備份中 | 它仍只在相機的應用裡，不在相簿中 | 把它儲存到手機的照片或相簿，然後等待下一次掃描 |
| 「Media backup is a PLUS feature」 | 手機上沒有 PLUS 授權 | 啟用 PLUS（第 1 步） |
| 上傳等待了好幾個小時 | **Only on Wi-Fi** 已開啟而手機在使用移動資料，或電量低於 30% | 連線 Wi-Fi 並充電；在 iPhone 上保持應用開啟 |
| Media Backup 中有失敗項 | 上傳途中 Wi-Fi 斷開 | 在穩定的連線下點按 **Retry** |
| Google Drive 上傳停止並出現登入提示 | 登入已過期 | 在該遠端上點按 **Re-authenticate** |

## 常見問題

**如果我在手機上刪除了片段，雲端也會被刪除嗎？** 不會。Media Backup 只做複製：「We never delete cloud files」。

**之後可以把片段從手機上清掉嗎？** 可以，使用 Media Backup 中的 **Free up space**（PLUS）。它只刪除與雲端副本一致的專案，這些專案會在手機回收站中保留 30 天。如果開啟了 iCloud 照片，刪除也會同步到 iCloud。在 Android 上需要 Android 11+。

## 哪些免費，哪些需要 PLUS

- 新增 Google Drive、OneDrive 或 B2，從桌面掃碼匯入，瀏覽和傳輸：免費
- Media Backup：PLUS
- Check backup integrity：PLUS
- Free up space：PLUS（Android 上需 Android 11+）

iPhone：透過應用內購買獲得 PLUS。Android：授權金鑰，或從 RcloneView Desktop 掃碼匯入。請參閱 [價格](https://rcloneview.com/src/pricing.html)。

## 下一步

也在電腦上剪輯？RcloneView Desktop 用一個二維碼就能把所有遠端傳送到手機，一個 PLUS 授權可同時用於兩個應用。參見 [RcloneView Mobile：備份、流式播放和同步你的手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**獲取 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源：** [rclone B2](https://rclone.org/b2/) · [Backblaze：建立應用金鑰](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**相關指南：**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [不丟照片也能釋放 iPhone 儲存空間：只刪除雲端已校驗的內容](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [將 Android 照片備份到 OneDrive，然後安全釋放手機空間](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)
- [無需先下載，直接把原始素材傳送到影片剪輯師的 Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
