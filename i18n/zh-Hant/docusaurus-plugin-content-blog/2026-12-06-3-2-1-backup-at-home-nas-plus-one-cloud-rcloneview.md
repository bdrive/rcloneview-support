---
slug: 3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview
title: "在家實現 3-2-1 備份：一台 NAS 加一個雲端，從桌面完成設定"
authors:
  - kai
description: "用 RcloneView 在家實現 3-2-1 備份：在桌面上用一個工作把 NAS 複製到 Backblaze B2 與 USB 磁碟機，確認結果，然後設定排程。"
keywords:
  - "在家 3-2-1 備份 NAS 加一個雲端"
  - 3-2-1 備份 Synology Backblaze B2
  - NAS 異地備份到雲端
  - 將 NAS 備份到外接 USB 磁碟機與雲端
  - rclone 將 NAS 複製到 Backblaze B2 GUI
  - 一個來源多個目的地備份
  - 從桌面備份家用 NAS
  - RcloneView 1:N 複製工作
  - 排程 NAS 到 B2 的備份
tags:
  - RcloneView
  - nas
  - synology
  - backblaze-b2
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 在家實現 3-2-1 備份：一台 NAS 加一個雲端，從桌面完成設定

:::tip[快速解答]

- 原始檔案保留在 NAS 上，在桌面上執行一個 Copy 工作，把同一個資料夾寫入 USB 磁碟機與 Backblaze B2 儲存桶。這樣就有三份副本、兩種媒體，其中一份在異地。
- 6 個步驟，不需終端機：連接 NAS、連接 B2、選擇 USB 資料夾、建立有兩個目的地的工作、Dry Run、執行。
- 遠端、1:N 工作、Dry Run 與 Job History 都免費。每晚自動執行需要 Job Scheduling（PLUS）。

:::

家庭照片、掃描的文件與媒體都存放在家裡的一台 NAS 上。RAID 能應付硬碟故障，卻無法應付火災、竊盜，或加密共用資料夾的勒索軟體。你想在家外再保留一份副本，又不想學命令列。

<!-- truncate -->

## 開始之前

Backblaze [所描述的](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/)（截至 2026 年 12 月）3-2-1 規則：資料保留三份副本，存放在兩種不同的儲存媒體上，其中一份在異地。這裡分別是 NAS（副本 1）、USB 磁碟機（副本 2）與 Backblaze B2（副本 3，異地）。

- **一台桌上型或筆記型電腦**，安裝 RcloneView 1.7 或更新版本（Windows、macOS 或 Linux）。RcloneView 是桌面 GUI 應用程式，不是 NAS 套件：它在你的電腦上執行，並透過網路存取 NAS。資料流向為 NAS → 電腦 → USB 磁碟機與 B2，因此執行期間電腦必須開著。
- **NAS 上的檔案服務**：開啟 SMB、SFTP 或 WebDAV，並有一個能讀取要備份之共用資料夾的 NAS 帳戶。
- **一個 Backblaze B2 儲存桶**與應用程式金鑰（Key ID + Application Key）。Backblaze 在 [Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) 中說明了金鑰。
- 一個連接到電腦的 **USB 磁碟機**，有足夠空間容納要備份的資料夾。

## 第 1 步 — 連接 NAS

1. 如果同一網路中有 Synology NAS，RcloneView 會自動列出它（General settings 中的 **Auto-detect Synology NAS**）。選取它並選擇連線方式：**WebDAV**、**SMB**、**FTP** 或 **SFTP**。
2. 否則，在 **Remote** 分頁中點選 **+ New Remote**，自行選擇 SMB、SFTP 或 WebDAV。
3. 輸入主機（例如 `192.168.1.100`）與連接埠（WebDAV 則輸入完整 URL），以及 NAS 的 **Username** 與 **Password**。將 **Remote Name** 改成清楚易懂的名稱，例如 `HomeNAS`。
4. 點選 **Add Remote**。

現在在 Explorer 窗格中開啟該遠端，你應該能看到 NAS 的共用資料夾。我們的教學 [RcloneView 與 Synology NAS 整合](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)介紹了每種連線方式。

<img src="/support/images/en/tutorials/synology-nas-auto-detect.png" alt="RcloneView 中在本機網路上偵測到的 Synology NAS 裝置列表，顯示裝置名稱、IP 位址與 DSM 連接埠" class="img-large img-center" />

## 第 2 步 — 連接 Backblaze B2

1. 點選 **+ New Remote**，在搜尋列中輸入 `b2`。選擇 **Backblaze B2**。
2. 輸入 **Remote name**（例如 `B2Offsite`）。
3. 將 Key ID 貼到 **account**，將 Application Key 貼到 **key**。
4. 點選 **Add Remote**。

現在在 Explorer 窗格中開啟 `B2Offsite`，你應該能看到儲存桶。詳情：[Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。

<img src="/support/images/en/howto/remote-storage-connection-settings/remote-configure-backblaze-b2.png" alt="RcloneView 的 Backblaze B2 遠端表單，包含 Remote name、account 與 key 欄位以及 Add Remote 按鈕" class="img-large img-center" />

## 第 3 步 — 選擇 USB 磁碟機上的資料夾

1. 開啟第二個 Explorer 窗格並選擇本機磁碟。
2. 開啟 USB 磁碟機，建立一個備份資料夾，例如 `NAS-Backup`（按右鍵 › **New Folder**）。

現在窗格中應能看到這個空資料夾。在 macOS 上，如果磁碟機沒有出現，請瀏覽 `/Volumes` 並為它建立 Alias 遠端（參見 [macOS 上的外接 SSD](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)）。

## 第 4 步 — 建立一個有兩個目的地的 Copy 工作

請使用 **Copy**，而不是 **Sync**。單向同步會讓每個目的地與 NAS 保持一致，因此在 NAS 上被刪除或被加密的檔案，下次執行時在備份中也會被刪除或覆寫。Copy 只新增與更新，從不刪除目的地中的檔案。

1. 在 **Home** 分頁中點選 **Copy**。工作對話方塊會在 **Configure Storage** 開啟。
2. 選擇來源：`HomeNAS` 與要保護的共用資料夾，例如 `/photo`。
3. 選擇第一個目的地：`B2Offsite` 與儲存桶中的資料夾，例如 `home-nas/photo`。
4. 點選 **Add Destination**，選擇第 3 步的 USB 資料夾。
5. 只用字母、數字、`-` 或 `_` 輸入 **Job Name**，例如 `nas-photo-321`。
6. 點選 **Next** 依序經過 **Advanced Settings** 與 **Filtering Settings**；第一次執行使用預設值即可。點選 **Save to Jobs**。

現在你應該能在 Job Manager 中看到 `nas-photo-321`。一個來源到多個目的地（1:N）是免費的，每個目的地都會得到相同的內容。

<img src="/support/images/en/captures/macos/one-to-many-mac-dark-01.png" alt="macOS 上 RcloneView 工作對話方塊的 Configure Storage 步驟，顯示一個來源與兩個目的地以及 Add Destination 按鈕；此範例以 Google Drive:Photos 為來源，以 Home NAS:Backups 與 MEGA:Photos 為目的地" class="img-large img-center" />

*這是使用示範資料夾的 Sync 對話方塊範例。Copy 工作使用相同的 Configure Storage 步驟；你的來源是 NAS 共用資料夾，目的地是 B2 與 USB 資料夾。*

## 第 5 步 — 用 Dry run 預覽

1. 在 **Job Manager** 中選擇該工作，點選 **Dry run**（參見[執行與管理工作](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)）。
2. 查看預覽：每個目的地將要複製的檔案列表。Copy 工作不會列出任何要刪除的內容。
3. 如果列表無誤，在預覽中點選 **Run**。它會完全依照預覽的工作執行。

現在你應該能在底部的 **Transfer** 分頁中看到工作正在執行，並顯示進度、檔案數與大小。第一次執行會複製全部內容，耗時最久；之後的執行只複製新增與變更的檔案。

## 第 6 步 — 確認是否成功

1. 在 **Job Manager** 中點選工作旁的 **History** 圖示。有多個目的地時，每個目的地都有自己的分頁。該次執行的 **Status** 應為 **Completed**，**Files** 與 **Total Size** 都已填入。
2. 開啟工作詳細資料：**Changed Items** 會列出每個檔案及其動作 **Transferred**（或 **Failed**）。
3. 在 Explorer 窗格中瀏覽 `B2Offsite` 與 USB 資料夾，開啟幾個檔案。

如果狀態為 **Errored**，詳細資料中會顯示哪些檔案失敗。重新執行工作即可：已複製的檔案會被略過。

<RvCta title="一個工作，三份 NAS 副本" subtitle="RcloneView 在桌面上用一個工作把 NAS 共用資料夾複製到 USB 磁碟機與 Backblaze B2 儲存桶，並在寫入任何內容前先提供預覽。" bullets={["一個來源，多個目的地，免費", "每次執行前用 Dry Run 預覽", "用 Job Scheduling 每晚執行 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

需要記得手動執行的備份，遲早會被跳過。Job Scheduling（PLUS — 包含在 14 天免費試用中）會替你執行工作：

1. 在 Job Manager 中編輯 `nas-photo-321`，進入 **Scheduling** 步驟。
2. 選擇 **Simple** 與 **Every day**，或選擇 **Advanced** 用 crontab 欄位設定精確時間（例如在電腦開著但閒置的每晚 2:00，設定 Minute `0` 與 Hour `2`）。
3. 點選 **Simulate** 查看接下來的執行時間，然後儲存。

排程工作從 RcloneView 的主視窗執行，因此請讓應用程式保持執行（可以放在系統匣中），並防止電腦在那個時間進入睡眠。

Copy 會保留所有檔案，但 NAS 上被覆寫的檔案會在備份中取代舊版本。**Advanced Settings** 中的 **Keep old versions**（PLUS）會把被取代的檔案移到帶時間戳記的備份資料夾，**Versions to keep** 限制保留多少個這樣的資料夾。備份資料夾不能與目的地重疊。參見[用 backup-dir 進行版本化備份](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)。

如需在執行失敗時收到通知，透過你自己的 SMTP 伺服器寄送電子郵件通知是免費的；參見[電子郵件工作通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| NAS 遠端顯示 **Sign-in failed** | NAS 密碼錯誤；RcloneView 停止重試，以免 NAS 封鎖你的 IP | 點選 **Edit Remote**，更正密碼，然後點選 **Retry** |
| NAS 不在偵測列表中 | NAS 位於 VLAN 或其他網段，自動偵測可能找不到它 | 用 **+ New Remote** 依 IP 新增遠端。參見[修正 Synology NAS 偵測錯誤](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| macOS 上看不到 USB 磁碟機 | macOS 檔案權限，或該磁碟區未列出 | 瀏覽 `/Volumes` 並建立 Alias 遠端 |
| B2 執行以 **Errored** 結束 | 金鑰無權存取該儲存桶，或儲存桶上限（cap） | 檢查金鑰的儲存桶存取權限。參見[修正 Backblaze B2 上傳錯誤](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| 夜間執行沒有發生 | 電腦處於睡眠狀態，或應用程式已關閉 | 參見[修正排程同步未執行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |

## 常見問題

**可以把 RcloneView 安裝在 NAS 上嗎？** 不可以。RcloneView 是 GUI 桌面應用程式，無法無頭執行。對於伺服器，請在其上執行 rclone 本身，並透過 Settings 分頁中的 **Rclone Connections** 將 RcloneView 連接到它。

**為什麼不用有兩個目的地的 Sync 工作？** Sync 會同步刪除操作。對於備份，Copy 更安全；如果還想保留舊檔案版本，請加上 **Keep old versions**。

**可以備份多個共用資料夾嗎？** 可以。為每個共用資料夾建立一個 Copy 工作，或選擇上層資料夾作為來源。

## 哪些免費，哪些需要 PLUS

- NAS 與 Backblaze B2 遠端、Explorer：免費。
- 有多個目的地的 Copy 工作（1:N）、Dry Run、Job History：免費。
- 透過自己的 SMTP 伺服器寄送電子郵件通知：免費。
- Job Scheduling：PLUS。
- Keep old versions（Backup Versioning）：PLUS。

PLUS 功能包含在 14 天免費試用中。參見[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

在需要之前先練習一次還原：從 B2 把一個資料夾複製回測試資料夾。[建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)逐頁說明了工作對話方塊。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 與 Linux 上免費。

**來源：** [Backblaze：3-2-1 備份策略](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) · [Backblaze：建立與管理 App Key](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**相關指南：**

- [建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [工作排程與自動執行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [用 backup-dir 進行版本化備份](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)
- [修正排程同步未執行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
