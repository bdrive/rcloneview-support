---
slug: raidrive-no-sync-use-rcloneview
title: "RaiDrive 不能同步：在一個應用程式中掛載並同步你的雲端"
authors:
  - kai
description: "RaiDrive 不同步，它只掛載。看看 RcloneView 如何在 FREE 授權下將 Google Drive 掛載為磁碟機代號，並同步到 OneDrive 或 Amazon S3。"
keywords:
  - RaiDrive 不能同步
  - RaiDrive 同步替代方案
  - 在一個應用程式中掛載並同步雲端儲存
  - RaiDrive vs RcloneView
  - 將 Google Drive 對應為磁碟機代號並同步到 OneDrive
  - RaiDrive Amazon S3 唯讀
  - Windows 免費掛載雲端硬碟
  - 在 Windows 上將 Google Drive 同步到 Amazon S3
  - 在 Windows 上比較雲端資料夾
  - 適用於 macOS 和 Linux 的 RaiDrive 替代方案
tags:
  - RcloneView
  - comparison
  - mount
  - cloud-sync
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive 不能同步：在一個應用程式中掛載並同步你的雲端

:::tip[快速解答]

- RaiDrive 會將雲端對應為 Windows 檔案總管中的網路磁碟機，但沒有同步功能（截至 2026 年 6 月）。如果你只需要為消費型雲端分配磁碟機代號，它的免費版就做得到。
- 如果你還想讓某個資料夾與另一個雲端保持一致，RcloneView 在一個視窗中兩者兼顧：將 Google Drive 掛載為磁碟機代號，再同步到 OneDrive 或 Amazon S3，並用 Folder Compare 檢查結果。不需要終端機。
- 掛載、單向同步、Dry Run 和基本 Folder Compare 都是免費的，包括 Amazon S3 的寫入權限。每晚執行需要 Job Scheduling（PLUS）。

:::

你用 RaiDrive 讓 Google Drive 以磁碟機代號出現在檔案總管中，這部分運作良好。可是當你想每週把同一個資料夾複製到 OneDrive 或 Amazon S3 儲存貯體時，卻發現沒有可以設定的地方：RaiDrive 只掛載，不同步。在兩個磁碟機代號之間手動複製可以做一次，但下次你無法知道哪些內容變了。

<!-- truncate -->

## 一覽

競品資訊來自 RaiDrive 的價格頁面，截至 2026 年 6 月。方案和價格會變動，因此決定前請查看 [RaiDrive 價格](https://www.raidrive.com/pricing)頁面。

| | RaiDrive（截至 2026 年 6 月） | RcloneView |
|---|---|---|
| 平台 | 以 Windows 為主，沒有 macOS 應用程式 | Windows、macOS 和 Linux |
| 將雲端掛載為磁碟機 | 是（網路磁碟機） | 是，免費（Windows 上為磁碟機代號，macOS 和 Linux 上為資料夾） |
| 資料夾同步 | 沒有同步功能 | 單向同步免費；Bidirection 為 Beta |
| 免費版 | 有廣告、最多 8 個磁碟機、論壇支援 | 沒有廣告；包含掛載和同步 |
| Amazon S3、Azure、Backblaze B2 寫入權限 | 免費版唯讀；從 Team 方案起或在 Essential 方案透過付費附加元件可寫入 | FREE 授權下可讀寫 |
| 同時使用同一供應商的多個帳戶 | 不可以 | 可以，1–4 個 Explorer 面板 |
| 命令列控制 | 無 | rclone 引擎與內建 Terminal 分頁 |
| 供應商 | 廣泛的目錄 | 透過 rclone 支援 90+ |

## RaiDrive 的強項

RaiDrive 是一款出色的 Windows 掛載工具。評測者稱讚它不必先下載就能從雲端流暢串流媒體，而且支援的供應商目錄很廣。它的免費版可以寫入 Google Drive、OneDrive、Dropbox、WebDAV、SFTP 和 FTP。如果你只想在 Windows PC 上為其中之一分配磁碟機代號，RaiDrive 的免費版就夠了。

RcloneView 使用 rclone 的 VFS 選項掛載，並為 Plex、Jellyfin 和影片播放器提供 **Media streaming** 掛載類型；但如果從磁碟機代號串流就是全部需求，兩款工具都能勝任。

## RcloneView 適合的情況

下面的流程保留你在 RaiDrive 中的用法——Google Drive 作為磁碟機代號——並補上缺少的另一半：一個已儲存的工作，把 Google Drive 資料夾複製到 OneDrive 或 Amazon S3 儲存貯體，並在執行前預覽。共四個步驟，在 FREE 授權下即可使用。

### 步驟 1 — 將 Google Drive 掛載為磁碟機代號

1. 如果還沒有，先新增 Google Drive 遠端（**Remote** 分頁 → **New Remote**，然後在瀏覽器中登入）。
2. 在 **Remote** 分頁按 **Mount Manager**，再按 **New mount**。
3. 選擇 Google Drive 遠端和一個資料夾（按 **Browse** 選擇）。
4. 選擇掛載類型：文件和相片選 **Standard**，影片和音樂選 **Media streaming**。
5. 在 **Mount location** 下保留 **Auto** 或選擇磁碟機代號，然後按 **Save and mount**。

現在你應該在 **Mount Manager** 中看到狀態為 **Mounted** 的掛載，並在檔案總管中看到磁碟機代號。截圖取自 Windows；在 macOS 和 Linux 上，掛載點是資料夾而不是磁碟機代號。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 RcloneView Mount Manager：Google Drive Music 帶 Media streaming 標籤掛載為 M: 磁碟機，Home NAS 的 Family Photos 資料夾掛載為 P: 磁碟機，狀態皆為 Mounted" class="img-large img-center" />

完整的選項清單請見 [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

### 步驟 2 — 建立到第二個雲端的同步工作

1. 新增目的地遠端：OneDrive 在瀏覽器中登入；Amazon S3 需要 Access Key ID、Secret Access Key 和 Region（[取得方式](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)）。
2. 在 **Home** 分頁開啟 **Job Manager**，按 **Add Job**。
3. 在 **Configure Storage** 中，選擇 Google Drive 資料夾為來源，OneDrive 或 S3 資料夾為目的地。
4. 輸入 **Job Name**，例如 `gdrive-to-s3`（僅限字母、數字、`-` 和 `_`）。
5. 方向保持為 **Modifying destination only**。目的地會與來源完全相同，因此只存在於目的地的檔案會被刪除。
6. 以 **Next** 略過 **Advanced Settings** 和 **Filtering Settings**（預設值即可），然後儲存工作。

現在你應該在 **Configure Storage** 中看到來源和目的地並排顯示。截圖中的目的地是 MEGA 遠端（以 Alias 遠端的星形圖示顯示）；使用 OneDrive 或 S3 時會看到該遠端的名稱。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 上 RcloneView Sync 對話方塊第 1 步 Configure Storage：來源為 Google Drive，目的地為 MEGA alias 遠端，並顯示同步方向提示" class="img-large img-center" />

### 步驟 3 — 用 Dry Run 預覽，然後執行

1. 在 **Job Manager** 中選取工作並按 **Dry run**。
2. 檢查預覽：哪些檔案會被複製，哪些會從目的地刪除。按 **See details** 查看完整清單。
3. 如果清單正確，在預覽中按 **Run**，依預覽內容原樣執行。

現在你應該在 **Transfer** 分頁看到工作進度。這些步驟與我們的 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 指南相同。

### 步驟 4 — 用 Folder Compare 檢查兩邊

1. 在左側 Explorer 面板開啟 Google Drive 資料夾，在右側面板開啟目的地資料夾。
2. 按 **Home** 分頁上的 **Compare**。
3. 按 **Show left-only files**，列出右側仍缺少的內容。
4. 要手動補齊，選取檔案並按 **Copy →**。

現在你應該看到兩邊相同的檔案標示為相同，同步成功後 left-only 下不會留下任何內容。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Windows 上的 RcloneView Compare 視窗：左側為 Google Drive 根目錄，右側為 MEGA alias 遠端，三個音樂檔和 summer_010 至 summer_012 標示為 Left Only，其餘相同" class="img-large img-center" />

<RvCta title="保留磁碟機代號，加上同步" subtitle="RcloneView 在檔案總管中掛載 Google Drive，並在同一個視窗中將副本保留在 OneDrive 或 Amazon S3。" bullets={["FREE 下掛載和單向同步", "免費寫入 S3、Azure 和 B2", "用 Job Scheduling（PLUS）每晚執行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 轉換過來

轉換比聽起來簡單，因為 RcloneView 不需要 RaiDrive 的設定：

1. **遠端。** 在 RcloneView 中逐一新增每個雲端（**New Remote**）。OAuth 雲端在瀏覽器中登入；S3、Azure 和 Backblaze B2 輸入金鑰。
2. **磁碟機代號。** 在 **Mount Manager** 中把每個 RaiDrive 磁碟機重新建立為掛載。要在 RcloneView 啟動時掛載，請開啟 **Auto mount**（PLUS — 包含在 14 天免費試用中）。沒有它時，可手動掛載或從系統匣選單掛載。
3. **避免一個資料夾兩個磁碟機。** 某個資料夾在 RcloneView 中掛載後，就停止使用它在 RaiDrive 中的磁碟機，以免同時透過兩個掛載編輯同一個雲端資料夾。
4. **工作。** 建立步驟 2 的同步工作。要每晚執行，在工作的 **Scheduling** 步驟中新增排程；Job Scheduling（PLUS）需要 RcloneView 保持執行。

## 以下情況選擇 RaiDrive…

- 你只在 Windows 上工作。
- 你只需要 Google Drive、OneDrive、Dropbox、WebDAV、SFTP 或 FTP 的磁碟機代號，也不介意免費版的廣告和 8 個磁碟機的限制。
- 從對應的磁碟機串流媒體是你的主要用途。

## 以下情況選擇 RcloneView…

- 你需要把資料夾複製或同步到第二個雲端，用 Dry Run 預覽並用 Folder Compare 檢查。
- 你要寫入 Amazon S3、Azure 或 Backblaze B2，又不想為此購買付費方案。
- 你也使用 Mac 或 Linux 電腦，或需要並排開啟同一個雲端的兩個帳戶。

## 常見問題

**RcloneView 能像桌面同步用戶端那樣雙向同步嗎？** 它的雙向模式 **Bidirection** 為 Beta，屬於實驗性功能。備份副本請使用穩定的官方模式 **Modifying destination only**。

**需要解除安裝 RaiDrive 嗎？** 不需要。兩者可以同時安裝；只是不要在兩者中同時掛載同一個雲端資料夾。

## 哪些免費，哪些需要 PLUS

- 掛載和卸載（手動）、**Media streaming** 掛載類型和 Mount Manager：免費。
- 單向同步工作、Dry Run、Job History 和基本 Folder Compare：免費。
- Amazon S3、Azure 和 Backblaze B2 的寫入權限：免費。
- 啟動時 Auto mount 和 Job Scheduling：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

從你在 RaiDrive 中已經依賴的掛載開始，然後新增一個同步工作並用 Dry Run 預覽；[Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) 說明了每個掛載選項。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [RaiDrive 價格](https://www.raidrive.com/pricing)

---

**相關指南：**

- [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [建立 Sync 工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [傳輸前用 Dry Run 預覽同步變更](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)
- [讓掛載的 Google Drive 用起來像 Drive for desktop：關鍵的快取設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [修正啟動時 Auto mount 無法運作的問題](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
