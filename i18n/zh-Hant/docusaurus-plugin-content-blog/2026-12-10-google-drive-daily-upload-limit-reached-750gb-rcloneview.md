---
slug: google-drive-daily-upload-limit-reached-750gb-rcloneview
title: "Google Drive 在 750 GB 後出現 \"User rate limit exceeded\"：每日上傳限額詳解 — 以及如何完成上傳"
authors:
  - tayson
description: "Google Drive 在 750 GB 後出現的 \"User rate limit exceeded\" 就是每日上傳限額。了解 RcloneView 如何停止、繼續並排程大量 RAW 檔案的上傳。"
keywords:
  - 'Google Drive 750 GB 後出現 "User rate limit exceeded"：每日上傳限額詳解'
  - Google Drive 750 GB 每日上傳限額
  - '"User rate limit exceeded" rclone Google Drive'
  - userRateLimitExceeded 403 Google Drive 上傳
  - 已達 Google Drive 每日上傳限額
  - rclone 每天 750GB 限制
  - 將大型相片庫上傳到 Google Drive
  - 隔天繼續 Google Drive 上傳 rclone
  - 用 RcloneView 排程 Google Drive 備份
  - 將 RAW 檔案備份到 Google Drive
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - photography
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive 在 750 GB 後出現 "User rate limit exceeded"：每日上傳限額詳解 — 以及如何完成上傳

:::tip[快速解答]

- 如果錯誤是在一天內上傳約 750 GB 之後開始出現，代表你已達到 Google Drive 的每日上傳限額。沒有辦法提高它：等待限額重置（24 小時內），再執行同一個工作。已複製的檔案會被略過。
- RcloneView 1.7 或更新版本會以 "Google Drive daily upload limit reached" 停止工作，而不是連續重試好幾天。重新執行只要按一下；要把大型相片庫分幾天上傳，使用排程即可。不需要終端機。
- 限額處理、工作重試、Dry Run 和 Job History 都是免費的。每晚執行工作需要 Job Scheduling（PLUS），包含在 14 天免費試用中。

:::

你用 RAW 拍完整個婚禮季，原檔存在 NAS 上，想在 Google Drive 再放一份副本。2 TB 的首次上傳順利跑了好幾個小時，接著每個檔案都以 `User rate limit exceeded` 失敗，進度列幾乎不動。你什麼都沒改，檔案也沒有問題：Google 有每日上限，而你剛好碰到了。

<!-- truncate -->

## "User rate limit exceeded" 是什麼意思

Google 會在兩種不同情況下回傳 `Error 403: User rate limit exceeded`（reason `userRateLimitExceeded`），解決方法取決於你屬於哪一種：

1. **每日上傳限額。** Google 管理員說明中心指出，每位使用者「在 24 小時內可以將 750 GB 上傳及複製到雲端硬碟」，達到上限的使用者「在限額重置之前無法再上傳或複製檔案」，而且「只有超出限額的第一個檔案會完成上傳」（[Google Workspace 管理員說明：儲存空間和上傳限制](https://support.google.com/a/answer/172541)，截至 2026 年 12 月）。rclone 的 Drive 文件也描述了每天 750 GiB 的限額（[rclone: Google Drive](https://rclone.org/drive/)）。
2. **API 要求過多。** 使用 rclone 共用用戶端 ID 的遠端會與許多其他 rclone 使用者共用要求配額，因此不論資料量多少都可能觸發速率限制。

在這個搜尋背後的 [rclone 論壇討論串](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)中，一位使用者的複製正是因這則訊息而停止，即使放慢 rclone 後傳輸速度仍為零。一位經驗豐富的論壇成員指出了每天 750 GB 的上傳配額，並補充說 Google 不會應要求提高它：只能等待重置。

在 1.7 之前，達到限額的工作可能會在碰到上限後仍長時間重試。從 1.7 版開始，RcloneView 能辨識 Google 的每日限額，停止工作並顯示 **Google Drive daily upload limit reached** 對話方塊，說明稍後再次執行工作會略過已複製的檔案。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| 達到每日 750 GB 上傳限額 | 大量上傳後開始出錯；過去 24 小時傳輸的檔案合計約 750 GB；RcloneView 顯示 **Google Drive daily upload limit reached** | 最多等待 24 小時，再執行同一個工作（步驟 1–3）。大型相片庫每天執行一次（步驟 4） |
| rclone 共用用戶端 ID 的 API 速率限制 | 資料量很小時就提早出錯；**Edit Remote** 顯示有關 rclone 共用用戶端 ID 的提示 | 建立自己的用戶端 ID（[指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)），再執行工作 |
| 同一個 Google 帳戶正從別處上傳 | 另一台電腦、Drive for desktop 或手機備份在同一天上傳到同一帳戶 | 750 GB 以使用者計算，因此暫停其他上傳或將其計入每日計畫 |
| 單一檔案大於今天剩餘的限額 | 佇列中有一個很大的影片或封存檔 | 只有超出限額的第一個檔案會完成；讓工作停止，下次執行會繼續處理其餘檔案 |

## 逐步解決

以下步驟以一位攝影師將 NAS 上的 RAW 資料夾複製到 Google Drive 的工作為例。畫面名稱來自我們的 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 指南。

### 步驟 1 — 閱讀停止訊息並記下時間

1. 工作停止時，閱讀對話方塊。**Google Drive daily upload limit reached** 確認是表中的原因 1。
2. 記下時間。限額會在 24 小時內重置，因此把下一次執行安排在明天同一時間或之後。
3. 不要立刻重新開始工作。在限額已滿時多試幾次也不會傳輸任何資料。

現在你應該看到工作已停止，目前已上傳的檔案都已在 Google Drive 中。

### 步驟 2 — 檢查工作的重試設定

從 1.7 開始，重試設定會真正重新執行失敗的 Sync 或 Copy 工作。這對短暫的網路錯誤有幫助，但對每日限額無效，所以保留預設值即可。

1. 在 **Home** 分頁開啟 **Job Manager**，選取工作並按 **Edit Job**。
2. 按 **Next** 進入 **Advanced Settings**，捲動到 **Error control**。
3. 將 **Retry the entire operation if it fails this many times** 留空即使用 rclone 預設值 3，也可以輸入數字。
4. 按 **Save**。

現在你應該看到與截圖相同的重試欄位：空白，並以灰色顯示 rclone 預設值 3。

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="macOS 上 RcloneView Sync 對話方塊的 Advanced Settings 步驟：Detect renamed files 和 Keep old versions 已關閉，Error control 中的 Retry the entire operation if it fails this many times 欄位空白並顯示 rclone 預設值 3" class="img-large img-center" />

### 步驟 3 — 限額重置後再次執行工作

1. 隔天開啟 **Job Manager**，選取同一個工作並按 **Dry run**。
2. 檢查預覽：已經到達 Google Drive 的檔案不會列為待複製，只列出其餘檔案。
3. 在預覽中按 **Run**，即可啟動與預覽完全相同的工作。

現在你應該在 **Transfer** 分頁看到傳輸從上次停止的地方繼續。對 2 TB 的相片庫來說，這表示每天一次，共執行三到四次。

### 步驟 4 — 用排程把大型相片庫分幾天上傳

對於數 TB 的封存，讓 RcloneView 每晚啟動工作。

1. 在 **Job Manager** 選取工作，按 **Edit Job**，然後進入 **Scheduling** 步驟。Job Scheduling（PLUS — 包含在 14 天免費試用中）會依時間表執行已儲存的工作。
2. 開啟 **Enable schedule** 並選擇 **Simple**。
3. 選擇 **Every day** 以及沒有人需要上傳頻寬的時間，例如 02:00。
4. 按 **Simulate** 查看下次執行時間，然後按 **Save**。

現在你應該看到一個列出後續執行的月曆，如截圖所示（截圖取自另一個工作 Summer Photos Backup）。

<img src="/support/images/en/captures/macos/schedule-simple-mac-dark-01.png" alt="macOS 上 RcloneView Edit Job 的 Scheduling 步驟：Enable schedule 已開啟，Simple 模式設為 Every day 02:00，Simulate 結果顯示三個月的月曆和接下來十次執行時間" class="img-large img-center" />

每晚的執行會一直上傳，直到達到限額或完成，隔天晚上再繼續。排程工作執行時 RcloneView 必須在執行中，而且排程工作從主視窗執行。請參閱 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。

沒有 PLUS？那就拆分相片庫：每個年份資料夾（2023、2024、2025）各建一個已儲存的工作，每個都小於 750 GB，每天手動執行一個。

<RvCta title="完成跨越多天的 Google Drive 上傳" subtitle="RcloneView 會在 Google 的每日上傳限額停止，而不是連續重試好幾天，下次執行會略過已複製的檔案。" bullets={["以每日限額對話方塊停止", "用 Dry Run 查看剩下的內容", "用 Job Scheduling（PLUS）每晚執行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 確認已解決

1. 開啟 **Job Manager**，按工作旁的歷程記錄圖示。
2. 在 Job History 查看最近一次執行。詳細資料會列出 Action 為 **Transferred** 的 **Changed Items**。
3. 當沒有要複製的內容時，工作的 **Dry run** 不會列出任何待傳輸檔案。現在你的 RAW 封存有兩份：NAS 一份，Google Drive 一份。

## 下次如何預防

- **為首次上傳做預算。** 用相片庫大小除以約 700 GB 估算所需天數，並告訴客戶或團隊第二份副本何時完成。
- **使用自己的用戶端 ID。** 它能消除表中的原因 2；請依照 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 操作。
- **執行結束時收到通知。** 透過自己的 SMTP 伺服器寄送的 Email Notifications 是免費的。沒有 SMTP 伺服器時，可由 RcloneView Email Relay（PLUS）寄送；排程執行的郵件需要 Job Scheduling。
- **讓每日變動量保持小。** 首次上傳後，每晚的執行只複製新拍攝的內容。

## 仍然無法解決？

如果資料量很小也出錯，或工作從未以每日限額對話方塊停止，請收集記錄：

1. 開啟 Settings → **Embedded Rclone**，啟用 **Enable rclone Logging**。
2. 將 **Log level** 設為 DEBUG。
3. 按 **Restart Embedded Rclone**。
4. 再次執行工作，直到錯誤出現。
5. 按 **Open log folder**，將檔案寄到 rcloneview@bdrive.com，或移除敏感資訊後發布到 [RcloneView 論壇](https://forum.rcloneview.com)。

## 常見問題

**可以請 Google 提高 750 GB 限額嗎？** 不行。論壇討論串中的回答是，Google 不會應要求變更；限額只會自行重置。

**從 Google Drive 下載也算嗎？** 750 GB 限額針對的是上傳及複製到雲端硬碟。下載到 NAS 是另一個方向，不在此限額內。

## 哪些免費，哪些需要 PLUS

- 在 Google Drive 每日上傳限額停止，並在下次執行時略過已複製的檔案：免費。
- **Retry the entire operation if it fails this many times**、Dry Run 和 Job History：免費。
- 透過自己的 SMTP 伺服器寄送 Email Notifications：免費。RcloneView Email Relay：PLUS。
- Job Scheduling（每晚執行）：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

把工作設定為每晚執行，讓它逐步處理整個封存；[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) 說明了排程選項以及如何檢查排程執行。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

如果你也用手機拍攝，RcloneView Mobile 可免費瀏覽並傳輸 68 個雲端，PLUS 還增加串流、同步、相片備份和釋放空間：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)。閱讀 [RcloneView Mobile 如何將手機備份到你自己的雲端](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**來源：** [Google Workspace 管理員說明：儲存空間和上傳限制](https://support.google.com/a/answer/172541) · [rclone: Google Drive](https://rclone.org/drive/) · [rclone 論壇：Error 403 User rate limit exceeded](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)

---

**相關指南：**

- [建立 Sync 工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [工作排程與自動執行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [rclone 下 Google Drive 很慢或出現 403？原因可能是用戶端 ID](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [居家 3-2-1 備份：在桌面上設定 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [電子郵件 SMTP 工作通知 — 隨時掌握同步狀態](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
