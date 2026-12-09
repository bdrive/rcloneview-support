---
slug: stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview
title: "Google 儲存空間已滿？讓新拍的手機相片持續備份到另一個雲端 — OneDrive、Dropbox 或 pCloud"
authors:
  - steve
description: "Google 儲存空間已滿？用 RcloneView Mobile 的 Media Backup，把新拍的手機相片持續備份到 OneDrive、Dropbox 或 pCloud，支援 iPhone 與 Android，逐步說明。"
keywords:
  - 'Google 儲存空間已滿時把新手機相片備份到另一個雲端'
  - Google 儲存空間已滿 手機相片
  - 用 OneDrive 取代 Google 相簿備份手機相片
  - iPhone 相片自動備份到 Dropbox
  - Android 相片備份到 pCloud
  - 不用 Google One 備份家庭相片
  - 相片自動備份到其他雲端
  - RcloneView Mobile Media Backup
  - RcloneView Photo Backup 應用程式
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google 儲存空間已滿？讓新拍的手機相片持續備份到另一個雲端 — OneDrive、Dropbox 或 pCloud

:::tip[快速解答]

- 把手機的相片備份改到一個還有空間的雲端：RcloneView Mobile 的 **Media Backup**（PLUS）會將手機上的相片和影片上傳到 OneDrive、Dropbox 或 pCloud 的資料夾，並持續加入新拍的內容。
- 在 iPhone 或 Android 應用程式中完成六個步驟，然後關閉 Google 相簿的備份，讓新相片不再計入 Google 的配額。請準備好 OneDrive、Dropbox 或 pCloud 的登入資訊。
- 新增雲端和瀏覽檔案是免費的。Media Backup 需要 PLUS：iPhone 透過 App 內購買；Android 透過授權金鑰，或從 RcloneView Desktop 匯入 QR 碼。
- **取得 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

「儲存空間已滿」的橫幅一直跳出來，原因就是孩子們的相片。每個 Google 帳戶的免費儲存空間由 Gmail、Google 雲端硬碟和 Google 相簿共用（[Google One 說明](https://support.google.com/googleone/answer/9312312)，截至 2026 年 12 月），所以每多一段學校表演的影片，信箱的空間也跟著減少。你已經在為 Microsoft 365 家用版、Dropbox 或 pCloud 帳戶付費，更希望新相片存到那裡。

<!-- truncate -->

## 會改變什麼，不會改變什麼

- **範圍是手機上的相片和影片**：已經有的，以及之後拍的每一張。
- **不會搬移你現有的 Google 相簿媒體庫。** 第三方應用程式無法透過 Google 的 API 讀取它：自 2025 年 3 月 31 日起，Google Photos Library API 只能管理應用程式自己上傳的媒體（[Google Photos APIs updates](https://developers.google.com/photos/support/updates)，截至 2026 年 12 月）。若要取得 Google 相簿中所有既有內容的副本，請使用 Google Takeout，參見[用 Google Takeout + RcloneView 備份 Google 相簿](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)。

## 開始之前

- 一支 iOS 15 或更新版本，或 Android 7.0 或更新版本的手機。
- 一個有空間存放相片的 OneDrive、Dropbox 或 pCloud 帳戶及其密碼。
- 一個 PLUS 授權：Media Backup（PLUS）需要它，應用程式內沒有試用。
- 首次執行時準備好 Wi-Fi 和充電器：它會上傳手機上既有的所有內容。

## 設定

### 步驟 1 — 安裝應用程式並取得 PLUS

1. 從 App Store 或 Google Play 安裝 **RcloneView: Photo Backup**。
2. 取得 PLUS：
   - **iPhone：** 在應用程式內購買（"Plus Yearly" 或 "Plus Lifetime"）。購買後也會把授權金鑰寄到你的電子郵件，RcloneView Desktop 同樣可以使用。
   - **Android：** 使用 **Register license**，輸入電子郵件和 16 字元的金鑰，或從 RcloneView Desktop 匯入 QR 碼。

現在你應該會在 **Settings** 中看到你的授權，例如 "Lifetime License" 或 "Subscription · until \{date\}"，而不是 "Using RcloneView for free"。

### 步驟 2 — 新增 OneDrive、Dropbox 或 pCloud

1. 在第一個畫面點選 **Add manually**（如果這個雲端已在 RcloneView Desktop 中，則點 **Import**）。
2. 在 "Add a cloud" 的搜尋框輸入 `OneDrive`、`Dropbox` 或 `pCloud` 並選取。
3. 在應用程式內開啟的頁面登入並允許存取。

現在你應該會在 **Home** 分頁的 "My clouds" 下看到這個雲端。點進去開一次資料夾，確認登入有效。

### 步驟 3 — 開啟 Media Backup 並允許存取相片

1. 點選 **Media Backup** 分頁，依照介紹操作。
2. 手機詢問時，允許存取相片和影片。

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="RcloneView Mobile Media Backup 首頁：Keep your photos and videos safe，顯示任何雲端、僅限 Wi-Fi、從不刪除雲端檔案三張卡片，以及 Start backup 按鈕" class="img-phone img-center" />

在 iPhone 上如果只允許部分相片，應用程式會顯示 "Only the photos you selected will be backed up"。若要保存家庭相片，請允許完整存取，或之後點選 "Change selection"。

現在下一個畫面應該會詢問 "Where do we back up?"。

### 步驟 4 — 選擇雲端和資料夾

1. 在 "Where do we back up?" 下，點選步驟 2 新增的雲端。
2. 設定備份資料夾。如果父母兩人備份到同一個 OneDrive 或 Dropbox，請為每支手機設定各自的資料夾，例如 `photos-mom` 和 `photos-dad`。
3. 在預覽列中檢查完整路徑。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 畫面：在 SFTP Server、S3 Archive 和 Encrypted NAS 中選取 Home NAS WebDAV，備份資料夾填入 media-backup，並顯示路徑預覽" class="img-phone img-center" />

截圖顯示的是示範伺服器；你的雲端會出現在同一個清單中。

每支手機只有一個備份目的地。

### 步驟 5 — 選擇資料夾結構

1. 在 "Folder layout" 下，保留預設的 **Year / Month folders**。

依年和月分資料夾，多年後也能輕鬆找到「2026 年聖誕節」。

### 步驟 6 — 設定規則並開始

1. 在 "Backup rules" 下保持 **Only on Wi-Fi** 開啟，出國度假時就不會耗用行動數據。
2. **Minimum battery** 保持 30%。
3. 保持 **Photos** 和 **Videos** 開啟。螢幕截圖預設關閉，需要時再開啟。
4. 點選 **Start backup**。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile Backup rules 畫面：Only on Wi-Fi 開啟，Minimum battery 30%，Photos 和 Videos 開啟，Screenshots 關閉，以及 Start backup 按鈕" class="img-phone img-center" />

現在應用程式掃描時你應該會看到 "Looking through your media"，接著顯示上傳數量。相片以原始格式上傳：HEIC 仍是 HEIC，RAW+JPG 成對的檔案兩個都會上傳。

### 步驟 7 — 不再讓 Google 相簿塞滿 Google 儲存空間

請在「檢查是否成功」的完整性檢查顯示所有項目都已驗證之後再做，以免出現空窗。

1. 開啟 Google 相簿應用程式，點選你的個人資料相片。
2. 點選 **Photos settings** › **Backup**，關閉 **Backup**（[Google 相簿說明](https://support.google.com/photos/answer/6193313)，Android 步驟，截至 2026 年 12 月）。

現在你應該會看到 Google 相簿中的 **Backup** 開關已關閉；新相片只會進入你的另一個雲端。

## 檢查是否成功

1. 在 **Media Backup** 分頁的 "Check backup integrity" 下點選 **Run check now**。它會比較手機上的媒體和雲端上的副本。
2. 等待顯示 "All items verified (\{count\})"。如果顯示 "Missing files detected"，應用程式會重新上傳缺少的內容；之後再檢查一次。
3. 開啟 **Monthly auto check**。
4. 在 **Home** 分頁或電腦上開啟這個雲端，查看某個 `Year/Month` 資料夾的內容。

**取得 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone 與 Android

| | iPhone | Android |
|---|---|---|
| 背景上傳 | 應用程式何時能在背景執行由 iOS 決定，所以大部分上傳發生在應用程式開啟時。請不時在 Wi-Fi 下開啟應用程式 | 以前景服務執行。請將應用程式的電池用量設為 "Unrestricted"，以免手機廠商的省電功能將它停止 |
| 原況照片 | 只備份靜態影像 | — |
| 取得 PLUS | App 內購買 | 授權金鑰，或從 RcloneView Desktop 匯入 QR 碼 |
| Free up space (PLUS) | 可用 | Android 11 或更新版本 |

## 進一步：順便清理手機

檢查顯示全部已驗證後，**Free up space**（PLUS，在 Media Backup 內）只會從手機刪除與雲端副本一致的項目。點選 **Start check**，再點選 `Remove {count} ({size})` 按鈕。刪除的項目在 iPhone 上會進入「最近刪除」，在 Android 上會進入系統垃圾桶和應用程式的 **Trash**，保留 30 天。OneDrive、Dropbox 或 pCloud 中的副本絕不會被動到。在開啟 iCloud 照片的 iPhone 上，刪除相片也會從 iCloud 和你的其他 Apple 裝置上刪除。

## 出問題時

| 症狀 | 原因 | 解決方式 |
|---|---|---|
| "Media backup is a PLUS feature" | 這支手機沒有 PLUS 授權 | 在應用程式內購買 PLUS（iPhone），或使用 **Register license** / 從桌面匯入 QR 碼（Android） |
| "Backup hasn't progressed for a day" | 沒有 Wi-Fi，或電量低於 **Minimum battery** | 連上 Wi-Fi 並充電，或調整 "Backup rules" |
| 關閉應用程式後上傳停止（Android） | 省電功能限制了應用程式 | 將電池用量設為 "Unrestricted" |
| iPhone 上傳非常慢 | iOS 只偶爾允許應用程式在背景執行 | 首次執行完成前，在 Wi-Fi 和充電狀態下讓應用程式保持開啟 |
| 某個項目失敗並出現登入訊息 | OneDrive、Dropbox 或 pCloud 的登入已過期 | 對該雲端使用 "Re-authenticate"，再點選 **Retry** |

## 常見問題

**這樣能釋放我 Google 帳戶的空間嗎？** 本身不能。關閉 Google 相簿備份後，只是新相片不再增加用量。只有從 Google 相簿刪除項目，空間才會回來，所以請先用 Takeout 備份一份。

**它支援 68 個雲端，還是只有這三個？** RcloneView Mobile 支援 68 個雲端。OneDrive、Dropbox 和 pCloud 只是家庭常見的選擇。

## 哪些免費，哪些需要 PLUS

- 新增 OneDrive、Dropbox 或 pCloud，瀏覽、上傳和下載檔案：免費。
- Media Backup（相片和影片自動備份）：PLUS。
- Check backup integrity：PLUS，屬於 Media Backup 的一部分。
- Free up space：PLUS（在 Android 上需要 Android 11 或更新版本）。

iPhone：在應用程式內購買 PLUS。Android：用授權金鑰，或從 RcloneView Desktop 匯入 QR 碼啟用。請參考[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

Google 相簿裡已經有好幾年的相片？依照[用 Google Takeout + RcloneView 備份 Google 相簿](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)，用 Google Takeout 匯出一次，再複製到同一個雲端。如果你在電腦上使用 RcloneView，可以用一個 QR 碼（**Send to Mobile**）匯入所有遠端，不必在每支手機上重新登入，而且一個 PLUS 授權可同時用於兩個應用程式。

**取得 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源：** [Google One 說明：Google 儲存空間的運作方式](https://support.google.com/googleone/answer/9312312) · [Google 相簿說明：備份相片和影片](https://support.google.com/photos/answer/6193313) · [Google Photos APIs：更新](https://developers.google.com/photos/support/updates)

---

**相關指南：**

- [RcloneView 授權類型](https://rcloneview.com/support/howto/rcloneview-basic/free-license-vs-plus-license)
- [RcloneView Mobile：用你自己的雲端備份、串流和同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [如何將 Google 相簿備份到外接硬碟或 NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [雲端儲存空間已滿？在多個雲端之間釋放空間的 5 種方法](https://rcloneview.com/support/blog/cloud-storage-full-free-up-space-multiple-clouds-rcloneview)

<CloudSupportGrid />
