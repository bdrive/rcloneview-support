---
slug: move-onedrive-work-account-files-to-personal-onedrive-rcloneview
title: "即將離職?將公司 OneDrive 檔案複製到個人 OneDrive(無需下載)— 逐步教學"
authors:
  - robin
description: "即將離職?用 RcloneView 將公司 OneDrive 檔案複製到個人 OneDrive:並排開啟兩個遠端,先 Dry run 預覽,再執行一個 Copy 工作。無需同步用戶端。"
keywords:
  - '即將離職?將公司 OneDrive 檔案複製到個人 OneDrive(無需下載)'
  - 將 OneDrive for Business 複製到個人 OneDrive
  - 從公司 OneDrive 移動檔案到個人 OneDrive
  - OneDrive 公司帳戶傳輸到個人帳戶
  - 不下載從 OneDrive 商務版到個人版
  - 離職時保留 OneDrive 檔案
  - 在兩個 OneDrive 帳戶之間複製
  - rclone copy OneDrive 商務版到個人版
  - RcloneView OneDrive 兩個帳戶
tags:
  - RcloneView
  - onedrive
  - microsoft-365
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 即將離職?將公司 OneDrive 檔案複製到個人 OneDrive(無需下載)— 逐步教學

:::tip[快速解答]

- 在 RcloneView 中將公司 OneDrive 與個人 OneDrive 新增為兩個遠端,用 **Dry run** 預覽,然後從公司資料夾向個人帳戶中的資料夾執行一次 **Copy**。
- 共五個步驟,設定約 15 分鐘,另加傳輸時間。需要兩個 Microsoft 帳戶的登入,且公司帳戶必須仍然有效。不需要終端機,硬碟上不會儲存任何檔案。
- 兩個遠端、Copy 工作、Dry run、篩選器和 Folder Compare 都是免費的。若要在最後上班日前每晚重新執行,則需使用 Job Scheduling(PLUS)。

:::

你的離職交接期已經開始,公司 OneDrive 裡存著多年的個人資料:履歷、訓練證書、個人筆記,可能有 300 GB。Microsoft 建議的做法是把兩個帳戶都同步到電腦,再在資料夾之間複製,這需要同樣多的磁碟空間和很大的耐心。以下介紹如何在一個視窗中完成雲端到雲端的複製。

<!-- truncate -->

## 開始之前

- **請先確認雇主的資料政策。** 只複製屬於你自己的內容。Microsoft 的頁面指出,包含機密資訊或智慧財產的文件仍屬雇主所有,除非其政策或法律明確允許,否則不得複製([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31),截至 2026 年 12 月)。如有疑問,請詢問 IT 或人資部門。
- **在最後上班日之前完成。** 公司帳戶一旦停用,RcloneView 就無法再登入。
- **RcloneView 1.7 或更新版本**,在 Windows、macOS 或 Linux 上執行,且電腦在傳輸期間可以保持開機。
- **一個個人 Microsoft 帳戶**,其 OneDrive 剩餘空間足以容納要複製的內容。
- **了解複製的傳輸路徑。** 這不是 Microsoft 帳戶之間的伺服器端複製。RcloneView 從公司帳戶讀取每個檔案,再透過你電腦的網路連線上傳到個人帳戶。檔案不會儲存到磁碟,但資料會經過你的網路兩次(下載與上傳)。

## 步驟 1 — 將公司 OneDrive 新增為遠端

1. 在 **Remote** 分頁中點選 **+ New Remote**,選擇 **Microsoft OneDrive**。
2. 輸入 **Remote name**,例如 `WorkOneDrive`(不含空格,在工作名稱中較整齊)。
3. 點選 **Add Remote**。瀏覽器會開啟 Microsoft 的登入頁面。
4. 用公司帳戶登入並接受權限。

現在遠端應會在 Explorer 窗格中開啟並顯示你的公司檔案。如果 Microsoft 顯示 "Need admin approval",表示你的租用戶封鎖了使用者同意;請參閱 [「Need admin approval」的解決方法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)。[Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)詳細說明了 OAuth 流程。

## 步驟 2 — 將個人 OneDrive 新增為第二個遠端

1. 再次點選 **+ New Remote**,選擇 **Microsoft OneDrive**。
2. 命名為 `PersonalOneDrive`,然後點選 **Add Remote**。
3. 在 Microsoft 登入頁面上選擇你的個人帳戶。如果瀏覽器直接以公司帳戶登入,請選擇使用其他帳戶,或將登入連結複製到瀏覽器的無痕視窗中。

現在你應該有兩個遠端。在左側窗格開啟公司遠端,在右側窗格開啟個人遠端,就是下圖所示的雙窗格檢視(圖中為其他雲端):

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="深色模式下 Windows 版 RcloneView 並排顯示兩個 Explorer 窗格,左側為 Google Drive 根目錄資料夾清單,右側為 MEGA 根目錄資料夾清單" class="img-large img-center" />

右側窗格的路徑列會顯示個人 OneDrive 的剩餘空間("`{size} free`")。在左側窗格中以滑鼠右鍵點選要複製的資料夾,選擇 **Get Size** 進行比較。

## 步驟 3 — 在個人 OneDrive 中建立目的地資料夾

1. 在右側窗格中按滑鼠右鍵,選擇 **New Folder**。
2. 依檔案來源命名,例如 `From-Contoso-Work`。

現在你應該能在個人 OneDrive 中看到這個空資料夾。將副本放在獨立的資料夾中,個人檔案就不會被覆寫。

如果只有少量檔案,到這裡就可以了:將它們從左側窗格拖曳到這個資料夾。在不同遠端之間拖放是複製,因此公司的原始檔案保持不變([File Management 指南](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage))。若是整個資料夾,請使用 Copy 工作(步驟 4):它會先顯示預覽並保留紀錄。

## 步驟 4 — 設定 Copy 並以 Dry run 預覽

1. 在 **Home** 分頁中點選 **Copy**。
2. 在 **Configure Storage** 中,選擇公司資料夾作為來源(例如 `WorkOneDrive:Documents/Personal`),選擇 `PersonalOneDrive:From-Contoso-Work` 作為目的地。
3. 點選 **Next** 進入 **Advanced Settings**,保留預設值。
4. 點選 **Next** 進入 **Filtering Settings**。在自訂篩選器中排除屬於雇主的內容,例如資料夾規則 `Clients/`(所有 `Clients` 資料夾)或檔案類型 `.pst`。
5. 點選 **Dry run**。

**Configure Storage** 步驟如下圖所示。截圖是在 **Sync** 對話方塊中以 Google Drive 和 MEGA 拍攝的;**Copy** 對話方塊有相同的步驟,只是換成你的兩個 OneDrive 遠端。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 版 RcloneView 的 Configure Storage 步驟,Source 為 Google Drive,Destination 為 MEGA,下方是同步方向與警告文字" class="img-large img-center" />

現在你應該會看到預覽:將要複製的檔案清單和將要刪除的檔案數,對 Copy 而言刪除數必須為零。繼續之前,請檢查清單中是否有機密內容。此任務請使用 **Copy**,而不是 **Sync**:Sync 會讓目的地與來源完全一致,並刪除目的地中來源沒有的檔案。

## 步驟 5 — 執行複製

1. 在 Dry run 預覽中點選 **Run**。它會完全依照預覽的工作執行。
2. 在底部的 **Transfer** 分頁中查看進度、速度和檔案數。
3. 若之後要再次執行同樣的複製(例如最後整理之後),請用 **Save to Jobs** 將設定儲存為工作,再從 **Job Manager** 重新執行。重新執行會略過已存在且未變更的檔案。

現在你應該會在 **Transfer** 分頁中看到傳輸完成,**Completed at** 中顯示完成時間。

<RvCta title="在兩個 OneDrive 帳戶之間複製" subtitle="在 RcloneView 中並排開啟公司與個人 OneDrive,先以 Dry run 預覽,再複製整個資料夾,無需同步用戶端,也不占用本機磁碟空間。" bullets={["一個視窗中的兩個 OneDrive 遠端", "Dry run 先顯示每個檔案", "以 Job Scheduling(PLUS)每晚重新執行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 確認是否成功

1. 在 **Home** 分頁中點選 **Compare**,比較公司來源資料夾和 `PersonalOneDrive:From-Contoso-Work`。
2. 開啟 **Show left-only files** 和 **Show different files**。結果為空表示全部都已送達;列出的檔案可以用 **Copy right** 複製過去。
3. 在 **Job Manager** 中點選工作旁的 **History** 圖示:該次執行顯示 **Completed**,以及總大小和檔案數。

Microsoft 會將副本視為新檔案,因此 "Date created" 和 "Modified By" 等資訊不會保留,你在公司帳戶中分享過的內容需要從個人帳戶重新分享([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31))。

## 更進一步

如果你還要上班幾週,可以用 Job Scheduling(PLUS — 包含在 14 天免費試用中)為儲存的工作設定排程,在最後上班日前每晚收取新的個人檔案。在工作對話方塊的第 4 步設定 **Simple** 模式,例如 **Every day**;請參閱 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。在 Settings → **Interfaces & Notifications** 中以 **Own SMTP Server**(免費)開啟電子郵件提醒,若沒有 SMTP 伺服器則使用 RcloneView Email Relay(PLUS),這樣某晚執行失敗時你就會知道。

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 新增公司遠端時瀏覽器顯示 "Need admin approval" | 你的租用戶不允許使用者同意應用程式 | 需要管理員核准;請參閱[管理員核准的解決方法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| 瀏覽器登入了錯誤的帳戶 | 瀏覽器已登入公司帳戶 | 在 Microsoft 頁面上選擇另一個帳戶,或使用無痕視窗,然後重新新增遠端 |
| 部分檔案失敗,Job History 顯示 **Errored** 並有路徑長度錯誤 | 個人 OneDrive 中的完整路徑超過 OneDrive 允許的長度 | 使用較短的目的地資料夾名稱;請參閱 [OneDrive 路徑過長錯誤](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview) |
| 執行變慢或回報 429 錯誤 | Microsoft 對大量流量進行節流 | 在 **Advanced Settings** 中降低 **Number of file transfers**;請參閱 [OneDrive 429 節流錯誤](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview) |
| 最後上班日之後公司遠端無法載入 | 公司帳戶已停用 | 你這邊無法修正;請在離職前完成複製 |

## FAQ

**可以移動而不是複製,讓公司帳戶裡什麼都不留嗎?** 先複製,並用 Folder Compare 檢查。從公司帳戶刪除檔案是雇主的決定,刪除任何內容前請先詢問 IT。

**可以改為複製到 Google Drive 或 USB 隨身碟嗎?** 可以。在步驟 4 中新增該遠端(或選擇本機資料夾)作為目的地,其餘步驟相同。

## 哪些免費,哪些需要 PLUS

- 兩個 OneDrive 遠端、Explorer 和拖放:免費。
- 含 Dry run、篩選器和 Job History 的 Copy 工作:免費。
- Folder Compare:免費。
- 使用自有 SMTP 伺服器的電子郵件通知:免費。RcloneView Email Relay:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

將複製儲存為工作,並在 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 中了解工作對話方塊的其他功能。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Microsoft Support:將檔案複製、傳輸或匯入到個人 OneDrive](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)

---

**相關指南:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [修正 OneDrive 路徑過長錯誤](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)
- [電子郵件 SMTP 工作通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
