---
slug: android-auto-sync-phone-folder-to-cloud-schedule-rcloneview
title: "依排程自動將 Android 資料夾同步到雲端 — OneDrive、Google Drive 或你的 NAS"
authors:
  - steve
description: "依排程自動將 Android 資料夾同步到雲端：在 RcloneView Mobile 設定每天或每週執行的工作，目的地可以是 OneDrive、Google Drive 或你的 NAS。"
keywords:
  - 依排程自動將 Android 資料夾同步到雲端
  - Android 資料夾同步到雲端
  - 自動同步 Android 資料夾到 OneDrive
  - 自動同步 Android 資料夾到 Google Drive
  - 同步手機資料夾到 Synology NAS
  - Android 資料夾排程同步
  - Android 資料夾每天自動備份
  - 在 Android 上使用 rclone 同步
  - Android 鬧鐘與提醒權限
  - RcloneView Mobile Sync 工作
tags:
  - RcloneView
  - android
  - mobile
  - cloud-sync
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 依排程自動將 Android 資料夾同步到雲端 — OneDrive、Google Drive 或你的 NAS

:::tip[快速解答]

- 在 RcloneView Mobile 建立一個 Sync 工作（PLUS），從 **My device** 上的資料夾到你的雲端，並將 **When to run?** 設為 **Run automatically**（PLUS），在你選的時間每天或每週執行。
- 共六個步驟。Android 必須允許三件事：「All files access」、「Alarms & reminders」，以及不是「Restricted」的電池用量設定。
- 連接雲端和手動上傳檔案是免費的。Sync 工作及其排程需要 PLUS。
- 取得應用程式：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)

:::

錄音、掃描的收據或應用程式匯出的檔案，全都堆在 Android 手機的一個資料夾裡。相簿備份會略過它們，因為它們不是照片。你希望這個資料夾每晚都進到自己的雲端，不必架設伺服器，也不必每次記得去做。

<!-- truncate -->

## 開始之前

- 一支執行 Android 7.0 或更新版本的 Android 手機，以及 RcloneView Mobile 1.2.0 或更新版本。
- 一個 OneDrive 或 Google Drive 帳戶，或一台提供 SMB、SFTP 或 WebDAV 的 NAS。
- 一份 PLUS 授權。它與 RcloneView Desktop 的授權是同一份。
- 資料夾的名稱，例如 `Recordings` 或 `Documents/Receipts`。
- 一個手機通常開機、在家且正在充電的時間。本文範例使用 22:00。

相機膠卷請改用 Media Backup（PLUS）。它專為照片和影片設計，不需要資料夾工作：[將 Android 照片備份到 OneDrive](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)。

## 設定

### 步驟 1 — 安裝應用程式並啟用 PLUS

1. 從 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 安裝 **RcloneView: Photo Backup**。這是 RcloneView Mobile 在商店中的名稱。
2. 開啟 **Settings**，進入 License Management，點選 **Register license**。輸入你的電子郵件和 16 字元的金鑰。
3. 如果 RcloneView Desktop 已經有 PLUS，請改用 **Import QR from desktop**。授權和雲端連線會一併匯入，你可以略過步驟 2。

現在 **Settings** 應顯示你的授權狀態。

### 步驟 2 — 加入雲端

1. 在 **Home** 分頁點選 **+**，開啟 **Add a cloud**。
2. 選擇資料夾要去的地方：
   - **OneDrive 或 Google Drive：** 點選卡片，為它命名，然後在應用程式內開啟的頁面登入。
   - **NAS：** 在「File Servers」下點選 SMB、SFTP 或 WebDAV，輸入位址、使用者和密碼。[WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav) 和 [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) 說明了每個欄位的意義。

現在「My clouds」下應顯示該雲端。點選一次，確認其中的資料夾能載入。

### 步驟 3 — 允許應用程式存取你的資料夾

1. 在 **Home** 點選 **My device**。
2. 當應用程式要求「All files access」時，繼續前往 Android 設定頁面，為 RcloneView 開啟它。
3. 返回並找到你的資料夾。

現在應能看到手機的共用儲存空間，包括 Documents 和 Download 等資料夾。沒有這項權限，工作無法讀取手機上的資料夾。

## 建立排程工作

### 步驟 4 — 選擇來源、目的地和操作

1. 開啟 **Sync** 分頁，點選 **+**。**New Sync job**（PLUS）畫面隨即開啟。
2. **選擇來源：** 點選 **My device** 並開啟資料夾，例如 `Recordings`。
3. **選擇目的地：** 點選你的雲端，開啟為此工作準備的資料夾，例如 `Phone/Recordings`。
4. **選擇操作：** 選 **Backup**。

兩種操作對刪除的處理不同：

| | Backup | Sync |
|---|---|---|
| 手機上新增和變更的檔案 | 複製到雲端 | 複製到雲端 |
| 你在手機上刪除的檔案 | 保留在雲端 | **從雲端刪除** |
| 適用情況 | 你想之後清理手機並保留檔案 | 雲端資料夾必須與手機完全一致 |

自動工作執行時沒有人看著，所以 **Backup** 是較穩妥的選擇。兩者都是單向的，從來源到目的地。這個應用程式沒有雙向同步。

### 步驟 5 — 設定排程

1. 在 **When to run?** 下點選 **Run automatically**（PLUS）。「Notify me」只是提醒，需要你點選才會執行。
2. 選擇 **Daily** 或 **Weekly**，並設定時間。
3. 點選 **Continue**。

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile 的 New Sync job 第 4 步（共 5 步）When to run，選項有 Manual only、Notify me 和 Run automatically；已選取 Run automatically，設為 Daily 和 22:00" class="img-phone img-center" />

4. 在 **Conditions + name** 輸入工作名稱，例如 `Recordings nightly`。
5. 保持 **Wi-Fi only** 開啟，避免使用行動數據。如果手機在那個時間充電，可開啟 **Only when charging**。
6. 查看 **Summary**：操作、來源、目的地和時間。點選 **Create job**。

<img src="/support/images/en/captures/ios/sync-new-job-conditions-ios-dark-01.png" alt="RcloneView Mobile 第 5 步（共 5 步）Conditions + name，顯示工作名稱、已開啟的 Wi-Fi only、已關閉的 Only when charging，以及顯示 Backup 和 Auto、Daily at 22:00 的摘要" class="img-phone img-center" />

現在 **Sync** 分頁應顯示該工作。螢幕截圖是在 iPhone 上以示範伺服器作為來源和目的地拍攝的；你的畫面會顯示 **My device** 和你的雲端。

### 步驟 6 — 讓 Android 準時啟動工作

以下兩項設定決定工作會自行啟動，還是毫無動靜。

1. **Alarms & reminders。** 為 RcloneView 允許此項。截至 2026 年 12 月，Android 文件指出開關位於 [Settings > Apps > Special app access > Alarms & reminders](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms)。它從 Android 12 開始引入，自 Android 14 起，大多數新安裝的應用程式預設關閉此項。沒有它，你會收到帶有 **Run** 的通知，而不是自動執行。
2. **電池用量。** 開啟該應用程式的電池設定，確認沒有設為 **Restricted**。截至 2026 年 12 月，[Android 文件](https://developer.android.com/topic/performance/background-optimization)表示此設定會「完全阻止應用程式在背景執行」。

選單名稱因手機廠商而異。如果找不到某個頁面，請在手機設定中搜尋它的名稱。

## 確認是否成功

不必等到 22:00 才知道結果。

1. 在 **Sync** 分頁開啟工作，使用 **Preview changes**。ADD、UPDATE 和 DELETE 分頁會列出將發生的變更。對於 **Backup**，DELETE 應為空白。
2. 立即執行工作。你可以離開應用程式，工作會繼續。
3. 在 **Home** 開啟目的地資料夾，查看你的檔案。
4. 隔天早上開啟 **Run history**。夜間的執行應列在 Success 下，你也應收到一則結果通知。

<img src="/support/images/en/captures/ios/sync-jobs-list-ios-dark-01.png" alt="RcloneView Mobile 的 Sync 分頁，Next auto run 為 22:00，有兩個工作：一個標示為 Backup，Auto、Daily at 22:00；另一個標示為 Sync，Manual" class="img-phone img-center" />

**Sync** 分頁頂端的「Next auto run」卡片會顯示下一個啟動的工作及其時間。

**取得 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 依照限制做好安排

- **錯過的執行不會補上。** 如果 22:00 時手機關機，工作會等到下一個排程時間。等不及的話，請手動執行。
- **每天六小時。** 截至 2026 年 12 月，[Android 15 及更新版本](https://developer.android.com/develop/background-work/services/fgs/timeout)允許這類背景傳輸在 24 小時內執行 6 小時。之後應用程式會顯示「Stopped at the system's daily limit (6 hours)」。非常大的首次複製請手動進行，必要時分幾個晚上完成。已經送達且未變更的檔案下次會略過。
- **整個資料夾都會傳輸。** 手機版沒有篩選器，所以請將工作指向只包含所需檔案的資料夾。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 出現帶有 **Run** 的通知，但什麼都沒執行 | 未允許「Alarms & reminders」 | 開啟它（步驟 6） |
| 到了設定時間毫無反應 | 電池用量為「Restricted」，或手機已關機 | 變更電池設定；手動執行一次工作 |
| 無法讀取來源資料夾 | 「All files access」已關閉 | 開啟它（步驟 3）並重新執行 |
| 「Stopped at the system's daily limit (6 hours)」 | 一天內的資料太多 | 隔天再執行，或將資料夾拆成兩個工作 |
| 不在家時 NAS 工作失敗 | NAS 位址只在家用網路中有效 | 選一個你在家的時間 |
| 雲端上出現「Re-authenticate」 | 登入已過期 | 點選它並重新登入 |

## 常見問題

**在 iPhone 上也一樣嗎？** 不一樣。在 iPhone 上，由 iOS 決定自動工作何時執行，所以沒有確切時間；如果一小時內無法執行，你會收到一則點選即可執行的通知。那裡的「My device」只是應用程式自己的資料夾。

**一個工作能把資料夾傳送到兩個雲端嗎？** 請用同一個來源建立兩個工作，每個雲端一個，並設定不同的時間。

**我的檔案會經過你們的伺服器嗎？** 不會。無論你使用它支援的 68 種雲端中的哪一種，應用程式都直接與你的雲端或 NAS 連線，也沒有 RcloneView 帳戶。

## 哪些免費、哪些需要 PLUS

- 手動或透過 RcloneView Desktop 的 QR 加入雲端：免費。
- 瀏覽 **My device** 和你的雲端，以及手動上傳：免費。
- 含 **Retry** 的 **Transfers** 分頁：免費。
- Sync 工作、**Preview changes** 和 **Run automatically**：PLUS。
- Media Backup：PLUS。

在 Android 上，以授權金鑰或從 RcloneView Desktop 掃描 QR 匯入來啟用 PLUS。在 iPhone 上則是應用程式內購買。請查看[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

現在，一個資料夾每晚都會從手機傳到雲端。照片也可以這樣做：[將 Android 照片自動備份到 Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)。如果你也使用 RcloneView Desktop，一個 QR 就能把它的所有遠端匯入手機，一份 PLUS 授權可同時用於兩個應用程式。

**取得 RcloneView Mobile**（「RcloneView: Photo Backup」）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**來源：** [Android：預設拒絕設定精確鬧鐘](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) · [Android：背景最佳化](https://developer.android.com/topic/performance/background-optimization) · [Android：前景服務逾時](https://developer.android.com/develop/background-work/services/fgs/timeout)

---

**相關指南：**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [用 RcloneView 輕鬆整合 Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [將 Android 照片自動備份到 Synology NAS（不需要 Synology Photos）](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [將手機上的照片和檔案上傳到 NAS 或 S3 儲存貯體（免費）](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Copy、Sync 與 Move：哪個會刪除檔案？（雲端備份基礎）](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
