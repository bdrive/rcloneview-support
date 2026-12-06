---
slug: google-drive-slow-with-rclone-shared-client-id-fix-rcloneview
title: "用 rclone 存取 Google Drive 很慢或出現 403？原因很可能是 Client ID — Plex 與 Jellyfin 的解決方法"
authors:
  - tayson
description: "在 Plex 或 Jellyfin 中透過 rclone 存取 Google Drive 很慢或出現 403？分辨兩種 403 原因，在 RcloneView 中設定自己的 client ID，然後為串流重新掛載。"
keywords:
  - "用 rclone 存取 Google Drive 很慢或出現 403"
  - rclone 共用 client ID 很慢
  - rclone Google Drive 403 rateLimitExceeded
  - userRateLimitExceeded Google Drive 上傳
  - Plex Google Drive rclone 掛載 很慢
  - Jellyfin Google Drive rclone 403
  - rclone 自己的 client_id Google Drive
  - RcloneView Media streaming 掛載
  - Google Drive 每日 750 GB 上傳上限
  - RcloneView Google Drive client ID
tags:
  - RcloneView
  - google-drive
  - plex
  - mount
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 用 rclone 存取 Google Drive 很慢或出現 403？原因很可能是 Client ID — Plex 與 Jellyfin 的解決方法

:::tip[快速解答]

- 如果 Plex 或 Jellyfin 掃描已掛載的 Google Drive 時資料夾列表極慢或以 403 失敗，這個遠端幾乎可以確定在使用 rclone 的共用 client ID。填入你自己的 `client_id` 與 `client_secret`，重新登入，然後重新掛載。
- 5 個步驟，不需終端機：1 步在 Google Cloud 主控台，4 步在 RcloneView 1.7 或更新版本中。
- 只在大量上傳時出現的 403（`userRateLimitExceeded`，或每日 750 GB 上限）是另一種限制；自己的 client ID 無法解除它。
- client ID 提示、Edit Remote 與掛載（包括 **Media streaming**）都是免費的。Auto mount（PLUS）會在重新開機後讓磁碟機重新掛上。

:::

你的電影庫放在 Google Drive 中，並用 rclone 掛載，讓 Plex 或 Jellyfin 讀取。最近一次媒體庫掃描要花很久，海報一張一張慢慢載入，伺服器記錄裡出現 403 錯誤。在調整快取設定之前，先檢查這個遠端是用哪個 client ID 登入的。

<!-- truncate -->

## 開始之前

- Windows、macOS 或 Linux 上的 RcloneView 1.7 或更新版本，並且已新增 Google Drive 遠端。
- 一個用於 Google Cloud 主控台的 Google 帳戶。它不必是 Drive 的擁有者。
- 操作期間請停止 Plex 或 Jellyfin 的掃描：遠端需要重新登入 Google，你會在第 5 步重新掛載媒體庫。
- Windows 掛載需要 WinFsp；Linux 掛載需要 FUSE（建議 fuse3）。

## 第 1 步 — 判斷是哪一種 403

Google Drive 會針對兩種不同的限制回傳 403。Google 的[錯誤參考文件](https://developers.google.com/workspace/drive/api/guides/handle-errors)（截至 2026 年 12 月）將它們區分開來：`rateLimitExceeded` 表示達到了*專案*的速率限制，`userRateLimitExceeded` 表示達到了*每位使用者*的限制。

| 發生時機 | 可能原因 | 自己的 client ID 能解決嗎？ |
|---|---|---|
| 連線、列出資料夾、媒體庫掃描、開啟掛載 | 遠端使用 rclone 的共用 client ID，因此該「專案」配額由所有將 `client_id` 留空的 rclone 使用者共用 | 能 |
| 大量上傳新媒體 | `userRateLimitExceeded`，或你帳戶每日 750 GB 的上傳上限 | 不能 — 等待後重新執行 |

檢查遠端的方法：

1. 在 **Remote** 分頁中點選 **Remote Manager**，然後在 Google Drive 遠端的卡片上點選 **Edit**。
2. 查看對話方塊頂端。會顯示一則提示，說明該遠端使用 rclone 的共用 client ID，可能很慢或回傳 403，並附有 **How to create your own client ID** 連結。

現在你應該知道自己屬於哪種情況。有提示且掃描時出問題：繼續第 2 步。沒有提示且只在上傳時出錯：跳到「失敗時」。

在沒有 client ID 的情況下建立 Google Drive 遠端時，**Add Google Drive** 對話方塊中也會顯示同樣的提示：

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Windows 上 RcloneView 的 Add Google Drive 對話方塊，顯示遠端使用 rclone 共用 client ID 的提示、How to create your own client ID 連結與遠端名稱 Team Drive" class="img-large img-center" />

為什麼現在這很重要：rclone 的[文件](https://rclone.org/drive/#making-your-own-client-id)指出共用 client ID 即將停用，而在 2026 年 11 月 26 日，rclone 作者[在 rclone 論壇上報告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)，Google 將改為從 2027 年 4 月 1 日起對其進行嚴格的速率限制。掃描成千上萬個資料夾的媒體伺服器會最先感受到影響。

## 第 2 步 — 在 Google Cloud 主控台中建立 client ID

含截圖的完整步驟請見我們的指南[使用自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。以下是簡要版本，使用截至 2026 年 12 月的主控台標籤：

1. 在 [Google Cloud 主控台](https://console.cloud.google.com/)中建立專案並啟用 **Google Drive API**。
2. 在 **APIs & Services** › **Credentials** 下點選 **Configure consent screen**，然後點選 **Get started**。輸入 **App name**，在 **Audience** 下選擇 **External**，然後點選 **Create**。
3. 在 **Data Access** 下點選 **Add or remove scopes**，新增 `https://www.googleapis.com/auth/docs`、`https://www.googleapis.com/auth/drive` 與 `https://www.googleapis.com/auth/drive.metadata.readonly`。點選 **Save**。
4. 在 **Audience** 下，將擁有該 Drive 的 Google 帳戶新增為測試使用者。
5. 在 **Clients** 下，建立一個 **Application type** 為 **Desktop app** 的用戶端。點選 **OK** 之前先複製 **Client ID** 與 **Client secret**：密鑰之後無法再次檢視。

現在你應該已將這兩個值存放在安全的地方。

媒體伺服器無人看管地執行，因此要注意發布狀態。[rclone 文件](https://rclone.org/drive/#making-your-own-client-id)指出（截至 2026 年 12 月），處於 **Testing** 狀態的應用程式，其登入授權會在一週後到期。對於需要連續數月讀取的伺服器，請發布應用程式，或計畫每週重新登入一次。

## 第 3 步 — 將 client ID 貼到遠端中

1. 開啟 **Remote Manager**，再次點選該遠端的 **Edit**。
2. 點選 **Show advanced options**。
3. 將 client ID 貼到 **client_id**，將密鑰貼到 **client_secret**。
4. 點選 **Save**。

一旦 **client_id** 有值，共用 client ID 提示就會立刻消失。RcloneView 會將這兩個值寫入你的 `rclone.conf`，因此使用同一設定檔的 rclone 命令列也會採用它們。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="已填寫 client_id 與 client_secret、共用 client ID 提示已消失的 Edit Google Drive 對話方塊" class="img-large img-center" />

## 第 4 步 — 重新登入 Google

為共用 client ID 簽發的權杖不能用於你自己的 client ID。

1. 點選 **Save** 後，瀏覽器會開啟 Google 的登入頁面。選擇你新增為測試使用者的帳戶。
2. Google 會警告它尚未驗證此應用程式；那就是你在第 2 步建立的應用程式。點選 **Advanced**，再點選繼續前往你的應用程式的連結，並允許存取。
3. 出現 rclone 的成功頁面後關閉該分頁。

現在你應該能在 Explorer 窗格中開啟遠端並看到媒體庫資料夾。如果舊遠端仍然失敗，請在 **Remote** 分頁中點選 **+ New Remote**，從供應商列表中選擇 **Google Drive**，輸入 **Remote name**，開啟 **Show advanced options**，貼上同樣的兩個值，然後點選 **Add Remote**。之後刪除舊遠端。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Windows 上 RcloneView 的 New Remote 對話方塊，顯示供應商列表及其分類分頁" class="img-large img-center" />

## 第 5 步 — 為串流重新掛載媒體庫

1. 在 **Remote** 分頁中點選 **Mount Manager**。如果該遠端的舊掛載正在執行，請先卸載。
2. 點選 **New mount**，用 **Browse** 選擇遠端與媒體庫資料夾（例如 `/Movies`）。
3. 選擇 **Media streaming** 卡片，而不是 **Standard**。它會填入適合 Plex、Jellyfin 與影片播放器的快取與預讀值，以唯讀方式掛載，並依可用磁碟空間決定最大快取大小。
4. 檢查 **Mount location**：Windows 上是磁碟機代號，macOS 與 Linux 上是資料夾。
5. 點選 **Save and mount**。

現在你應該會在 Mount Manager 中看到該掛載顯示為 **Mounted**，並帶有「Media streaming」標籤。將 Plex 或 Jellyfin 的媒體庫指向該磁碟機代號或資料夾。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Windows 上 RcloneView 的 Mount 視窗，為 Google Drive /Music 選擇了 Media streaming 類型，掛載位置為磁碟機 M:，由於遠端尚無 client_id，共用 client ID 橫幅仍然顯示" class="img-large img-center" />

*這是設定 client ID 之前拍攝的 Windows 截圖：掛載取得磁碟機代號 M:。在 macOS 與 Linux 上，掛載位置是資料夾而不是磁碟機代號，且 macOS 的 Media streaming 一律使用 nfsmount。*

## 確認是否成功

1. 再次開啟該遠端的 **Edit**：不應再有共用 client ID 提示。
2. 在檔案管理員中開啟掛載並瀏覽幾個資料夾。
3. 開始一次媒體庫掃描。觀察 Mount Manager：該列應保持 **Mounted**。**Error** 狀態會顯示 rclone 給出的原因與 **Remount** 按鈕。

<RvCta title="先修正 Client ID，再開始串流" subtitle="RcloneView 會顯示哪些 Google Drive 遠端仍在使用 rclone 的共用 client ID，並以適合串流的快取值掛載修正後的遠端。" bullets={["對 client_id 為空的遠端顯示提示", "Media streaming 掛載類型，免費", "啟動時 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

媒體伺服器總會重新開機，如果磁碟機沒有恢復，Plex 就會看到一個空資料夾。**Auto mount**（PLUS — 包含在 14 天免費試用中）會在 RcloneView 啟動時重新掛載媒體庫；在掛載設定中開啟後，Mount Manager 會把應當已掛載卻未掛載的掛載標示為 **Disconnected**。

如果你還會定期把新下載的檔案複製到 Drive，Batch Jobs（PLUS，有獨立的 7 天試用）提供「Media server automation (Plex/Jellyfin)」範本。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 上傳時出現 `403 User Rate Limit Exceeded` | 每位使用者的限制（[Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)） | 在工作的 Advanced Settings 中降低 **Number of file transfers**，稍後重新執行。參見[修正 Google Drive 403 錯誤](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |
| 「Google Drive daily upload limit reached」 | 每位使用者每天 750 GB（[Google](https://developers.google.com/workspace/drive/api/guides/limits)，針對 Workspace 使用者說明） | 24 小時後重新執行；RcloneView 會略過已複製的檔案 |
| 正常使用一週後出現登入錯誤 | 應用程式處於 **Testing**：授權一週後到期 | 重新登入，或發布應用程式 |
| 瀏覽器中出現 `redirect_uri_mismatch` | 用戶端不是 **Desktop app** 用戶端 | 參見[修正 redirect_uri_mismatch](https://rcloneview.com/support/blog/google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview) |
| 播放卡頓，快取磁碟寫滿 | 快取相對於磁碟過大 | 參見[修正 VFS 快取磁碟已滿錯誤](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |

## 常見問題

**一個 client ID 可以用於多個遠端嗎？** 可以。每個遠端都必須用它重新登入。

**為什麼不直接加大快取？** 快取有助於讀取已開啟過的檔案。掃描透過 API 列出資料夾，這些請求會計入 client ID 的配額。

**Media streaming 能讓 Plex 寫入檔案嗎？** 不能。它以唯讀方式掛載。上傳請使用 **Standard** 掛載或複製工作。

## 哪些免費，哪些需要 PLUS

- 共用 client ID 提示、New Remote 與 Edit Remote：免費。
- 掛載（包括 **Media streaming** 類型）與 Mount Manager：免費。
- Auto mount：PLUS。
- Batch Jobs：PLUS，提供 7 天試用。

PLUS 功能包含在 14 天免費試用中。參見[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

設定好 client ID 並掛載媒體庫後，再調整播放：[將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)介紹了 Mount Manager 與系統匣選單。

想在手機上使用同一個媒體庫？RcloneView Mobile 可免費在 68 個雲端之間瀏覽與傳輸，PLUS 還增加串流、同步、照片備份與釋放空間：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)。參見 [RcloneView Mobile：用你自己的雲端備份、串流與同步](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 與 Linux 上免費。

**來源：** [rclone：建立自己的 client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google Drive API：解決錯誤](https://developers.google.com/workspace/drive/api/guides/handle-errors) · [Google Drive API：使用限制](https://developers.google.com/workspace/drive/api/guides/limits) · [rclone 論壇：client ID 公告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**相關指南：**

- [使用自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [為 rclone 建立自己的 Google Drive client ID — 逐步指南](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [用 RcloneView 解決 Plex 緩衝問題](https://rcloneview.com/support/blog/plex-buffering-fix-rcloneview)
- [修正 VFS 快取磁碟已滿錯誤](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
