---
slug: automatically-back-up-a-folder-to-the-cloud-on-windows-rcloneview
title: "自動將 Windows 資料夾備份到雲端(不需工作排程器指令碼) — OneDrive、Google Drive 或 Backblaze B2"
authors:
  - tayson
description: "用 RcloneView 每天把 Windows 資料夾備份到 OneDrive、Google Drive 或 Backblaze B2:一個 Copy 作業、一個排程,不需要批次檔或工作排程器。"
keywords:
  - 自動將 Windows 資料夾備份到雲端
  - 不用工作排程器將資料夾備份到雲端
  - rclone Windows 排程備份 GUI
  - Windows 11 資料夾自動備份
  - 每天將辦公室檔案備份到 OneDrive
  - 在 Windows 上排程備份資料夾到 Google Drive
  - Windows 資料夾備份到 Backblaze B2
  - 沒有 IT 人員的小型企業雲端備份
  - RcloneView Job Scheduling
tags:
  - RcloneView
  - windows
  - backup
  - automation
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 自動將 Windows 資料夾備份到雲端(不需工作排程器指令碼) — OneDrive、Google Drive 或 Backblaze B2

:::tip[快速解答]

- 儲存一個從你的資料夾到 OneDrive、Google Drive 或 Backblaze B2 的 **Copy** 作業,然後在作業的 **Scheduling** 步驟中設為 **Every day**。不需要批次檔,不需要工作排程器項目,也不需要終端機。
- 共五個步驟。你需要準備好資料夾、一個雲端帳號,以及一台在排定時間處於喚醒狀態且正在執行 RcloneView 的電腦。
- Copy 作業、Dry Run 和 Job History 免費。每日排程屬於 Job Scheduling (PLUS)。

:::

你的辦公室把發票、合約和試算表都放在一台 Windows 電腦的某個資料夾裡,而員工中沒有人負責 IT。常見的建議是寫一個呼叫 rclone 的批次檔,再加一個工作排程器項目來啟動它。這個方法一直管用,直到指令碼需要修改,或有人問起昨晚的備份到底有沒有執行。

<!-- truncate -->

## 開始之前

- 在存放該資料夾的電腦上安裝 **RcloneView 1.7 或更新版本**。
- **要保護的資料夾**,例如 `D:\Office`。
- **一個雲端目的地:**

| 目的地 | 需要準備什麼 |
|---|---|
| OneDrive | Microsoft 帳號登入資訊。公司帳號可能需要管理員核准這個應用程式 |
| Google Drive | Google 帳號登入資訊。對於每天執行的作業,[使用自己的 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 可以避免 rclone 共用 ID 的變慢和 403 錯誤 |
| Backblaze B2 | 一個儲存貯體、一個 **Application Key ID** 和一個 **Application Key** |

- **電腦開著的時間。** RcloneView 是桌面應用程式,不是 Windows 服務,所以到了備份時間它必須正在執行。如果大家六點都關機,午休時間就比凌晨 2 點更合適。

## 步驟 1 — 連接雲端

1. 在 **Remote** 分頁上,按一下 **+ New Remote**。
2. 選擇供應商:
   - **OneDrive 或 Google Drive:** 輸入 **Remote name**,例如 `OfficeCloud`,然後按一下 **Add Remote**。在開啟的瀏覽器頁面上登入。
   - **Backblaze B2:** 在 **Search Provider** 中輸入 `b2`,選擇 **Backblaze B2**,然後把 Key ID 貼到 **account**,把 Application Key 貼到 **key**。按一下 **Add Remote**。

現在你應該會看到新的遠端在一個 Explorer 窗格中開啟。兩種方式的畫面請見指南:[瀏覽器登入](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)和 [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。

## 步驟 2 — 建立 Copy 作業

請選擇 **Copy**,而不是 **Sync**。Sync 會讓目的地與來源完全一致,所以在辦公室誤刪的檔案,下次執行時也會從雲端資料夾中消失。[rclone 的 copy](https://rclone.org/commands/rclone_copy/) 不會刪除目的地中的檔案。

1. 在左側窗格中開啟要備份的資料夾。在右側窗格中開啟雲端,進入用來存放備份的資料夾,例如 `OfficeCloud:Backup/Office`。在 B2 遠端中,第一層資料夾就是儲存貯體。
2. 在 **Home** 分頁上,按一下 **Copy**。
3. 在 **Configure Storage** 中,確認 Windows 資料夾是來源,雲端資料夾是目的地。
4. 輸入 **Job Name**,例如 `office-daily`。只允許使用英文字母、數字、`-` 和 `_`。
5. 按一下 **Next**。**Advanced Settings** 保持預設值。
6. 在 **Filtering Settings** 中,加入你不想上傳的內容。例如,自訂規則 `.tmp` 會略過暫存檔。
7. 按一下 **Save to Jobs**。

現在你應該會在 **Home** 分頁的 **Job Manager** 中看到 `office-daily`,其 **Upcoming Schedule** 下顯示 **Unscheduled**。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-01.png" alt="Windows 上的 RcloneView Jobs 視窗,列出一個 Sync 作業和一個 Copy 作業,包含 Job Type、Details、Upcoming Schedule(皆為 Unscheduled)、Last execution、Created At 和 History 欄,以及 Add Job、Edit Job、Dry run 和 Run 按鈕" class="img-large img-center" />

螢幕截圖中的作業從 Google Drive 開始;你的作業會在箭頭左側顯示你的 Windows 資料夾。

## 步驟 3 — 先預覽,再手動執行一次

排程會重複作業所做的一切,包括錯誤。請趁你在旁邊看著時先執行一次。

1. 在 **Job Manager** 中,選擇 `office-daily` 並按一下 **Dry run**。
2. 查看將要複製的檔案清單。如果清單是空的或顯示了錯誤的檔案,請按一下 **Edit Job** 更正資料夾。
3. 在預覽中按一下 **Run**,啟動同一個作業。

現在你應該會在視窗底部的 **Transfer** 分頁中看到檔案正在傳輸。第一次執行會上傳整個資料夾,所以如果資料夾很大,請預留一個下午。之後的執行會略過雲端已有的相同檔案。

## 步驟 4 — 設定為每天執行

這就是 Job Scheduling (PLUS — 包含在 14 天免費試用中),它取代了工作排程器項目。

1. 在 **Job Manager** 中選擇該作業,按一下 **Edit Job**,然後前往 **Scheduling**。
2. 勾選 **Enable schedule**,並保持選取 **Simple**。
3. 將 **Repeat** 設為 **Every day**,並在 **At** 旁邊選擇時間,例如 `12:30`。
4. 按一下 **Simulate**。會出現一個月曆和接下來 10 次的執行時間。
5. 按一下 **Save**。

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Windows 上 RcloneView Edit Job 視窗的 Scheduling 步驟:已勾選 Enable schedule,選取 Simple,Repeat 為 Every day 02:00,有 Simulate 按鈕、三個月的月曆和前 10 次執行時間" class="img-large img-center" />

現在你應該會在 **Upcoming Schedule** 下看到下一次執行時間。如果只想在工作日執行,請切換到 **Advanced**,輸入 Minute `30`、Hour `12` 和 Day of Week `1-5`(0 是星期日)。[作業排程指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)說明了每個欄位。

## 步驟 5 — 讓 RcloneView 保持執行

用指令碼時這部分由 Windows 負責,而在這裡你需要自己設定一次。

1. 開啟 **Settings** 分頁,按一下 **General settings**,然後開啟 **Launch at login**。這樣,有人登入 Windows 時 RcloneView 就會啟動。
2. 開啟 **Start minimized**,讓它常駐在系統匣,而不是在桌面上開啟視窗。
3. 在 Windows 11 中,前往 **Start** > **Settings** > **System** > **Power & battery** > **Screen, sleep, & hibernate timeouts**,調高 **Make my device sleep after**,讓電腦在備份時間仍處於喚醒狀態([Microsoft 的電源設定頁面](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734),截至 2026 年 12 月)。

下次登入後,你應該會在系統匣中看到 RcloneView 圖示。排程作業只從 RcloneView 的主視窗執行,所以請在同一個設定頁面檢查 **Quit on close**:如果它已開啟,關閉該視窗就會結束應用程式,排程也隨之停止。

## 確認是否成功

第一次排定的時間過去之後:

1. 開啟 **Job Manager**,按一下該作業所在列的 **History** 圖示。
2. 查看最新的一列。**Execution Type** 應為 **Scheduled**,**Status** 應為已完成(completed)。
3. 將 **Files** 和 **Total Size** 與當天的變更比對。如果沒有人編輯過任何內容,零個檔案是正常的。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Windows 上的 RcloneView 作業歷史記錄視窗,有一次標示為 completed 的 Manual 執行,0 B、0 個檔案,以及 Today、Yesterday、Last week 和 Last month 篩選器" class="img-large img-center" />

螢幕截圖顯示的是手動執行;排程執行會出現在同一張表中。這個清單也取代了指令碼所寫的記錄檔:有人問起時,用 **Yesterday** 和 **Last week** 縮小範圍即可。

然後測試一次還原。開啟雲端資料夾,在一份文件上按右鍵,選擇 **Download**,再開啟下載的副本。

<RvCta title="一個每日備份,沒有指令碼要維護" subtitle="RcloneView 把辦公室備份的資料夾、目的地、排程和執行歷史記錄集中在一個作業裡。" bullets={["Dry Run 在上傳前列出檔案", "用 Job Scheduling (PLUS) 每天執行", "Job History 記錄每次執行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

- **保留昨天的版本。** Copy 作業會覆寫雲端上已變更的檔案。在 **Advanced Settings** 中開啟 **Keep old versions** (PLUS),被取代的檔案就會改為移到帶有時間戳記的備份資料夾。請選擇位於目的地之外的備份資料夾。
- **每次執行後收到電子郵件。** 透過你自己的 SMTP 伺服器寄送電子郵件是免費的;RcloneView Email Relay (PLUS) 則不需要 SMTP 資訊。請參閱[作業電子郵件通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)。
- **加入第二個雲端。** 在 **Configure Storage** 中使用 **Add Destination**,可以免費把同一個資料夾傳送到兩個位置。

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 歷史記錄中沒有 **Scheduled** 列 | 電腦已關機或處於睡眠狀態、沒有人登入,或 RcloneView 已關閉 | 重做步驟 5,或把執行時間改到上班時間。更多檢查項目請見[修正排程同步未執行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| "can't copy - source file is being updated" | 檔案在上傳過程中發生變更;rclone 會刻意中止該檔案([rclone 文件](https://rclone.org/local/)) | 關閉正在寫入該檔案的程式,或把執行排在較空閒的時間 |
| 加入 OneDrive 時出現 "Need admin approval" | 公司的 Microsoft 365 設定封鎖了新的應用程式 | 聯絡管理員;請參閱[兩種解決方法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| "Google Drive daily upload limit reached" | 第一次上傳達到了 Google 每天約 750 GB 的上限([rclone 文件](https://rclone.org/drive/),截至 2026 年 12 月) | 隔天再次執行該作業;已複製的檔案會被略過 |

## FAQ

**可以每 5 分鐘執行一次嗎?** 可以,**Simple** 也提供 **Every X minutes**。指令碼需要有防護機制,避免第一次執行尚未結束時又啟動第二次複製。在這裡,請查看歷史記錄中的 **Time Spent**,並選擇遠大於它的間隔。對於辦公文件,通常每小時一次就夠了。

**沒有人登入 Windows 時它會執行嗎?** 不會。RcloneView 是桌面應用程式,需要已登入的工作階段。如果電腦在夜間重新啟動,那麼有人登入、**Launch at login** 啟動應用程式之後,排程才會恢復。

**我已經有 rclone 指令碼了,需要從頭來過嗎?** 不需要。RcloneView 以 rclone 為基礎。把指令碼中的來源和目的地重新建立為一個作業,用 **Dry run** 比對結果,然後停用舊的工作排程器項目,避免兩者重疊。

## 哪些免費,哪些需要 PLUS

- 雲端連線、Copy 作業和 Dry Run:免費
- Job History 和透過自己的 SMTP 伺服器寄送的電子郵件:免費
- Job Scheduling:PLUS
- Keep old versions 和 RcloneView Email Relay:PLUS

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

第一個月每週查看一次歷史記錄。等它一直穩定正常後,再增加一份本地副本:[用 NAS 加一個雲端實現 3-2-1 備份](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)介紹了各部分如何搭配。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone:本機檔案系統](https://rclone.org/local/) · [rclone:Google Drive](https://rclone.org/drive/) · [Microsoft:Windows 11 中的電源設定](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)

---

**相關指南:**

- [作業排程與自動執行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [執行和管理作業](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [用自己的 SMTP 伺服器接收作業電子郵件通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [居家 3-2-1 備份:一台 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
