---
slug: deliver-wedding-photos-to-client-google-drive-or-dropbox-folder-rcloneview
title: "把最終婚禮照片交付到客戶的 Google Drive 或 Dropbox 資料夾（只傳 JPEG）— RAW 檔案留在本機"
authors:
  - robin
description: "用 RcloneView 把最終婚禮照片交付到客戶的 Google Drive 或 Dropbox 資料夾：帶 RAW 篩選器的 Copy 工作只傳送 JPEG，並先以 Dry Run 檢查。"
keywords:
  - 把最終婚禮照片交付到客戶的 Google Drive 或 Dropbox 資料夾
  - 傳送婚禮照片到客戶 Google Drive
  - 交付照片到客戶 Dropbox 資料夾
  - 只複製 JPEG 檔案排除 RAW
  - 從 Synology NAS 交付婚禮照片
  - 排除 CR3 NEF ARW 檔案的同步篩選器
  - Google Drive 與我共用 上傳照片
  - 交付照片前 Dry Run
  - 攝影師客戶交付流程
  - RcloneView Copy 工作篩選器
tags:
  - RcloneView
  - photography
  - google-drive
  - dropbox
  - filters
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 把最終婚禮照片交付到客戶的 Google Drive 或 Dropbox 資料夾（只傳 JPEG）— RAW 檔案留在本機

:::tip[快速解答]

- 從修好的婚禮資料夾向客戶共用的 Google Drive 或 Dropbox 資料夾執行 **Copy** 工作，並以自訂篩選器排除 RAW 副檔名（`.CR3`、`.NEF`、`.ARW`…）和 `.xmp` 附屬檔。只有 JPEG 會被傳輸。
- 四個步驟，不需終端機。準備：客戶的共用資料夾（客戶在 Google Drive 或 Dropbox 中共用給你）、NAS 或本機編輯資料夾，以及 RcloneView 1.7 或更新版本。
- Copy 工作、第 3 步篩選器和 Dry Run 都免費。把篩選器組合儲存為可重複使用的工作也免費；依排程執行需要 Job Scheduling（PLUS）。

:::

婚禮是三週前辦的，修圖已完成，新人寄來一個名為 `Our Wedding Photos` 之類的 Google Drive 或 Dropbox 資料夾連結。你在 Synology NAS 上這場婚禮的資料夾裡，600 張匯出的 JPEG 與 2,400 個 RAW 檔案及其附屬檔放在一起。你只想把這 600 張放進客戶資料夾，而不是在瀏覽器裡一批批拖曳上傳。

<!-- truncate -->

## 開始之前

- **客戶的資料夾。** 共用在 Google Drive 或 Dropbox 中設定，而不是在 RcloneView 中：客戶把資料夾共用給你要登入的帳號，並給你編輯權限（[Google Drive 共用](https://support.google.com/drive/answer/2494822)、[Dropbox 共用](https://help.dropbox.com/share/share-with-others)）。連結到期時間以及誰能看到資料夾也在那裡設定。
- **你的編輯資料夾。** 位於 Synology NAS（透過 WebDAV、SMB 或 SFTP 連線）或本機磁碟，例如 `Weddings/2026-11-29-Kim-Lee`。
- **你的 RAW 副檔名。** 在 RcloneView 的 Explorer 中開啟資料夾，準確記下副檔名的寫法。Canon `.CR3`、Nikon `.NEF`、Sony `.ARW`、Fujifilm `.RAF`、DNG 匯出和 Lightroom `.xmp` 附屬檔是常見組合。大小寫有區別（見第 3 步）。
- Windows、macOS 或 Linux 上的 **RcloneView 1.7 或更新版本**。從 Dry Run 預覽直接執行工作是 1.7 新增的。
- **時間。** 設定約十分鐘；之後上傳所需時間取決於你的網路傳輸這些 JPEG 的速度。

## 第 1 步 — 連接 NAS 和客戶的資料夾

1. 點選 **+ New Remote**。NAS 以 **WebDAV**、SMB 或 SFTP 遠端新增；[Synology NAS 教學](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)列出了每個欄位。如果修好的照片在本機磁碟上，可略過此步。
2. **Google Drive 客戶：** 再次點選 **+ New Remote**，在 **Provider** 分頁中選擇 **Google Drive**，命名為 `client-shared`，在 **Options** 分頁中點選 **Show advanced options**，將 `shared_with_me` 設為 **true**。別人共用給你的資料夾位於「與我共用」，而不是「我的雲端硬碟」，這個選項讓它可見（[Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)、[rclone Google Drive 文件](https://rclone.org/drive/)）。
3. **Dropbox 客戶：** 先在 Dropbox 中接受客戶的邀請。你加入的共用資料夾會出現在你自己的 Dropbox 中，因此平常的 **Dropbox** 遠端就能列出它。
4. 點選 **Save**，並在開啟的瀏覽器頁面中登入。

現在你應該能在 `client-shared` 頂端或 Dropbox 資料夾中看到客戶的資料夾。

## 第 2 步 — 並排檢視兩個資料夾

1. 在左側窗格中開啟 NAS 遠端和婚禮資料夾。
2. 在右側窗格中開啟 `client-shared`（或 Dropbox）和客戶的資料夾。
3. 用 **Type** 欄區分哪些是 JPEG、哪些是 RAW，並記下匯出資料夾中 JPEG 的數量（底部顯示檔案數和總大小）。最後會用它來核對。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="Windows 上 RcloneView 的兩個 Explorer 窗格：左側是含 12 張照片的 Google Drive Photos/2025 Summer 資料夾，右側是含 6 張照片的 Home NAS Family Photos/2025 Summer 資料夾" class="img-large img-center" />

現在一側是混合的婚禮資料夾，另一側是空的（或部分填入的）客戶資料夾。

## 第 3 步 — 建立排除 RAW 檔案的 Copy 工作

1. 左側選取婚禮資料夾、右側選取客戶資料夾，點選 **Home** 分頁中的 **Copy**。
2. **Configure Storage：** 檢查來源和目的地，並只用字母、數字、`-` 和 `_` 為工作命名，例如 `Kim-Lee-delivery`。**Copy** 只向客戶資料夾新增檔案，絕不刪除既有內容，正適合客戶也在使用的資料夾。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 上 RcloneView 工作對話框的 Configure Storage 步驟（Sync 工作畫面）：Google Drive 來源、名為 MEGA 的 alias 遠端作為目的地，以及方向提示" class="img-large img-center" />

截圖顯示的是 Sync 工作的這一步；**Copy** 開啟的是同一個四步驟對話框。

3. **Advanced Settings：** 保持預設值。
4. **Filtering Settings：** 在自訂篩選器中，為每個 RAW 副檔名新增一條規則：

```
.CR3
.cr3
.NEF
.ARW
.RAF
.DNG
.xmp
```

每條規則會排除該副檔名的檔案，與指南中 `.iso` 範例排除所有 `.iso` 檔案的方式相同（[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)）。rclone 篩選模式預設區分大小寫，因此 `.CR3` 不會比對到 `.cr3`；如果資料夾裡兩種寫法都有，請都新增（[rclone 篩選](https://rclone.org/filtering/)）。把規則組合儲存為篩選器預設，下一場婚禮只需點一下。

<img src="/support/images/en/howto/rcloneview-basic/jobs-filtering-setttings-details.png" alt="RcloneView 工作的 Filtering Settings 步驟：檔案大小、檔案時間和資料夾深度欄位，預先定義的篩選器和自訂篩選規則" class="img-large img-center" />

現在你的 RAW 規則會列在自訂篩選器下。一次性交付可以略過對話框的最後一步。

## 第 4 步 — 先 Dry run，再從預覽執行

1. 點選 **Dry run**。不會上傳任何內容；RcloneView 會列出工作將要複製的內容。
2. 閱讀摘要列：檔案數應與第 2 步的 JPEG 數量一致，大小應是 JPEG 的大小，而不是整場拍攝的大小。點選 **See details** 並捲動檢視：不應出現 `.CR3` 或 `.xmp`。
3. 如果數字正確，在預覽中點選 **Run**。它會完全依剛才預覽的工作執行。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView Dry run 結果：On the MEGA: 7 MB will be transferred, 0 files deleted, 10/10 files，以及 Run 和 Cancel 按鈕" class="img-large img-center" />

現在你應該在 **Transfer** 分頁中看到複製正在執行，檔案數接近 JPEG 數量。

如果 Dry run 中出現 RAW 檔案，表示缺少規則或大小寫不對。點選 **Cancel**，修正第 3 步後再 Dry run 一次。

## 檢查是否成功

1. 在 **Transfer** 分頁中等待工作完成。
2. 在右側窗格中重新整理客戶資料夾（F5，Mac 上為 Cmd+R），把項目數和總大小與 JPEG 數量比對。按右鍵 → **Get Size** 可得到總大小。
3. 在 **Job Manager** 中開啟工作的歷程（工作旁的 **History** 圖示）。該次執行的 **Changed Items** 清單會把每個檔案顯示為 Transferred，如果有檔案未成功則顯示 Failed 列（[Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)）。

<RvCta title="傳送 JPEG，保留 RAW" subtitle="只把交付檔案從 NAS 複製到客戶共用的 Google Drive 或 Dropbox 資料夾，先以 Dry Run 檢查。" bullets={["依副檔名設定排除規則", "先 Dry Run，再從預覽執行", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

然後告訴新人照片已經上傳。他們像平常一樣在 Google Drive 或 Dropbox 中開啟資料夾，不需要 RcloneView。把 RAW 和 JPEG 的自有封存副本留在 NAS 上；客戶資料夾由客戶自行整理或刪除。

## 更進一步

如果你分批交付（先發精選預覽，之後發全部），請點選 **Save to Jobs** 而不是一次性執行，之後每次匯出更多照片時，從 **Job Manager** 重新執行 `Kim-Lee-delivery`。Copy 只傳送客戶資料夾中還沒有的檔案。如果修圖週期較長、每晚匯出幾十張，**Job Scheduling**（PLUS — 包含在 14 天免費試用中）可以每晚執行工作，**Email Notifications** 可在完成時寄信給你：使用自己的 SMTP 伺服器免費，或透過 RcloneView Email Relay（PLUS）無需設定郵件。要在新電腦上重複使用交付工作，**Job Import & Export**（PLUS，7 天試用）可以把它作為檔案移轉。

## 發生問題時

| 症狀 | 原因 | 解決 |
|---|---|---|
| `client-shared` 中看不到客戶資料夾 | 未設定 `shared_with_me`，或登入的 Google 帳號與客戶共用的帳號不同 | 編輯遠端，將 `shared_with_me` 設為 **true**，用正確帳號重新登入 |
| Dry run 列出了 `.CR3` 或 `.xmp` 檔案 | 缺少規則或大小寫不對 | 新增 Explorer 中顯示的準確寫法，然後再 Dry run（[篩選器未排除檔案](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)） |
| Transfer 分頁中檔案因權限錯誤失敗 | 客戶只給了你檢視權限 | 請客戶在 Google Drive 或 Dropbox 中把你的權限改為編輯 |
| Dropbox 中看不到客戶資料夾 | 尚未接受邀請 | 在 Dropbox 中接受後重新整理遠端 |
| "Google Drive daily upload limit reached" | Google 對每個帳號每天約 750 GB 的上傳量後停止上傳 | 稍後再次執行工作；已複製的檔案會被略過（[詳情](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)） |

## 常見問題

**工作會刪除客戶資料夾中的內容嗎？** 不會。Copy 工作只新增和更新檔案。單向 Sync 會刪除客戶新增的檔案，所以本文使用 Copy。

**需要先把修好的照片下載到電腦上嗎？** 不需要。工作從 NAS 讀取並一次寫入雲端資料夾。

## 哪些免費，哪些需要 PLUS

- 遠端、雙窗格 Explorer 和手動執行的 Copy 工作：免費
- 第 3 步篩選器和篩選器預設：免費
- Dry Run 和從預覽執行、含 Changed Items 的 Job History：免費
- Job Scheduling 和 Job Import & Export：PLUS
- Email Notifications：使用自己的 SMTP 免費；RcloneView Email Relay 為 PLUS

PLUS 功能包含在 14 天免費試用中（Job Import & Export 另有自己的 7 天試用）。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

現在就儲存篩選器預設和交付工作，下一場婚禮只需更換來源和目的地。[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 指南介紹了儲存和編輯工作。客戶會把當天的手機照片傳給你嗎？RcloneView Mobile 可免費瀏覽並在 68 個雲端之間傳輸，PLUS 還增加串流、同步、照片備份和釋放空間：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — 請參閱[手機上的 RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [在 Google Drive 中共用檔案](https://support.google.com/drive/answer/2494822) · [Dropbox：共用檔案和資料夾](https://help.dropbox.com/share/share-with-others) · [rclone 篩選（區分大小寫）](https://rclone.org/filtering/) · [rclone Google Drive 後端（`shared_with_me`）](https://rclone.org/drive/)

---

**相關指南：**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [使用 RcloneView 輕鬆整合 Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [把上一季的婚禮照片從 NAS 移到冷儲存](https://rcloneview.com/support/blog/cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview)
- [居家 3-2-1 備份：一台 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [修正同步篩選器未排除檔案的問題](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)

<CloudSupportGrid />
