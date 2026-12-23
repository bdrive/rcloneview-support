---
slug: copy-vs-sync-vs-move-cloud-files-explained-rcloneview
title: "Copy vs Sync vs Move:哪一個會刪除檔案?(雲端備份基礎)"
authors:
  - morgan
description: "Copy vs Sync vs Move:Copy 不刪除任何檔案,Sync 在目的地刪除,Move 在來源刪除。先在 RcloneView 中用 Dry run 預覽。"
keywords:
  - "Copy vs Sync vs Move:哪一個會刪除檔案?(雲端備份基礎)"
  - "雲端備份 copy 與 sync 的差別"
  - "同步會刪除檔案嗎"
  - "rclone copy vs sync"
  - "同步刪除了我的檔案"
  - "雲端備份基礎"
  - "Google Drive 備份到 OneDrive"
  - "rclone move vs copy"
  - "dry run 雲端同步"
  - "RcloneView copy 工作"
tags:
  - RcloneView
  - sync
  - copy
  - backup
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copy vs Sync vs Move:哪一個會刪除檔案?(雲端備份基礎)

:::tip[快速解答]

- **Copy** 不刪除任何檔案。**Sync** 會刪除目的地中來源沒有的檔案。**Move** 在檔案送達後從來源刪除它們。
- 做備份請用 **Copy**。下面用 Google Drive 和 OneDrive 分五個步驟示範,不需要終端機,並在任何事情發生之前顯示 Sync 會刪除什麼。
- Copy、單向 Sync 和 Dry run 是 Free。為每個被變更或刪除的檔案保留舊版本的功能是 Keep old versions(PLUS)。

:::

你想在 OneDrive 中再存一份 Google Drive 相片,卻看到三個聽起來都像「把我的檔案放到那邊」的操作。選錯了,一邊的清理就可能清空另一邊的備份。本文說明哪個操作會刪除什麼,然後讓你在一個小資料夾上逐一嘗試。

<!-- truncate -->

## 哪一個會刪除檔案?

| | Copy | Sync(單向) | Move |
|---|---|---|---|
| 來源的新檔案 | 新增到目的地 | 新增到目的地 | 新增到目的地 |
| 來源已變更的檔案 | 在目的地被覆寫 | 在目的地被覆寫 | 在目的地被覆寫 |
| 目的地有而來源沒有的檔案 | 保留 | **被刪除** | 保留 |
| 操作之後來源的檔案 | 保留 | 保留 | **被刪除** |
| 適用於 | 備份 | 完全一致的鏡像 | 徹底搬走檔案 |

RcloneView 內部的引擎 rclone 是這樣定義的:[copy](https://rclone.org/commands/rclone_copy/)「不會從目的地刪除檔案」,[sync](https://rclone.org/commands/rclone_sync/) 使目的地與來源一致,「必要時包括刪除檔案」,[move](https://rclone.org/commands/rclone_move/) 在傳輸後移除原始檔案。

一個月後,差別是這樣的。你把 `Photos/2025 Summer` 從 Google Drive 備份到 OneDrive,之後不小心從 Google Drive 刪除了 40 張相片:

- 再次執行 **Copy**:這 40 張相片仍在 OneDrive 中。
- 再次執行 **Sync**:這 40 張相片也會從 OneDrive 中刪除。

Copy 有一個缺口:它仍然會覆寫。如果 Google Drive 中的某張相片損壞或被改壞,下一次 Copy 就會取代 OneDrive 中完好的版本。「更進一步」一節會處理這個問題。

## 開始之前

- Windows、macOS 或 Linux 上的 RcloneView 1.7 或更新版本。
- 已新增為遠端的 Google Drive 和 OneDrive。兩者都透過瀏覽器登入:[自動登入(OneDrive、Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。
- Google Drive 中的一個小測試資料夾,例如裝有十幾張相片的 `Photos/2025 Summer`。
- OneDrive 中一個同名的空資料夾,例如 `Backup/2025 Summer`。rclone 傳輸的是來源資料夾的內容,而不是資料夾本身,所以請為每個備份準備單獨的資料夾。

## 步驟 1 — 並排開啟兩個資料夾

1. 在左側檔案總管窗格中按一下 **+** 分頁,開啟 Google Drive 並前往 `Photos/2025 Summer`。
2. 在右側窗格中開啟 OneDrive 並前往 `Backup/2025 Summer`。

現在左側應顯示你的相片,右側是一個空資料夾。左側分頁會成為來源,右側分頁會成為目的地,所以繼續之前請核對左右。

## 步驟 2 — 用 Copy 備份

1. 在 **Home** 分頁上按一下 **Copy**。
2. 在 **Configure Storage** 中,確認 **Source** 是 Google Drive,**Destination** 是 OneDrive。
3. 按一下 **Next**,然後按一下 **Dry run**。此時還沒有傳輸任何內容。
4. 閱讀摘要。對於 Copy,將被刪除的檔案數應為 0。
5. 按一下 **Run**。它執行的正是你預覽過的工作。

現在你應該能在視窗底部的 **Transfer** 分頁中看到該工作,完成後右側窗格中會出現相片。

## 步驟 3 — 設定 Sync,但先不要執行

要看出差別,先給 Sync 一個可刪除的檔案。

1. 在 OneDrive 的 `Backup/2025 Summer` 中隨便新增一個多餘的檔案,例如 `only-in-backup.jpg`。
2. 在 **Home** 分頁上按一下 **Sync**。再次核對 **Source** 和 **Destination**。
3. 讓 **Sync direction** 保持為 **Modifying destination only**。這就是單向同步。
4. 閱讀橘色提示:"Performing a sync operation may delete existing data in the destination folder."(執行同步操作可能會刪除目的地資料夾中的現有資料。)

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Configure Storage 步驟的 Sync 對話方塊:Source 為 Google Drive,Destination 為 MEGA,已選取 Modifying destination only,橘色提示說明同步可能刪除目的地資料夾中的現有資料" class="img-large img-center" />

現在對話方塊中應顯示你的兩個資料夾。螢幕截圖中的目的地是 MEGA,你的會顯示 OneDrive。指南 **即時同步遠端儲存** 介紹了[該對話方塊中的每個欄位](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)。

## 步驟 4 — 閱讀 Dry run 中的刪除行

1. 按一下 **Next**,然後按一下 **Dry run**。
2. 找到以「will be deleted」結尾的那一行。
3. 按一下 **See details**,依名稱列出檔案。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run 結果顯示 7 MB will be transferred、0 files, 0 dirs will be deleted 和 10/10 files will be transferred,以及 See details、Cancel 和 Run" class="img-large img-center" />

螢幕截圖中的執行沒有可刪除的內容,所以顯示「0 files, 0 dirs will be deleted」。你的結果中現在應顯示 1 個檔案:`only-in-backup.jpg`。這就是 Copy 與 Sync 的全部差別。

4. 要保留該檔案,按一下 **Cancel**。只有當你希望 OneDrive 成為完全一致的鏡像,並且清單中的每個檔案都可以消失時,才按一下 **Run**。

## 步驟 5 — 謹慎地移動檔案

Move 用於搬遷檔案,而不是備份:操作之後只剩新位置的一份。

- **直接移動:** 在檔案上按右鍵並選擇 **Cut**,然後在另一個窗格中按右鍵並選擇 **Paste**。
- **中間加一次核對:** 依步驟 2 執行 **Copy**,用 **Home** 分頁上的 **Compare** 比較兩個資料夾,確認沒有缺漏後再自己刪除原始檔案。

現在檔案應出現在目的地,而來源不再有。對於無法取代的檔案,請走第二種方式。

拖放有自己的規則。在兩個不同的遠端之間,拖放是**複製**。在同一個遠端內,拖放是**移動**。

## 確認是否成功

1. 開啟 **Transfer** 分頁。Copy 應顯示 **Success** 和 100%,每個檔案各占一列。
2. 比較兩個窗格底部的統計。Copy 之後檔案數和總大小應當一致;步驟 3 的測試檔案會讓 OneDrive 一側多出一個。
3. 如果以後想回顧,用 **Save to Jobs** 儲存工作,從 **Job Manager** 執行它,並在那裡開啟 **History**。**Job Type** 欄位會告訴你某次執行是 Copy 還是 Sync。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="左側為 Google Drive 資料夾,右側為 Home NAS 資料夾,各有 12 個檔案、13.7 MB,Transfer 分頁中的 Copy 工作標示為 Success、100%" class="img-large img-center" />

螢幕截圖顯示的是一次已完成的到 NAS 的 Copy。到 OneDrive 的 Copy 會以同樣的方式列出。

<RvCta title="在刪除發生之前先看到它" subtitle="在 RcloneView 中預覽兩個雲端之間的 Copy 或 Sync,檢視將被刪除的檔案清單,然後執行的正是那個工作。" bullets={["Dry run 列出複製和刪除", "Run 啟動你預覽過的工作", "在 Windows、macOS 和 Linux 上免費"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

**Keep old versions**(PLUS — 包含在 14 天免費試用中)補上了覆寫這個缺口。執行時原本會被覆寫或刪除的檔案,會改為移到一個帶時間戳記的資料夾中。

1. 再次開啟 **Copy** 或 **Sync**,前往 **Advanced Settings**。
2. 開啟 **Keep old versions**。
3. 檢查 **Backup folder**。它不能與目的地資料夾重疊。
4. 選用:開啟 **Auto-clean old versions** 並設定 **Versions to keep**,例如 `10`。

<img src="/support/images/en/captures/windows/backup-versioning-win-dark-01.png" alt="Sync 對話方塊的 Advanced Settings:Keep old versions 已開啟,Backup folder 位於 Home NAS,Auto-clean old versions 已開啟,Versions to keep 設為 10" class="img-large img-center" />

現在資料夾欄位下方應顯示一個帶日期和時間的範例路徑。下一次產生變更的執行之後,被取代的檔案就在該資料夾中。

當備份符合你的預期後,Job Scheduling(PLUS)可以每天或每週執行儲存的工作,這樣就不再依賴你的記憶。

## 出錯時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| 「我的 Copy 工作刪除了檔案」 | 那個工作很可能是 Sync。在 [rclone 論壇的一個討論串](https://forum.rclone.org/t/rclone-copy-deleting-data-in-destination/35702)中,rclone 的開發者指出,使用者當作「copy」貼出的記錄其實來自 sync | 在工作的 **History** 中查看 **Job Type**,然後用 **Copy** 重新建立 |
| Dry run 想刪除的檔案遠超預期 | 來源深了一層,或者目的地還存放著其他資料夾 | 按一下 **Cancel**,為該來源指定單獨的目的地資料夾 |
| Sync 沒有清理舊檔案:`not deleting files as there were IO errors` | 只要執行期間出現任何錯誤,rclone 就會[略過刪除](https://rclone.org/commands/rclone_sync/)。一位[論壇使用者](https://forum.rclone.org/t/sync-not-removing-deleted-files/30865)回報了這個錯誤,看起來只有一個檔案無法讀取 | 在 **Log** 分頁中找到失敗的檔案,修復或排除它,然後再次執行 Sync |
| 備份中仍保留著你很久以前刪除的檔案 | 這正是 Copy 的設計行為 | 在目的地手動刪除,或在 Dry run 之後使用 Sync |

## FAQ

**Sync 刪除的檔案還能找回來嗎?** 如果動作夠快,通常可以。rclone 預設會把刪除的檔案送到 [Google Drive](https://rclone.org/drive/#deleting-files) 和 [OneDrive](https://rclone.org/onedrive/#deleting-files) 的垃圾桶。截至 2026 年 12 月,[Google Drive](https://support.google.com/drive/answer/2375102) 會在 30 天後清空垃圾桶,個人版 [OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) 會將已刪除的檔案保留 30 天。其他儲存可能根本沒有垃圾桶,所以請把 Sync 的刪除視為無法復原。

**Bidirection 有什麼作用?** 它合併兩側的變更,包括刪除。雙向同步處於 Beta 階段,所以不要把它用在你僅有的一份備份上。

**Sync 有適合備份的時候嗎?** 如果需要與來源完全一致的鏡像,那麼有。請搭配 Keep old versions 使用,或另外保留一份 Copy。

## 哪些免費,哪些需要 PLUS

- Copy、單向 Sync 以及雲端之間的 Cut/Paste:Free。
- Dry run,以及從預覽中 Run:Free。
- Compare 和 Job History:Free。
- Keep old versions:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

測試資料夾已經備份好了,接下來對重要的資料夾重複步驟 2,並把每一個都儲存為工作:[建立同步工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)介紹了做法。如果手機上的相片也需要備份,RcloneView Mobile([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753))可以用 Media Backup(PLUS)把它們[備份到你自己的雲端](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone sync](https://rclone.org/commands/rclone_sync/) · [rclone move](https://rclone.org/commands/rclone_move/) · [Google Drive 說明:刪除 Google Drive 中的檔案](https://support.google.com/drive/answer/2375102)

---

**相關指南:**

- [即時同步遠端儲存](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [執行與管理工作](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [在家實現 3-2-1 備份:一台 NAS 加一個雲端,從桌面完成設定](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Google 儲存空間已滿?把 Drive 檔案移到另一個雲端 — 先複製、再核對、最後刪除](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)

<CloudSupportGrid />
