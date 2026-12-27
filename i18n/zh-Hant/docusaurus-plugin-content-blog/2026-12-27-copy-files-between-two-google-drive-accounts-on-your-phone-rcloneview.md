---
slug: copy-files-between-two-google-drive-accounts-on-your-phone-rcloneview
title: "在手機上把檔案從一個 Google Drive 帳戶複製到另一個帳戶，雲端到雲端 — 使用 RcloneView Mobile"
authors:
  - casey
description: "使用 RcloneView Mobile，在 iPhone 或 Android 手機上把資料夾從一個 Google Drive 帳戶複製到另一個帳戶：新增兩個帳戶、預覽、執行複製。"
keywords:
  - 在手機上於兩個 Google Drive 帳戶之間複製檔案
  - Android 在 Google Drive 帳戶之間傳輸檔案
  - iPhone 在 Google Drive 帳戶之間傳輸檔案
  - 手機上 Google Drive 複製到 Google Drive
  - 把 Google Drive 資料夾移到另一個帳戶
  - 一個應用程式管理兩個 Google Drive 帳戶
  - rclone Android Google Drive 到 Google Drive
  - 雲端到雲端傳輸應用程式
  - RcloneView Mobile 同步工作
tags:
  - RcloneView
  - google-drive
  - mobile
  - cloud-to-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 在手機上把檔案從一個 Google Drive 帳戶複製到另一個帳戶，雲端到雲端 — 使用 RcloneView Mobile

:::tip[快速解答]

- 在 RcloneView Mobile 中新增兩個 Google 帳戶，然後建立一個 Sync 工作（PLUS），從一個 Drive 的資料夾複製到另一個 Drive 的資料夾。請選擇 **Backup**，它絕不會刪除目的地中的任何內容。
- 共六個步驟，不需要電腦，也不需要終端機。請準備好兩個 Google 帳戶的登入資訊，並使用 Wi-Fi。
- 新增帳戶、瀏覽、下載和上傳都是免費的，所以少量檔案不用 PLUS 也能轉過去。
- 取得應用程式：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

一個 Google 帳戶已滿，或者它是你即將停用的舊帳戶，裡面的資料夾需要放到另一個帳戶。而你手邊只有一支手機。逐一共用檔案再手動建立副本，對三份文件來說沒問題，但對裝著多年掃描檔的資料夾樹就行不通了。

<!-- truncate -->

## 設定

### 步驟 1 — 新增兩個 Google 帳戶

1. 從 Google Play 或 App Store 安裝 **RcloneView: Photo Backup**。這是 RcloneView Mobile 在商店中的名稱。
2. 點選 **Add manually**，然後在 **Add a cloud** 選擇畫面中點選 Google Drive。依用途命名，例如 `Drive Old`。
3. 在應用程式內開啟的 Google 頁面上登入，並允許存取。
4. 從 **Home** 分頁再次新增 Google Drive，命名為 `Drive New`。允許存取之前，請看清楚 Google 頁面上的電子郵件地址，它必須是第二個帳戶。

現在你應該能在「My clouds」下看到 `Drive Old` 和 `Drive New`。分別開啟它們，找一個你確定屬於該帳戶的資料夾。

**如果你使用 RcloneView Desktop**，對 Google Drive 來說有更好的方法。在手機上新增的遠端使用所有 rclone 使用者共用的用戶端 ID，而 rclone 的作者於 2026 年 11 月[在 rclone 論壇上說明](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)，該 ID 從 2027 年 4 月 1 日起會受到嚴格的速率限制。請在桌面版用[你自己的 Google Drive 用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 設定兩個帳戶。然後在桌面版開啟 **Send to Mobile**，在手機上點選「Import from Desktop」，掃描 QR 碼並輸入 6 位數 PIN。

### 步驟 2 — 選擇來源資料夾

1. 開啟 **Sync** 分頁，開始 **New Sync job**（PLUS）。
2. 在 **Choose a source** 下點選 `Drive Old`。
3. 在 **Source folder** 下點選 **Change**，開啟要複製的資料夾。其中的所有內容都會一起複製。
4. 點選 **Continue**。

<img src="/support/images/en/captures/ios/sync-new-job-source-ios-dark-01.png" alt="RcloneView Mobile 的 New Sync job 第 1 步（共 5 步）Choose a source：清單中有 My Device 和三個示範雲端，已選取其中一個，來源資料夾 /Photos 旁有 Change 按鈕" class="img-phone img-center" />

現在你應該在第 2 步（共 5 步）。這裡的螢幕截圖顯示的是示範伺服器；你的清單會顯示兩個 Drive 的名稱。

### 步驟 3 — 選擇目的地資料夾

1. 在 **Choose a destination** 下點選 `Drive New`。來源帳戶會變灰並顯示「Same as source — not selectable」，所以不會誤選。
2. 在 **Destination folder** 下點選 **Change** 並建立新資料夾，例如 `From old account`。使用獨立的資料夾，可以讓副本與既有內容分開。
3. 檢查 **Full path** 一行，然後點選 **Continue**。

<img src="/support/images/en/captures/ios/sync-new-job-destination-ios-dark-01.png" alt="RcloneView Mobile 的 New Sync job 第 2 步（共 5 步）Choose a destination：來源雲端變灰且無法選取，已選取另一個雲端，並顯示目的地資料夾的完整路徑" class="img-phone img-center" />

現在你應該看到第 3 步 **Choose the operation**。

### 步驟 4 — 選擇 Backup，而不是 Sync

1. 點選標有 SAFE 和「Same as rclone copy」的 **Backup**。
2. 點選 **Continue**。

<img src="/support/images/en/captures/ios/sync-new-job-operation-ios-dark-01.png" alt="RcloneView Mobile 第 3 步（共 5 步）Choose the operation：已選取標有 SAFE 的 Backup，標有 CAUTION 的 Sync 警告來源中不存在的檔案會從目的地刪除" class="img-phone img-center" />

| | Backup | Sync |
|---|---|---|
| 來源中的新檔案 | 複製 | 複製 |
| 已變更的檔案 | 覆寫目的地 | 覆寫目的地 |
| 只存在於目的地的檔案 | 保留 | **刪除** |

**Sync** 會讓目的地資料夾與來源保持一致。如果指向一個含有其他檔案的資料夾，它會把那些檔案刪除。帳戶之間只複製一次的話，用不到它。

### 步驟 5 — 設定執行時間

1. 在 **When to run?** 下選擇「Manual only」。
2. 在最後一個畫面中為工作命名，並讓 **Wi-Fi only** 保持開啟。
3. 閱讀摘要，然後點選 **Create job**。

現在你應該能在 **Sync** 分頁看到這個工作。

## 先預覽，再執行

### 步驟 6 — 複製之前先檢查清單

1. 開啟工作並使用 **Preview changes**。這是一次試執行，不會複製任何內容。
2. 查看 ADD、UPDATE 和 DELETE。如果是對新資料夾執行 **Backup**，所有內容都應在 ADD 下，DELETE 應為空。
3. 如果清單沒有問題，就執行工作。也可以稍後用 **Run now** 啟動。
4. 複製時間較長時，請保持應用程式開啟，並讓手機連接充電器。

現在你應該看到帶有檔案數量的進度，以及 **Stop** 按鈕。

「雲端到雲端」的意思是，你不必自己先把檔案儲存到手機再重新上傳。這並不表示手機閒著：資料會經過手機的網路連線，從一個帳戶下載，再上傳到另一個帳戶。所以 **Wi-Fi only** 值得保持開啟。

## 確認是否成功

1. 執行結束後查看結果：Transferred 數量應與預覽一致，Failed 應為 0。
2. 在 **Home** 中開啟 `Drive New`，進入 `From old account` 並開啟幾個檔案。
3. 再使用一次 **Preview changes**。如果來源沒有任何變更，ADD 應為空，或只列出仍需複製的內容。
4. 完成這些檢查之前，請保留 `Drive Old` 中的原始檔案。

**取得 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Google 文件、試算表和簡報會怎樣

它們不是一般檔案，所以到達後不會保持原樣。截至 2026 年 12 月，[rclone 的 Google Drive 頁面](https://rclone.org/drive/)說明，預設會把它們匯出為 `.docx`、`.xlsx` 和 `.pptx`，上傳時不會再轉換回來。在新帳戶中你得到的是 Office 檔案。對於必須保留為 Google 文件的檔案，請把它共用給另一個帳戶，然後[在那裡建立副本](https://support.google.com/docs/answer/49114)。

## 不用 PLUS 轉移少量檔案

**Copy** 和 **Move** 在檔案瀏覽器中只能在同一個雲端內使用，因此無法跨帳戶。如果只有幾個檔案：

1. 在 `Drive Old` 中開啟檔案的「⋯」選單，點選 **Download**。
2. 在 `Drive New` 中開始上傳，選擇 **Files**，然後選取剛下載的檔案。

這會占用手機空間，但是免費的。

## iPhone 和 Android

| | iPhone | Android |
|---|---|---|
| 在你啟動的執行過程中離開應用程式 | 在 iOS 26 或更新版本上會繼續，並以 Live Activity 顯示；iOS 仍可能將其終止。低於 iOS 26 時約 30 秒 | 在背景繼續 |
| 需要重複執行時的「Run automatically」（PLUS） | 由 iOS 決定時間，沒有確切時刻。如果一小時內無法執行，你會收到一則點選即可執行的通知 | 允許「Alarms & reminders」後，在設定的時間執行 |
| **Download** 的儲存位置 | Files 應用程式 > RcloneView | Download/RcloneView |
| 取得 PLUS | 應用程式內購買 | 授權金鑰，或從 RcloneView Desktop 透過 QR 碼匯入 |

「Notify me」在兩個平台上都只是提醒：你點選它才會啟動工作。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 兩個項目顯示相同的檔案 | Google 頁面再次用第一個帳戶登入了 | 從「⋯」選單刪除第二個項目（你的檔案仍在雲端），然後重做步驟 1 |
| 「Sync is a PLUS feature」 | 應用程式處於免費狀態 | 啟用 PLUS，或使用先下載再上傳的方法 |
| 複製很慢，或 Google 回報速率限制 | 共用用戶端 ID 忙碌，或小檔案很多 | 稍後再次執行工作，或匯入使用你自己用戶端 ID 的遠端（[為什麼慢](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)） |
| 非常大的複製中途停止 | Google Workspace 的限制是每位使用者 [24 小時內上傳和複製共 750 GB](https://support.google.com/a/answer/172541)（截至 2026 年 12 月），或者新帳戶已滿 | 檢查可用空間，隔天再次執行工作。已複製的檔案會被略過 |
| 出現「Re-authenticate」 | 該帳戶的登入已過期 | 點選它並用同一帳戶登入 |

## 哪些免費、哪些需要 PLUS

- 手動或透過 QR 碼新增兩個 Google 帳戶：免費
- 瀏覽、下載和上傳：免費
- 包含 **Backup**、**Sync** 和 **Preview changes** 的 Sync 工作：PLUS

iPhone：透過應用程式內購買取得 PLUS。Android：使用授權金鑰，或從 RcloneView Desktop 透過 QR 碼匯入。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果你要徹底離開舊帳戶，請依照[將學校 Google Drive 移轉到個人帳戶](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)逐步操作；其中的檢查適用於任何即將失去的帳戶。如果你也使用 RcloneView Desktop，一個 QR 碼就能把它的所有遠端匯入手機，一份 PLUS 授權可同時用於兩個應用程式。

**取得 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源：** [rclone Google Drive 後端](https://rclone.org/drive/) · [Google：儲存空間和上傳限制](https://support.google.com/a/answer/172541) · [rclone 論壇：Google Drive 用戶端 ID 公告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**相關指南：**

- [使用你自己的 Google Drive 用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [要畢業了？把學校 Google Drive 移轉到個人帳戶](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)
- [在電腦上同步兩個 Google Drive 帳戶](https://rcloneview.com/support/blog/sync-two-google-drive-accounts-rcloneview)
- [Copy、Sync 與 Move：哪一個會刪除檔案？](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
