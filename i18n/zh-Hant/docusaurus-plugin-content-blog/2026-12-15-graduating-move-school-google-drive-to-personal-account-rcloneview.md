---
slug: graduating-move-school-google-drive-to-personal-account-rcloneview
title: "即將畢業？在學校 Google Drive 被刪除前將其移到個人帳號 — 逐步教學"
authors:
  - morgan
description: "即將畢業？在學校刪除帳號之前，用 RcloneView 將學校 Google Drive 複製到個人 Google 帳號：兩個遠端、一次 Dry run、一個 Copy 工作。"
keywords:
  - 即將畢業？在學校 Google Drive 被刪除前將其移到個人帳號
  - 將學校 Google Drive 移到個人帳號
  - 將大學 Google Drive 複製到個人 Gmail
  - 畢業前保存學校 Google Drive 檔案
  - 從學校帳號向個人帳號傳輸 Google Drive
  - 畢業後被刪除的學生 Google Drive 帳號
  - 不需下載即可在兩個帳號之間複製 Google Drive
  - 用 rclone 將學校 Google Drive 複製到個人 Drive
  - RcloneView Google Drive 兩個帳號
tags:
  - RcloneView
  - google-drive
  - education
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 即將畢業？在學校 Google Drive 被刪除前將其移到個人帳號 — 逐步教學

:::tip[快速解答]

- 在 RcloneView 中將學校 Google Drive 和個人 Google Drive 連接為兩個遠端，用 **Dry run** 預覽傳輸，然後向個人 Drive 中的一個資料夾執行一次 **Copy**。
- 共六個步驟；設定約需 15 分鐘，之後複製會自行進行。你需要兩個 Google 帳號的登入資訊、一個仍然有效的學校帳號，以及個人帳號中足夠的可用空間。不需要終端機，也不需要下載到筆電。
- 遠端、Copy 工作、Dry run 和 Folder Compare 都免費。若要在帳號關閉前每週重新執行複製，需要使用 Job Scheduling（PLUS）。

:::

你的學校帳號即將關閉，而它的 Google Drive 裡存著四年的報告、畢業專題和作品集。大多數學校會在你離校後按固定時程關閉學生帳號，檔案也隨之消失。作品屬於你，帳號卻不是。

<!-- truncate -->

## 哪種方法適合你

Google 為此提供了自己的工具。如果學校啟用了它，**Transfer your content** 會將你擁有的 Drive 檔案（以及 Gmail）複製到個人 Google 帳號；Google 表示可能需要長達一週（[Google 帳戶說明](https://support.google.com/accounts/answer/6386856)，截至 2026 年 12 月）。如果學校沒有啟用，就無法使用。

當該工具無法使用、你想挑選資料夾，或還想在 USB 隨身碟上保留一份副本時，請使用 RcloneView。

## 開始之前

- 在學校 IT 頁面上**確認截止日期**，並至少提前兩週開始：大容量的 Drive 需要時間，而且 Google 會限制每個帳號每天的上傳量。
- **確認學校規定。** 研究資料或屬於實驗室的檔案可能不歸你所有。如有疑問請詢問。
- **了解你的空間。** 個人 Google 帳號最多包含 15 GB，由 Gmail、Google Drive 和 Google Photos 共用（[Google One 說明](https://support.google.com/googleone/answer/9312312)，截至 2026 年 12 月）。如果學校 Drive 更大，只複製需要的內容，或將其餘部分複製到外接硬碟（第 4 步會說明方法）。
- Windows、macOS 或 Linux 上的 **RcloneView 1.7 或更新版本**，以及一台在複製期間可以保持開機的電腦。
- **資料如何傳輸。** RcloneView 從學校 Drive 讀取每個檔案，並透過你的網路上傳到個人 Drive。不會儲存到你的磁碟。

## 第 1 步 — 連接學校 Google Drive

1. 在 **Remote** 分頁中點擊 **New Remote**，然後選擇 **Google Drive**。
2. 輸入 **Remote name**，例如 `SchoolDrive`。
3. 點擊 **Add Remote**。瀏覽器會開啟 Google 登入頁面。
4. 使用學校帳號登入（通常會經過學校自己的登入頁面）並允許存取。

現在你應該能在 Explorer 窗格中看到學校的 **My Drive**。如果 Google 顯示應用程式已遭封鎖的頁面，表示學校的 Google Workspace 管理員限制了哪些第三方應用程式可以開啟 Drive 資料（[Google Workspace 管理員說明](https://support.google.com/a/answer/7281227)）。只有學校能解除該限制；請詢問 IT 部門，或改用 Google 的移轉工具或下載。

如果對話框提示 rclone 的共用用戶端 ID 可能較慢或傳回 403，你可以繼續；如果之後複製時出現 403 錯誤，請參閱[使用你自己的 Google Drive 用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

## 第 2 步 — 連接個人 Google Drive

1. 再次點擊 **New Remote**，選擇 **Google Drive** 並將其命名為 `PersonalDrive`。
2. 點擊 **Add Remote**。在 Google 的帳戶選擇頁面上選擇你的個人 Gmail 帳號。如果瀏覽器直接進入學校帳號，請選擇使用其他帳戶，或將登入連結貼到私密視窗中。

現在你應該有兩個遠端。在左側窗格開啟 `SchoolDrive`，在右側窗格開啟 `PersonalDrive`。下圖中左側是 Google Drive，右側是 MEGA alias 遠端：

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="深色模式下 Windows 版 RcloneView 的兩個 Explorer 窗格：左側為 Google Drive 根資料夾清單，右側為 MEGA 根資料夾清單" class="img-large img-center" />

右側窗格的路徑列會顯示個人帳號的可用空間（`{free} free`）。在左側窗格中以滑鼠右鍵點擊你打算複製的資料夾，選擇 **Get Size**。如果放不下，就去掉一些。

## 第 3 步 — 在個人 Drive 中建立接收資料夾

1. 在右側窗格中按滑鼠右鍵，選擇 **New Folder**。
2. 依來源命名，例如 `School-Drive-2026`。

現在你應該能看到這個空資料夾。獨立的資料夾可以把學校檔案分開存放，也讓第 6 步的檢查更簡單。

## 第 4 步 — 設定 Copy 並執行 Dry run

1. 在 **Home** 分頁中點擊 **Copy**。
2. 在 **Configure Storage** 中，選擇 `SchoolDrive:`（或其中的某個資料夾）作為來源，`PersonalDrive:School-Drive-2026` 作為目的地。工作名稱可設為 `school-to-personal`。
3. 選用：點擊 **Add Destination** 並加入外接硬碟上的一個資料夾。一次執行即可將相同的檔案送到兩個位置（1:N，免費）。
4. 點擊兩次 **Next** 進入 **Filtering Settings**。如果預先定義的篩選器中勾選了 **Google Docs**，請取消勾選，否則你的 Docs、Sheets 和 Slides 會被略過。
5. 點擊 **Dry run**。

**Configure Storage** 步驟如下所示。截圖來自以 Google Drive 為來源、MEGA 為目的地的 **Sync** 對話框；**Copy** 對話框也有相同的步驟。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 版 RcloneView 的 Configure Storage 步驟：Source 為 Google Drive，Destination 為 MEGA，下方是方向選項和警告文字" class="img-large img-center" />

現在你應該能看到預覽，列出所有將被複製的檔案，以及 0 個將被刪除的檔案。請選擇 **Copy**，而不是 **Sync**：Sync 會讓目的地與來源一致，可能刪除目的地中的檔案。

執行前需要了解：Google Docs、Sheets 和 Slides 無法透過一般複製以 Google 檔案的形式在帳號之間移轉。rclone 會將它們匯出，預設格式為 `docx`、`xlsx` 和 `pptx`（[rclone Google Drive 文件](https://rclone.org/drive/)）。它們會以 Office 檔案的形式抵達，你仍可在個人 Drive 中用 Google 文件開啟和編輯，但註解和版本記錄不會一併移轉。

## 第 5 步 — 執行複製

1. 在 Dry run 預覽中點擊 **Run**。它會完全依照你預覽的工作執行。
2. 在底部的 **Transfer** 分頁中查看進度。
3. 如果之後想從 **Job Manager** 再次執行相同的複製，請點擊 **Save to Jobs**。第二次執行只會複製新增或已變更的檔案。

現在你應該能在 **Transfer** 分頁中看到工作完成，並附有 **Completed at** 時間。

<RvCta title="畢業後保留你的學業成果" subtitle="先用 Dry run 預覽，再將學校 Google Drive 直接複製到個人 Google 帳號，不必手動下載再上傳。" bullets={["一個視窗管理兩個 Google 帳號", "Dry run 先列出所有檔案", "用 Job Scheduling（PLUS）每週重新執行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 第 6 步 — 檢查是否成功

1. 在左側窗格選擇學校的來源資料夾，在右側窗格選擇 `PersonalDrive:School-Drive-2026`。
2. 在 **Home** 分頁中點擊 **Compare**。
3. 出現摘要後，開啟 **Show left-only files**。列出的項目都沒有抵達；選取它們並點擊 **Copy right**。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Windows 版 RcloneView 的 Comparison Completed 摘要：Left Only 10、Right Only 0、Different 0、Identical 27" class="img-large img-center" />

像這樣的結果（10 個僅在左側的檔案）表示這些檔案仍需複製。由於匯出的檔案與原始檔案不同，Docs、Sheets 和 Slides 可能會被標示；在個人 Drive 中開啟一個，確認它已抵達。**Job Manager** 中的 **Job History** 也會顯示該次執行為 **Completed**，並附有總大小和檔案數。

## 他人與你共用的檔案

**Shared with me** 中的檔案屬於其他人，因此上面的複製會略過它們。若要保留可以帶走的檔案，請加入第三個 Google Drive 遠端：在 **New Remote** 中點擊 **Show advanced options**，將 `shared_with_me` 設為 **true**，用學校帳號登入，然後複製需要的檔案。[管理 Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview) 會逐步說明。

## 更進一步

四月複製但六月才畢業？用 Job Scheduling（PLUS — 包含在 14 天免費試用中）為已儲存的工作設定排程，每週取得新的課業：在工作對話框第 4 步中選擇 **Simple** 模式、**Every week**。參閱[工作排程與自動執行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。使用你自己 SMTP 伺服器的電子郵件通知是免費的；RcloneView Email Relay（PLUS）不需 SMTP 伺服器即可傳送通知。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 使用學校帳號登入時 Google 顯示應用程式已遭封鎖 | 學校限制第三方存取 Drive | 請 IT 允許存取，或在已啟用時使用 Google 的 **Transfer your content** |
| 第二個遠端又開啟了學校 Drive | 瀏覽器重複使用了學校的登入 | 在 Google 頁面上選擇其他帳戶，或在私密視窗中登入 |
| 上傳因儲存空間配額錯誤而失敗 | 個人帳號的儲存空間已滿 | 減少要複製的資料夾，或用 **Add Destination** 將大型資料夾送到外接硬碟 |
| "Google Drive daily upload limit reached" | Google 對單一帳號的每日上傳限制 | 隔天再次執行工作；已複製的檔案會被略過（[每日限制說明](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)） |
| 複製期間出現大量 403 錯誤 | rclone 共用用戶端 ID 的速率限制 | [建立你自己的用戶端 ID](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) 後重新執行 |

## 常見問題

**學校 Google Photos 中的相片怎麼辦？** RcloneView 無法讀取現有的 Google Photos 相簿庫：Google 只允許第三方應用程式看到它們自己上傳的相片，而且 Google Photos 遠端需要你自己的 OAuth 用戶端 ID。請改用 Google Takeout 匯出相簿庫；[這篇 Takeout 指南](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)介紹了具體步驟。

**共用設定會一起移轉嗎？** 不會。副本是個人帳號擁有的新檔案；請在需要的地方重新共用。

## 哪些免費，哪些需要 PLUS

- Google Drive 遠端、Explorer 和 **Get Size**：免費。
- 包含 Dry run、篩選器和 1:N 目的地的 Copy 工作：免費。
- Folder Compare 和 Job History：免費。
- 使用你自己 SMTP 伺服器的電子郵件通知：免費。RcloneView Email Relay：PLUS。
- Job Scheduling：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

在[建立 Sync 工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)中了解工作對話框的其餘部分，包括如何重新執行已儲存的工作。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [Google 帳戶說明：將學校帳戶中的內容複製到其他帳戶](https://support.google.com/accounts/answer/6386856) · [Google One 說明：Google 儲存空間的運作方式](https://support.google.com/googleone/answer/9312312) · [Google Workspace 管理員說明：控管哪些應用程式可存取 Google Workspace 資料](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**相關指南：**

- [建立 Sync 工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [管理 Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [已達到 Google Drive 每日上傳限制](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)
- [為 rclone 建立 Google Drive 用戶端 ID](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
