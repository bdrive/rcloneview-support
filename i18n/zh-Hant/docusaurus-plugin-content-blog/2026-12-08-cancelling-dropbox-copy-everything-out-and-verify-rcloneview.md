---
slug: cancelling-dropbox-copy-everything-out-and-verify-rcloneview
title: "準備取消 Dropbox？先把所有內容複製出來，並確認沒有遺漏"
authors:
  - robin
description: "取消 Dropbox 之前，用 RcloneView 把每個資料夾複製到 Google Drive 或 OneDrive，再用免費的 Folder Compare 證明沒有遺漏，然後再關閉帳戶。"
keywords:
  - "取消 Dropbox 前先複製所有內容並確認沒有遺漏"
  - "取消 Dropbox 前複製所有檔案"
  - "取消前把 Dropbox 移轉到 Google Drive"
  - "小型企業 Dropbox 移轉到 OneDrive"
  - "確認 Dropbox 移轉沒有遺漏"
  - "比較 Dropbox 與 Google Drive 資料夾"
  - "rclone copy Dropbox GUI"
  - "離開 Dropbox 不遺失檔案"
  - "Dropbox 匯出檢查清單"
tags:
  - RcloneView
  - dropbox
  - google-drive
  - onedrive
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 準備取消 Dropbox？先把所有內容複製出來，並確認沒有遺漏

:::tip[快速解答]

- 用一個 Copy 工作把整個 Dropbox 複製到 Google Drive 或 OneDrive，然後對這兩個資料夾執行 Folder Compare。當摘要顯示 **Left Only 0** 和 **Different 0** 時，所有內容都已送達。
- 6 個步驟，不需終端機：連接兩個雲端、建立 Copy 工作、預覽、執行、比較、補齊缺漏。
- 遠端、Copy 工作、Dry Run、Folder Compare 和 Job History 都是免費的。要在比較中排除資料夾需要 Compare & Filter（PLUS）；要在切換日之前每晚重新執行需要 Job Scheduling（PLUS）。

:::

你經營一間小辦公室，Dropbox 續約日快到了，團隊已經在使用 Google Workspace 或 Microsoft 365。沒有專職 IT 人員，真正讓人擔心的不是複製本身，而是三個月後才發現某個客戶資料夾根本沒有移過去。

<!-- truncate -->

## 開始之前

- 在一台 Windows、macOS 或 Linux 電腦上安裝 **RcloneView 1.7 或更新版本**。檔案的傳輸路徑是 Dropbox → 這台電腦 → 新的雲端，因此複製期間請讓電腦保持喚醒並連線。
- 擁有這些檔案之帳戶的 **Dropbox 登入資訊**，以及目的地（Google Drive 或 OneDrive）的登入資訊。
- 新雲端中的一個 **目的地資料夾**，例如 Google Drive 最上層的 `Dropbox-Archive`。把副本放在獨立資料夾中，第 5 步的檢查會更清楚。
- **時間。** 至少在續約日前一週開始：大型帳戶可能需要數小時甚至數天，而且你需要保留重新執行與檢查的空間。

## 第 1 步 — 連接 Dropbox 與新的雲端

1. 在 **Remote** 分頁中，點選 **+ New Remote**。
2. 在 **Provider** 分頁中選擇 **Dropbox**。輸入遠端名稱，例如 `OfficeDropbox`。個人帳戶或標準帳戶不需要任何選項。
3. 前往 **Save** 步驟並點選 **Save**。瀏覽器視窗開啟後，登入 Dropbox 並允許存取。
4. 對目的地重複以上步驟：**Google Drive**（命名為 `OfficeGDrive`）或 **Microsoft OneDrive**。

現在你應該能在 **Remote Manager** 中看到兩個遠端，而且每個都能在 Explorer 窗格中開啟。如果你使用 Dropbox for Business，請依照 [Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)，在 **Options** 分頁的 **Advanced Options** 中將 `dropbox_business` 設為 `true`。

## 第 2 步 — 建立一個從 Dropbox 到封存資料夾的 Copy 工作

使用 **Copy**，而不是 **Sync**。Copy 只會在目的地新增和更新檔案。這在過渡期很重要：如果有人在切換前一晚整理了 Dropbox，Sync 會把這些刪除同步到你的封存中。

1. 在左側窗格開啟 `OfficeDropbox`，在右側窗格開啟 `OfficeGDrive:Dropbox-Archive`。
2. 在 **Home** 分頁中點選 **Copy**。工作對話框會在 **Configure Storage** 頁面開啟，並已填入兩個資料夾。
3. 檢查來源（Dropbox 根目錄，或你要移出的團隊資料夾）與目的地。
4. 僅用英文字母、數字、`-` 或 `_` 輸入 **Job Name**，例如 `dropbox-exit`。
5. 點選 **Next**。第一次執行時 **Advanced Settings** 保持預設值。點選 **Next** 略過 **Filtering Settings**，然後點選 **Save to Jobs**。

現在你應該能在 **Job Manager** 中看到 `dropbox-exit`。[建立同步工作指南](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)說明了這些頁面上的每個欄位。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 版 RcloneView 工作對話框的 Configure Storage 步驟，來源為 Google Drive，目的地為 alias 遠端，並顯示方向設定及其警告" class="img-large img-center" />

*圖中為示範用遠端。你的 Copy 工作使用同樣的 Configure Storage 頁面，左側是 Dropbox，右側是封存資料夾。*

## 第 3 步 — 先用 Dry run 預覽，再執行

1. 在 **Job Manager** 中選擇 `dropbox-exit`，點選 **Dry run**。
2. 查看預覽：將被複製的檔案清單。Copy 工作不會列出要刪除的內容。如需完整檔案清單，點選 **See details**。
3. 如果沒有問題，在預覽中點選 **Run**。它會完全依照預覽的工作執行。

現在你應該能在 **Transfer** 分頁中看到該工作，以及進度、檔案數和大小。如果複製到 Google Drive 時工作因 **Google Drive daily upload limit reached** 而停止，那是 Google 的每日上傳上限（約 750 GB）。隔天再次執行工作即可：已複製的檔案會被略過。

## 第 4 步 — 在 Job History 中查看結果

1. 在 **Job Manager** 中點選工作旁的 **History** 圖示。
2. 查看最近一次執行：**Status** 應為 **Completed**，且 **Files** 和 **Total Size** 有數值。
3. 開啟該次執行的詳細資訊。**Changed Items** 列出每個檔案及其動作。檢查是否有標示為 **Failed** 的列。

**Completed** 狀態只表示工作已結束，並不表示你在意的每個資料夾都已在封存中。下一步就是要檢查這一點。

## 第 5 步 — 比較 Dropbox 與封存

Folder Compare 是免費的，它從外部檢查結果，而不是相信工作自己的報告。

1. 在左側開啟 `OfficeDropbox`，在右側開啟 `OfficeGDrive:Dropbox-Archive`，層級與複製時相同。
2. 在 **Home** 分頁中點選 **Compare**。
3. 等待 **Comparison Completed** 摘要出現。它會統計 **Left Only**、**Right Only**、**Different** 和 **Identical** 的檔案數。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView 的 Comparison Completed 摘要：Left Only 10、Right Only 0、Different 0、Identical 27" class="img-large img-center" />

這樣解讀：

- **Left Only** = 仍然只在 Dropbox 中的檔案。這個數字必須降到 0。
- **Different** = 兩邊都有但大小不同的檔案。
- **Right Only** = 只在封存中的檔案。如果是你自己新增的，這很正常。

比較依據的是名稱和大小。根據 rclone 的[概覽表](https://rclone.org/overview/)（截至 2026 年 12 月），Dropbox 與 Google Drive（或 OneDrive）儲存的雜湊類型不同，因此在它們之間進行雜湊比較沒有可比對的內容。

在上面的範例中，右側仍缺少 10 個檔案。

## 第 6 步 — 補齊缺漏並再次比較

1. 在 Compare 檢視中點選 **Show left-only files** 和 **Show different files**，隱藏所有已一致的項目。
2. 選取檔案（Ctrl+點選或 Shift+點選），然後點選 **Copy →** 將它們複製到封存。複製後的檔案會標示為相同。
3. 再次執行 **Compare**。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView Compare 檢視，三個 Music 檔案以及 summer_010 到 summer_012 檔案以綠色箭頭標示為 Left Only，其餘檔案相同" class="img-large img-center" />

現在你應該看到 **Left Only 0** 和 **Different 0**。如果缺漏的檔案很多，重新執行 `dropbox-exit` 工作會比手動逐一選取更快。此檢視中的每個按鈕請參閱[比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

<RvCta title="帶著證據離開 Dropbox，而不是靠運氣" subtitle="RcloneView 用一個工作把 Dropbox 複製到 Google Drive 或 OneDrive，再比較兩邊，讓你在取消前親眼看到 0。" bullets={["附 Dry Run 預覽的 Copy 工作，免費", "Folder Compare 統計缺漏檔案，免費", "在比較中排除資料夾 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 檢查是否成功

取消之前，你需要在畫面上看到三件事：

1. **Job History**：`dropbox-exit` 的最後一次執行為 **Completed**，且 **Changed Items** 中沒有 **Failed** 列。
2. **Compare 摘要**：你移轉的資料夾顯示 **Left Only 0** 和 **Different 0**。
3. **抽查**：從 Explorer 窗格開啟封存中的幾個檔案，尤其是最近的檔案與大型檔案。

在團隊停止將檔案儲存到 Dropbox 之後，於切換當天最後再執行一次工作和比較。之後的執行只會複製新增和變更的檔案，所以這最後一輪很短。

## 更進一步

有些資料夾你是刻意留下的：舊的個人資料夾、暫存工作區。它們在每次比較中都會顯示為 **Left Only**。Compare & Filter（PLUS — 包含在 14 天免費試用中）可以排除它們，讓摘要只統計你打算移轉的內容：

1. 在 Compare 畫面中點選 **Filter** 圖示。
2. 輸入資料夾規則，例如 `Old-Scratch/`，然後點選 **Add**。它會出現在 **Others** 類別中。
3. 勾選它，點選 **OK**，然後重新執行比較。

如果過渡需要幾週時間，Job Scheduling（PLUS）可以每晚重新執行 `dropbox-exit`，讓封存在切換前保持最新：編輯工作，前往 **Scheduling** 步驟，選擇 **Simple** 和 **Every day**，然後點選 **Simulate** 檢查時間。排程工作要啟動，RcloneView 必須正在執行。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 記錄中出現 `too_many_requests` 通知，工作變慢 | Dropbox 拒絕一次過多的請求或寫入操作，rclone 會等待 15 秒、有時 300 秒後再繼續（[rclone Dropbox 文件](https://rclone.org/dropbox/)） | 在 **Advanced Settings** 中調低 **Number of file transfers** 並重新執行。參閱[修正 Dropbox 速率限制錯誤](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview) |
| Dropbox Paper 文件顯示為 **Different** 或以 `.html` / `.md` 格式送達 | rclone 會以其他格式匯出 Paper 文件（`--dropbox-export-formats`，預設 `html,md`） | 屬於正常情況。開啟匯出的檔案確認內容完整 |
| 別人分享給你的檔案不見了 | 個別分享給你的檔案不在你自己的資料夾中；rclone 只能在唯讀的 `shared_files` 模式下存取它們 | 向擁有者索取檔案，或在複製前將共用資料夾加入你的 Dropbox |
| **Google Drive daily upload limit reached** | 目的地端 Google 的每日上傳上限 | 隔天重新執行工作；已複製的檔案會被略過 |
| 工作狀態為 **Errored** | 部分檔案失敗（網路問題、複製期間被重新命名） | 開啟 **Changed Items**，然後重新執行工作並再次比較 |

## 常見問題

**需要安裝 Dropbox 桌面應用程式嗎？** 不需要。RcloneView 透過瀏覽器登入 Dropbox，並直接從雲端讀取檔案，因此不必先同步到硬碟。

**還能在外接硬碟上保留一份副本嗎？** 可以。**Configure Storage** 頁面上的 **Add Destination** 可以為 Copy 工作加入第二個目的地（免費）。請分別將每個目的地與 Dropbox 比較。

## 哪些免費，哪些需要 PLUS

- Dropbox、Google Drive 和 OneDrive 遠端：免費。
- Copy 工作、Dry Run 和 Job History：免費。
- Folder Compare 以及從中複製缺漏檔案：免費。
- Compare & Filter（在比較中排除資料夾）：PLUS。
- Job Scheduling（切換前每晚重新執行）：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

比較結果為 0 後，請團隊改用新資料夾，並讓封存保持唯讀一段時間。如果你還想要第二份獨立副本，[檢查與驗證雲端檔案完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)說明了如何用同樣的方式比較。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone：Dropbox 後端](https://rclone.org/dropbox/) · [rclone：雲端儲存系統概覽](https://rclone.org/overview/)

---

**相關指南：**

- [比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [修正 Dropbox 速率限制與 API 錯誤](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)
- [檢查與驗證雲端檔案完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [將 Dropbox Business 移轉到 Google Workspace](https://rcloneview.com/support/blog/migrate-dropbox-business-to-google-workspace-rcloneview)

<CloudSupportGrid />
