---
slug: google-storage-full-move-drive-files-to-another-cloud-rcloneview
title: "Google 儲存空間已滿?把 Drive 檔案移到另一個雲端,不再為擴充付費 — 先複製、再核對、最後刪除"
authors:
  - jay
description: "Google 儲存空間已滿?用 RcloneView 把 Google Drive 檔案移到 OneDrive 或 pCloud:雲端對雲端複製,用 Folder Compare 核對,然後安全地釋放空間。"
keywords:
  - "Google 儲存空間已滿?把 Drive 檔案移到另一個雲端,不再為擴充付費"
  - 把 Google Drive 檔案移到 OneDrive
  - 把 Google Drive 移到 pCloud
  - 不升級也能釋放 Google 儲存空間
  - Google Drive 儲存空間已滿怎麼辦
  - 不必下載就把 Google Drive 複製到另一個雲端
  - 刪除前核對雲端傳輸
  - Gmail 和 Photos 共用的 Google Drive 15 GB
  - RcloneView Google Drive 遷移
tags:
  - RcloneView
  - google-drive
  - migration
  - onedrive
  - pcloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google 儲存空間已滿?把 Drive 檔案移到另一個雲端,不再為擴充付費 — 先複製、再核對、最後刪除

:::tip[快速解答]

- 把大型 Google Drive 資料夾直接複製到你已有的雲端(OneDrive、pCloud 等),用 Folder Compare 確認沒有遺漏,然後從 Drive 刪除並清空 Drive 垃圾桶。
- 在 RcloneView 中共 7 個步驟,不需要終端機,也不必先下載到自己的磁碟。你需要新雲端的帳號,以及其中足夠的可用空間。
- Explorer、Copy 工作、Dry Run、Folder Compare 和 Job History 都是免費的。排程補充複製屬於 Job Scheduling(PLUS)。

:::

「儲存空間即將用盡」的橫幅已經從 Gmail 跟到了 Drive。你已經在別處為空間付費,例如 Microsoft 365 附帶的 OneDrive 或一個 pCloud 帳號,比起再加一個 Google 方案,你更想把那裡用滿。安全的做法是把 Drive 檔案搬過去,並在刪除任何東西之前證明每個檔案都已抵達。

<!-- truncate -->

## 開始之前

- **了解哪些內容會計入配額。** 截至 2026 年 12 月,Google 表示每個帳號的儲存空間(免費方案最多 15 GB)由 Gmail、Google Drive 和 Google Photos 共用([Google One 說明](https://support.google.com/googleone/answer/9312312))。本文搬移的是 **Drive 檔案**。Photos 和 Gmail 需要另外整理。
- **Google Photos 不在本文範圍內。** RcloneView 無法讀取現有的 Photos 媒體庫(Google 的 API 只向第三方應用程式顯示該程式自己上傳的項目,而且 Google Photos 遠端需要你自己的 OAuth client ID)。要匯出相片,請使用 Google Takeout;參見 [如何將 Google Photos 備份到外接硬碟或 NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)。
- **目標帳號**:OneDrive 或 pCloud,可用空間要大於你打算搬移的資料夾。
- **RcloneView 1.7 或更新版本**,執行於 Windows、macOS 或 Linux。
- **時間**:設定約 15 分鐘。複製本身在兩個雲端之間進行,所需時間取決於你的資料量。

一個實際的例子:一位自由接案設計師已用 14.6 GB / 15 GB,`Drive/Clients/Archive` 中有 9 GB 已完成的客戶專案。這些專案移到 pCloud,進行中的工作留在 Drive。

## 步驟 1 — 找出佔用空間的資料夾

1. (在瀏覽器中)開啟 Google Drive 的儲存空間頁面,查看 Drive、Gmail 和 Photos 各佔多少。
2. 在 RcloneView 中,在一個 Explorer 窗格裡開啟你的 Google Drive 遠端(如果尚未連線,步驟 2 會連線)。
3. 在看起來較大的資料夾上按右鍵,選擇 **Get Size**。

現在你會看到該資料夾的總大小。對每個最上層資料夾重複此操作,記下最大的兩三個。這些就是要搬移的內容。

## 步驟 2 — 連線 Google Drive 和新雲端

1. 在 **Remote** 分頁上按一下 **New Remote**,選擇 **Google Drive**,輸入 **Remote name**(例如 `gdrive`),然後按一下 **Add Remote**。瀏覽器會開啟 Google 登入頁面;允許存取。
2. 對目標重複操作:選擇 **Microsoft OneDrive** 或 **pCloud**。兩者也都透過瀏覽器登入。

附畫面的逐步說明見 [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。如果 Google Drive 表單顯示共用 client ID 的提示,遠端仍可使用;若要大量搬移,[你自己的 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 可避免列表緩慢和 403 錯誤。

現在你會在空的 Explorer 窗格中看到兩個遠端的卡片。

## 步驟 3 — 並排開啟兩個雲端

1. 在左側窗格中,按一下窗格標題中的 **+**,選擇你的 Google Drive 遠端。
2. 在右側窗格中,按一下 **+**,選擇目標遠端。
3. 在右側窗格中按右鍵,選擇 **New Folder**,命名為 `From-Google-Drive` 並開啟它。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="兩個 Explorer 窗格:左側是 Google Drive 根目錄資料夾,右側是第二個雲端遠端的根目錄資料夾" class="img-large img-center" />

截圖使用的是另一個目標遠端;OneDrive 或 pCloud 看起來是一樣的。右側窗格的路徑列會顯示目標的可用空間("`{free} free`");請與步驟 1 的大小比較。

現在你會看到左側是 Google Drive,右側是空的 `From-Google-Drive` 資料夾。

## 步驟 4 — 設定 Copy 工作,而不是 Sync

為什麼用 Copy:單向 **Sync** 會讓目標與來源一致,因此在步驟 7 之後再次執行,會把已搬移的檔案也從新雲端刪除。**Copy** 從不在目標端刪除。

1. 在左側窗格中選擇要搬移的資料夾(例如 `Clients/Archive`)。右側窗格保持在 `From-Google-Drive`。
2. 在 **Home** 分頁上按一下 **Copy**。**Configure Storage** 步驟會開啟,兩個路徑都已填好。
3. 用英文字母、數字、`-` 或 `_` 輸入 **Job name**,例如 `gdrive-archive-to-pcloud`。
4. 在 **Advanced Settings** 和 **Filtering Settings** 中按 **Next** 繼續;這次搬移使用預設值即可。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="工作對話方塊的 Configure Storage 步驟,來源為 Google Drive,目標為第二個雲端遠端,並顯示方向和警告文字" class="img-large img-center" />

截圖顯示的是從 **Sync** 開啟的同一個 **Configure Storage** 步驟;Copy 對話方塊的版面相同。Google 文件、試算表和簡報不是一般檔案:rclone 預設會把它們匯出為 `.docx`、`.xlsx` 和 `.pptx`([rclone Google Drive 文件](https://rclone.org/drive/#import-export-of-google-documents))。

現在你會看到已準備好執行的工作設定。

## 步驟 5 — 用 Dry Run 預覽,然後執行

1. 按一下 **Dry run**。此時不會複製任何內容;RcloneView 會列出將要傳輸和刪除的內容。
2. 檢查摘要:傳輸大小應接近步驟 1 的大小,並且顯示 **0 files deleted**。
3. 在預覽中按一下 **Run**。它會完全依照你預覽的工作執行。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run 結果,顯示將要傳輸的大小、0 files deleted、10/10 檔案計數以及 Run 和 Cancel 按鈕" class="img-large img-center" />

現在你會在底部的 **Transfer** 分頁中看到這項工作,以及進度、速度和檔案數。複製在雲端與雲端之間進行,不經過你自己的磁碟。若要保留工作以便日後使用,請在對話方塊中按一下 **Save to Jobs**,之後可從 **Job Manager** 再次執行。更多細節:[Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)。

## 步驟 6 — 檢查是否成功

在刪除任何一個檔案之前先做這一步。

1. 左側保持開啟 Google Drive 的資料夾,右側保持開啟複製後的資料夾。
2. 在 **Home** 分頁上按一下 **Compare**。
3. 閱讀 **Comparison Completed** 摘要。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Comparison Completed 摘要,顯示 Left Only 10、Right Only 0、Different 0 和 Identical 27" class="img-large img-center" />

目標是 **Left Only 0**。在截圖中,有 10 個檔案只存在於左側而不在右側:它們沒有抵達。按一下 **Show left-only files** 列出它們,選取後按一下 **Copy →**。複製後的檔案會變成 **equal**。然後再次執行 Compare。

同時開啟這項工作的 **Job History**:狀態應為 **Completed** 而不是 **Errored**,而 **Changed Items** 會列出每個已傳輸的檔案。完整的 Compare 說明見 [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

<RvCta title="把 Drive 複製到另一個雲端,然後核對" subtitle="RcloneView 把 Google Drive 資料夾直接複製到 OneDrive 或 pCloud,並在 Folder Compare 中顯示哪些檔案沒有抵達。" bullets={["搬移前先 Dry Run", "在 Compare 中列出僅左側存在的檔案", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 步驟 7 — 從 Drive 刪除並清空垃圾桶

1. 在左側窗格中,於已搬移的資料夾上按右鍵,選擇 **Delete** 並確認。也可以在 Google Drive 網站上刪除。
2. 在瀏覽器中開啟 Google Drive 並清空垃圾桶。rclone 預設會把刪除的 Drive 檔案移到垃圾桶([rclone 文件](https://rclone.org/drive/#deleting-files)),而 Google 將清空垃圾桶列為解決帳號已滿的短期辦法([Google 雲端硬碟說明](https://support.google.com/drive/answer/6374270))。

現在你會在 Google 的儲存空間頁面上看到釋放出的空間;Google 表示數字會在一小段時間後更新。

## 進一步操作

- **切換期間持續補充。** 如果接下來幾週你仍會把東西存進 Drive 資料夾,Job Scheduling(PLUS — 包含在 14 天免費試用中)可以在 **Scheduling** 步驟中設定每天執行同一個 Copy 工作。參見 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **在核對中排除某個資料夾。** 如果你刻意把某個子資料夾留在 Drive,Folder Compare with Filter(PLUS)可以將其排除,讓摘要只計算你搬移的檔案。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| Google Drive 列表很慢,或工作因 **403** 錯誤停止 | 遠端使用的是 rclone 的共用 client ID | 建立你自己的 client ID:[逐步文章](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Google 文件檔案出現在 **Show different files** 中 | rclone 在匯出前無法得知 Google 文件的大小([rclone 文件](https://rclone.org/drive/#limitations-of-google-docs)) | 在目標端開啟幾個複製後的 `.docx` / `.xlsx` 檔案,確認內容完整 |
| 刪除後儲存空間仍然已滿 | 檔案還在 Drive 垃圾桶中,或 Gmail 和 Photos 佔用了其餘空間 | 清空垃圾桶;在 Google 儲存空間頁面查看明細 |
| 別人與你共用的檔案沒有被複製 | 它們位於「與我共用」,不在「我的雲端硬碟」中,計入擁有者的儲存空間而不是你的 | 無需釋放空間;若想要自己的副本可以複製 |
| 工作因目標端錯誤中途停止 | 目標端空間不足 | 將 "`{free} free`" 數值與步驟 1 比較;一次搬移一個資料夾 |

## FAQ

**我能用同樣的方法搬移 Google Photos 嗎?** 不能。現有媒體庫請使用 Google Takeout,然後複製匯出的內容:[將 Google Photos 備份到外接硬碟或 NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)。

**如果我讓帳號一直維持超額狀態會怎樣?** 截至 2026 年 12 月,Google 表示超出配額後你將無法上傳到 Drive,也無法收發 Gmail,且超額滿兩年後內容可能會被刪除([Google One 說明](https://support.google.com/googleone/answer/9312312))。

## 哪些免費,哪些需要 PLUS

- Explorer、New Remote 和 Get Size:免費。
- 手動執行的 Copy 工作、Dry Run 和 Job History:免費。
- Folder Compare:免費。Folder Compare with Filter:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免費試用中。參見 [價格](https://rcloneview.com/src/pricing.html)。

## 下一步

空間回來之後,決定哪些留在 Drive,哪些放到新雲端。如果新雲端是 OneDrive,[如何從 Google Drive 遷移到 OneDrive](https://rcloneview.com/support/blog/migrate-google-drive-to-onedrive-rcloneview) 說明了如何搬移帳號中的其餘內容。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Google One 說明:Google 儲存空間的運作方式](https://support.google.com/googleone/answer/9312312) · [Google 雲端硬碟說明:管理儲存空間](https://support.google.com/drive/answer/6374270) · [rclone: Google Drive](https://rclone.org/drive/)

---

**相關指南:**

- [建立 Sync 工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [為 rclone 建立自己的 Google Drive client ID — 逐步教學(2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [將 Google Drive 遷移到 pCloud — 用 RcloneView 傳輸檔案](https://rcloneview.com/support/blog/migrate-google-drive-to-pcloud-rcloneview)
- [Dry Run 預覽 — 在 RcloneView 中正式執行前測試雲端同步](https://rcloneview.com/support/blog/dry-run-preview-cloud-sync-rcloneview)

<CloudSupportGrid />
