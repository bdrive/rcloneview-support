---
slug: make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview
title: "讓掛載的 Google Drive 用起來像 Drive for Desktop：真正重要的快取設定"
authors:
  - jay
description: "讓 Windows 上掛載的 Google Drive 用起來像 Drive for Desktop：四個關鍵的 RcloneView 快取設定、該填什麼值，以及如何檢查。"
keywords:
  - 讓掛載的 Google Drive 用起來像 Drive for Desktop
  - rclone 掛載 Google Drive 快取設定
  - Google Drive 掛載 Windows 磁碟機代號
  - vfs cache mode full Google Drive
  - 像 Google Drive for desktop 一樣的 rclone 掛載
  - Google Drive 掛載開啟檔案很慢
  - Folder listing cache time Google Drive
  - Maximum cache size rclone 掛載
  - 開機自動掛載 Google Drive
  - RcloneView Mount Manager
tags:
  - RcloneView
  - google-drive
  - mount
  - vfs
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 讓掛載的 Google Drive 用起來像 Drive for Desktop：真正重要的快取設定

:::tip[快速解答]

- 掛載 Google Drive 時，將 **Cache mode** 設為 `full`，**Maximum cache size** 設為磁碟容得下的大小，並將 **Cache retention time** 與 **Folder listing cache time** 設得長一些。開過一次的檔案之後會從本機磁碟開啟，接近 Drive for desktop 的串流模式。
- 在 RcloneView 1.7 或更新版本中，不需終端機，四個步驟：連接 Drive、建立掛載、設定四個快取欄位、儲存並掛載。
- 掛載與所有快取設定都是免費的。RcloneView 啟動時自動掛載磁碟機的功能是 Auto mount（PLUS）。

:::

你想不裝 Drive for desktop，也能像它一樣把 Google Drive 當成檔案總管中的磁碟機代號使用。用預設值掛載後，每次開啟一個 30 MB 的 PDF 都要等很久，同事在網頁上新增的檔案也要幾分鐘後才出現。決定這兩件事的就是快取設定。

<!-- truncate -->

## 開始之前

- **Windows** 與 **RcloneView 1.7 或更新版本**。以下的快取欄位從 1.7 起使用這些名稱。
- **一個 Google Drive 遠端。** 如果還沒新增，步驟 1 會說明。
- **快取用的可用磁碟空間**，最好是 SSD。以每週使用的資料夾大小來規劃，而不是整個 Drive。
- **大約 10 分鐘。**

## 能從 Drive for desktop 複製什麼，不能複製什麼

Google 說明了 Drive for desktop 的兩種模式。在**串流**模式下，檔案存放在雲端，本機儲存空間只用於你正在處理的檔案，以及最近或經常使用的檔案。在**鏡像**模式下，電腦上會保存一份完整副本（[Google 雲端硬碟說明：串流和鏡像處理檔案](https://support.google.com/drive/answer/13401938)，截至 2026 年 12 月）。

rclone 掛載可以接近串流。在 rclone 的 `full` 快取模式下，讀取過的資料會保留在磁碟上，而且快取檔案是稀疏檔案：如果應用程式只讀取檔案開頭，就只儲存那一部分（[rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching)）。它不是鏡像。從未開啟過的檔案不在你的磁碟上，rclone 論壇的一位志工說得很直接：掛載[無法模擬 Google Drive 用戶端](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539)。以下的設定能讓常用的檔案用起來像本機檔案。

## 步驟 1 — 連接 Google Drive

1. 在 **Remote** 分頁中點選 **New Remote**，選擇 **Google Drive**。
2. 在開啟的瀏覽器中登入 Google 帳戶並允許存取。
3. 如果表單提示 rclone 的共用用戶端 ID 可能很慢或回傳 403，請依照 **How to create your own client ID** 操作，然後在遠端中填入你的 `client_id` 與 `client_secret`。

現在你應該能在 **Remote Manager** 中看到這個 Google Drive 遠端。對於整天都要用的磁碟機，花十分鐘建立自己的用戶端 ID 很值得：[使用自己的 Google Drive 用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

## 步驟 2 — 建立掛載

1. 在 **Remote** 分頁中點選 **Mount Manager**，再點選 **New mount**。
2. 選擇你的 Google Drive 遠端。若要掛載整個「我的雲端硬碟」，路徑留空；若要掛載 `Work` 這類資料夾，用 **Browse** 選取。
3. 選擇 **Standard** 卡片（"For opening and saving files, such as documents and photos"）。**Media streaming** 適用於 Plex、Jellyfin 和影片播放器，並以唯讀方式掛載。
4. 在 **Basic** 中，將 **Mount location** 設為 `Auto` 或 `G:` 這類未使用的磁碟機代號。在 **Volume name** 中輸入 `Google Drive` 之類的名稱，讓檔案總管顯示好讀的名字。

先不要儲存。掛載視窗的完整說明請見[將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

## 步驟 3 — 設定四個快取欄位

設定分為 **Basic / Cache / Playback / Folder listing / Writing / Permissions / Other** 幾組。空白欄位會以灰色顯示 rclone 本身的值。值使用 rclone 的語法，例如 `24h` 或 `20G`。

| 欄位（群組） | 填入 | 原因 |
|---|---|---|
| **Cache mode** (Cache) | `full` | RcloneView 的預設值是 `writes`，只快取你儲存的內容。`full` 也會保留讀取過的內容，因此再次開啟的 PDF 來自磁碟 |
| **Maximum cache size** (Cache) | 例如 `20G` | rclone 的預設值是不限制。請選擇磁碟騰得出的大小 |
| **Cache retention time** (Cache) | 例如 `720h`（30 天） | rclone 的預設值是 `1h`：一小時未使用的檔案會被清除，下次要重新下載 |
| **Folder listing cache time** (Folder listing) | 例如 `24h` | rclone 的預設值是 `5m`。時間越長，開啟資料夾時越多從記憶體讀取，而不是每次詢問 Google |

1. 在 **Cache** 中，將 **Cache mode** 設為 `full`。
2. 填入 **Maximum cache size** 與 **Cache retention time**。
3. 在 **Folder listing** 中，填入 **Folder listing cache time**。

現在這四個欄位應以黑色顯示你填入的值，其他欄位則顯示 rclone 的灰色預設值。

為什麼在 Google Drive 上把資料夾清單時間設長是安全的：透過掛載所做的變更會立即顯示；對於支援輪詢的遠端，rclone 會在輪詢間隔 `--poll-interval`（預設 `1m`）內取得在其他地方所做的變更（[rclone mount 文件](https://rclone.org/commands/rclone_mount/)，截至 2026 年 12 月）。在 rclone 論壇上，一位志工指出 Google Drive 是支援輪詢的遠端，並[建議 Drive 掛載使用遠長於](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109) 24 小時的清單時間。如果快取大小設得較小，檔案只是會更早被移出快取。Drive 中不會遺失任何內容。

## 步驟 4 — 儲存並掛載

1. 點選 **Save and mount**。
2. 讓視窗停留在 **Mount Manager** 清單上。

現在你應該看到新列的 **Status** 為 `Mounted`，**Mount point** 下顯示磁碟機代號，摘要列也將它計為已掛載。

## 檢查是否成功

1. 在 **Mount Manager** 中確認該列顯示 **Mounted**。用 ⋯ 選單 → **Open folder** 直接開啟。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 RcloneView Mount Manager，列出帶有 Media streaming 標籤、位於 M: 的 Google Drive:/Music 掛載與位於 P: 的 Home NAS Family Photos 掛載，狀態皆為 Mounted" class="img-large img-center" />

你的 Standard 掛載顯示方式相同，只是沒有 **Media streaming** 標籤。

2. 在檔案總管中，掛載就是一個帶有你設定的 **Volume name** 的一般磁碟機，相片資料夾會像本機磁碟一樣顯示縮圖。

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Windows 檔案總管顯示由 RcloneView 掛載的磁碟機 Home NAS Family Photos (P:)，開啟 2025 Summer 資料夾，有十二張大圖示相片縮圖" class="img-large img-center" />

3. 開啟一個大型 PDF，關閉後再開一次。第二次會從快取讀取，而不是重新下載。
4. 在網頁版 Google Drive 新增一個檔案。它應該會在 rclone 的輪詢間隔（預設一分鐘）內出現在檔案總管中，不必等資料夾清單時間。

<RvCta title="可自行調整的磁碟機代號版 Google Drive" subtitle="RcloneView 將 Google Drive 掛載的所有 rclone 快取選項放在有標籤的欄位中，不必撰寫掛載指令就能設定快取模式、大小與保留時間。" bullets={["手動掛載與快取欄位免費", "Mount Manager 顯示狀態與錯誤", "啟動時 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 進一步 — 登入時 G: 就已就緒

Drive for desktop 會隨 Windows 啟動。要得到同樣的體驗，請在 **General settings** 中開啟 **Launch at login**，然後從 ⋯ 選單用 **Edit** 開啟掛載並開啟 **Auto mount**（PLUS — 包含在 14 天免費試用中）。這樣 RcloneView 每次啟動時都會自動掛載 `G:`。若希望磁碟機在畫面上開啟，也請開啟 **Open in file manager after mounting**。更多內容：[開機自動掛載](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)。

如果開啟了 **Auto mount** 的掛載沒有掛上，Mount Manager 會將它標示為 **Disconnected**："Auto mount is on, but this is not mounted"。

## 出問題時

| 症狀 | 原因 | 解決方式 |
|---|---|---|
| 大型檔案每次開啟都很慢 | **Cache mode** 為 `writes` 或 `off`，或 **Cache retention time** 仍為 `1h` | 設定 `full` 與更長的保留時間，然後重新掛載。請參考[解決雲端掛載開啟檔案很慢的問題](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| 系統磁碟被塞滿 | 使用 `full` 模式卻未設定 **Maximum cache size** | 填入 `20G` 之類的大小。請參考[解決 VFS 快取磁碟已滿錯誤](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| 資料夾開啟很慢，或 Drive 回傳 403 | rclone 的共用用戶端 ID 被限流 | 建立自己的用戶端 ID。請參考[rclone 下 Google Drive 很慢或 403](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| 網頁上編輯過的檔案幾分鐘後看起來仍是舊的 | 輪詢已關閉（自訂旗標設定了 `--poll-interval 0`），只有 **Folder listing cache time** 會重新整理清單 | 移除該旗標，或縮短 **Folder listing cache time** 並重新掛載。請參考[解決掛載顯示過期檔案的問題](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview) |
| Mount Manager 中狀態為 **Error** | rclone 無法掛載，例如磁碟機代號已被使用 | 閱讀狀態旁顯示的原因，用 **Edit** 修正，然後點選 **Remount** |

## 常見問題

**能像鏡像模式一樣讓所有檔案離線可用嗎？** 掛載做不到。如果需要把整個 Drive 放在磁碟上，請用 Copy 或單向 Sync 工作複製到本機資料夾，掛載則用於瀏覽。

**可以同時掛載兩個 Google 帳戶嗎？** 可以，每個遠端一個掛載，各有自己的磁碟機代號和快取設定。

**快取會占用我的 Google 儲存空間嗎？** 不會。它是你磁碟上的本機副本。

## 哪些免費，哪些需要 PLUS

- Google Drive 遠端與自己的用戶端 ID：免費。
- 掛載、Mount Manager 與所有快取欄位：免費。
- Launch at login 與 Open in file manager after mounting：免費。
- 啟動時 Auto mount：PLUS。

PLUS 功能包含在 14 天免費試用中。請參考[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

使用這個磁碟機一週後，看看快取實際用了多少，再調整 **Maximum cache size**。如果同一個 Drive 的影片播放會卡頓，可以像 [Plex VFS 快取設定](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)那樣，用 **Media streaming** 卡片再掛載一次那個資料夾。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 與 Linux 上免費。

**來源：** [Google 雲端硬碟說明：使用電腦版 Google 雲端硬碟串流和鏡像處理檔案](https://support.google.com/drive/answer/13401938) · [rclone mount](https://rclone.org/commands/rclone_mount/) · [rclone 論壇：讓掛載的 Google Drive 像 Google 應用程式一樣運作的設定](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539) · [rclone 論壇：Google Drive 遠端的掛載旗標](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)

---

**相關指南：**

- [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [使用自己的 Google Drive 用戶端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [開機自動掛載 — 在 RcloneView 中讓雲端磁碟機隨時可用](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [解決掛載顯示過期檔案的問題 — Dir Cache Time 詳解](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)
- [解決 VFS 快取磁碟已滿錯誤](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
