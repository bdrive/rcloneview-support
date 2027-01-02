---
slug: archive-finished-video-projects-free-up-editing-drive-rcloneview
title: "剪輯硬碟滿了？把已完成的影片專案封存到雲端，並確認沒有遺漏"
authors:
  - jay
description: "使用 RcloneView 把已完成的影片專案封存到 Backblaze B2 或 Google Drive，比較兩側，然後清理剪輯硬碟，不遺失任何片段。"
keywords:
  - 剪輯硬碟滿了？把已完成的影片專案封存到雲端，並確認沒有遺漏
  - 影片專案封存到雲端
  - 剪輯硬碟已滿
  - 專案完成後原始素材怎麼處理
  - 封存已完成的 Premiere Pro 專案
  - Backblaze B2 影片封存
  - Google Drive 原始素材封存
  - 刪除素材前驗證備份
  - 比較本機資料夾與雲端
  - 釋放剪輯 SSD 空間
tags:
  - RcloneView
  - video-production
  - archive
  - backblaze-b2
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 剪輯硬碟滿了？把已完成的影片專案封存到雲端，並確認沒有遺漏

:::tip[快速解答]

- 把已完成的專案資料夾複製到 Backblaze B2 或 Google Drive，執行 Folder Compare，直到沒有僅左側存在或不同的檔案，測試一個片段，最後再刪除本機資料夾。
- 共六個步驟，不需要終端機。請準備好專案資料夾，以及雲端登入資訊或 B2 金鑰。
- Copy、Dry Run 和 Folder Compare 免費。依設定時間在夜間上傳屬於 Job Scheduling (PLUS)。

:::

影片已經發布，客戶也已確認，可是 400 GB 的 4K 素材還留在下次剪輯要用的 SSD 上。您不想丟掉它，因為偏偏是刪掉的那個片段，會有人在三月來要。您也不想等到那時才發現，資料夾有一半根本沒有上傳。

<!-- truncate -->

## 開始之前

- 剪輯電腦上安裝 **RcloneView 1.7 或更新版本**（Windows、macOS 或具備桌面環境的 Linux）。
- **一個已完成的專案。** 不應再有任何內容正在算圖或儲存到該資料夾。
- **以下任一雲端有足夠空間**（第三方資訊截至 2027 年 1 月）：

| | Backblaze B2 | Google Drive |
|---|---|---|
| 需要準備 | 一個儲存貯體、一個 Application Key ID 和一個 Application Key（[Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)） | 一個剩餘空間充足的 Google 帳戶 |
| 需要了解 | 儲存貯體和金鑰由您自行管理 | 每位使用者 24 小時內可上傳 750 GB，單一檔案最大 5 TB（[Google](https://support.google.com/a/answer/172541)） |
| 適合情境 | 很少開啟的長期封存 | 與客戶或共同剪輯者分享的專案 |

因此，無論網路速度如何，3 TB 的積壓素材都會用掉 Google Drive 四天的每日上傳額度。

## 步驟 1 — 把整個專案放進一個資料夾

比較可以證明資料夾已經送達，卻無法告訴您，配樂其實一直放在 **Downloads** 裡。

1. 在剪輯軟體中開啟專案，尋找存放在專案資料夾之外的媒體：音樂、標誌、旁白、圖庫片段、LUT。把這些檔案複製進來並重新連結。
2. 刪除剪輯軟體能重新產生的內容，例如代理檔、算圖預覽和快取檔案。保留攝影機原始檔、專案檔和最終輸出檔。
3. 關閉剪輯軟體，替資料夾取一個日後搜尋得到的名稱：

```text
E:\Projects\2026-11_lisbon-travel-vlog\
  01_footage\
  02_audio\
  03_graphics\
  04_project-files\
  05_final-export\
```

現在您應該有一個開啟時不缺媒體的資料夾。上傳前的清理會影響步驟 4：留在資料夾裡的所有內容，雲端也必須都有。

## 步驟 2 — 連接雲端

1. 在 **Remote** 分頁中點選 **New Remote**。
2. **Backblaze B2：** 選擇 **Backblaze B2**，輸入 **Remote name**，例如 `ProjectArchive`，把 Key ID 填入 **account**，把 Application Key 填入 **key**，然後點選 **Add Remote**。表單畫面請見 [Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。
3. **Google Drive：** 選擇 **Google Drive**，在瀏覽器開啟後登入。如果表單提示 rclone 的共用 client ID，請在上傳數 TB 資料之前[建立您自己的 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

現在您應該能在 Explorer 窗格中開啟該遠端。

## 步驟 3 — 先預覽，再複製專案

請使用 **Copy**，不要用 **Sync**，也不要用移動。Sync 會一併反映刪除動作，所以日後清空本機資料夾再同步，封存內容也會被清空。

1. 在左側窗格開啟專案資料夾。在右側窗格開啟目的位置，例如 `ProjectArchive:my-videos/2026-11_lisbon-travel-vlog`。如果還不存在，請使用右鍵選單中的 **New Folder**。
2. 在 **Home** 分頁中點選 **Copy**。在 **Configure Storage** 中，確認 **Source** 是剪輯硬碟，**Destination** 是雲端資料夾。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView 的 Sync 視窗停在 Configure Storage，顯示 Source、Destination、Add Destination，以及同步可能刪除目的資料夾現有資料的橘色警告" class="img-large img-center" />

*這是兩個雲端之間的 **Sync** 視窗。如果封存時看到這則橘色警告，請關閉視窗，改為點選 **Copy**。*

3. 點選 **Next** 進入 **Advanced Settings**，然後點選 **Dry run**。
4. 查看結果。傳輸大小應接近專案資料夾的大小，要刪除的檔案數應為 0。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView 中的 Dry run 結果，顯示將傳輸的資料量、將刪除 0 個檔案和 0 個目錄、檔案數量、See details 連結以及 Cancel 和 Run 按鈕" class="img-large img-center" />

5. 點選 **Run**。

現在您應該能在 **Transfer** 分頁中看到這些片段。如果上傳中斷，再執行一次相同的複製即可：已完成的檔案會被略過。

## 步驟 4 — 比較兩個資料夾

「Completed」只說明工作結束了。Folder Compare 則逐一檔案顯示兩側內容。

1. 讓本機專案資料夾保持在左側、雲端資料夾保持在右側，在 **Home** 分頁中點選 **Compare**。
2. 查看 **Comparison Completed** 摘要。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView 的 Comparison Completed 視窗，顯示 Left Only 10 files、Right Only 0 files、Different Files 0 files、Identical Files 27 files" class="img-large img-center" />

**Left Only** 和 **Different Files** 都必須為 0。上面的範例沒有通過：有十個檔案只存在於左側，別處都沒有。

3. 要找出缺少的檔案，請點選 **Display** 旁邊的 **Show left-only files** 圖示。選取它們，然後點選 **Copy →** 按鈕。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView 的 Compare 視窗，右側沒有對應檔案的音樂和照片旁顯示綠色箭頭，頂端有 Use hashes for comparison 核取方塊" class="img-large img-center" />

4. 點選 **Reload**，再看一次數字。

依預設，Folder Compare 檢查的是名稱和**大小**，而不是內容。對於無法重拍的素材，請同時勾選 **Use hashes for comparison**。這樣電腦需要讀取每個本機檔案，可以在午休時讓它執行。這裡的兩個雲端都適用，因為 rclone 在 B2 上支援 SHA1，在 Google Drive 上支援 MD5（[rclone overview](https://rclone.org/overview/)）。

現在您應該看到 0 個僅左側存在的檔案和 0 個不同的檔案。其他圖示的說明請見 [Compare 指南](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

## 步驟 5 — 取回一個片段

1. 在專案之外建立一個資料夾，例如 `E:\RestoreTest`，並在左側窗格中開啟。
2. 從雲端窗格把一個較大的攝影機檔案和專案檔拖曳進去。在不同遠端之間拖曳是複製，所以封存內容保持完整。
3. 播放該片段，然後確認專案檔可以開啟。

現在，在真正需要之前，您已經知道該如何還原了。

## 步驟 6 — 清理剪輯硬碟

只有當步驟 4 的結果是 0 個僅左側存在的檔案和 0 個不同的檔案時，才繼續操作。

1. 在本機窗格中以滑鼠右鍵點選專案資料夾。再看一次路徑：它必須是剪輯硬碟，而不是雲端。
2. 點選 **Delete** 並確認。

現在您應該看到路徑列中的可用空間增加了。如果改用檔案總管或 Finder 刪除，請清空資源回收筒或垃圾桶才能收回空間。

<RvCta title="封存專案，並證明它已送達" subtitle="RcloneView 把已完成的專案複製到 Backblaze B2 或 Google Drive，並在您刪除原始檔之前列出所有缺少的檔案。" bullets={["Dry Run 先顯示複製內容", "依大小或雜湊比較的 Folder Compare，免費", "使用 Job Scheduling (PLUS) 在夜間上傳"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 確認已成功

- 雲端資料夾能在 RcloneView 中開啟，並顯示與步驟 1 相同的子資料夾。
- 複製工作在 **Transfer** 分頁中標示為 **Success**，且該處的 **Failed/Canceled** 篩選中沒有它的任何項目。
- 剪輯硬碟的空間已經恢復，測試片段可以播放。

在試算表或文字檔中加一行，記下專案名稱、日期、客戶和雲端路徑。兩年後，查這份清單會比翻找資料夾更快。

## 更進一步

- **在夜間上傳積壓素材。** 在 Copy 視窗中使用 **Save to Jobs**，然後用 Job Scheduling (PLUS — 包含在 14 天免費試用中) 設定時間。對於要存入 Google Drive 的數 TB 封存，每天的執行會從上次因限額停下的地方繼續。屆時 RcloneView 必須正在執行；請參閱[排程指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **把代理檔留在硬碟上，但不列入比較。** Folder Compare with Filter (PLUS) 會依規則略過資料夾。加入 `Proxies/` 後，它們就不再計為僅左側存在。

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 複製後 **Left Only** 不為 0 | 部分檔案失敗，或是之後才加入的 | 在 Compare 視窗中複製它們，然後點選 **Reload** |
| **Different Files** 不為 0 | 上傳後又儲存或輸出了專案 | 關閉剪輯軟體，重新執行複製，再次比較 |
| **Google Drive daily upload limit reached** | 一天內超過了約 750 GB | 隔天重新執行複製。[限額的運作方式](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |
| `can't copy - source file is being updated` | 算圖或輸出仍在寫入該檔案（[rclone 文件](https://rclone.org/local/)） | 等它完成後，重新執行複製 |
| B2 傳回 401 錯誤 | 輸入了帳戶 ID，而不是 Application Key ID（[rclone 文件](https://rclone.org/b2/)） | 編輯該遠端，把 Key ID 填入 **account** |

## FAQ

**可以直接從雲端重新開啟專案嗎？** 請先規劃把它複製回本機硬碟。透過網際網路剪輯大型素材取決於您的網路連線，本流程並不依賴這種方式。

**是不是應該直接刪除舊素材？** 依誰可能會來要進行分類。客戶作品和可重複使用的 B-roll 進封存。沒有人會再開啟的專案中的 NG 鏡頭，可以在上傳前刪掉。

**一份雲端副本夠嗎？** 刪除本機資料夾後，它就是您唯一的副本。對於無法重做的作品，請在 **Configure Storage** 中點選 **Add Destination**，在同一次執行中再傳送到第二個雲端或外接硬碟。刪除之前，請逐一比較每個目的位置。

## 哪些免費，哪些需要 PLUS

- Backblaze B2 和 Google Drive 遠端：免費。
- Copy、多個目的位置和 Dry Run：免費。
- 依大小或雜湊進行 Folder Compare：免費。
- Job Scheduling：PLUS。
- Folder Compare with Filter：PLUS。

PLUS 功能包含在 14 天免費試用中。請查看[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

今天先封存最大的已完成專案，再保護正在剪輯的專案：[每晚備份新素材](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)。

要在手機上查找已封存的片段，請使用 RcloneView Mobile：免費版可瀏覽 68 個雲端並進行傳輸；PLUS 增加串流播放、同步、照片備份和釋放空間。了解[這款應用程式的功能](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)，或從 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) 取得。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [Google：儲存空間和上傳限制](https://support.google.com/a/answer/172541) · [Backblaze：應用程式金鑰](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [rclone：雲端儲存系統概覽](https://rclone.org/overview/) · [rclone：Backblaze B2](https://rclone.org/b2/)

---

**相關指南：**

- [比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [即時同步遠端儲存空間](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [每晚備份 YouTube 頻道的原始素材](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [把原始素材傳送到影片剪輯師的 Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [詳解 Google Drive 每日 750 GB 上傳限額](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
