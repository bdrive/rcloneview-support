---
slug: google-photos-alternative-android-backup-own-cloud-no-server-rcloneview
title: "不需伺服器的 Google Photos 替代方案：把 Android 照片備份到你自己的雲端 — Backblaze B2、OneDrive 或你的 NAS"
authors:
  - alex
description: "不需伺服器的 Google Photos 替代方案：RcloneView Mobile 自動把 Android 照片與影片備份到 Backblaze B2、OneDrive 或 Synology NAS。"
keywords:
  - 不需伺服器的 Google Photos 替代方案
  - 把 Android 照片備份到自己的雲端
  - Android 照片備份到 Backblaze B2
  - Android 照片備份到 Synology NAS
  - Android 照片備份到 OneDrive
  - 不需 Docker 的自架照片備份
  - Android 自動照片備份 App
  - RcloneView Mobile Media Backup
  - 檢查照片備份完整性
  - RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - android
  - backup
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 不需伺服器的 Google Photos 替代方案：把 Android 照片備份到你自己的雲端 — Backblaze B2、OneDrive 或你的 NAS

:::tip[快速解答]

- 安裝 RcloneView Mobile，新增 Backblaze B2、OneDrive 或你的 NAS，然後開啟 **Media Backup**（PLUS）：手機上的新照片與影片以及既有的照片與影片都會上傳到你選擇的資料夾。不需架設任何東西、不需 Docker、不需帳戶。
- 在 App 中共七個步驟。準備好雲端的登入資訊或金鑰，第一次執行請在 Wi-Fi 下進行。
- 新增雲端與瀏覽檔案免費。Media Backup、Check backup integrity 與 Free up space 屬於 PLUS（Android：授權金鑰，或從 RcloneView Desktop 以 QR 匯入）。
- **取得 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

手機一直提醒 Google 儲存空間已滿，常見的出路是 Immich 這類自架相簿，但它需要一台你自己安裝並持續運作的伺服器。你想要的更簡單：把 Android 手機上的每張照片與每段影片自動複製到你已經掌控的儲存空間，無論是 Backblaze B2 儲存貯體、本來就在付費的 OneDrive 方案，還是放在櫃子裡的 Synology NAS。

<!-- truncate -->

## 開始之前

- 一支 Android 7.0 或更新版本的 Android 手機。選用的最後一步 Free up space（PLUS）需要 Android 11+。
- 一個目的地及其登入資訊：
  - **Backblaze B2：** Application Key ID 與 Application Key（[取得方式](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)）。
  - **OneDrive：** 你的 Microsoft 帳戶；登入在 App 內的瀏覽器中完成。
  - **Synology NAS：** 開啟 SFTP 或 WebDAV，並準備使用者名稱與密碼（[SFTP 設定](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)）。
- PLUS 授權：Media Backup（PLUS）需要授權，且 RcloneView Mobile 沒有 App 內試用。
- 第一次執行會上傳手機上已有的全部內容，請準備 Wi-Fi 並為手機充好電。

它不做什麼：它備份的是儲存在手機上的照片與影片。只存在於 Google Photos 的照片不會被動到，第三方 App 也無法透過 Google 的 API 取出它們：自 2025 年 3 月 31 日起，Google Photos Library API 只管理連線的 App 自己上傳的媒體（截至 2026 年 12 月，[Google 的公告](https://developers.google.com/photos/support/updates)）。要匯出這些照片請使用 Google Takeout（[Takeout + RcloneView 指南](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)）。本指南不會連線 Google Photos 遠端。

## 開始設定

### 步驟 1 — 安裝 App 並啟用 PLUS

1. 從 Google Play 安裝 **RcloneView: Photo Backup**。
2. 啟用 PLUS。Android 上沒有 App 內購買：使用 **Register license**（電子郵件加 16 字元金鑰），或若 RcloneView Desktop 已有你的 PLUS 授權，使用 **Import QR from desktop**。

現在你應該能在 **Settings** 中看到授權狀態。

### 步驟 2 — 新增你的雲端

1. 在導覽畫面選擇 **Add manually**（若你的遠端已在 RcloneView Desktop 中，選擇 **Import**）。
2. 在 "Add a cloud" 的搜尋框中輸入服務商，例如 "B2"、"OneDrive" 或 "SFTP"。
3. 填寫表單：B2 需要金鑰組；OneDrive 會開啟登入頁面；SFTP 或 WebDAV 需要 NAS 位址、使用者名稱與密碼。

現在你應該能在 **Home** 分頁的 "My clouds" 下看到該雲端。開啟一次並瀏覽某個資料夾，確認登入有效。憑證保存在 Android Keystore 中。

### 步驟 3 — 開啟 Media Backup 並允許存取照片

1. 點選 **Media Backup** 分頁。
2. 依照介紹操作，並在 Android 詢問時允許存取照片與影片。

現在你應該看到設定從 "Where do we back up?" 開始。Media Backup 會讀取保留位置資訊的原始檔案。

### 步驟 4 — 選擇備份位置

1. 在 "Where do we back up?" 下，選擇步驟 2 的雲端。
2. 設定備份資料夾，例如 `media-backup`，並查看路徑預覽。

現在你應該看到所選雲端被醒目標示，下方顯示完整的目的地路徑。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup：Where do we back up? 畫面，已選取 Home NAS WebDAV，列出 SFTP Server、S3 Archive 與 Encrypted NAS，備份資料夾為 media-backup 並顯示路徑預覽" class="img-phone img-center" />

一支手機只備份到一個目的地。如果想要第二份副本，就在這裡備份到一個雲端，再從那裡繼續複製，例如使用 App **Sync** 分頁中的雲端到雲端 Sync 工作（PLUS）。

### 步驟 5 — 選擇資料夾結構

1. 在 "Folder layout" 下，選擇 **Year / Month folders**（預設）、**Year / Month / Day folders** 或 **Flat folder**。

現在你應該在摘要中看到所選結構。Year / Month 讓 NAS 或 B2 儲存貯體在多年後依然方便瀏覽。

### 步驟 6 — 設定備份規則

1. 在 "Backup rules" 下，除非你有無限行動數據，否則保持 **Only on Wi-Fi** 開啟（預設）。
2. 將 **Minimum battery** 維持在 30% 或調高。
3. 選擇要包含的內容：**Photos** 與 **Videos** 預設開啟；螢幕截圖預設關閉。

現在你應該在最後一步之前看到規則摘要。

### 步驟 7 — 開始備份

1. 點選 **Start backup**。
2. 等待 "Looking through your media" 掃描媒體庫，隨後開始上傳。

現在你應該看到進度計數，最後顯示完成項目、0 個待處理與 0 個錯誤。

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup 已完成：DONE 48/48 items，Done 48、Pending 0、Errors 0，以及備份規則與 Check backup integrity 卡片" class="img-phone img-center" />

檔案以原始格式上傳。HEIC 仍是 HEIC，RAW+JPG 成對的檔案都會保留。App 從不刪除雲端檔案。

## 讓它在 Android 上持續執行

Android 以前景服務執行 Media Backup，因此關閉 App 後它仍會繼續運作。但手機廠商的省電功能仍可能讓它停止。開啟 App 的電池設定，把電池用量設為 **Unrestricted**，這也是 App 自己建議的設定。如果上傳停滯一天，App 會以 "Backup hasn't progressed for a day" 提醒你。

## 確認是否成功

1. 在 **Media Backup** 分頁中，找到比較手機媒體與雲端副本的 "Check backup integrity"（PLUS），點選 **Run check now**。
2. 等待結果。

現在你應該看到附有數量的 "All items verified"。如果結果是 "Missing files detected"，檢查會替你重新上傳缺少的項目。開啟 **Monthly auto check** 後會自動執行。

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="執行 Check backup integrity 後的 RcloneView Mobile：底部提示列顯示 All items verified (48)" class="img-phone img-center" />

你也可以在 **Home** 分頁中開啟該雲端，瀏覽 `Year/Month` 資料夾查看檔案。

**取得 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone 與 Android

| | Android | iPhone |
|---|---|---|
| 背景備份 | 前景服務；把電池用量設為 "Unrestricted" | iOS 決定 App 何時可以執行，因此大部分上傳發生在 App 開啟時 |
| Free up space | Android 11+ | 可用 |
| 取得 PLUS | 授權金鑰，或從桌面版以 QR 匯入 | App 內購買、授權金鑰或 QR 匯入 |

## 更進一步：釋放手機空間

備份驗證完成後，**Free up space** 只會從手機移除與雲端副本一致的項目（"Only items that match their cloud copy are removed"）。點選 **Start check**，檢視清單，然後點選 `Remove {count} ({size})`。每個項目都會先與雲端再次核對，在 Android 上被移除的照片會在系統垃圾桶與 App 的 **Trash** 中保留 30 天。雲端副本永遠不會被動到。當 Google Photos 是目的地時無法使用。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 螢幕關閉後備份停止 | 省電功能限制了 App | 把電池用量設為 **Unrestricted** |
| "Backup hasn't progressed for a day" | 沒有 Wi-Fi，或電量低於最低值 | 連上 Wi-Fi 並充電，或調整 **Backup rules** |
| 某個項目顯示失敗原因 | 登入已過期或無法連到目的地 | 點選 **Retry**；如果登入已過期，重新驗證該雲端 |
| "Media backup is a PLUS feature" | 這支手機沒有 PLUS 授權 | **Register license**，或從 RcloneView Desktop 以 QR 匯入 |
| "Missing files detected" | 部分上傳沒有到達雲端 | 讓完整性檢查重新上傳，然後再執行一次 |

## 常見問題

**需要伺服器嗎？** 不需要。Immich 需要伺服器；RcloneView Mobile 支援 68 個雲端，不需中繼伺服器與帳戶，直接與你的雲端或 NAS 通訊。

**它會搬走 Google Photos 中已有的內容嗎？** 不會。它備份手機上的新媒體與既有媒體。只存在於 Google Photos 的照片請使用 Google Takeout。

**可以略過某些照片嗎？** 可以：為項目標記 **Exclude from backup**，它們會顯示在 "Excluded" 篩選器下。

## 哪些免費，哪些需要 PLUS

- 新增雲端、從桌面版以 QR 匯入、瀏覽與傳輸：免費。
- Media Backup：PLUS。
- Check backup integrity：PLUS（Media Backup 的一部分）。
- Free up space：PLUS（Android 上需要 Android 11+）。

iPhone：透過 App 內購買取得 PLUS。Android：使用授權金鑰，或從 RcloneView Desktop 以 QR 匯入來啟用。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

已經在電腦上使用 RcloneView？不必在手機上輸入金鑰，只要一個 QR 碼（**Send to Mobile**）就能從 RcloneView Desktop 匯入所有遠端，而且一個 PLUS 授權可同時用於兩個 App。想了解包括串流與同步在內的概覽，請閱讀 [RcloneView Mobile：備份、串流與同步你的手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**取得 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**相關指南：**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView Mobile：用你自己的雲端備份、串流與同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [如何把 Google Photos 備份到外接硬碟或 NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Synology → 雲端，輕鬆搞定：用 RcloneView 進行異地備份與同步](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
