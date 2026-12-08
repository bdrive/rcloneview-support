---
slug: back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview
title: "每晚將 YouTube 頻道的原始素材備份到 Backblaze B2 或 Wasabi"
authors:
  - alex
description: "用 RcloneView 每晚將 YouTube 原始素材備份到 Backblaze B2 或 Wasabi：從剪輯硬碟或 NAS 建立一個 Copy 工作、設定排程，結束後收到電子郵件。"
keywords:
  - "每晚將 YouTube 頻道原始素材備份到 Backblaze B2 或 Wasabi"
  - "將原始影片素材備份到 Backblaze B2"
  - "將影片素材備份到 Wasabi"
  - "YouTuber 夜間素材備份"
  - "影片剪輯師雲端備份排程"
  - "Synology NAS 素材備份到 B2"
  - "rclone copy 素材到物件儲存 GUI"
  - "大型影片檔案 upload concurrency"
  - "備份工作電子郵件通知 SMTP"
  - "備份後釋放剪輯硬碟空間"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 每晚將 YouTube 頻道的原始素材備份到 Backblaze B2 或 Wasabi

:::tip[快速解答]

- 從素材資料夾（剪輯硬碟或 NAS 共用資料夾）到 Backblaze B2 或 Wasabi 儲存貯體建立一個 Copy 工作，排程為每晚執行，並在結束時收到電子郵件。
- 6 個步驟，不需終端機：連接儲存貯體、（視需要）連接 NAS、建立 Copy 工作、預覽並執行一次、設定排程、設定電子郵件。
- Copy 工作、Upload concurrency、Dry Run、Job History 以及透過自己的 SMTP 伺服器寄送電子郵件都是免費的。每晚的排程屬於 Job Scheduling（PLUS）；免設定的 RcloneView Email Relay 也是 PLUS。

:::

每次拍攝都讓剪輯硬碟或 NAS 多出數百 GB 的相機檔案，而上個月素材的唯一副本，正是你為了騰出空間即將覆寫的那一份。你希望每次新匯入的記憶卡內容隔天早上都已在雲端，而不必記得手動啟動任何東西。

<!-- truncate -->

## 開始之前

- 在能存取素材的電腦上安裝 **RcloneView 1.7 或更新版本**：你的剪輯工作站，或與 NAS 在同一網路中的任何桌上型電腦。
- Backblaze B2 或 Wasabi 中的一個 **儲存貯體** 及其金鑰：
  - B2：**Application Key ID** 和 **Application Key**（[Backblaze：Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)）。
  - Wasabi：**Access Key**、**Secret Key** 以及儲存貯體所在區域的端點（[Wasabi：Creating a New Access Key](https://docs.wasabi.com/docs/creating-a-new-access-key)、[各區域的服務 URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)）。
- **你的素材資料夾**，例如 `D:\Footage\Raw` 或 NAS 共用 `/video/raw`。
- **一台夜間保持開機的電腦。** RcloneView 是桌面應用程式，不是 Windows 服務。排程工作只會在 RcloneView 執行時從其主視窗啟動；它可以最小化到系統匣。

## 第 1 步 — 連接 Backblaze B2 或 Wasabi

**Backblaze B2：**

1. 在 **Remote** 分頁中點選 **+ New Remote**。在 **Search Provider** 列中輸入 `b2`，選擇 **Backblaze B2**。
2. 輸入 **Remote name**，例如 `B2Footage`。
3. 將 Key ID 貼到 **account**，將 Application Key 貼到 **key**。點選 **Add Remote**。

**Wasabi：**

1. 點選 **+ New Remote**，搜尋 `Wasabi`，選擇 **Wasabi** 圖塊。
2. 輸入 **Remote name**（`WasabiFootage`）、**Access Key ID**、**Secret Access Key**，以及儲存貯體所在區域的 **Endpoint**（例如 `s3.ap-northeast-2.wasabisys.com`）。點選 **Add Remote**。

現在你應該能在 **Remote Manager** 中看到該遠端，在 Explorer 窗格中開啟時儲存貯體會顯示為資料夾。逐步畫面：[Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)與[在 RcloneView 中使用 Wasabi](https://rcloneview.com/support/tutorials/how-do-i-use-rcloneview-with-wasabi)。

## 第 2 步 — 連接 NAS（素材在本機硬碟時略過）

1. 如果 Synology NAS 在同一網路中，RcloneView 會自動列出它。選擇它並選擇連線方式：**WebDAV**、**SMB**、**FTP** 或 **SFTP**。
2. 輸入主機與連接埠（WebDAV 需完整 URL），以及 NAS 的 **Username** 和 **Password**。將遠端重新命名，例如 `StudioNAS`。點選 **Add Remote**。

現在你應該能在 Explorer 窗格中看到 NAS 共用資料夾。本機硬碟不需要遠端：它會列在本機磁碟之下。每種方式請參閱[RcloneView 與 Synology NAS 整合](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)。

## 第 3 步 — 建立 Copy 工作

使用 **Copy**，而不是 **Sync**。專案結束後，你會在本機刪除原始片段以釋放空間。若使用 Sync，隔天晚上的執行就會把它們從儲存貯體中刪除。Copy 只會新增和更新，因此你備份過的每個片段都會保留在雲端。

1. 在左側窗格開啟素材資料夾，在右側窗格開啟儲存貯體，例如 `B2Footage:channel-raw/footage`。
2. 在 **Home** 分頁中點選 **Copy**。在 **Configure Storage** 中檢查來源與目的地，並輸入 **Job Name**，例如 `yt-raw-nightly`（僅能使用英文字母、數字、`-` 和 `_`）。
3. 點選 **Next** 進入 **Advanced Settings**。找到 **Upload concurrency (backend)**。它只為此工作設定 rclone 的 `upload_concurrency`：同一個檔案同時上傳的區塊數量。留空則使用 rclone 的預設值（根據 [rclone B2 文件](https://rclone.org/b2/)，B2 為 4，截至 2026 年 12 月）。區塊保存在記憶體中，同一時間最多有 **Number of file transfers** × upload concurrency 個，因此在你也用來剪輯的工作站上請謹慎調高。
4. 點選 **Next** 進入 **Filtering Settings**。如果專案資料夾裡有剪輯軟體反正會重建的算圖預覽或快取資料夾，可以加入 `Cache/` 之類的自訂規則來略過它們。
5. 點選 **Save to Jobs**。

現在你應該能在 **Job Manager** 中看到 `yt-raw-nightly`。每個欄位都在[建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)中有說明。

## 第 4 步 — 預覽並執行第一次複製

1. 在 **Job Manager** 中選擇工作，點選 **Dry run**。預覽會列出將被複製的檔案；Copy 工作不會列出要刪除的內容。
2. 在預覽中點選 **Run**，完全依照該工作開始執行。

現在你應該能在 **Transfer** 分頁中看到傳輸，以及進度、檔案數和大小。第一次執行會上傳整個封存，耗時最長。此後每次執行只會傳送新增和變更的檔案。

## 第 5 步 — 排程為每晚執行

Job Scheduling（PLUS — 包含在 14 天免費試用中）：

1. 在 **Job Manager** 中選擇 `yt-raw-nightly`，點選 **Edit Job**。前往 **Scheduling** 步驟。
2. 開啟 **Enable schedule**，選擇 **Simple**，再選 **Every day**，並設定時間，例如你不剪輯的 `02:00`。
3. 點選 **Simulate**。會顯示行事曆和接下來的執行時間。確認後儲存。

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Windows 版 RcloneView Edit Job 的 Scheduling 步驟，Enable schedule 已開啟，Simple 模式，每天 02:00，Simulate 結果顯示行事曆和接下來 10 次執行時間" class="img-large img-center" />

現在你應該能在 **Job Manager** 的 **Upcoming Schedule** 下看到下一次執行。只想在平日執行？選擇 **Advanced** 並使用 crontab 欄位，方法見[工作排程指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。

## 第 6 步 — 工作結束時收到電子郵件

透過自己的 SMTP 伺服器寄送電子郵件是免費的。

1. 開啟 **Settings** › **Interfaces & Notifications** › **Email notifications**，開啟 **Send email when job completes**。
2. 保持選擇 **Own SMTP Server**。填寫 **SMTP host**、**Port**（587）、**Username**、**From email address** 和 **Password / App key**。
3. 在 **Notification recipients** 下加入你的地址。
4. 選用：設定 **Only send email for jobs larger than**，這樣沒有新素材的夜晚就不會寄信給你。

現在每次執行你都會收到一封電子郵件。如果你不想自己維護 SMTP 設定，RcloneView Email Relay（PLUS）不需設定即可寄送同樣的郵件。更多細節：[電子郵件工作通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)。

<RvCta title="早上醒來，原始素材已在雲端" subtitle="RcloneView 每晚將剪輯硬碟或 NAS 上的新片段複製到 Backblaze B2 或 Wasabi，並以電子郵件告訴你結果。" bullets={["Copy 絕不會刪除儲存貯體中的片段", "用 Job Scheduling 每晚執行 (PLUS)", "透過自己的 SMTP 寄送郵件，免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 檢查是否成功

1. 隔天早上開啟 **Job Manager**，點選 `yt-raw-nightly` 旁的 **History** 圖示。
2. 最新一列應顯示 **Execution Type** 為 **Scheduled**、**Status** 為 **Completed**。**Files** 和 **Total Size** 顯示傳送的內容；沒有新素材的夜晚顯示 0 個檔案。
3. 開啟該次執行的詳細資訊：**Changed Items** 會將每個片段列為 **Transferred** 或 **Failed**。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Windows 版 RcloneView 工作記錄視窗，顯示一次手動執行已 completed 以及日期篩選按鈕" class="img-large img-center" />

截圖顯示的是手動執行；排程執行會以執行類型 **Scheduled** 出現在同一清單中。

## 更進一步

在從剪輯硬碟刪除已完成專案的原始片段之前，先證明它們已在儲存貯體中。左側開啟專案資料夾，右側開啟儲存貯體中的同一資料夾，在 **Home** 分頁中點選 **Compare** 並等待摘要。**Left Only 0** 表示每個片段都已在雲端。Folder Compare 是免費的；請參閱[比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 記錄中沒有排程執行 | 當時電腦處於睡眠狀態或 RcloneView 已關閉 | 讓應用程式在系統匣中保持執行，並在該時段停止睡眠。參閱[修正排程同步未執行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| B2 執行以 **Errored** 結束 | 應用程式金鑰無權存取該儲存貯體 | 檢查金鑰的儲存貯體存取權限。參閱[修正 Backblaze B2 上傳錯誤](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Wasabi 遠端無法開啟儲存貯體 | 端點與儲存貯體所在區域不符 | 編輯遠端，使用 Wasabi 清單中該區域的服務 URL |
| 執行期間工作站變慢 | 記憶體中同時有許多大型區塊 | 調低此工作的 **Upload concurrency (backend)** 或 **Number of file transfers** |
| 沒有收到電子郵件 | SMTP 主機、連接埠、使用者名稱或密碼錯誤，或大小門檻略過了較小的執行 | 重新檢查 SMTP 欄位和 **Only send email for jobs larger than** |

## 常見問題

**B2 和 Backblaze 的電腦備份是同一回事嗎？** 不是。B2 是由你自己掌控的物件儲存：儲存貯體、資料夾結構以及要複製哪些內容都由你決定。

**NAS 能自己執行這個工作嗎？** 用 RcloneView 不行：它是 GUI 桌面應用程式，無法作為服務執行。請讓它在一台能存取 NAS 的桌上型電腦上保持執行。

**能把素材同時傳送到 B2 和第二顆硬碟嗎？** 可以。**Configure Storage** 頁面上的 **Add Destination** 可以讓一個 Copy 工作擁有多個目的地（免費）。

## 哪些免費，哪些需要 PLUS

- B2、Wasabi 和 NAS 遠端：免費。
- Copy 工作、Upload concurrency、Dry Run、Job History 和 Folder Compare：免費。
- 透過自己的 SMTP 伺服器寄送電子郵件通知：免費。
- Job Scheduling（每晚執行）：PLUS。
- RcloneView Email Relay：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

夜間工作連續一週正常後，試一次還原：從儲存貯體複製一個片段到測試資料夾並播放。如果想在家裡再保留一份副本，請參閱[用 NAS 加一個雲端實現 3-2-1 備份](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)。

也用手機拍攝？RcloneView Mobile 可以使用相同的儲存貯體：Free 可以在 68 個雲端之間瀏覽和傳輸，PLUS 增加串流播放、同步、照片備份和釋放空間。查看 [RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)，或從 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) 取得。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone：Backblaze B2](https://rclone.org/b2/) · [Backblaze：Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi：各區域的服務 URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**相關指南：**

- [工作排程與自動執行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [使用自己的 SMTP 伺服器寄送電子郵件工作通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [修正排程同步未執行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)
- [在家實現 3-2-1 備份：NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
