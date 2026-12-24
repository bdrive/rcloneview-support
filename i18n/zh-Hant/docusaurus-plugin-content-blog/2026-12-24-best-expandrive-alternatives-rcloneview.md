---
slug: best-expandrive-alternatives-rcloneview
title: "用於掛載和同步雲端儲存的 ExpanDrive 替代方案 — 在一個應用程式中使用 S3、B2 和 Google Drive"
authors:
  - alex
description: "用於掛載和同步雲端儲存的 ExpanDrive 替代方案：先比較支援的平台和功能範圍，再用 RcloneView 掛載、比較和同步 S3、B2 與 Drive。"
keywords:
  - 用於掛載和同步雲端儲存的 ExpanDrive 替代方案
  - ExpanDrive 替代方案
  - ExpanDrive 與 RcloneView 比較
  - 將 S3 儲存貯體掛載為磁碟機
  - Backblaze B2 桌面用戶端
  - 比較 S3 和 B2 儲存貯體
  - 適用於 Linux 的雲端硬碟應用程式
  - rclone GUI
  - 將 S3 同步到 Backblaze B2
tags:
  - RcloneView
  - comparison
  - mount
  - amazon-s3
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 用於掛載和同步雲端儲存的 ExpanDrive 替代方案 — 在一個應用程式中使用 S3、B2 和 Google Drive

:::tip[快速解答]

- 如果掛載雲端磁碟機就能滿足需求，繼續使用 ExpanDrive 即可。它供個人使用免費，可在 macOS、Windows 和 Linux 上執行。
- 如果您還需要查看兩個儲存貯體的差異、只複製缺少的檔案並執行單向同步工作，請選擇 RcloneView，它支援 90 多種儲存服務。
- 在 RcloneView 中，掛載、單向同步和基本的 Folder Compare 是免費的。Multi-Window (PLUS) 和 Job Scheduling (PLUS) 可視需要選用。

:::

您把建置產物放在 Amazon S3，把第二份副本放在 Backblaze B2，把共用文件放在 Google Drive。掛載成磁碟機後，開啟單一儲存貯體很方便。但它不會告訴您哪些檔案從未抵達另一個儲存貯體，而開發人員通常就是在這時開始尋找其他工具。本文先比較各個選項，然後從頭到尾完成這項檢查。

<!-- truncate -->

## 一覽

所有競品資訊均截至 2026 年 6 月。

| | 執行平台 | 主要用途 | 免費使用 |
|---|---|---|---|
| **ExpanDrive** | macOS、Windows、Linux | 將雲端儲存掛載為磁碟機，並具備部分同步能力 | 個人使用免費 |
| **RcloneView** | Windows、macOS、Linux | 掛載、單向同步、Folder Compare、檔案總管 | FREE 授權，無廣告；部分功能需要 PLUS |
| **Mountain Duck** | macOS、Windows | 僅掛載 | 依主要版本付費授權 |
| **CloudMounter** | macOS、Windows | 僅掛載 | 功能受限的免費版 |
| **RaiDrive** | 以 Windows 為主，沒有 macOS 應用程式 | 僅掛載 | 含廣告的免費方案，最多 8 個磁碟機 |

對單一使用者來說，ExpanDrive 和 RcloneView 的價格相差不大，因此價格不是更換的理由。如果您在 Linux 上工作，Mountain Duck 和 CloudMounter 就不在考慮之列，因為它們以 macOS 和 Windows 為對象。前兩列的差別在於您圍繞掛載所做的工作。

## ExpanDrive 較強的地方

- **免費的個人方案。** 如果個人使用只需要掛載磁碟機，您現在就已經具備了。
- **專注的工具。** 它以掛載磁碟機為核心打造，並具備多執行緒傳輸引擎。RcloneView 的面板、工作和設定較多，需要先學習才能發揮作用。

僅掛載的工具也各有所長。CloudMounter 提供用戶端 AES-256 加密，Mountain Duck 則帶來 Cyberduck 家族的通訊協定支援。

## RcloneView 適合的情境

RcloneView 是以開放原始碼 rclone 引擎為基礎的桌面應用程式。情境如下：一位資料工程師在 S3 中有一個 `reports` 儲存貯體，在 B2 中有一份副本，需要知道這份副本是否完整。

### 步驟 1 — 新增 S3、B2 和 Google Drive

1. 在 **Remote** 分頁中，按一下 **New Remote** 並搜尋 `s3`。選擇供應商 **AWS**，然後輸入 **Access Key ID**、**Secret Access Key** 和儲存貯體的 **region**。將其儲存為 `s3-reports`。
2. 再次按一下 **New Remote**，選取 **Backblaze B2**。在 **account** 中填入 Application Key ID，在 **key** 中填入 Application Key。將其儲存為 `b2-reports`。
3. 以同樣的方式新增 **Google Drive**，並在開啟的瀏覽器視窗中登入。

現在您應該能在 **Remote Manager** 中看到全部三個遠端。各欄位說明：[S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3) 和 [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。

### 步驟 2 — 掛載每天都要開啟的儲存貯體

1. 在 **Remote** 分頁中，按一下 **Mount Manager**，然後按一下 **New mount**。
2. 選取 `s3-reports`，並用 **Browse** 選擇儲存貯體。
3. 選擇 **Standard** 類型並設定 **Mount location**：在 Windows 上是磁碟機代號，在 macOS 和 Linux 上是資料夾。
4. 對於正式環境的儲存貯體，請開啟 **Read only**，這樣您電腦上的任何程式都無法透過掛載變更它。
5. 按一下 **Save and mount**。

現在您應該看到該列標示為 **Mounted**，並且儲存貯體會在檔案管理員中開啟。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 RcloneView Mount Manager，Google Drive:/Music 掛載在 M:，Home NAS:/Family Photos 掛載在 P:，兩者狀態均為 Mounted，方式均為 WinFsp" class="img-large img-center" />

*截圖來自 Windows，使用了 Google Drive 和 NAS 遠端。在 macOS 和 Linux 上，**Mount point** 欄顯示的是資料夾而不是磁碟機代號。*

在 Linux 上，掛載需要 FUSE（建議使用 fuse3）。

### 步驟 3 — 比較兩個儲存貯體

1. 在左側 Explorer 窗格中開啟 `s3-reports`，在右側窗格中開啟 `b2-reports`，並在兩邊前往同一個資料夾。
2. 在 **Home** 分頁中，按一下 **Compare**。

現在您應該看到 **Comparison Completed** 以及四項計數：**Left Only**、**Right Only**、**Different Files** 和 **Identical Files**。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView 的 Comparison Completed 摘要，顯示 Left Only 10 個檔案、Right Only 0 個檔案、Different Files 0 個檔案、Identical Files 27 個檔案" class="img-large img-center" />

*本步驟和下一步驟的截圖比較的是 Google Drive 與 MEGA。比較兩個儲存貯體時畫面相同。*

預設情況下，檔案依名稱和大小比對。**Use hashes for comparison** 則改為比較內容雜湊，但僅在兩個服務提供相同類型的雜湊時才可行。S3 提供 MD5，B2 提供 SHA1（[rclone 概覽](https://rclone.org/overview/)，截至 2026 年 12 月），因此這個組合請使用大小比較。

### 步驟 4 — 只複製缺少的檔案

1. 關閉摘要。只存在於左側的檔案帶有綠色箭頭。
2. 按一下 **Display** 旁邊的 **Show left-only files** 圖示，隱藏其他所有內容。
3. 用 Ctrl + 按一下或 Shift + 按一下選取檔案，然後按一下 **Copy →**。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView 的 Compare 視窗，左側為 Google Drive，右側為 MEGA，其中三個 Music 檔案和最後幾張夏季照片帶有綠色箭頭，因為它們只存在於左側" class="img-large img-center" />

現在您應該看到已複製的檔案被標示為相同。按鈕和圖示的說明請見 [比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

<RvCta title="找出第二個儲存貯體缺少的檔案" subtitle="RcloneView 可掛載您的儲存貯體並進行並排比較，讓您只複製從未抵達的檔案。" bullets={["S3、Backblaze B2 和 Google Drive 集於一處", "FREE 授權即可使用 Folder Compare", "用 Multi-Window 分開視窗 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### 步驟 5 — 將其變成可重複執行的工作

1. 在 **Home** 分頁中，按一下 **Sync**。選擇 S3 資料夾作為來源，B2 資料夾作為目的地，並將方向保持為 **Modifying destination only**。
2. 按一下 **Dry run** 並查看清單。單向同步會刪除目的地中來源沒有的檔案；如果 B2 應保留它們，請使用 **Copy** 而不是 **Sync**。
3. 預覽無誤後，按一下 **Run**，或儲存工作供日後使用。

現在您應該能在 **Transfer** 分頁中看到該工作。若要每晚執行已儲存的工作，請使用 Job Scheduling (PLUS — 包含在 14 天免費試用中)。屆時 RcloneView 必須處於執行狀態。

若要將預備環境和正式環境分開，請在 **Home** 分頁中按一下 **New Window**。Multi-Window (PLUS) 讓每個視窗擁有獨立的狀態，視窗還可以連線到在另一台機器（例如 EC2 伺服器）上執行的 rclone（[指南](https://rcloneview.com/support/howto/rcloneview-advanced/multi-window)）。

## 從 ExpanDrive 轉換

- **連線：** 將每個帳戶重新新增為遠端。請準備好 S3 和 B2 的金鑰；Google Drive 需要在瀏覽器中重新登入。
- **磁碟機：** 在將同一個磁碟機代號或資料夾交給 RcloneView 之前，先讓 ExpanDrive 完成上傳並中斷該磁碟機的連線。
- **指令碼中的路徑：** 設定與之前相同的 **Mount location**，或更新指向舊路徑的指令碼。
- **試行：** 兩個應用程式可以同時安裝。先轉移一個儲存貯體，使用一週，再轉移其餘的。

## 何時選擇 ExpanDrive / 何時選擇 RcloneView

**以下情況選擇 ExpanDrive：**

- 您需要供個人使用的掛載磁碟機，不需要比較或工作管理工具。
- 您的服務都在其支援清單中，而且目前的設定運作正常。

**以下情況選擇 RcloneView：**

- 您在雲端之間移動資料，並需要確認資料已抵達。
- 您使用較不常見的儲存服務，並希望用一個應用程式來管理：RcloneView 可連線 90 多種服務，其中包括眾多 S3 相容服務。
- 您希望在 Windows、macOS 和 Linux 上使用同一個以 rclone 為底層的應用程式。

## FAQ

**RcloneView 用於 S3 和 B2（包括寫入）是免費的嗎？** 是的。讀取、寫入、掛載和單向同步都可在 FREE 授權下使用。

**掛載能取代同步工作嗎？** 不能。掛載顯示的是仍保留在雲端的檔案。同步或複製工作會在其他位置建立第二份副本。

**可以在沒有螢幕的伺服器上執行嗎？** 不可以。RcloneView 是桌面應用程式。請在伺服器上執行 rclone，然後從您電腦上的 RcloneView 連線到它。

## 哪些免費，哪些需要 PLUS

- 遠端、Explorer 和手動掛載：免費。
- Folder Compare 以及從比較結果中複製：免費。
- 含 Dry run 的單向 Sync 和 Copy 工作：免費。
- Job Scheduling：PLUS。
- Multi-Window：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱 [價格](https://rcloneview.com/src/pricing.html)。

## 下一步

兩個儲存貯體一致後，請維持這種狀態：[建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 介紹了如何儲存含有篩選器和傳輸設定的 S3 到 B2 工作。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [ExpanDrive](https://www.expandrive.com) · [Mountain Duck](https://mountainduck.io) · [CloudMounter](https://cloudmounter.net) · [RaiDrive 價格](https://www.raidrive.com/pricing) · [rclone 概覽：雜湊](https://rclone.org/overview/)

---

**相關指南：**

- [比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [將研究資料備份到 S3 或 Backblaze B2 並用總和檢查碼驗證](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy vs Sync vs Move：雲端檔案操作詳解](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
