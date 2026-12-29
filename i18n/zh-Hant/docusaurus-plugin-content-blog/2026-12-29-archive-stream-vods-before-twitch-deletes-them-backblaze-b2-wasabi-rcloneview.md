---
slug: archive-stream-vods-before-twitch-deletes-them-backblaze-b2-wasabi-rcloneview
title: "Twitch 刪除 VOD 後仍保留你的直播:把本機錄影封存到 Backblaze B2 或 Wasabi"
authors:
  - steve
description: "Twitch 會在一定時間後刪除 VOD。用 RcloneView 把本機直播錄影封存到 Backblaze B2 或 Wasabi,核對無誤後再清理遊戲硬碟。"
keywords:
  - "Twitch 刪除 VOD 後仍保留你的直播:把本機錄影封存到 Backblaze B2 或 Wasabi"
  - "封存 Twitch VOD"
  - "Twitch VOD 保留多久"
  - "直播錄影備份到雲端"
  - "直播錄影儲存到 Backblaze B2"
  - "直播錄影 Wasabi"
  - "Cloudflare R2 影片封存"
  - "清理遊戲硬碟中的錄影"
  - "上傳大型 MKV 檔案到 B2"
  - "刪除前核對雲端備份"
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

# Twitch 刪除 VOD 後仍保留你的直播:把本機錄影封存到 Backblaze B2 或 Wasabi

:::tip[快速解答]

- 直播時在本機錄影,用複製作業把錄影資料夾複製到 Backblaze B2 或 Wasabi 儲存貯體,用 Folder Compare 確認,之後再刪除本機檔案。
- 共五個步驟,不需終端機。請準備好儲存貯體金鑰和錄影資料夾。RcloneView 上傳的是已在你磁碟上的檔案,不會從 Twitch 下載。
- 複製作業、Upload concurrency、Dry Run 和 Folder Compare 免費。在設定時間上傳屬於 Job Scheduling (PLUS)。

:::

你每週直播四晚,每一場都會在存放遊戲的同一顆硬碟上再留下一個巨大的錄影。硬碟已滿,上個月的 VOD 正從頻道裡消失,而你希望等到終於要剪那支精華影片時,手邊還有原始檔案。

<!-- truncate -->

## Twitch 會保留 VOD 多久

開啟 **Store past broadcasts** 後,Twitch 會在有限的時間內儲存每場直播。[Streamlabs 的指南](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams)列出了以下期限(截至 2026 年 12 月):

| 帳號 | VOD 保留時間 |
|---|---|
| 一般使用者 | 7 天 |
| Affiliate | 14 天 |
| Partner、Turbo 或 Prime | 60 天 |

到期後 VOD 會被刪除,同一份指南說它將永久消失,並建議在直播時進行本機錄影。規則可能改變,請在 [Twitch 的說明頁面](https://help.twitch.tv/s/article/video-on-demand)查看適用於你帳號的規定。

## 開始之前

- **你的錄影資料夾**,例如 `D:\Recordings`。在 Streamlabs Desktop 中,位置在 Settings → Output → Recording。用 Twitch 自家工具儲存的 VOD 也可以放進同一個資料夾。
- **一個私人儲存貯體及其金鑰**,來自以下任一供應商:

| 供應商 | 你需要什麼 | 在哪裡取得 |
|---|---|---|
| Backblaze B2 | Application Key ID、Application Key | [Backblaze 應用程式金鑰](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) |
| Wasabi | 存取金鑰、私密金鑰、儲存貯體所在區域的端點 | [Wasabi 存取金鑰](https://docs.wasabi.com/docs/creating-a-new-access-key)、[區域端點](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) |
| Cloudflare R2 | 存取金鑰、私密金鑰、帳號端點 | [R2 憑證指南](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) |

- **RcloneView 1.7 或更新版本**,安裝在直播電腦上:Windows、macOS 或有桌面環境的 Linux。
- **留給首次上傳的時間。** 累積的錄影可能需要很多個小時,請安排在休息日。

## 步驟 1 — 連接儲存貯體

1. 在 **Remote** 分頁中點擊 **New Remote**,搜尋你的供應商。
2. 輸入 **Remote name**,例如 `StreamArchive`。
3. 填寫金鑰:
   - **Backblaze B2:** Key ID 填入 **account**,Application Key 填入 **key**。不要使用帳號 ID:rclone 的文件說明,那樣 B2 會傳回 401 錯誤([rclone B2](https://rclone.org/b2/))。
   - **Wasabi 或 Cloudflare R2:** 填寫存取金鑰、私密金鑰和端點。
4. 點擊 **Add Remote**。

現在,在 Explorer 窗格中開啟該遠端時,你應該會看到儲存貯體顯示為一個資料夾。[Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) 和 [S3 相容](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)指南展示了這些表單。

## 步驟 2 — 上傳前先命名並整理錄影

請在首次上傳之前完成。複製作業依路徑和名稱辨識檔案:之後再替錄影改名,整個檔案會以新名稱重新上傳,舊檔案則留在儲存貯體裡。

1. 每個月建立一個資料夾,把錄影移進去。
2. 替每個檔案取一個一年後仍能搜尋到的名稱:

```text
Recordings/
  2026-12/
    2026-12-20_elden-ring_part-04.mkv
    2026-12-22_just-chatting_christmas-qna.mkv
```

現在你應該有了一套放在儲存貯體裡也樂於瀏覽的資料夾結構,因為複製會原樣保留它。

## 步驟 3 — 建立複製作業

選擇 **Copy**,而不是 **Sync**。你接下來要刪除本機錄影,而 Sync 會為了保持一致把儲存貯體裡的也刪掉。

1. 在一個窗格中開啟 `D:\Recordings`,在另一個窗格中開啟儲存貯體,例如 `StreamArchive:my-streams/recordings`。
2. 在 **Home** 分頁中點擊 **Copy**。在 **Configure Storage** 中,確認 **Source** 是本機資料夾,**Destination** 是儲存貯體。
3. 點擊 **Next** 開啟 **Advanced Settings**,找到 **Upload concurrency (backend)**。它設定一個檔案同時上傳多少個分塊,僅對此作業生效。請參考下表。
4. 點擊 **Save to Jobs**,替作業命名,例如 `stream-archive`。

現在你應該會在 **Job Manager** 中看到 `stream-archive`。其他欄位請見[建立同步作業](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)。

這些分塊會在記憶體中等待,這對同時執行遊戲的電腦很重要。用量為 **Number of file transfers** × 上傳並行數 × 分塊大小。依 rclone 的預設值(截至 2026 年 12 月):

| 後端 | 預設值 | 大型檔案最多使用的記憶體 |
|---|---|---|
| Backblaze B2([文件](https://rclone.org/b2/)) | 4 個傳輸 × 4 個分塊 × 96 MiB | 約 1.5 GiB |
| Wasabi、R2([S3 文件](https://rclone.org/s3/)) | 4 個傳輸 × 4 個分塊 × 5 MiB | 約 80 MiB,超大檔案會更多 |

如果電腦卡頓,把 **Number of file transfers** 設為 `1` 或 `2`。如果記憶體有餘且上傳頻寬沒有用滿,可把 **Upload concurrency (backend)** 提高到 `8`,看看是否有幫助。

## 步驟 4 — 先預覽,再上傳

1. 先停止錄影軟體。rclone 會拒絕在讀取過程中發生變化的檔案。
2. 在 **Job Manager** 中選擇 `stream-archive`,點擊 **Dry run**。預覽會顯示要傳輸的資料量和檔案數。刪除數應為 0。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView 的 Dry run 結果,顯示將傳輸 7 MB,將刪除 0 個檔案和 0 個目錄,共 10 個檔案中的 10 個,附有 See details 連結以及 Cancel 和 Run 按鈕" class="img-large img-center" />

3. 點擊 **Run**。

現在你應該會在 **Transfer** 分頁中看到每個錄影及其進度。截圖顯示的是兩個雲端之間的一次小型 Sync;你的總量會大得多。如果上傳中斷,再次執行作業即可:已完整到達的檔案會被略過。

## 步驟 5 — 先比較,再清理遊戲硬碟

作業完成是個好跡象。但在刪除原始檔案之前,你要看的是比較結果。

1. 在左側開啟 `D:\Recordings\2026-12`,在右側開啟儲存貯體中的同一資料夾。
2. 在 **Home** 分頁中點擊 **Compare**。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView 的 Compare 視窗,兩個資料夾並排顯示,綠色箭頭標記僅存在於左側的檔案,等號標記相符的檔案,清單上方有 Copy 和刪除按鈕" class="img-large img-center" />

3. 綠色箭頭標記儲存貯體中缺少的錄影。選擇這些檔案,點擊 **Copy →**。
4. Compare 依大小比對檔案。要更嚴格地檢查,請勾選 **Use hashes for comparison**。由於必須完整讀取每個本機檔案,耗時會更長。
5. 當沒有缺少或不同的檔案時,在左側選擇錄影,點擊左側的垃圾桶圖示。此刪除是永久性的,請務必確認你在本機一側。

現在遊戲硬碟的空間應該已經回來了,而儲存貯體裡仍保存著每個檔案。[比較指南](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)說明了每個圖示。

## 檢查是否成功

1. 刪除之前,閱讀 **Comparison Completed** 摘要。你需要看到 **Left Only: 0 files** 和 **Different Files: 0 files**。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView 的 Comparison Completed 摘要,列出 Left Only 10 個檔案、Right Only 0 個檔案、Different Files 0 個檔案和 Identical Files 27 個檔案" class="img-large img-center" />

這個例子還不能刪除:**Left Only: 10 files** 表示有十個檔案在另一側沒有副本。

2. 在 **Job Manager** 中,點擊作業旁的 **History** 圖示。**Status** 應為 **Completed**。
3. 從儲存貯體下載一個錄影到另一個資料夾,從中間播放一分鐘。

<RvCta title="把播完的直播移出遊戲硬碟" subtitle="RcloneView 把你的錄影複製到 Backblaze B2、Wasabi 或 Cloudflare R2,並在你刪除任何內容之前顯示缺少了什麼。" bullets={["複製作業絕不會刪除儲存貯體中的檔案", "Folder Compare 免費", "在設定時間上傳 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

- **在你睡覺時上傳。** Job Scheduling (PLUS — 包含在 14 天免費試用中)每天在你從不直播的時段執行作業。屆時 RcloneView 必須正在執行。畫面請見[排程指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **在 Discord 上接收消息。** Remote Control (PLUS) 會以 Discord 私訊的形式向你傳送作業通知。請依照 [Discord 教學](https://rcloneview.com/support/tutorials/discord-remote-control)操作。

## 發生問題時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| `can't copy - source file is being updated` | 錄影仍在寫入([rclone 文件](https://rclone.org/local/)) | 停止錄影,再次執行作業 |
| B2 傳回 401 | **account** 中填的是帳號 ID,而不是 Application Key ID | 編輯遠端。請參閱[修正 Backblaze B2 上傳錯誤](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Wasabi 遠端已連線,但儲存貯體打不開 | 端點屬於另一個區域 | 輸入儲存貯體所在區域的端點。請參閱[修正 Wasabi 同步錯誤](https://rcloneview.com/support/blog/fix-wasabi-sync-errors-rcloneview) |
| 上傳時遊戲或直播卡頓 | 作業正在使用記憶體和上傳頻寬 | 在直播結束後上傳,或降低 **Number of file transfers** |
| 同一錄影在儲存貯體中出現兩次 | 上傳後被改名或移動 | 刪除儲存貯體中的舊副本,以後在上傳前改名(步驟 2) |

## FAQ

**RcloneView 能直接從 Twitch 儲存 VOD 嗎?** 不能。它處理的是你磁碟上的檔案。請在本機錄影,或在過期前用 Twitch 的工具下載你自己的 VOD,然後封存該檔案。

**可以把封存放在兩個地方嗎?** 可以。**Configure Storage** 中的 **Add Destination** 能讓一個作業同時傳送到 B2 和 Wasabi。此功能免費。

## 哪些免費,哪些需要 PLUS

- B2、Wasabi 和 R2 遠端:免費。
- 複製作業、多個目的地、Upload concurrency、Dry Run 和 Job History:免費。
- Folder Compare,無論是否使用雜湊:免費。
- Job Scheduling:PLUS。
- 用於 Discord 的 Remote Control:PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

按月處理累積的錄影:複製、比較、刪除。如果你也為 YouTube 剪輯,[這份每晚素材備份指南](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)會設定排程和電子郵件報告。

RcloneView Mobile 可在手機上開啟同一個儲存貯體:免費版可瀏覽 68 個雲端並進行傳輸,PLUS 增加串流播放、同步、照片備份和釋放空間。閱讀 [RcloneView Mobile 能做什麼](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud),或從 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) 取得。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源:** [Streamlabs:如何觀看過去的 Twitch 直播](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) · [rclone:Backblaze B2](https://rclone.org/b2/) · [rclone:S3 儲存供應商](https://rclone.org/s3/) · [rclone:本機檔案系統](https://rclone.org/local/)

---

**相關指南:**

- [比較資料夾內容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [建立同步作業](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [每晚備份 YouTube 頻道的原始素材](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [在家實現 3-2-1 備份:一台 NAS 加一個雲端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [把素材交給你的影片剪輯師](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
