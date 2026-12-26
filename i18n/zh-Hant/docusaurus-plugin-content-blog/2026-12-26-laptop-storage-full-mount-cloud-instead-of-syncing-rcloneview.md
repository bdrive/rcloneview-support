---
slug: laptop-storage-full-mount-cloud-instead-of-syncing-rcloneview
title: "筆電 SSD 滿了？把雲端掛載為磁碟機，而不是同步所有內容"
authors:
  - tayson
description: "筆電 SSD 被同步的雲端檔案塞滿？用 RcloneView 將 Google Drive、OneDrive 或 Dropbox 掛載為磁碟機，限制快取大小，再安全刪除本機副本。"
keywords:
  - '筆電 SSD 滿了 將雲端掛載為磁碟機'
  - '筆電儲存空間不足 雲端同步'
  - '掛載雲端儲存而不是同步'
  - '不同步直接掛載 Google Drive'
  - '將 OneDrive 掛載為磁碟機代號'
  - '將 Dropbox 掛載為網路磁碟機'
  - '避免雲端同步塞滿 SSD'
  - 'rclone 掛載 快取大小 筆電'
  - 'RcloneView 掛載'
tags:
  - RcloneView
  - mount
  - google-drive
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 筆電 SSD 滿了？把雲端掛載為磁碟機，而不是同步所有內容

:::tip[快速解答]

- 在 RcloneView 中掛載 Google Drive、OneDrive 或 Dropbox。檔案留在雲端，您從檔案總管或 Finder 開啟，磁碟上只保留一份由您決定大小的快取。
- 五個步驟，不需要終端機：連接雲端、建立掛載、限制快取、掛載，然後依正確順序刪除舊的同步副本。開啟檔案需要網路連線。
- 掛載和快取設定是免費的。啟動時自動重新掛載則是 Auto mount (PLUS)。

:::

您的筆電只有 256 GB SSD，而 Google Drive、OneDrive 和 Dropbox 的同步資料夾佔去了大半。一週裡您大概只開啟其中十來個檔案，但每個檔案都在磁碟上有一份完整副本。您希望它們隨手可得，只是不想全部存兩遍。

<!-- truncate -->

## 開始之前

- 在 Windows、macOS 或 Linux 上安裝 **RcloneView 1.7 或更新版本**。
- **掛載驅動程式（如果您的系統需要）。** Windows 掛載使用 WinFsp；如果尚未安裝，掛載視窗會顯示其網址。Linux 需要 FUSE（建議 fuse3）和桌面工作階段。macOS 使用內建的 NFS 用戶端，不必另外安裝。
- 供快取使用的 **幾 GB 可用空間**。
- **一份需要離線使用的資料夾清單。** 這些資料夾應繼續同步。沒有網路連線時，掛載無法開啟檔案。

## 同步、僅限線上或掛載：什麼在佔用您的磁碟

| 方式 | SSD 上存放的內容 | 能否離線使用 |
|---|---|---|
| 完整同步，即 Google Drive 的「鏡像」 | 每個檔案的完整副本 | 能 |
| 雲端服務自家應用程式中的僅限線上檔案 | 您開啟過的檔案，直到您將其改回僅限線上 | 僅限開啟過的檔案 |
| RcloneView 掛載 | 一份由您設定大小上限的快取 | 不能，請視為線上使用 |

如果您只用一個雲端並且喜歡它的應用程式，僅限線上檔案可能就夠了（步驟 5）。如果您有多個雲端、希望為每個雲端設定快取上限，或者不想同時執行三個同步應用程式，掛載會更合適。

rclone 論壇上有位使用者希望掛載的 Google Drive 能像 Google 用戶端那樣把所有內容都保留在磁碟上，得到的答覆是[掛載做不到](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539)。而對空間已滿的筆電來說，這正是目的所在。

## 步驟 1 — 連接您的雲端

1. 在 **Remote** 分頁中點擊 **New Remote**。
2. 選擇 **Google Drive**、**Microsoft OneDrive** 或 **Dropbox**，並為其命名。
3. 在開啟的瀏覽器視窗中登入您的帳號並允許存取。

現在您應該能在 **Remote Manager** 中看到每個雲端。[自動登入指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)展示了登入畫面。對於每天都要使用的 Google Drive，請[建立自己的用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)，因為 rclone 的共用 ID 可能較慢。

## 步驟 2 — 建立掛載

1. 在 **Remote** 分頁中點擊 **Mount Manager**，然後點擊 **New mount**。
2. 選擇遠端。要掛載整個雲端，請將路徑留空；要選擇單一資料夾，請使用 **Browse**。
3. 選擇 **Standard** 卡片，它適用於開啟和儲存文件與相片。**Media streaming** 以唯讀方式掛載，因此這裡不用它。
4. 在 **Basic** 下設定 **Mount location**。在 Windows 上，保留 `Auto` 或選擇一個未使用的磁碟機代號。
5. 輸入 **Volume name**，例如 `Work Drive`。

現在您應該看到遠端和位置都已填好。先不要儲存。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Windows 版 RcloneView 的 Mount 視窗，Mount location 清單已展開，顯示 Auto、未使用的磁碟機代號、標示為本機磁碟機的 C: 和 D:，以及已被 Google Drive 掛載佔用的 M:" class="img-large img-center" />

*Windows 畫面。在 macOS 和 Linux 上，掛載位置是資料夾而不是磁碟機代號：使用 **Browse** 選擇一個空資料夾。*

其他選項請參閱[掛載指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

## 步驟 3 — 限制快取，讓掛載保持小巧

掛載仍會佔用一些磁碟空間。佔用多少由 **Cache** 群組中的這三個欄位決定。

| 欄位 | SSD 將滿時的設定 | 作用 |
|---|---|---|
| **Cache mode** | `writes`（RcloneView 的預設值） | 只讀取的檔案直接來自雲端。您編輯或儲存的檔案會先經過磁碟再上傳 |
| **Maximum cache size** | `5G` | 如果不填，rclone 不設上限 |
| **Cache retention time** | 留空（rclone 的預設值為 `1h`） | 超過這段時間無人存取的快取檔案會被清除 |

1. 開啟 **Cache** 群組，確認 **Cache mode** 為 `writes`。
2. 在 **Maximum cache size** 中輸入 `5G`。

現在您應該在該欄位中看到您設定的大小，空白欄位中則以灰色顯示 rclone 的預設值。

這個上限並不是一堵硬牆。rclone 會定期檢查，並且無法清除正在開啟的檔案（[rclone mount：VFS 檔案快取](https://rclone.org/commands/rclone_mount/#vfs-file-caching)，截至 2026 年 12 月）。請留一些餘裕。

## 步驟 4 — 掛載並用真實檔案測試

1. 點擊 **Save and mount**。
2. 在 **Mount Manager** 中查看該列的 **Status**。
3. 開啟 ⋯ 選單並點擊 **Open folder**。
4. 從掛載中開啟一份文件，改一個詞，儲存並關閉。
5. 在雲端服務的網站上查看同一個檔案。

現在您應該在清單中看到 **Mounted**，並能在線上看到您的修改。rclone 會在檔案關閉並閒置幾秒後才上傳，所以請稍等片刻。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 版 RcloneView 的 Mount Manager，Google Drive 的 Music 資料夾掛載在 M:，Home NAS 的 Family Photos 資料夾掛載在 P:，兩者狀態均為 Mounted" class="img-large img-center" />

*Windows 畫面。在 macOS 和 Linux 上，**Mount point** 欄顯示的是資料夾路徑。*

對每個佔用您磁碟的雲端重複步驟 1 到 4。

## 步驟 5 — 依正確順序刪除同步副本

:::danger[不要從仍在同步的資料夾中刪除檔案]
同步應用程式保持連線時，刪除其資料夾中的檔案也會在雲端將其刪除。掛載的磁碟機也是如此：它顯示的就是真實的雲端檔案。
:::

1. 等待每個同步應用程式完成。其狀態應顯示沒有待處理的內容。
2. 開啟雲端服務的網站，確認您最近的檔案都在那裡。
3. 為每個雲端選擇其中一欄：

| 雲端 | 保留應用程式，釋放空間 | 停用應用程式 |
|---|---|---|
| Google Drive | Settings > Preferences > Folders from Drive > **Stream files**，結束 Drive for desktop，然後刪除舊的鏡像資料夾（[Google](https://support.google.com/drive/answer/13401938)） | 執行相同操作，之後不再開啟 Drive for desktop |
| OneDrive | 在資料夾上按右鍵 > **Free up space**（[Microsoft](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)） | OneDrive 設定 > **Account** > **Unlink this PC**（macOS 上為 **Unlink this Mac**）（[Microsoft](https://support.microsoft.com/en-us/office/turn-off-disable-or-uninstall-onedrive-f32a17ce-3336-40fe-9c38-6efb09f944b0)），然後刪除本機資料夾 |
| Dropbox | 在資料夾上按右鍵 > **Make online-only**（[Dropbox](https://help.dropbox.com/sync/make-files-online-only)） | 解除安裝應用程式，資料夾會留在磁碟上，然後將其刪除（[Dropbox](https://help.dropbox.com/installs/uninstall-dropbox)） |

*各廠商選單截至 2026 年 12 月。*

**刪除 OneDrive 資料夾前請先確認這一點。** 如果 OneDrive 備份了您的桌面、文件或圖片，這些檔案就位於 OneDrive 資料夾內。停止備份時，Windows 會詢問是僅保留在 OneDrive 中還是僅保留在您的電腦上；在 Mac 上，它們會留在 OneDrive 資料夾中（[Microsoft](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)）。請先把要留在筆電上的內容移出來，或者使用 **Free up space** 並保留應用程式。

清空資源回收筒後，您應該看到可用空間增加，而所有檔案仍在雲端服務的網站上。

## 檢查是否成功

1. 在檔案總管或 Finder 中開啟掛載的磁碟機，瀏覽幾個資料夾。
2. 現在查看一次系統磁碟的可用空間，幾天後再看一次。如果持續減少，請調低 **Maximum cache size**。

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Windows 檔案總管開啟了由 RcloneView 掛載的磁碟機 Home NAS Family Photos (P:)，2025 Summer 資料夾中顯示十二張相片縮圖" class="img-large img-center" />

*Windows 檔案總管中掛載的 NAS 資料夾；雲端掛載的開啟方式相同。在 macOS 和 Linux 上，它會以資料夾形式開啟。*

<RvCta title="讓雲端成為磁碟機，而不是副本" subtitle="RcloneView 在一個視窗中掛載 Google Drive、OneDrive 和 Dropbox，並可為每個掛載單獨設定快取上限。" bullets={["手動掛載免費", "每個掛載的快取大小上限", "啟動時 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步 — 重新開機後磁碟機依然就緒

重新開機後，手動掛載需要從 **Mount Manager** 或系統匣圖示重新啟動。若想省去這一步：

1. 在 **General settings** 中開啟 **Launch at login**。
2. 在 **Mount Manager** 中卸載該磁碟機，開啟 ⋯ 選單並點擊 **Edit**。
3. 開啟 **Auto mount** (PLUS — 包含在 14 天免費試用中) 並儲存。

下次登入後，您應該會看到磁碟機恢復。如果沒有，Mount Manager 會將該列標示為 **Disconnected**。

刪除同步副本後，雲端可能保存著您檔案的最後一份副本。請用 **Copy** 工作將其備份到外接硬碟或第二個雲端：自己手動執行是免費的，每週自動執行則使用 Job Scheduling (PLUS)。

## 發生問題時

| 現象 | 原因 | 解決方法 |
|---|---|---|
| 磁碟又滿了 | **Maximum cache size** 為空，或者 **Cache mode** 為 `full` 且上限較高 | 設定更小的值並重新掛載。請參閱[修復 VFS 快取磁碟已滿錯誤](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| 30 MB 的 PDF 每次開啟都很慢 | 在 `writes` 模式下，每次讀取都來自雲端 | 使用 `full` 並設定大小上限，它也會保留您讀取過的內容。請參閱[修復檔案開啟緩慢](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| 在火車或飛機上打不開檔案 | 掛載沒有網路連線 | 讓這些資料夾保持同步，或在出發前將它們複製到磁碟 |
| 狀態顯示 **Error** | rclone 無法掛載，例如磁碟機代號已被佔用 | 閱讀該列中的原因，用 **Edit** 修正，然後點擊 **Remount** |
| 修改還沒有出現在線上 | 上傳完成前筆電進入睡眠或 RcloneView 被關閉 | 用相同設定重新掛載該磁碟機；rclone 會繼續未完成的上傳 |

## FAQ

**我可以從掛載中執行程式或編輯影片嗎？** 它很適合文件和相片。對於影片專案和資料庫，請將工作檔案複製到 SSD，完成後再放回去。

## 哪些免費，哪些需要 PLUS

- 連接雲端、手動掛載和 Mount Manager：免費。
- 快取模式、大小和保留時間設定：免費。
- 啟動時 Auto mount：PLUS。
- 您自己執行的 Copy 工作：免費。Job Scheduling：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱 [價格](https://rcloneview.com/src/pricing.html)。

## 下一步

從佔用空間最多的雲端開始，用幾天它的掛載，然後刪除該雲端的本機副本。準備長期這樣使用時，請參考[啟動時自動掛載](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone mount](https://rclone.org/commands/rclone_mount/) · [Google Drive 說明：串流和鏡像檔案](https://support.google.com/drive/answer/13401938) · [Microsoft：OneDrive 檔案隨選](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e) · [Dropbox：僅限線上檔案](https://help.dropbox.com/sync/make-files-online-only)

---

**相關指南：**

- [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [啟動時自動掛載 — 在 RcloneView 中隨時可用的雲端磁碟機](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [讓掛載的 Google Drive 用起來像 Drive for Desktop：關鍵快取設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [修復 VFS 快取磁碟已滿錯誤](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
