---
slug: back-up-phone-videos-to-pcloud-or-dropbox-automatically-rcloneview
title: "僅在 Wi-Fi 下把手機影片自動備份到 pCloud 或 Dropbox — 使用 RcloneView Mobile"
authors:
  - alex
description: "僅在 Wi-Fi 下把手機影片自動備份到 pCloud 或 Dropbox。五步設定 RcloneView Mobile 的 Media Backup，並檢查每個片段是否都已送達。"
keywords:
  - 僅在 Wi-Fi 下把手機影片自動備份到 pCloud 或 Dropbox
  - 把手機影片備份到 pCloud
  - 把手機影片備份到 Dropbox
  - 僅 Wi-Fi 自動備份影片
  - 自動把 iPhone 影片上傳到 Dropbox
  - 把 Android 影片備份到 pCloud
  - 原畫質備份手機影片
  - 自由工作者手機素材備份
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - pcloud
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 僅在 Wi-Fi 下把手機影片自動備份到 pCloud 或 Dropbox — 使用 RcloneView Mobile

:::tip[快速解答]

- 在 RcloneView Mobile 中開啟 **Media Backup**（PLUS），選擇 pCloud 或 Dropbox 作為目的地，並讓 **Only on Wi-Fi** 保持開啟。它預設就是開啟的。
- 在手機上五步完成。請準備好 pCloud 或 Dropbox 的登入資訊和 PLUS 授權；不需要電腦。
- 新增雲端、瀏覽雲端和手動上傳片段都是免費的。在 iPhone 上，背景上傳何時執行由 iOS 決定，所以大多數上傳發生在應用程式開啟時。
- 取得應用程式：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

你用手機拍工作素材：幕後花絮、產品鏡頭、給客戶頻道的簡短訪談。檔案很大，不適合用行動數據上傳，於是它們一直留在手機裡，直到你想起來要搬走。你希望每個片段都以原始畫質進入你已經在用的 pCloud 或 Dropbox 帳戶，而且不必費心。

<!-- truncate -->

## 開始之前

- 一支執行 iOS 15 或更新版本、或 Android 7.0 或更新版本的 **手機**。
- 一個放得下你影片的 **pCloud 或 Dropbox 帳戶**。首次執行不僅包括新影片，也包括手機上已有的影片，所以請比較相簿大小和雲端的可用空間。
- **PLUS 授權。** 自動上傳的功能就是 Media Backup（PLUS）。
- **一個決定：pCloud 還是 Dropbox？** 應用程式只有一個備份目的地，所以請選擇你想存放封存的帳戶。也可以在另一個雲端保留第二份副本，下文會介紹。

如果你選擇 Dropbox，而且它的桌面應用程式會同步整個帳戶，新影片也可能出現在電腦硬碟上。可以用 Dropbox 的[選擇性同步](https://help.dropbox.com/sync/selective-sync-overview)把備份資料夾排除在外（截至 2027 年 1 月）。

## 設定

### 第 1 步 — 安裝應用程式並啟用 PLUS

1. 從 Google Play 或 App Store 安裝 **RcloneView: Photo Backup**。
2. iPhone：在應用程式內購買 PLUS。Android：在 **Settings** › License Management 中，用電子郵件和授權金鑰進行 **Register license**，或使用 **Import QR from desktop**。

現在應該能在 **Settings** 中看到授權狀態。

### 第 2 步 — 新增 pCloud 或 Dropbox

1. 在第一個畫面上點按 **Add manually**，開啟 **Add a cloud** 選擇器。
2. 在搜尋框中輸入 `pCloud` 或 `Dropbox`，然後點按它。
3. 取一個容易辨認的名稱，例如 `Client Dropbox`。
4. 在應用程式內開啟的頁面上登入並允許存取。

現在應該能在 **Home** 分頁的「My clouds」下看到這個雲端。點按一次，確認資料夾能載入，而且帳戶沒有弄錯。

### 第 3 步 — 選擇影片存放位置

1. 開啟 **Media Backup** 分頁。完成介紹畫面，並允許存取你的相片和影片。
2. 在「Where do we back up?」下，點按你的 pCloud 或 Dropbox 項目。
3. 在 **Backup folder path** 中輸入一個資料夾，例如 `phone-videos`，或點按 **Browse folders** 選擇一個。
4. 查看欄位下方的預覽行，然後點按 **Continue**。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 畫面，列出四個示範雲端並選取其中一個，另有 Backup folder path 欄位、Browse folders 按鈕、路徑預覽和 Continue 按鈕" class="img-phone img-center" />

截圖中列出的是示範雲端；你的畫面會顯示第 2 步中的名稱。現在應該能看到「Folder layout」。

### 第 4 步 — 選擇資料夾配置

1. 保留建議設定 **Year / Month folders**；如果你每天為不同的客戶拍攝，也可以選擇 **Year / Month / Day folders**。
2. 點按 **Continue**。

現在應該能看到「Backup rules」。

### 第 5 步 — 設定僅 Wi-Fi 和影片，然後開始

1. 讓 **Only on Wi-Fi** 保持開啟。這樣只要手機在使用行動數據，上傳就會等待。
2. 檢查 **Minimum battery**。預設值為 30%，低於你設定的電量時備份會暫停。如果你整天拍攝又沒有充電器，請調高它。
3. 在「Media types」下，讓 **Videos** 保持開啟。如果這個雲端只存影片，請關閉 **Photos**。
4. 讓 **Screenshots** 保持預設的關閉狀態。
5. 點按 **Start backup**。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile 的 Backup rules 畫面，Only on Wi-Fi 已開啟，Minimum battery 為 30%，Photos 和 Videos 開啟，Screenshots 關閉，以及 Start backup 按鈕" class="img-phone img-center" />

現在應該能看到「Looking through your media」，這時應用程式正在讀取你的相簿，隨後開始上傳。

<img src="/support/images/en/captures/ios/media-backup-running-ios-dark-01.png" alt="備份進行中的 RcloneView Mobile Media backup 畫面，顯示進度列、Pause 和 Open destination 按鈕、目的地資料夾、Done、Pending 和 Errors 計數，以及打勾的 Only on Wi-Fi 規則" class="img-phone img-center" />

**Pending** 是仍在等待的數量。**Pause** 會停止上傳，直到你恢復它，在視訊通話需要頻寬時很有用。首次執行最耗時：請在晚上用自己的 Wi-Fi 開始，讓手機充電並保持應用程式開啟。

## 確認是否成功

1. 當 **Pending** 和 **Errors** 都顯示 0 時，點按 **Open destination**，或從 **Home** 分頁開啟這個雲端。
2. 進入目前年份和月份的資料夾。最新的片段應該在那裡。
3. 回到 **Media Backup** 分頁，執行 **Check backup integrity**（PLUS）。它會比較手機上的媒體和雲端。

現在應該能看到「All items verified」和數量。如果看到的是「Missing files detected」，應用程式會重新上傳缺少的項目。

**取得 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 在另一個雲端保留第二份副本

客戶的作品放在兩個帳戶裡更穩妥。Media Backup 只有一個目的地，但 Sync 工作（PLUS）可以把備份資料夾再複製到另一個雲端：

1. 依第 2 步的方法新增第二個雲端。
2. 在 **Sync** 分頁上，開始一個 **New Sync job**。選擇 `phone-videos` 資料夾作為來源，另一個雲端中的資料夾作為目的地。
3. 在「Choose the operation」下，選擇 **Backup**，它絕不會刪除目的地中的任何內容。**Sync** 則會刪除。
4. 設定執行時間，開啟 **Wi-Fi only**，並為工作命名。
5. 用 **Preview changes** 查看將要複製的內容，然後確認。

現在應該能在 **Sync** 分頁中看到這個工作，每次執行都列在「Run history」下。應用程式沒有中間伺服器，所以影片會經過你手機的網路連線。因此 **Wi-Fi only** 在這裡同樣重要。在 iPhone 上，執行期間請保持應用程式開啟：在 iOS 26 或更新版本上，你在應用程式中啟動的執行可以在離開應用程式後繼續，但在更早的版本上，大約 30 秒後就會停止。

## iPhone 與 Android

| | iPhone | Android |
|---|---|---|
| 背景上傳 | 時機由 iOS 決定；大多數上傳發生在應用程式開啟時 | 持續執行，除非被手機的電池管理員停止 |
| 需要設定 | 定期在 Wi-Fi 下開啟應用程式，最好在充電時 | 把應用程式的電池用量設為 **Unrestricted** |
| 受限的相片存取 | 只備份你選取的影片；用 **Change selection** 新增更多 | — |
| 取得 PLUS | 應用程式內購買 | 授權金鑰，或從 RcloneView Desktop 掃碼匯入 |

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 在外面時什麼都不上傳 | **Only on Wi-Fi** 已開啟，而手機正在使用行動數據 | 屬於正常情況。手機連上 Wi-Fi 且符合其他規則後會繼續 |
| 在 Wi-Fi 下也不上傳 | 電量低於 **Minimum battery** | 為手機充電，或調低該值 |
| 「Backup hasn't progressed for a day」 | 在 iPhone 上，應用程式沒有被開啟；在 Android 上，電池管理員停止了它 | 在 Wi-Fi 下開啟應用程式；在 Android 上還要設定 **Unrestricted** |
| 片段列在 **Errors** 下 | 連線中斷，或雲端拒絕了檔案，例如因為空間已滿 | 閱讀顯示的原因，解決後點按 **Retry** |
| 上傳停止，雲端要求登入 | pCloud 或 Dropbox 的登入已過期 | 點按 **Re-authenticate** 並重新登入 |

## 常見問題

**影片會被壓縮或轉換嗎？** 不會。檔案以原始格式上傳。

**如果我從手機上刪除一個片段，它會從 pCloud 或 Dropbox 中消失嗎？** 不會。備份只做複製，應用程式中也寫明「We never delete cloud files」。

**可以只備份某一個相簿裡的片段嗎？** 沒有相簿選擇功能。對不想上傳的片段，請使用 **Exclude from backup**。在 iPhone 上，你也可以只允許應用程式存取選定的項目。

**可以免費做到嗎？** 手動可以。在 **Home** 分頁上開啟雲端，點按上傳按鈕並選擇 **Photos & videos**。每次都由你來挑選片段。

## 哪些免費，哪些需要 PLUS

- 新增 pCloud 或 Dropbox、瀏覽和手動上傳：免費
- Media Backup，包括 Wi-Fi 和電量規則：PLUS
- Check backup integrity：PLUS
- 兩個雲端之間的 Sync 工作：PLUS
- Free up space：PLUS

iPhone：PLUS 透過應用程式內購買取得。Android：授權金鑰，或從 RcloneView Desktop 掃碼匯入。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

當手機存滿時，**Free up space**（PLUS；Android 上需 Android 11+）只刪除與雲端副本一致的項目。[了解它在 iPhone 上如何運作](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)。如果你使用 RcloneView Desktop，一個 QR 碼就能把它的所有遠端匯入手機，一個 PLUS 授權可同時用於兩個應用程式。應用程式支援 68 個雲端，所以你可以用同樣的方法新增客戶的儲存空間。

**取得 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源：** [Dropbox 說明：選擇性同步](https://help.dropbox.com/sync/selective-sync-overview)

---

**相關指南：**

- [自動登入（OneDrive、Box ...）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [釋放 iPhone 儲存空間又不遺失相片：只刪除已在雲端驗證的相片](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [將手機上的相片和檔案上傳到 NAS 或 S3 儲存貯體（免費）](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile：用你自己的雲端備份、串流和同步手機](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
