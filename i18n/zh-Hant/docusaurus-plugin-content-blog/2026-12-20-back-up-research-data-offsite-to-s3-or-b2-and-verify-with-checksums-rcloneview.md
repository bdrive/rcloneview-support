---
slug: back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview
title: "把研究資料異地備份到 S3 或 Backblaze B2，並以總和檢查碼驗證每個檔案 — 不需命令列"
authors:
  - alex
description: "用 RcloneView 把研究資料異地備份到 Amazon S3 或 Backblaze B2，再以 Enable checksum 和基於雜湊的 Folder Compare 用總和檢查碼驗證每個檔案。"
keywords:
  - 把研究資料異地備份到 S3 或 Backblaze B2 並以總和檢查碼驗證每個檔案
  - 研究資料異地備份
  - 以總和檢查碼驗證備份
  - 實驗室資料備份到 Amazon S3
  - Backblaze B2 研究資料備份
  - MD5 SHA1 總和檢查碼驗證雲端備份
  - 研究資料 3-2-1 原則
  - 資料夾比較使用雜湊
  - rclone 總和檢查碼 GUI
  - RcloneView 研究資料
tags:
  - RcloneView
  - backup
  - amazon-s3
  - backblaze-b2
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 把研究資料異地備份到 S3 或 Backblaze B2，並以總和檢查碼驗證每個檔案 — 不需命令列

:::tip[快速解答]

- 用開啟 **Enable checksum** 的 Copy 工作把資料資料夾複製到 S3 或 B2 儲存貯體，然後在開啟 **Use hashes for comparison** 的情況下執行 **Compare**，確認每個檔案的雜湊都一致。
- 四個步驟，不需終端機。準備：儲存貯體及其存取金鑰、本機磁碟上或可透過 SFTP 存取的實驗室伺服器上的資料，以及 RcloneView 1.7 或更新版本。
- Copy 工作、Enable checksum、使用雜湊的 Folder Compare、Dry Run 和 Job History 都免費。每晚執行需要 Job Scheduling（PLUS）；保留被覆寫的版本需要 Keep old versions（PLUS）。

:::

實驗室的儀器輸出、分析指令碼以及明年論文所依據的資料集，都放在一台工作站或一台實驗室伺服器上。兩所大學的資料管理指南給出相同的建議：在兩種儲存媒體上保留三份副本，其中一份放在異地（[Indiana University](https://rdc.iu.edu/faqs/storage-compute-analysis/best-practices-for-backing-up-research-data/)、[University of Cambridge](https://data.cam.ac.uk/data-management-guide/looking-after-your-data)）。Indiana University 另外補充：定期測試資料能否還原。本文將建立異地副本以及「是否真的全部都在」的檢查。

<!-- truncate -->

## 開始之前

- **儲存核准。** 異地位置必須符合資料的安全等級，並且是你所屬機構核准的服務。上傳敏感資料之前，請洽詢研究資料辦公室或 IT 資安部門。本文不對 S3 或 B2 作任何法規遵循聲明。
- **儲存貯體和金鑰。** Amazon S3：Access Key ID、Secret Access Key 和儲存貯體所在區域（[AWS 金鑰指南](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)）。Backblaze B2：Application Key ID 和 Application Key（[B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)）。
- **來源。** 工作站上的資料夾、外接硬碟，或透過 **SFTP** 連線的實驗室伺服器（[SFTP 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)）。
- Windows、macOS 或 Linux 上的 **RcloneView 1.7 或更新版本**。工作重試和從 Dry Run 執行自 1.7 起可用。
- **時間。** 設定約 15 分鐘。大型資料集的首次上傳可能需要數小時到數天；之後的雜湊檢查會再次讀取每個檔案。

## 為什麼總和檢查碼需要兩側有相同的雜湊

只有當兩端都能回報**同一種**雜湊時，總和檢查碼檢查才有效。rclone 文件指出，要在兩個儲存系統之間驗證總和檢查碼，「they must support a common hash type」（[rclone overview](https://rclone.org/overview/)）。截至 2026 年 12 月，該表列出：

| 儲存 | rclone 可讀取的雜湊 |
|---|---|
| 本機磁碟 | 所有類型 |
| SFTP 伺服器 | MD5、SHA-1（伺服器允許時） |
| Amazon S3 | MD5 |
| Backblaze B2 | SHA-1 |
| SMB 共用 | 無 |

本機磁碟或 SFTP 與 S3 共用 MD5；本機磁碟或 SFTP 與 B2 共用 SHA-1。SMB 共用沒有雜湊，因此從 SMB 做的雜湊比較無法證明任何事；請改為透過 SFTP 從實驗室伺服器複製，或從本機磁碟複製。對於大型檔案，rclone 在上傳時把雜湊作為額外中繼資料儲存：S3 上為 `X-Amz-Meta-Md5chksum`（[rclone S3](https://rclone.org/s3/)），B2 上為 `large_file_sha1`（[rclone B2](https://rclone.org/b2/)）。用其他工具上傳的物件可能沒有它，所以請用驗證時所用的同一工具進行備份。

## 第 1 步 — 把儲存貯體新增為遠端

1. 點選 **+ New Remote**。
2. 在 **Provider** 分頁中選擇 **Amazon S3**（或 **Backblaze B2**）。
3. 在 **Options** 分頁中輸入金鑰（S3 還需區域），為遠端命名，例如 `lab-offsite`，然後點選 **Save**。
4. 如果資料在實驗室伺服器上，用同樣的方法把它新增為 **SFTP** 遠端。

現在你應該在 Explorer 窗格中看到 `lab-offsite`，並列出你的儲存貯體。在其中建立一個資料夾，例如 `lab-backup/2026`。

## 第 2 步 — 建立開啟 Enable checksum 的 Copy 工作

1. 在左側窗格中開啟資料資料夾，在右側窗格中開啟 `lab-backup/2026`。
2. 點選 **Home** 分頁中的 **Copy**。Copy 永遠不會刪除儲存貯體中的任何內容。
3. **Configure Storage：** 把工作命名為 `lab-offsite-copy`（僅限字母、數字、`-` 和 `_`）。
4. **Advanced Settings：** 勾選 **Enable checksum**。rclone 將依雜湊和大小而不是修改時間和大小來比較檔案。**Retry the entire operation if it fails this many times** 保持預設值 3。

<img src="/support/images/en/howto/rcloneview-basic/sync-advanced-settings-details.png" alt="RcloneView 工作的 Advanced Settings 步驟：傳輸數量、Enable checksum 選項和重試次數" class="img-large img-center" />

5. **Filtering Settings：** 排除不需要異地保存的暫存資料，例如 `tmp/` 資料夾。留空則備份全部內容（[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)）。
6. 點選 **Save to Jobs**。

現在你應該在 **Job Manager** 中看到 `lab-offsite-copy`。

## 第 3 步 — 先 Dry run，再執行

1. 在 **Job Manager** 中選取工作並點選 **Dry run**。檢查檔案數和大小是否與資料資料夾一致。
2. 在預覽中點選 **Run** 開始實際複製。

現在你應該在 **Transfer** 分頁中看到進度、速度和檔案數。完成之前請讓電腦保持不休眠。

## 第 4 步 — 以雜湊比較驗證每個檔案

複製完成後，獨立於工作進行檢查：

1. 左側保持資料資料夾，右側保持 `lab-backup/2026`。
2. 在開啟 **Use hashes for comparison** 的情況下點選 **Home** 分頁中的 **Compare**，依雜湊而不是大小比較檔案（[Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)）。
3. 閱讀 **Comparison Completed** 摘要。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Windows 上 RcloneView 的 Comparison Completed 摘要：Left Only 10、Right Only 0、Different 0、Identical 27" class="img-large img-center" />

你想要的結果是 **Left Only 0** 和 **Different 0**，所有檔案都計為相同。上例中有 10 個檔案只在左側，表示它們尚未到達目的地。

4. 如果有僅在左側或不同的檔案，點選 **Show left-only files** 和 **Show different files** 列出它們，然後重新執行工作。

## 檢查是否成功

1. 開啟 **Job Manager**，點選 `lab-offsite-copy` 旁邊的 **History** 圖示。
2. 最近一次執行應顯示 **Completed**。開啟詳細資料：**Changed Items** 把每個檔案列為 Transferred，任何 Failed 列都是需要排查的檔案（[Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)）。
3. 再執行一次工作。如果沒有變化，本次傳輸 0 個檔案。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="RcloneView 備份工作的 Job history 視窗：一次 Manual 執行顯示為 completed、0 B、0 files，並附有日期篩選按鈕" class="img-large img-center" />

4. 做一次還原測試：把儲存貯體中的一個子資料夾複製到空的本機資料夾，並開啟幾個檔案。

<RvCta title="以雜湊核對的研究資料異地備份" subtitle="把實驗室資料複製到 S3 或 Backblaze B2，並以基於雜湊的 Folder Compare 確認每個檔案，無需撰寫 rclone 指令。" bullets={["每個工作的 Enable checksum 都免費", "依雜湊比較，而不只是大小", "用 Job Scheduling（PLUS）每晚執行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

仰賴你記得點 Run 的備份，在忙碌的學期裡難免被擱置。**Job Scheduling**（PLUS — 包含在 14 天免費試用中）可在工作對話框的第 4 步中設定每晚執行 `lab-offsite-copy`，**Simulate** 會顯示接下來的執行時間。如果你改用單向 Sync，讓儲存貯體反映重新命名和清理，請開啟 **Keep old versions**（PLUS）：將被覆寫或刪除的檔案會移到帶時間戳記的備份資料夾，**Versions to keep** 會清理舊版本。若想在每次執行後無人值守地進行雜湊檢查，可以用 **Batch Jobs**（PLUS，7 天試用）工作流程把 Copy Folder 步驟與 **Check** 步驟串連起來，檔案不一致時 Check 會失敗。

## 發生問題時

| 症狀 | 原因 | 解決 |
|---|---|---|
| 複製後 Compare 顯示檔案不同 | 複製期間來源發生變化，或兩側沒有共同的雜湊類型 | 重新執行工作後再次比較；從 SFTP 或本機磁碟而不是 SMB 複製 |
| 雜湊比較能執行但無法證明任何事 | 來源是 SMB 共用（無雜湊） | 把實驗室伺服器新增為 SFTP，或從本機磁碟複製 |
| 列出或寫入儲存貯體時存取被拒 | 金鑰沒有該儲存貯體的權限，或區域錯誤 | 修正金鑰權限或區域並編輯遠端（[S3 存取錯誤](https://rcloneview.com/support/blog/fix-s3-access-denied-permission-errors-rcloneview)） |
| Job History 顯示 **Errored** | 長時間上傳中網路中斷 | 工作會把整個執行最多重試 3 次；再次執行只會傳送缺少的檔案 |
| Changed Items 中部分檔案顯示 **Failed** | 來源上的權限問題或無法讀取的檔案 | 確認你的帳號能在來源上讀取這些檔案，然後重新執行工作（[B2 錯誤](https://rcloneview.com/support/blog/fix-backblaze-b2-sync-errors-rcloneview)） |

## 常見問題

**Enable checksum 會讓備份變慢嗎？** 它要讀取並比較每個檔案的雜湊，因此在大型資料集上，檢查階段會比只比較大小的執行耗時更長。

**雜湊一致就保證完整性嗎？** 在兩側共用同一雜湊類型的前提下，它確認在檢查時儲存貯體副本依該雜湊與來源一致。它不能取代還原測試或機構的保存規定。

**可以改用 OneDrive 嗎？** 如果你的機構核准 OneDrive，同樣的步驟也適用。在依賴比較結果之前，請查看 rclone 的 overview 表，確認兩側共用的雜湊類型。

## 哪些免費，哪些需要 PLUS

- 手動執行的 Copy 和 Sync 工作，含 Enable checksum：免費
- 使用 Use hashes for comparison 的 Folder Compare：免費
- Dry Run 和含 Changed Items 的 Job History：免費
- Job Scheduling 和 Keep old versions：PLUS
- Batch Jobs（含 Check 步驟）：PLUS，提供 7 天試用

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

首次雜湊比較結果乾淨後，為工作設定排程，讓異地副本保持最新；[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) 逐步介紹了排程器。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone overview（雜湊類型）](https://rclone.org/overview/) · [rclone Amazon S3 後端](https://rclone.org/s3/) · [rclone Backblaze B2 後端](https://rclone.org/b2/)

---

**相關指南：**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [AWS S3 及 S3 相容儲存](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [居家 3-2-1 備份：一台 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [在 RcloneView 中修正雲端同步總和檢查碼不符錯誤](https://rcloneview.com/support/blog/fix-cloud-sync-checksum-mismatch-rcloneview)
- [用 RcloneView 的 Check 和 Compare 功能驗證雲端檔案完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)

<CloudSupportGrid />
