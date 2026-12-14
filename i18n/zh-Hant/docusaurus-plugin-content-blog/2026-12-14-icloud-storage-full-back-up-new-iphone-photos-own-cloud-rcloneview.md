---
slug: icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview
title: "iCloud 儲存空間已滿?改為將新的 iPhone 照片備份到你自己的雲端 — Google Drive、OneDrive 或 Backblaze B2"
authors:
  - kai
description: "iCloud 儲存空間已滿?不必購買更多 iCloud 空間,使用 RcloneView Mobile 將新的 iPhone 照片持續備份到 Google Drive、OneDrive 或 Backblaze B2。"
keywords:
  - iCloud 儲存空間已滿 將新的 iPhone 照片備份到自己的雲端
  - iCloud 儲存空間已滿 照片無法上傳
  - 用 Google Drive 取代 iCloud 備份 iPhone 照片
  - 自動將 iPhone 照片備份到 OneDrive
  - iPhone 照片備份到 Backblaze B2
  - 購買更多 iCloud 儲存空間的替代方案
  - RcloneView Mobile Media Backup iPhone
  - 備份後釋放 iCloud 和 iPhone 空間
  - 不用 iCloud+ 備份 iPhone 照片
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud 儲存空間已滿?改為將新的 iPhone 照片備份到你自己的雲端 — Google Drive、OneDrive 或 Backblaze B2

:::tip[快速解答]

- iCloud 滿了之後,新照片就不會再上傳到 iCloud 照片。將 RcloneView Mobile 的 **Media Backup**(PLUS)指向你已有的雲端,例如 Google Drive、OneDrive 或 Backblaze B2 儲存貯體,所有新照片和影片就會改存到那裡。
- 在 iPhone 上完成六個步驟,不需要電腦,也不需要終端機。之後,**Delete backed-up photos from phone**(PLUS)可以只刪除與雲端副本相符的照片。
- 這兩項功能都需要 PLUS(沒有 App 內試用)。取得 App:[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

你的 iPhone 不斷提醒 iCloud 儲存空間已滿,而你不想只為了照片再升級一次月費方案。同時,你已經在別處為儲存空間付費:Microsoft 365 方案中的 OneDrive、還有剩餘空間的 Google Drive,或一個 Backblaze B2 儲存貯體。目標很簡單:從現在起,新照片應該安全地存到那個雲端,中間不需要電腦。

<!-- truncate -->

## 為什麼新照片現在有風險

截至 2026 年 12 月,Apple 的頁面[管理 iCloud 儲存空間](https://support.apple.com/en-us/108922)指出,當 iCloud 儲存空間用完時,裝置將不會備份到 iCloud,新的照片和影片也不會上傳到 iCloud 照片。你今天拍的每張照片,在其他方式複製之前都只存在手機上。

RcloneView Mobile 可以填補這個空缺。它是一款以 rclone 為基礎的 App,直接與 68 種雲端通訊,沒有中介伺服器,也不需要建立帳號。本文設定的是今後 iPhone 上照片和影片的備份,不會匯出已經只存在 iCloud 中的圖庫。

## 開始之前

- 一支 iOS 15.0 或更新版本的 iPhone、Wi-Fi 和充電器。首次執行會上傳手機上的所有內容,因此需要一段時間。
- 一個有剩餘空間的目的地:
  - **Google Drive** 或 **OneDrive**:在 App 內開啟的頁面中登入。
  - **Backblaze B2**:你需要 Backblaze 帳號中的 Application Key ID 和 Application Key;我們的 [Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)說明了在哪裡建立它們。
- 一個 PLUS 授權:在 iPhone 上 App 內購買、你已擁有的授權金鑰,或從 RcloneView Desktop 匯入時隨附的授權。

## 設定

### 步驟 1 — 安裝 App 並啟用 PLUS

1. 從 App Store 安裝 **RcloneView: Photo Backup**。
2. 在 App 中購買 **Plus Yearly** 或 **Plus Lifetime**,或註冊你已擁有的授權金鑰。

現在 **Settings** 的帳號區域應顯示你的授權類型,而不是 "Using RcloneView for free"。

### 步驟 2 — 連接用來保存照片的雲端

1. 在 **Home** 分頁上,選擇 **Add manually** 並搜尋你的雲端("Search — S3, SFTP, Drive…")。
2. Google Drive 或 OneDrive 請登入並允許存取。Backblaze B2 請貼上金鑰 ID 和應用程式金鑰。
3. 已經在電腦上設定好了?在 RcloneView Desktop 中按一下 **Send to Mobile**,然後在 iPhone 上點一下 **Import from Desktop** → **Start QR Scan** 並輸入 6 位數 PIN。桌面版 PLUS 授權會隨匯入一併帶來。

現在你應該能在 "My clouds" 下看到該雲端。開啟一次,確認其資料夾可以載入。

關於 Google Drive 的說明:App 使用 rclone 的共用 Google 用戶端登入,而截至 2026 年 12 月,[rclone 的 Google Drive 文件](https://rclone.org/drive/#making-your-own-client-id)指出該共用用戶端即將停用,因此不要指望 Google 登入能長期保持有效。使用 OneDrive 或 B2 可以避開這個問題。

### 步驟 3 — 開啟 Media Backup

1. 點一下 **Media Backup**(PLUS)分頁。
2. 閱讀第一個畫面,然後點一下 **Start backup** 並允許取用照片。

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="iPhone 上 RcloneView Mobile 的 Media Backup 分頁:Keep your photos and videos safe,包含任何雲端、僅限 Wi-Fi 上傳和絕不刪除雲端檔案的卡片,以及 Start backup 按鈕" class="img-phone img-center" />

如果你只授予有限取用權限,App 會顯示 "Only the photos you selected will be backed up";點一下 **Change selection** 即可加入更多照片。

### 步驟 4 — 選擇照片的存放位置

1. 在 "Where do we back up?" 下,點一下步驟 2 中的雲端。
2. 輸入備份資料夾,例如 `media-backup` 或 `Photos/iPhone`。
3. 檢查底部的路徑預覽,然後繼續。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 畫面,列出已連接的雲端並選取其中一個,備份資料夾設為 media-backup,並顯示目的地路徑預覽" class="img-phone img-center" />

這個清單會顯示你自己的雲端;截圖中顯示的是示範伺服器。一個備份工作只有一個目的地,所以請選擇你最信任的雲端。

### 步驟 5 — 設定資料夾結構與規則

1. 在 "Folder layout" 下,保留 **Year / Month folders**(預設),每個月就會有自己的資料夾。
2. 在 "Backup rules" 下,除非有特殊原因,否則保持 **Only on Wi-Fi** 開啟,**Minimum battery** 維持 30%。
3. 照片和影片都會包含在內。只有在你也想備份螢幕截圖時才開啟。
4. 點一下 **Start backup**。

現在你應該會看到 "Looking through your media",然後隨著檔案上傳,計數持續增加。HEIC 檔案會以 HEIC 格式上傳,不會轉換。對於原況照片,只會上傳靜態影像。

### 步驟 6 — 等待首次執行完成

在 iPhone 上,App 何時可以在背景工作是由 iOS 決定,因此背景備份只會不定時進行。首次上傳期間,請讓 RcloneView Mobile 保持開啟並接上充電器;之後,每當 App 獲得執行時間,新照片就會跟著上傳。

當計數不再增加時,捲動到備份設定並點一下 **Run check now**。你應該會看到 "All items verified (\{count\})"。"Missing files detected" 表示檢查發現了尚未在雲端的項目,並會重新上傳:請在 Wi-Fi 下讓 App 保持開啟,稍後再檢查一次。

**取得 RcloneView Mobile**("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 為 iCloud 和 iPhone 騰出空間

光靠備份可以消除風險,但不會歸還 iCloud 空間。Apple 的[儲存空間頁面](https://support.apple.com/en-us/108922)指出,如果開啟 iCloud 照片,在一部裝置上刪除照片,也會從以同一個 Apple 帳號登入的所有裝置上刪除,而「最近刪除」中的項目不計入 iCloud 儲存空間。因此下一步可以同時釋放 iCloud 和手機上的空間,所以如果有人共用該 Apple 帳號,請先與對方確認。

1. 在備份設定中,點一下 **Delete backed-up photos from phone**(PLUS)。
2. 點一下 **Start check**。每個項目都會與其雲端副本比對,只提供完全相符的項目。
3. 檢視結果以及被排除項目的原因,然後點一下 `Remove {count} ({size})`。

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="iPhone 上 RcloneView Mobile 的檢查結果:48 個項目可移除,約 136 MB,照片依月份分組並全部選取,以及 Remove 48 (136 MB) 按鈕" class="img-phone img-center" />

留意 "Original is only in iCloud"。這些照片的完整原檔不在 iPhone 上,所以 App 不會處理它們。被移除的項目通常會在「照片」App 的「最近刪除」相簿中保留 30 天,而雲端副本永遠不會被更動。同一個 Apple 頁面提到一個例外:當你超過 iCloud 儲存空間上限時,刪除的照片和影片會立即移除,不會進入「最近刪除」,因此在點一下 Remove 之前請仔細檢查結果畫面。

## iPhone 與 Android

| | iPhone | Android |
|---|---|---|
| 背景備份 | 視機會而定:由 iOS 選擇時機 | 持續執行的前景服務 |
| Delete backed-up photos from phone | 可用 | Android 11 或更新版本 |
| 啟用 PLUS | App 內購買、授權金鑰,或從 Desktop 以 QR 匯入 | 授權金鑰,或從 RcloneView Desktop 以 QR 匯入 |

## 發生問題時

| 症狀 | 原因 | 修正 |
|---|---|---|
| "Media backup is a PLUS feature" | 此 iPhone 尚未啟用 PLUS | 在 App 內購買、註冊金鑰,或從 Desktop 匯入 |
| 一整晚計數幾乎沒有變化 | App 已關閉,iOS 只短暫執行了它 | 接上充電器和 Wi-Fi 並保持 App 開啟 |
| "Backup hasn't progressed for a day" | 正在等待 Wi-Fi 或電量,或項目一再失敗 | 檢查備份規則,閱讀顯示的原因,點一下 **Retry** |
| Google Drive 要求重新登入 | Google 登入已過期 | 在該雲端上點一下 **Re-authenticate** |
| 大多數照片顯示 "Original is only in iCloud" | 完整原檔在 iCloud 中,不在 iPhone 上 | 正常:這些照片會保留在手機和 iCloud 中 |

## 常見問題

**這會把我既有的 iCloud 圖庫複製到 Google Drive 嗎?** 不會。它備份的是 iPhone 上的照片和影片。原檔只在 iCloud 中的項目不會在清理步驟中被移除。

**我可以同時備份到 Google Drive 和 OneDrive 嗎?** 不行:一個備份工作只有一個目的地。請為 Media Backup 選擇一個雲端。

## 哪些免費,哪些需要 PLUS

- 新增 Google Drive、OneDrive 或 Backblaze B2,瀏覽、上傳和下載檔案:免費
- 從 Desktop 以 QR 匯入:免費
- 含完整性檢查的 Media Backup:PLUS
- Delete backed-up photos from phone:PLUS

在 iPhone 上,你在 App 內購買 PLUS;在 Android 上,以授權金鑰或從 RcloneView Desktop 以 QR 匯入來啟用。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

備份開始執行後,閱讀[在不遺失照片的情況下釋放 iPhone 儲存空間](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview),深入了解清理步驟。如果你也使用 RcloneView Desktop,可以用一個 QR 碼匯入它的所有遠端,一個 PLUS 授權即可涵蓋兩個 App。

**取得 RcloneView Mobile**("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源:** [Apple 支援 — 管理 Apple 裝置上的 iCloud 儲存空間](https://support.apple.com/en-us/108922) · [rclone: Google Drive — Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)

---

**相關指南:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [在不遺失照片的情況下釋放 iPhone 儲存空間:只刪除已在雲端驗證的照片](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [RcloneView Mobile:用你自己的雲端備份、串流和同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [居家 3-2-1 備份:從桌面設定 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
