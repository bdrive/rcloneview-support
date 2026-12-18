---
slug: cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview
title: "用 Cold archive 模板把上一季的婚禮照片從 NAS 移到冷儲存 — 先預覽，再移動"
authors:
  - tayson
description: "使用 RcloneView 的 Cold archive 批處理模板、Dry Run 預覽和免費的檢查步驟，把上一季的婚禮照片從 Synology NAS 移到 Backblaze B2 或 Wasabi。"
keywords:
  - 用 Cold archive 模板把上一季的婚禮照片從 NAS 移到冷儲存
  - 將 NAS 上的舊婚禮照片歸檔到雲端
  - Cold archive 批處理模板 RcloneView
  - 將舊 RAW 檔案從 Synology 移到 Backblaze B2
  - 將舊婚禮資料夾移到 Wasabi
  - 婚禮攝影師釋放 NAS 空間
  - rclone move 早於 N 天的檔案 GUI
  - 移動舊檔案的批處理任務模板
  - 從 NAS 刪除前驗證歸檔
tags:
  - RcloneView
  - photography
  - synology
  - backblaze-b2
  - wasabi
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 用 Cold archive 模板把上一季的婚禮照片從 NAS 移到冷儲存 — 先預覽，再移動

:::tip[快速回答]

- 在 Batch Job（PLUS）中載入 **Cold archive (move old files only)** 模板，把步驟的來源指向 NAS 上上一季的資料夾、目標指向 Backblaze B2 或 Wasabi 儲存桶，用 **Dry Run** 預覽，然後點選 **Run**。
- 共六步，無需終端機。請準備好 NAS 登入資訊、儲存桶金鑰和季度資料夾路徑。
- Batch Jobs 及其模板屬於 PLUS（FREE 上有 7 天試用）。連線 NAS 和儲存桶、Copy 任務的 Dry Run、Folder Compare 和 Job History 都是免費的，因此同樣的歸檔也可以手動完成。

:::

這一季的作品已經交付，相簿已經上線，NAS 裡塞滿了那些在週年相簿請求之前可能都不會聯絡你的新人們的 RAW 原片。你想把上一季移出 NAS，放進自己掌控的儲存桶，同時不能丟失任何一個還沒到達那裡的檔案。

<!-- truncate -->

## 新功能

RcloneView 1.7 在 Windows、macOS 和 Linux 上為 Batch Jobs（PLUS — FREE 授權上有 7 天試用）加入了模板。其中的 **Cold archive (move old files only)** 在卡片上的說明是「Automatically move files older than N days to cheaper storage」，載入後為一個步驟。Batch Jobs 在 1.7 中結束了 Beta。如果試用結束，已儲存的批處理任務會保留，但會被鎖定。

## 開始之前

- 與 NAS 處於同一網路的臺式電腦上的 **RcloneView 1.7 或更高版本**。RcloneView 是透過網路存取 NAS 的 GUI 應用，不安裝在 NAS 上。
- NAS 上的**季度資料夾**，例如 `photo/Weddings/2025`。每一季單獨一個資料夾，歸檔邊界才清晰。
- Backblaze B2 或 Wasabi 的**儲存桶**及其金鑰：B2 的 **Application Key ID** 和 **Application Key**（[Backblaze：建立應用金鑰](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)），或 Wasabi 的存取金鑰和秘密金鑰（[Wasabi：建立存取金鑰](https://docs.wasabi.com/docs/creating-a-new-access-key)）。
- **看一下日期。** 在 RcloneView 中檢視季度資料夾的 **Modified** 列。時間規則依據這個日期判斷檔案；如果你的匯入工具把複製當天的日期寫進了檔案，它們就會顯得很新。
- **你的保留條款。** RAW 檔案保留多久由你的客戶合同決定。本文只移動檔案，不決定刪除什麼。

## 第 1 步 — 連線 NAS

1. 確認 **General** 設定中的 **Auto-detect Synology NAS** 已開啟。你的 NAS 會連同名稱和 IP 出現在檢測列表中。
2. 選中它並選擇連線方式：**WebDAV**（預設）、**SMB**、**FTP** 或 **SFTP**。
3. 輸入 URL 和埠（WebDAV）或主機和埠，以及 DSM 的 **Username** 和 **Password**。把遠端重新命名，例如 `StudioNAS`，然後儲存。

現在在 Explorer 窗格中開啟 `StudioNAS` 時，應能看到 NAS 共享資料夾。所有方式都在 [RcloneView 與 Synology NAS 整合](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) 中有介紹。

## 第 2 步 — 連線 Backblaze B2 或 Wasabi

1. 在 **Remote** 選項卡上點選 **+ New Remote**。
2. **B2：** 在 **Search Provider** 中輸入 `b2`，選擇 **Backblaze B2**，輸入 **Remote name**（如 `B2Archive`），把 Key ID 貼上到 **account**、Application Key 貼上到 **key**，然後點選 **Add Remote**。
3. **Wasabi：** 搜尋 `wasabi`，選擇 **S3**，將 **provider** 設為 Wasabi，輸入 **Access Key ID**、**Secret Access Key** 以及儲存桶所在區域的 **endpoint**，把遠端命名為 `WasabiArchive` 並儲存。

現在應能在 **Remote Manager** 中看到該遠端，儲存桶會像資料夾一樣開啟。各欄位的截圖：[Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) 和 [AWS S3 及 S3 相容儲存](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)。

## 第 3 步 — 載入 Cold archive 模板

1. 在 **Home** 選項卡上開啟 **Job Manager** 選單（▾），選擇 **Add Batch Job**。
2. 在左側 **Templates** 面板的 **Search templates...** 中輸入 `cold`，或按類別篩選。
3. 點選 **Cold archive (move old files only)**。卡片上顯示「1 steps」。

現在應能看到 Batch Job 編輯器，步驟行中有一個步驟，後面是 **Add step** 和 **Schedule**。

<img src="/support/images/en/captures/windows/batch-jobs-win-dark-01.png" alt="Windows 上的 RcloneView Batch Job 編輯器，Templates 面板列出 Drop folder to Upload and cleanup、Safe Sync、Cleanup history、Cold archive (move old files only)、Multi-cloud dual backup 和 Media server automation，以及一個帶有 Source 和 Destination 欄位的 Copy Folder 步驟" class="img-large img-center" />

截圖中載入的是另一個任務（一個 Copy Folder 步驟）；**Cold archive** 卡片是列表中的第四個。

## 第 4 步 — 把步驟指向上一季

1. 輸入 **Job name**，例如 `weddings-2025-archive`。
2. 在步驟的 **Basic** 選項卡中，點選 **Source** 下的 **Select**，選擇 `StudioNAS` 和路徑 `photo/Weddings/2025`。
3. 點選 **Destination** 下的 **Select**，選擇 `B2Archive`（或 `WasabiArchive`）和 `wedding-archive/2025` 之類的路徑。
4. 滾動到底部的 **Expected rclone CLI Preview** 並閱讀命令。這就是該步驟將執行的 rclone 命令，包括模板應用的時間規則。rclone 中「只處理早於此時間的檔案」的選項是 `--min-age`（[rclone 過濾](https://rclone.org/filtering/)）；如果顯示的時間不是你想要的，請在繼續之前在步驟中調整。

現在應能在預覽行中同時看到來源、目標和時間規則。

## 第 5 步 — 用 Dry Run 預覽

1. 點選編輯器工具欄中的 **Dry Run**。
2. 閱讀列表。其中應只有上一季的檔案，不應有本季的任何作品。

此時還沒有移動任何檔案。如果列表不對，請修正步驟（見失敗時），然後再次執行 **Dry Run**。

## 第 6 步 — 執行移動

1. 點選 **Save**，再點選 **Run**。若想在上傳期間繼續工作，選擇 **Run in background**，並在 **Transfer** 選項卡中檢視進度。
2. 關注步驟進度，直到步驟完成。

rclone 的 move 會複製每個檔案，並且只有在複製沒有錯誤時才刪除原檔案（[rclone move](https://rclone.org/commands/rclone_move/)）。失敗的檔案會留在 NAS 上；使用 **Retry Failed Steps** 再次傳送。

<RvCta title="一次批處理歸檔已完成的一季" subtitle="RcloneView 載入 Cold archive 模板，顯示確切的 rclone 命令，並讓你在檔案離開 NAS 之前預覽每一個檔案。" bullets={["Cold archive 模板 (PLUS)", "移動任何檔案之前先 Dry Run", "Backblaze B2、Wasabi 和 Synology NAS"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 檢查是否成功

1. 開啟 `B2Archive:wedding-archive/2025`。各對新人的資料夾應該都在。
2. 如果你在拍攝當天也把儲存卡匯入了外接硬碟，請在左側開啟該硬碟的 2025 資料夾、右側開啟歸檔，然後在 **Home** 選項卡上點選 **Compare**。**Show left-only files** 會列出硬碟上有但從未到達儲存桶的檔案；如果沒有，歸檔就是完整的。Folder Compare 是免費的；參見 [比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。
3. 回到 NAS，`photo/Weddings/2025` 中只剩時間規則留下的檔案。空資料夾可能會保留：除非設定了 `--delete-empty-src-dirs`，rclone 的 move 會保留空資料夾（[rclone move](https://rclone.org/commands/rclone_move/)）。

## 更進一步

點選 **Save as Template**，下一季只需改一下年份，就能從 **My Templates** 重用這個批處理。若要讓批處理自己驗證歸檔，點選 **Add step**，將 **Operation** 設為 **Check**，比較外接硬碟的季度資料夾和歸檔資料夾。從 1.7 開始，檔案不一致時 Check 步驟會失敗（[rclone check](https://rclone.org/commands/rclone_check/) 比較大小和雜湊，不會更改任何一側）。

## 沒有 PLUS？用免費任務完成

1. 在 **Home** 選項卡上點選 **Copy**。來源為 `StudioNAS:photo/Weddings/2025`，目標為 `B2Archive:wedding-archive/2025`，填寫 **Job Name**，然後點選 **Save to Jobs**。
2. 在 **Job Manager** 中點選 **Dry run**，檢查列表，然後在預覽中點選 **Run**。
3. 在 NAS 資料夾和歸檔之間執行 **Compare**。當沒有僅在左側的檔案時，再自行刪除 NAS 上的季度資料夾。

Copy 任務、Dry Run、Folder Compare 和 Job History 都是免費的。[建立 Sync 任務](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 解釋了每個欄位。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| **Dry Run** 沒有列出任何檔案 | 檔案的 Modified 日期比時間規則更新 | 檢查 **Modified** 列；在步驟中調整時間，或使用免費的先 Copy 再 Compare 的方式 |
| **Dry Run** 列出了本季的資料夾 | 來源 **Path** 層級太高（例如 `photo/Weddings`） | 將路徑設為季度資料夾本身 |
| NAS 遠端顯示 **Sign-in failed** | DSM 密碼已更改或輸錯 | 點選 **Edit Remote**，修正密碼，然後點選 **Retry** |
| B2 步驟一開始就失敗 | 應用金鑰沒有該儲存桶的存取權限 | 建立有該儲存桶存取權限的金鑰並編輯遠端。參見 [修復 Backblaze B2 上傳錯誤](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| 批處理開啟了授權對話方塊 | 7 天的 Batch Jobs 試用已結束 | 啟用 PLUS 以解鎖已儲存的批處理，或使用上面的免費方式 |

## 常見問題

**如果上傳失敗，模板會刪除我的檔案嗎？** 不會。複製失敗的檔案會留在來源端；只有成功複製的檔案才會從 NAS 中刪除。

## 哪些免費，哪些需要 PLUS

- 新增 NAS（自動檢測）和 B2 或 Wasabi 儲存桶：免費
- Copy 任務、Dry Run、Folder Compare 和 Job History：免費
- Batch Jobs，包括 **Cold archive** 模板、**Save as Template** 和 Check 步驟：PLUS（FREE 上有 7 天試用；首次安裝時的 14 天免費試用也包含 PLUS）

請參閱 [價格](https://rcloneview.com/src/pricing.html)。

## 下一步

上一季歸檔完成後，讓本季從第一天起就有一份異地副本：[在家做 3-2-1 備份：一臺 NAS 加一個雲](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) 會設定每晚執行的任務。用手機拍幕後花絮？RcloneView Mobile 可免費瀏覽和傳輸 68 個雲，PLUS 還提供流媒體播放、同步、照片備份和釋放空間（[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)；[功能介紹](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)）。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone move](https://rclone.org/commands/rclone_move/) · [rclone 過濾](https://rclone.org/filtering/) · [rclone check](https://rclone.org/commands/rclone_check/) · [Backblaze：建立應用金鑰](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi：建立存取金鑰](https://docs.wasabi.com/docs/creating-a-new-access-key)

---

**相關指南：**

- [RcloneView 與 Synology NAS 整合](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [使用 RcloneView 的 Check 和 Compare 功能驗證雲檔案完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [在家做 3-2-1 備份：從桌面設定一臺 NAS 加一個雲](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [婚禮攝影師的雲端儲存 — 用 RcloneView 備份和交付](https://rcloneview.com/support/blog/cloud-storage-wedding-photography-rcloneview)

<CloudSupportGrid />
