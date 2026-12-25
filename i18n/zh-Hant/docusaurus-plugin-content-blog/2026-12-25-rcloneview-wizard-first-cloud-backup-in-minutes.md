---
slug: rcloneview-wizard-first-cloud-backup-in-minutes
title: "rclone 新手入門：用 Wizard 在幾分鐘內完成第一次雲端備份 — RcloneView 逐步指南"
authors:
  - jay
description: "rclone 新手入門：使用 RcloneView 的 Wizard 連接 Google Drive 或 OneDrive，預覽複製內容，不需終端機即可執行第一次雲端備份。"
keywords:
  - rclone 新手入門：用 Wizard 在幾分鐘內完成第一次雲端備份
  - rclone 新手入門
  - 第一次雲端備份
  - 適合新手的 rclone GUI
  - 不用命令列使用 rclone
  - 備份文件資料夾到 Google Drive
  - 將電腦備份到 OneDrive
  - rclone 設定精靈
  - RcloneView Wizard
  - rclone dry run 預覽
tags:
  - RcloneView
  - backup
  - rclone
  - guide
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone 新手入門：用 Wizard 在幾分鐘內完成第一次雲端備份 — RcloneView 逐步指南

:::tip[快速解答]

- 在 **Home** 分頁開啟 **Wizard**，選擇 **Backup**，在瀏覽器登入 Google Drive 或 OneDrive，選好資料夾和目的地，閱讀預覽，然後執行。
- 共六個步驟，不需終端機。準備好雲端帳戶的密碼，並想好一個資料夾。rclone 隨 RcloneView 一起提供，所以沒有別的要安裝。
- Wizard、預覽和重複執行都是免費的。依排程執行備份屬於 Job Scheduling（PLUS）。

:::

你的文件只存在一台電腦上，而你讀到 rclone 可以把它們複製到數十種雲端。然後你打開了手冊。一位 Linux 使用者在 2026 年 6 月[於 rclone 論壇寫道](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911)，自己失敗兩次後才讓 rclone 正常運作。本指南先把一個真實的資料夾備份好，各種選項留到以後。

<!-- truncate -->

## 新功能

Wizard 是引導式設定，帶你從空白的應用程式走到完成的工作。它包含在 Windows、macOS 和 Linux 版的 RcloneView 1.5 及更新版本中，首次啟動應用程式時會自行開啟。互動式示範從 1.6 開始提供。在 1.7 或更新版本中，你還可以直接從 Dry run 預覽啟動已儲存的工作。

有六種任務可選：**Mount**、**Secure Your Cloud (Crypt)**、**Backup**、**Sync**、**Compare** 和 **Browse**。本指南使用 **Backup**，也就是單向複製。你的原始檔案保持原位，目的地的內容也不會被刪除。

## 開始之前

- 從[下載頁面](https://rcloneview.com/src/download.html)取得的 RcloneView 1.7 或更新版本。
- 一個有足夠可用空間的 Google Drive 或 OneDrive 帳戶。
- 一個要備份的資料夾。從小處開始，例如 `Documents/Taxes`。
- 一個存放副本的不同位置。如果你的文件資料夾已經同步到 OneDrive，請把這份備份傳送到 Google Drive。

Wizard 的第一個畫面寫著「takes about 3 minutes」。那是設定所需的時間；上傳本身取決於你的資料夾和網路連線。

## 步驟 1 — 開啟 Wizard 並選擇 Backup

1. 啟動 RcloneView。如果 Wizard 沒有開啟，請在 **Home** 分頁點選 **Wizard**。
2. 在「What would you like to do?」下點選 **Backup**。
3. 點選 **Next**。

<img src="/support/images/en/captures/windows/wizard-win-dark-01.png" alt="Wizard 的 Welcome to RcloneView 畫面，有六種任務：Mount、Secure Your Cloud (Crypt)、Backup、Sync、Compare 和 Browse，並有 Demo 標籤和 All demos 按鈕" class="img-large img-center" />

現在應顯示 **Select Cloud Provider**。Backup 卡片上的 **Demo** 標籤會在瀏覽器開啟[此任務的示範](https://rcloneview.com/demo/backup-demo)。

## 步驟 2 — 選擇存放備份的雲端

1. 點選 **Google Drive** 或 **Microsoft OneDrive**，或在 **Search Provider** 輸入名稱。
2. 點選 **Next**。
3. 給連線取一個簡短的名稱，例如 `my-google-drive`。這個雲端在 RcloneView 各處都以此名稱顯示。rclone 把這樣的連線稱為「遠端」。

<img src="/support/images/en/captures/windows/wizard-win-dark-02.png" alt="Wizard 的 Select Cloud Provider 步驟，有搜尋框、分類分頁，以及 Google Drive、Microsoft OneDrive 和 Dropbox 等供應商卡片，還有 Skip remote setup 連結" class="img-large img-center" />

如果先前已經連接了雲端，請改為點選 **Skip remote setup**，然後前往步驟 4。

## 步驟 3 — 登入並讓 Wizard 驗證

1. 繼續。瀏覽器會開啟 Google 或 Microsoft 的登入頁面。
2. 用要存放備份的帳戶登入，並允許存取。
3. 回到 RcloneView。Wizard 會測試連線。

現在應看到各項檢查通過：連線、驗證身分和列出頂層資料夾。密碼是在供應商自己的頁面輸入，而不是在 RcloneView 中。更多資訊：[自動登入（OneDrive、Box ...）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。

## 步驟 4 — 選擇來源和目的地

1. **來源：** 選擇本機磁碟，然後開啟要備份的資料夾，例如 `Documents/Taxes`。
2. 點選 **Next**。
3. **目的地：** 選擇剛剛連接的雲端。
4. 開啟用來存放副本的資料夾，或在那裡新建一個，例如 `Backup/Taxes`。
5. 點選 **Next**。

現在應以你的電腦為來源，以雲端為目的地。請檢查兩次：如果兩者顛倒，複製就會朝相反方向進行。

請為每個來源使用個別的目的地資料夾。rclone 複製的是[來源資料夾的內容](https://rclone.org/commands/rclone_copy/)，而不是資料夾本身，所以兩個指向同一位置的備份會混在一起。

下一個畫面提供依檔案大小、時間和資料夾深度的篩選器。保留預設值，點選 **Next**。

## 步驟 5 — 閱讀預覽

Wizard 現在會執行一次真正的 dry run。它會列出將要複製的內容，此時還沒有任何內容離開你的電腦。請看三點：

- **要複製的檔案。** 數量和你預期的大致相符嗎？
- **要刪除的檔案。** 對於 Backup，這裡應為 0。
- **名稱。** 你認得這些檔案嗎，還是選錯了資料夾？

如果有不對的地方，點選 **Back** 返回並改正資料夾。預覽執行時也可以取消。

## 步驟 6 — 執行備份

1. 點選 **Execute**。
2. 在主視窗底部的 **Transfer** 分頁查看進度。

現在應看到檔案陸續送達，計數隨之增加。Wizard 也把你的設定儲存為 **Job Manager** 中的工作，所以這個資料夾不用再走一遍這些畫面。

## 確認是否成功

1. 在檔案總管窗格中，用 **+** 開啟新分頁並選擇你的雲端。
2. 前往 `Backup/Taxes`。在另一個窗格開啟來源資料夾。
3. 比較頁尾：檔案數量和總大小應一致。頁尾只統計一層資料夾，所以子資料夾請在兩個窗格中按右鍵 > **Get Size** 檢查。
4. 在雲端資料夾中對一個檔案按右鍵，選擇 **Download**，然後開啟它。

如果目的地原本就有其他檔案，數量會更多。Backup 不會動那些檔案。

<RvCta title="今天就完成第一次備份" subtitle="RcloneView 的 Wizard 會連接你的雲端，顯示將要複製的內容，並把備份儲存為可再次執行的工作。" bullets={["透過瀏覽器登入 Google Drive 和 OneDrive", "複製任何內容之前先預覽", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

### 下週再執行一次

1. 在 **Home** 分頁點選 **Job Manager**，選擇該工作。
2. 點選 **Dry run** 並閱讀摘要。
3. 在預覽中點選 **Run**，即可啟動該工作。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Sync 對話方塊中的 Dry run 摘要，顯示 7 MB will be transferred、0 files, 0 dirs will be deleted、10/10 files will be transferred，並有 See details、Cancel 和 Run" class="img-large img-center" />

螢幕截圖顯示的是 Sync 對話方塊中另一個雲端的同類摘要。未變更的檔案會略過，所以再次執行只會複製新增或編輯過的檔案。更多內容請見[執行與管理工作](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)。

### 讓它自己執行

Job Scheduling（PLUS — 包含在 14 天免費試用中）會替你執行工作：

1. 在 **Job Manager** 選擇工作，點選 **Edit Job**。
2. 前往 **Step 4: Scheduling**，使用 **Simple** 模式設為每天或每週執行。
3. 點選 **Simulate** 查看接下來的執行時間，然後點選 **Save**。

現在應在 **Upcoming Schedule** 下看到下一次執行。屆時 RcloneView 必須處於執行狀態：請查看[工作排程與自動執行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。

**Edit Job** 的 **Advanced Settings** 中還有 **Keep old versions**（PLUS）。如果你編輯了檔案，下次備份會取代雲端的舊副本。開啟此項後，舊副本會先移到帶日期的資料夾。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 登入已完成，但連線檢查失敗 | 你用了另一個帳戶登入，或沒有允許存取 | 點選 **Back**，用正確的帳戶重新登入 |
| Wizard 不接受連線名稱 | 已存在同名的遠端 | 輸入新名稱，或用 **Skip remote setup** 使用現有的遠端 |
| 在 Mac 上 Documents、Desktop 或 Downloads 看起來是空的 | macOS 尚未允許 RcloneView 存取這些資料夾 | 依照[在 Mac 上看不到本機資料夾](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)操作，然後重新啟動 RcloneView |
| Google Drive 很慢或因 403 錯誤而失敗 | 該遠端使用 rclone 的共用用戶端 ID，由很多人共用 | 之後在 **Edit Remote** 加入你自己的 ID：[使用自己的 Google Drive 用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) |
| 預覽列出的內容遠超預期 | 來源選高了一層資料夾 | 點選 **Back**，開啟確切的資料夾 |

如果你打算繼續使用 Google Drive，用戶端 ID 這一列很重要。rclone 的作者[在 2026 年 11 月發文](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)表示，Google 將從 2027 年 4 月 1 日起對共用的用戶端 ID 大幅限速。

## 常見問題

**rclone 不是有自己的 GUI 嗎？** 有。[`rclone gui`](https://rclone.org/gui/) 命令會在瀏覽器開啟一個網頁，使用期間需要保持終端機視窗開啟。RcloneView 是以 rclone 為基礎打造的獨立桌面應用程式，在自己的視窗中提供這個 Wizard 和已儲存的工作。

**我該選 Backup 還是 Sync？** Backup。Sync 會讓目的地與來源一致，其中包括刪除目的地的檔案。請查看 [Copy、Sync 與 Move 的差別](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)。

**Wizard 也能給我一個啟動時開啟的雲端磁碟機嗎？** 可以。改選 **Mount** 即可。掛載是免費的，該步驟中的 **Auto mount**（PLUS）開關會在 RcloneView 啟動時重新連接磁碟機。

## 哪些免費、哪些需要 PLUS

- Wizard，包括全部六種任務和示範：免費。
- Dry run，以及從預覽中 **Run**：免費。
- 手動啟動的已儲存工作，以及 Job History：免費。
- Job Scheduling、Keep old versions 和 Auto mount：PLUS。

PLUS 功能包含在 14 天免費試用中。請查看[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

現在你在雲端有了一個資料夾，還有一個可以重複它的工作。用 Wizard 加入下一個資料夾，或在工作視窗中設定：[建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone gui](https://rclone.org/gui/) · [rclone 論壇：讓 rclone 更易用](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) · [rclone 論壇：Google Drive 使用者需採取行動](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**相關指南：**

- [建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [工作排程與自動執行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copy、Sync 與 Move：哪個會刪除檔案？（雲端備份基礎）](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [家庭 3-2-1 備份：從桌面設定一台 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [為 rclone 建立自己的 Google Drive 用戶端 ID — 逐步指南（2026）](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
