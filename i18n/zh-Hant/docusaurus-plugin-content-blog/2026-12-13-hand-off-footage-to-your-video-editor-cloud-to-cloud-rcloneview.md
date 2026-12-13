---
slug: hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview
title: "不必先下載，把原始素材傳到影片剪輯師的 Google Drive — 直接從 Dropbox 或 NAS 複製"
authors:
  - jay
description: "不必先下載，就能把原始素材傳到剪輯師的 Google Drive：在 RcloneView 中把 Dropbox 或 Synology NAS 上的片段直接拖到共用資料夾。"
keywords:
  - 不必先下載把原始素材傳到影片剪輯師的 Google Drive
  - 傳送大型影片檔到剪輯師的 Google Drive
  - 不下載直接從 Dropbox 複製到 Google Drive
  - 與影片剪輯師分享原始素材
  - 從 NAS 複製到 Google Drive 共用資料夾
  - Google Drive 與我共用 上傳 rclone
  - 雲端對雲端傳輸影片檔
  - Google Drive 750 GB 每日上傳上限 素材
  - RcloneView 雲端之間拖放
tags:
  - RcloneView
  - video-production
  - google-drive
  - dropbox
  - cloud-to-cloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 不必先下載，把原始素材傳到影片剪輯師的 Google Drive — 直接從 Dropbox 或 NAS 複製

:::tip[快速解答]

- 在 RcloneView 中把剪輯師共用的 Google Drive 資料夾新增為遠端，在另一個窗格開啟 Dropbox 或 NAS，然後把片段拖過去。RcloneView 在遠端之間直接複製，不需要先下載到本機再上傳。
- 六個步驟，不需終端機。你需要：剪輯師已將資料夾共用給你的 Google 帳戶（具編輯權限）、你的 Dropbox 或 NAS 登入資訊，以及 RcloneView 1.7 或更新版本。
- 拖放複製、Transfer 分頁和達到每日上限時停止都是免費的。依排程重新傳送「給剪輯師」的資料夾需要 Job Scheduling (PLUS)。

:::

拍攝結束了，A 機和 B 機的記憶卡已經匯入 Dropbox 或 Synology NAS，而剪輯師在自己的 Google Drive 裡工作。常見的做法是把 200 GB 的片段下載到一台沒有空間的筆電，再重新上傳，祈禱瀏覽器分頁能撐過一整夜。

<!-- truncate -->

## 開始之前

- **剪輯師的共用資料夾。** 共用是在 Google Drive 中進行，而不是在 RcloneView 中：剪輯師把 `Incoming – Episode 42` 之類的資料夾共用給你將要登入的 Google 帳戶，並給你 **Editor** 權限（[Google 共用說明](https://support.google.com/drive/answer/2494822)）。Viewer 權限只能看到資料夾，無法向其中複製。
- **你的來源。** 一個 Dropbox 帳戶，或位於同一網路、已在 DSM 中啟用 WebDAV、SMB 或 SFTP 的 Synology NAS。
- Windows、macOS 或 Linux 上的 **RcloneView 1.7 或更新版本**。下文介紹的每日上限停止功能是在 1.7 加入的。
- **時間。** 設定只要幾分鐘。複製本身取決於你的上傳頻寬：資料從來源經由你電腦的網路連線傳到 Google，因此在 Transfer 分頁顯示 Success 之前，請讓電腦保持喚醒。

## 第 1 步 — 連接素材來源

1. 點選 **+ New Remote**。
2. 若是 Dropbox，在 **Provider** 分頁選擇 **Dropbox**，略過 **Options**，點選 **Save**，然後在開啟的瀏覽器頁面登入。
3. 若是 Synology NAS，讓 RcloneView 的自動偵測列出 NAS，選擇 **WebDAV**（預設），再輸入 URL、連接埠以及 DSM 使用者名稱和密碼。所有欄位請見 [Synology NAS 教學](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)。

現在你應該會在 Explorer 窗格中看到新的遠端以及素材資料夾清單。

## 第 2 步 — 把剪輯師的資料夾新增為「Shared with me」遠端

別人擁有的資料夾不在你自己的 My Drive 中，所以一般的 Google Drive 遠端看不到它。請另外建立一個讀取「Shared with me」清單的 Google Drive 遠端。

1. 點選 **+ New Remote**，在 **Provider** 分頁選擇 **Google Drive**。
2. 取一個容易辨識的名稱，例如 `editor-shared`。
3. 在 **Options** 分頁點選 **Show advanced options**，找到 `shared_with_me` 並設為 **true**。
4. 點選 **Save**，並以剪輯師共用資料夾時所用的 Google 帳戶登入。

現在你應該會在新遠端的最上層看到剪輯師的資料夾。rclone 文件說明此選項可用於列出共用項目，也可用於複製到共用項目（[rclone Google Drive 文件](https://rclone.org/drive/)）。[Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)中也有相同的 Advanced Options 畫面。

如果 New Remote 顯示 rclone 的共用用戶端 ID 可能較慢或回傳 403 的提示，請在傳送大型工作前依照 **How to create your own client ID** 操作。我們的[自建用戶端 ID 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)有完整步驟。

## 第 3 步 — 並排開啟來源與目的地

1. 在左側窗格開啟 Dropbox 或 NAS 遠端，進入拍攝資料夾，例如 `2026/Episode-42/RAW`。
2. 在右側窗格點選 **+** 分頁，選擇 `editor-shared`，開啟剪輯師的接收資料夾。
3. 如果窗格的排列方向不對，可在 **Settings > Layout** 切換。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Windows 上的 RcloneView 並排顯示兩個 Explorer 窗格：左側為 Google Drive 根目錄，右側為另一個遠端的資料夾清單" class="img-large img-center" />

現在你應該在一側看到片段，另一側看到剪輯師（可能是空的）資料夾。

## 第 4 步 — 選取片段

1. 點選第一個片段，然後 **Shift + Click** 最後一個以選取範圍。
2. 用 **Ctrl + Click** 加入或移除單一檔案，例如不想傳送的損壞鏡頭。
3. 想在傳送前確認總量，可在選取項目上按右鍵並選擇 **Get Size**。

現在你應該看到選取的檔案已反白，執行 **Get Size** 後會顯示剪輯師將收到的總量。

## 第 5 步 — 拖到剪輯師的資料夾

1. 從左側窗格拖曳選取項目，放到右側窗格。
2. 在兩個不同遠端之間拖曳一律是 **Copy**，因此 Dropbox 或 NAS 上的內容不會被刪除。
3. 在詢問是否確定要將項目複製到目標資料夾的對話框中確認。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="RcloneView 的確認對話框，顯示 Are you sure you want to copy 6 items to 2025 Summer?，並勾選了 Confirm drag and drop 核取方塊" class="img-large img-center" />

現在視窗底部的 **Transfer** 分頁應出現一列新的 Copy。若下次想略過對話框，取消勾選 **Confirm drag and drop**；之後可在 **Settings > General settings** 重新開啟。

## 第 6 步 — 留意 Transfer 分頁

**Transfer** 分頁會顯示複製的進度、速度、檔案數與大小，以及用來取消的 ✕。每段數 GB 的一小時錄影需要一些時間，請耐心等候。如果不小心取消了檔案總管中的傳輸，會出現 **Retry** 按鈕。

## 確認是否成功

1. 在 **Transfer** 分頁等待 Copy 列顯示 **Success** 和 100%。
2. 在右側窗格按 F5（Mac 為 Cmd+R）重新載入剪輯師的資料夾。
3. 在那裡選取已複製的片段，按右鍵選擇 **Get Size**，並與第 4 步記下的總量比較。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="RcloneView 中拖放複製完成後：目的地窗格列出已複製的相片，Transfer 分頁顯示 Copy 工作為 Success 100%，每個檔案一列" class="img-large img-center" />

大小一致後，通知剪輯師即可。他們照常在自己的 Google Drive 開啟資料夾，不需要 RcloneView。

<RvCta title="雲端對雲端交付素材" subtitle="在兩個窗格之間拖曳，把 Dropbox 或 NAS 上的片段複製到剪輯師共用的 Google Drive 資料夾。" bullets={["遠端之間拖曳一律是複製，不會移動", "在 Google 每日上傳上限處乾淨地停止", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Google Drive 每日上傳上限

截至 2026 年 12 月，Google 允許每位使用者在 24 小時內向 Drive 上傳和複製 750 GB（[Google Drive 限制](https://support.google.com/a/answer/172541)）。此上限計入執行複製的帳戶，也就是你的帳戶。一整季的 6K 素材可能會超過它。

從 1.7 版起，RcloneView 會在此時以「Google Drive daily upload limit reached」停止工作，而不是連續好幾天重試。上限重設後再次執行相同的複製：已複製的檔案會被略過，只上傳其餘部分。沒有任何設定可以繞過此上限，所以大量交付請分兩天安排。詳情請見我們關於 [750 GB 上限](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)的文章。

## 更進一步

如果你每隔幾天就傳新素材給剪輯師，可以把素材放進 NAS 上的 `to-editor` 資料夾，並把交付做成一個從該資料夾到 `editor-shared` 的已儲存 Copy 工作（[建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)）。手動執行已儲存的工作是免費的，**Dry Run** 可以先顯示將複製的內容。**Job Scheduling** (PLUS — 包含在 14 天免費試用中) 可讓它每小時或每晚自動執行，**Email Notifications** 可在完成時通知你：使用自己的 SMTP 伺服器免費，不需郵件設定的 RcloneView Email Relay 則為 PLUS。

## 失敗時

| 症狀 | 原因 | 解決方式 |
|---|---|---|
| `editor-shared` 中看不到剪輯師的資料夾 | 遠端未設定 `shared_with_me`，或登入的 Google 帳戶與剪輯師共用的帳戶不同 | 編輯遠端，把 `shared_with_me` 設為 **true**，並以正確帳戶重新驗證 |
| 看得到資料夾，但 Transfer 分頁中檔案失敗 | 你只有 Viewer 權限 | 請剪輯師在 Google Drive 中把你的權限改為 Editor，然後再拖一次 |
| 「Google Drive daily upload limit reached」 | 達到每位使用者每天 750 GB 的配額 | 等待重設後重複複製；已複製的檔案會被略過（[詳情](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)） |
| Google Drive 清單緩慢或出現 403 錯誤 | 遠端使用 rclone 的共用用戶端 ID | 建立自己的用戶端 ID（[指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)） |
| NAS 遠端顯示 **Sign-in failed** | NAS 拒絕了密碼；RcloneView 停止重試以避免 IP 遭封鎖 | 點選 **Edit Remote** 修正密碼，然後 **Retry**（[NAS 連線錯誤](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)） |

## 常見問題

**我必須先把片段下載到電腦嗎？** 不需要。RcloneView 一個步驟就能從一個遠端複製到另一個遠端。資料會經過你電腦的網路連線，而不是第三方伺服器，因此在複製完成前請讓電腦保持連線。

**剪輯師需要 RcloneView 帳戶或應用程式嗎？** 不需要。他們在 Google Drive 中共用資料夾並照常工作。

**可以一次從 Dropbox 和 NAS 傳送嗎？** 每個來源拖一次，共拖兩次。兩個複製會在 Transfer 分頁中顯示為不同的列。

## 哪些免費，哪些需要 PLUS

- 新增遠端、雙窗格 Explorer 以及遠端之間的拖放複製：免費
- Transfer 分頁、已取消傳輸的 Retry 以及每日上限停止：免費
- 手動執行的已儲存 Copy 工作和 Dry Run：免費
- Job Scheduling：PLUS
- Email Notifications：使用自己的 SMTP 伺服器免費；RcloneView Email Relay 為 PLUS

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

若需定期交付，可透過[建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)把複製儲存為工作。用手機拍 B-roll？RcloneView Mobile 可免費瀏覽並在 68 個雲端之間傳輸，PLUS 則增加串流、同步、相片備份與釋放空間：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — 請參閱[適用於手機的 RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [Google Drive 儲存空間與上傳限制](https://support.google.com/a/answer/172541) · [從 Google Drive 共用檔案](https://support.google.com/drive/answer/2494822) · [rclone Google Drive 後端 (`shared_with_me`)](https://rclone.org/drive/)

---

**相關指南：**

- [使用 RcloneView 管理檔案](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [RcloneView 輕鬆整合 Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [每晚把 YouTube 頻道的原始素材備份到 Backblaze B2 或 Wasabi](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [管理 Google Drive 與我共用 — 用 RcloneView 同步與備份檔案](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Google Drive 每日上傳上限說明](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
