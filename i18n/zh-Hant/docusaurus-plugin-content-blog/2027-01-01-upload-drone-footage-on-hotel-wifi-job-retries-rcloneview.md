---
slug: upload-drone-footage-on-hotel-wifi-job-retries-rcloneview
title: "用飯店 Wi-Fi 上傳空拍機或 GoPro 素材？讓工作自己重試"
authors:
  - robin
description: "用飯店 Wi-Fi 上傳空拍機或 GoPro 素材：RcloneView 的 Copy 工作會在斷線後自己重試。設定重試次數、等待時間和第二個雲端。"
keywords:
  - 用飯店 Wi-Fi 上傳空拍機或 GoPro 素材
  - 把空拍素材上傳到 Google Drive
  - 旅行途中把 GoPro 影片上傳到雲端
  - 飯店 Wi-Fi 上傳一直失敗
  - 自動重試失敗的雲端上傳
  - rclone retries-sleep GUI
  - 把 SD 卡備份到 SSD 和雲端
  - 旅行影片備份工作流程
  - 把素材複製到 Google Drive 和 OneDrive
  - RcloneView 工作重試
tags:
  - RcloneView
  - feature
  - video-production
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 用飯店 Wi-Fi 上傳空拍機或 GoPro 素材？讓工作自己重試

:::tip[快速解答]

- 用已儲存的 Copy 工作上傳，而不是拖曳檔案。在 RcloneView 1.7 或更新版本中，失敗的工作會自己再次執行，略過已複製的片段並傳送其餘部分。
- 5 個步驟，不需要終端機：把記憶卡複製到 SSD、連接雲端、建立 Copy 工作、設定重試次數和間隔、執行。請準備好行動 SSD 和雲端登入資訊。
- Copy 工作、重試、第二個雲端目的地、Dry Run 和 Job History 都是免費的。要在固定時間開始上傳，需要 Job Scheduling（PLUS）。

:::

飛了一整天回來，手邊是裝滿的記憶卡、一台筆電，還有一個大樓裡人一多就斷線的網路。你開始上傳，去睡覺，醒來卻發現工作只跑了一個小時就失敗了。而明天的拍攝還需要把這些卡清空。

<!-- truncate -->

## 新變化

從 1.7 版開始，Windows、macOS 和 Linux 上的 RcloneView 會自己重新執行失敗的 Sync 或 Copy 工作。這項設定叫做 **Retry the entire operation if it fails this many times**，即使你從未更動也會生效，預設值為 3。工作等待下一次嘗試時，會顯示 `Retrying in {n}s`。

舊版本也有這個欄位，但它沒有任何作用，所以請先更新。重試不適用於雙向同步。

每次嘗試都會略過已完整送達的片段。中途被切斷的片段會從頭重新傳送，而不是從停下的位置繼續。

## 開始之前

- 筆電上安裝 **RcloneView 1.7 或更新版本**。
- 一顆裝得下當天素材的 **行動 SSD**，以及一個讀卡機。
- 有足夠可用空間的 **Google Drive 或 OneDrive 帳戶**。可以的話，請在出發前連接好。
- **接上電源，不要睡眠。** 睡眠中的筆電不會上傳任何內容，所以請插上電源，並在夜間關閉自動睡眠。

在第 1 步檢查完成之前，不要格式化任何記憶卡。

## 第 1 步 — 把記憶卡複製到 SSD 並檢查

1. 插入記憶卡並連接 SSD。在 RcloneView 的左側窗格中，開啟記憶卡上的素材資料夾。
2. 在右側窗格中開啟 SSD，為當天建立一個資料夾，例如 `Footage/2027-01-01-coast`。
3. 在左側選取片段，按右鍵並選擇 **Copy**，然後在右側窗格中按右鍵並選擇 **Paste**。不要拖曳：記憶卡和 SSD 都屬於本機磁碟，在同一個儲存空間內拖曳會把檔案從卡上移走。
4. 當 **Transfer** 分頁顯示複製已完成時，在 **Home** 分頁上點選 **Compare**。選項 **Use hashes for comparison** 會檢查內容而不是大小。
5. 開啟 **Show left-only files** 和 **Show different files**。

現在清單中應該沒有任何檔案，這表示卡上的每個片段都已在 SSD 上。在 Mac 上，如果看不到 SSD，請瀏覽到 `/Volumes`（[指南](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)）。

## 第 2 步 — 連接 Google Drive 或 OneDrive

1. 在 **Remote** 分頁上點選 **New Remote**，選擇 **Google Drive** 或 **Microsoft OneDrive**。
2. 輸入一個名稱，例如 `TripDrive`，然後儲存。
3. 在瀏覽器開啟的頁面中登入並允許存取。

現在應該能在檔案總管窗格中看到雲端的資料夾。詳細說明請見[自動登入指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。

對於 Google Drive，如果遠端沒有自己的用戶端 ID，RcloneView 會顯示提示，因為 rclone 的共用 ID 可能很慢或傳回 403 錯誤。請在出發前[建立你自己的 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

## 第 3 步 — 建立 Copy 工作

選擇 **Copy**，而不是 **Sync**。Sync 會讓目的地與來源一致，因此當你為下一趟旅行清空 SSD 後，Sync 會從雲端刪除同樣的片段。Copy 只會新增和更新。

1. 在左側開啟 SSD 的 `Footage` 資料夾，在右側開啟這趟旅行的雲端資料夾。這樣同一個工作也會處理明天的素材。
2. 在 **Home** 分頁上點選 **Copy**。
3. 在 **Configure Storage** 下，檢查 **Source** 和 **Destination**。
4. 選用：點選 **Add Destination**，選擇第二個雲端中的資料夾。這是免費的，但每個片段會向每個雲端各上傳一次。如果網路較弱，先完成一個雲端，回家後再新增另一個。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 上 RcloneView 的 Sync 對話方塊，第 1 步 Configure Storage，顯示 Source 和 Destination 列、資料夾按鈕以及 Add Destination 按鈕" class="img-large img-center" />

截圖顯示的是含有兩個雲端資料夾的 Sync 對話方塊。在你的 Copy 工作中，**Source** 是 SSD 上的資料夾。

## 第 4 步 — 設定重試次數和等待時間

1. 點選 **Next** 開啟 **Advanced Settings**，向下捲動到 **Error control**。
2. 如果當晚 Wi-Fi 很差，在 **Retry the entire operation if it fails this many times** 中輸入 `10`。留空則使用 rclone 的預設值 3。
3. 在 **Custom Flags** 中，加入兩次嘗試之間的停頓：

```
--retries-sleep 2m
```

4. 在同一頁面靠上方的位置，把 **Number of file transfers** 降到 `1` 或 `2`。這樣斷線時正在傳輸的片段較少，需要從頭開始的片段也較少。
5. 點選 **Save to Jobs** 並為工作命名，例如 `trip-upload`（只能使用字母、數字、`-` 和 `_`）。

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="macOS 上捲動到 Error control 的 RcloneView Advanced Settings，Retry the entire operation if it fails this many times 欄位顯示 rclone 的預設值 3，下方是 Custom Flags 輸入框" class="img-large img-center" />

預設情況下，rclone 在兩次嘗試之間不留間隔（[rclone 文件](https://rclone.org/docs/#retries-int)，截至 2027 年 1 月），所以一次短暫的斷網就可能一下子用完所有嘗試。兩分鐘可以讓網路有時間恢復。

現在應該能在 **Job Manager** 中看到 `trip-upload`。其他欄位的說明請見[建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)。

## 第 5 步 — 預覽、執行，然後放著不管

1. 在 **Job Manager** 中選取該工作並點選 **Dry run**。預覽會列出將要複製的片段，這樣選錯資料夾現在就能發現，而不是等到早上。
2. 在預覽中點選 **Run**。
3. 開啟底部的 **Transfer** 分頁，檢查第一個片段是否正在傳輸。

現在應該能看到進度、檔案數和大小。一次嘗試失敗後，會顯示 `Retrying in {n}s`。不要動它：旁邊的 ✕ 會取消整個執行。

## 確認是否成功

1. 早上開啟 **Job Manager**，點選工作旁邊的 **History** 圖示。**Status** 應為 **Completed**。
2. 開啟這次執行的詳細資料。**Changed Items** 會把每個片段列為 **Transferred** 或 **Failed**。
3. 如果狀態是 **Errored**，再執行一次工作。已在雲端的片段會被略過。
4. 最後再檢查一遍：並排開啟 SSD 資料夾和雲端資料夾，點選 **Compare**。沒有僅在左側的檔案，也沒有不同的檔案，就表示上傳已完成。

當天的素材現在既在 SSD 上，也在雲端，可以格式化記憶卡了。

<RvCta title="讓失敗的上傳自己重試" subtitle="Wi-Fi 斷線後，RcloneView 會再次執行失敗的 Copy 工作，並略過已經送達的片段。" bullets={["工作重試在 1.7 或更新版本中有效", "一個 Copy 工作上傳到兩個雲端", "夜間上傳可用 Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

- **在網路空閒時開始。** 使用 Job Scheduling（PLUS — 包含在 14 天免費試用中）：點選 **Edit Job**，進入 **Scheduling** 步驟，開啟 **Enable schedule**，選擇 **Simple** 和 **Every day**，再挑一個空閒的時間。屆時 RcloneView 必須正在執行。請參閱[排程指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **在手機上收到結果。** Remote Control（PLUS）會把工作狀態訊息傳送到 Telegram、Slack 或 Discord。請參閱 [Telegram 指南](https://rcloneview.com/support/tutorials/telegram-remote-control)。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 每次嘗試都在幾分鐘內失敗 | Wi-Fi 要求你在它的網頁上重新登入 | 開啟瀏覽器登入，然後再次執行工作 |
| 設定了重試，工作仍以 **Errored** 結束 | 斷網時間超過了所有嘗試和停頓的總和 | 增加重試次數或 `--retries-sleep`，然後再次執行 |
| 同一個大片段每次都從頭開始 | 網路維持的時間從來不夠傳完這個檔案 | 把 **Number of file transfers** 設為 `1`，或把這個片段留到網路更好時再傳 |
| 「Google Drive daily upload limit reached」 | Google 允許每位使用者在 24 小時內上傳 750 GB（[Google](https://support.google.com/a/answer/172541)，截至 2027 年 1 月） | RcloneView 會停止工作。請在[限額重設後](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)再次執行 |

## 常見問題

**片段到了 SSD 上，就可以格式化記憶卡嗎？** 可以，但在上傳完成之前，SSD 就是你唯一的副本。如果有備用卡，隔天換用新卡，並保留已滿的卡，直到工作顯示 **Completed**。

## 哪些免費，哪些需要 PLUS

- Copy 工作、工作重試和自訂旗標：免費
- 同一工作中的第二個目的地（1:N）：免費
- Dry Run、Job History 和 Folder Compare：免費
- Job Scheduling：PLUS
- Remote Control（Telegram、Slack、Discord）：PLUS

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

素材進入雲端後，你可以[把它傳到剪輯師的 Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)，不必再次下載。

對於已經傳到手機上的片段，可以使用 RcloneView Mobile：免費即可在 68 個雲端中瀏覽和傳輸，PLUS 則增加串流、同步、相片備份與釋放空間。了解[它能做什麼](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)，或從 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) 取得。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone 文件：retries](https://rclone.org/docs/#retries-int) · [Google Workspace 管理員說明：儲存空間與上傳限制](https://support.google.com/a/answer/172541)

---

**相關指南：**

- [建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [執行和管理工作](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [不必先下載，把原始素材傳到影片剪輯師的 Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [每晚將 YouTube 頻道的原始素材備份到 Backblaze B2 或 Wasabi](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [GoPro 訂閱替代方案：把手機裡的影片片段備份到你自己的雲](https://rcloneview.com/support/blog/gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview)

<CloudSupportGrid />
