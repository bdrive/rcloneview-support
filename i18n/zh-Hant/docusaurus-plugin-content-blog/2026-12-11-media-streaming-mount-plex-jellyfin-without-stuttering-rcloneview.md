---
slug: media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview
title: "不卡頓的 Plex 與 Jellyfin rclone 掛載：Media streaming 掛載 — Google Drive、B2 或 SFTP"
authors:
  - morgan
description: "在 RcloneView 中用 Media streaming 掛載類型為 Plex 和 Jellyfin 設定 rclone 掛載：自動填好快取與預讀值，唯讀，不必輸入任何參數。"
keywords:
  - 不卡頓的 Plex 與 Jellyfin rclone 掛載
  - Media streaming 掛載 RcloneView
  - rclone 掛載 Plex 卡頓
  - rclone 掛載 Jellyfin 緩衝
  - Plex Google Drive 掛載設定
  - Jellyfin Backblaze B2 掛載
  - 用於 Plex 媒體庫的 SFTP 掛載
  - rclone vfs read ahead Plex
  - Mount Manager RcloneView
  - 媒體伺服器用的唯讀雲端掛載
tags:
  - RcloneView
  - mount
  - plex
  - media
  - feature
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 不卡頓的 Plex 與 Jellyfin rclone 掛載：Media streaming 掛載 — Google Drive、B2 或 SFTP

:::tip[快速解答]

- 在 RcloneView 1.7 或更新版本中，建立掛載時選擇 **Media streaming**。它會填好適合影片播放器的快取與預讀值，並以唯讀方式掛載資料夾，不必手動調整 VFS 參數。
- 在 Mount Manager 中四個步驟，不需終端機：選擇遠端資料夾、選擇 **Media streaming**、設定掛載位置，然後 **Save and mount**。請先加入遠端（Google Drive、Backblaze B2 或 SFTP）。
- 掛載與 Mount Manager 都是免費的。每次啟動時重新掛載需要 **Auto mount**（PLUS）。

:::

你把電影和影集庫放在 Google Drive、Backblaze B2 儲存桶或透過 SFTP 連線的主機上，Plex 或 Jellyfin 透過 rclone 掛載讀取。影集會跳格、停下來緩衝，或要半分鐘才開始播放，而每個論壇討論串給的答案都是一長串不同的 `--vfs-*` 參數。

<!-- truncate -->

## 新功能

在 Windows、macOS 與 Linux 的 RcloneView 1.7 或更新版本中，新增與編輯掛載視窗以兩張卡片開始。**Standard** 是「For opening and saving files, such as documents and photos」。**Media streaming** 會填入快取與預讀值，「so Plex, Jellyfin and video players can read videos without stuttering」。它也會以唯讀方式掛載，並依磁碟可用空間決定最大快取大小。Mount Manager 會為這類掛載加上「Media streaming」標籤。兩張卡片在 Windows、macOS 與 Linux 上都免費。

預設值改變的是讀取路徑。rclone 會比播放器先讀取 `--buffer-size` 加上 `--vfs-read-ahead` 的資料，前者在記憶體，後者在磁碟上（[rclone mount 文件](https://rclone.org/commands/rclone_mount/)，截至 2026 年 12 月）。Media streaming 卡片會替你填好快取與預讀值。各快取模式的作用請閱讀[用 RcloneView 的 VFS 快取最佳化 Plex 效能](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)；本文只說明設定。

## 開始之前

- RcloneView 1.7 或更新版本，安裝在執行 Plex Media Server 或 Jellyfin 的同一台電腦上。掛載是本機資料夾或磁碟機代號，所以媒體伺服器必須就在它旁邊。RcloneView 是桌面應用程式，需要顯示器；在無頭伺服器上，請直接在該伺服器上使用 rclone 命令列。
- 已加入存放媒體庫的遠端：Google Drive（在瀏覽器登入）、Backblaze B2（Application Key ID 與 Application Key，見 [Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)）或 SFTP（主機與 SSH 登入，見 [SFTP 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)）。
- 供快取使用的磁碟可用空間。預設值會依可用空間決定快取大小，系統磁碟快滿時，剩下的空間就很少。
- 大約五分鐘。

## 步驟 1 — 開啟 Mount Manager 並新增掛載

1. 點選 **Remote** 分頁，然後點選 **Mount Manager**。
2. 點選 **New mount**。
3. 選擇遠端，然後用 **Browse** 選擇媒體庫資料夾，例如 `Movies` 或 `Music`。

現在應會看到已填入遠端路徑的掛載視窗。也可以從檔案總管開始：選取資料夾，點選面板工具列中的 Mount 圖示，如[掛載指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)所示。

## 步驟 2 — 選擇 Media streaming

1. 在視窗上方點選 **Media streaming** 卡片。
2. 快取與預讀欄位保留預設填入的值。空白欄位會以灰色顯示 rclone 本身的值，不需要輸入任何內容。

現在應會看到 **Media streaming** 已選取，且 **Read only** 已開啟。

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="macOS 上的 RcloneView 掛載視窗：已選取供 Plex 與 Jellyfin 使用的 Media streaming 類型，唯讀並已填好快取與預讀值，Google Drive /Music 的掛載位置為 /Users/Shared/RcloneView/Music，並顯示共用 client ID 的提示" class="img-large img-center" />

`client_id` 空白的 Google Drive 遠端會顯示截圖中的提示：rclone 的共用 client ID 可能很慢或回傳 403。媒體庫會列出大量資料夾，因此在讓 Plex 指向掛載前，請依照[使用你自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 操作。

## 步驟 3 — 設定掛載位置

1. 在 **Mount location** 中，Windows 上保留 **Auto** 以指派磁碟機代號，或從清單中挑一個。macOS 與 Linux 上點選 **Browse**，選擇空資料夾，例如 `/Users/Shared/RcloneView/Movies`。
2. 對會持續收到新檔案的 SFTP 媒體庫，在掛載設定中設定 **Refresh new files**，新影集就不必重新掛載也能出現。在 Windows 上，當 cmount 以獨立處理程序執行時，無法使用此選項。

現在應會在 **Mount location** 下看到實際路徑（Windows 上還有檔案總管中的磁碟機名稱）。在 macOS 上，Media streaming 一律使用 nfsmount，因此不需另外安裝任何東西。

## 步驟 4 — 儲存並掛載

1. 點選 **Save and mount**。

現在應會在 Mount Manager 中看到狀態為 **Mounted**、帶有「Media streaming」標籤的資料列。

## 確認是否成功

1. 在 Mount Manager 中查看摘要列：「\{n\} mounts · \{m\} mounted · 0 need attention」。
2. 點選該列的 **⋯**，再點選 **Open folder**。媒體庫資料夾會在 Finder 或檔案總管中開啟。
3. 使用 **⋯** → **Copy path**，把該路徑貼到 Plex 或 Jellyfin 媒體庫的資料夾清單中。
4. 從頭到尾播放一個較長的檔案，然後往後跳轉一次。

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS 上的 RcloneView Mount Manager：帶 Media streaming 標籤的 Google Drive:/Music 掛載到 /Users/Shared/RcloneView/Music，Home NAS:/Family Photos 也已掛載，兩者皆為 nfsmount 且狀態為 Mounted，摘要為 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

如果掛載中斷，狀態會變成 **Error**，並顯示 rclone 提供的原因與時間，**Remount** 按鈕可讓它恢復。

<RvCta title="為 Plex 掛載你的媒體庫" subtitle="選擇 Media streaming 時，RcloneView 會填好影片播放所需的快取與預讀值，不必手寫 VFS 參數就能掛載媒體庫。" bullets={["Media streaming 掛載類型，唯讀", "Mount Manager 顯示狀態並可 Remount", "啟動時 Auto mount（PLUS）"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 進一步

- **在媒體伺服器啟動前準備好媒體庫。** 在掛載視窗中開啟 **Auto mount**（PLUS — 包含在 14 天免費試用中）。之後只要掛載不見，Mount Manager 就會顯示 **Disconnected**（「Auto mount is on, but this is not mounted」），夜間重新開機的伺服器一眼就能看出。[啟動時 Auto Mount](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview) 有完整說明。
- **要把伺服器搬到另一台電腦？** 在 Remote Manager 中開啟工具提示為「Back up or restore remotes」的選單，使用 **Export remotes to a file…**（Remote Import & Export（PLUS），7 天試用），再於新電腦上使用 **Import remotes from a file…**。除非勾選 **Leave out passwords and tokens**，否則請妥善保管該檔案。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| Plex 無法新增檔案或刪除媒體 | Media streaming 掛載在設計上就是唯讀 | 用檔案總管或同步工作新增檔案，或另外建立一個用於寫入的 **Standard** 掛載 |
| Mount Manager 中狀態為 **Error** | 連線中斷；會顯示 rclone 的原因 | 點選 **Remount**；SFTP 出現 **Sign-in failed** 時，使用 **Edit Remote**，再 **Retry** |
| Google Drive 清單很慢或回傳 403 | 遠端使用 rclone 的共用 client ID | [建立你自己的 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)，並在 Edit Remote 中填入 |
| 重新開機後 Plex 媒體庫是空的 | 伺服器啟動時掛載尚未完成 | 在 Mount Manager 中掛載後重新掃描；或開啟 Auto mount（PLUS） |
| 只有一台裝置會卡頓 | 可能不是掛載的問題：在一個 [rclone 論壇討論串](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148)中，日誌顯示是從快取播放，發文者隨後懷疑是瀏覽器播放器 | 修改掛載設定前，先在另一個播放器上測試同一個檔案 |

## 常見問題

**還是在緩衝，是掛載的問題嗎？** 先查清楚時間花在哪裡。在一個 [rclone 論壇討論串](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)中，日誌顯示檔案已在快取中，問題因此轉向伺服器、到播放器的網路或轉碼。請確認 Plex 是直接播放還是轉碼，以及伺服器和播放器是否相距很遠。

**可以修改預設填入的值嗎？** 可以。設定分為 Basic、Cache、Playback、Folder listing、Writing、Permissions 和 Other 幾組，每個欄位都可以編輯。

**Jellyfin 和其他播放器也能用嗎？** 可以。掛載就是一般的資料夾或磁碟機，那台電腦上的任何媒體伺服器都能讀取。

## 哪些免費、哪些需要 PLUS

- Media streaming 掛載類型與手動掛載：免費。
- Mount Manager、**Remount**、**Open folder** 和 **Copy path**：免費。
- 啟動時 Auto mount：PLUS。
- Remote Import & Export：PLUS（7 天試用）。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

播放穩定後，用[用 RcloneView 的 VFS 快取最佳化 Plex 效能](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)依磁碟與媒體庫大小調整快取。想在手機上也看同一個媒體庫？RcloneView Mobile 可以從雲端串流影片（PLUS），並能免費瀏覽與傳輸 68 種雲端：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [它能做什麼](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone mount 文件](https://rclone.org/commands/rclone_mount/) · [rclone 論壇：Plex 播放時 VFS 掛載卡頓](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) · [rclone 論壇：透過 rclone 掛載的 Plex 大量緩衝](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)

---

**相關指南：**

- [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [用 RcloneView 的 VFS 快取最佳化 Plex 效能 — 流暢的雲端播放](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)
- [啟動時 Auto Mount — 用 RcloneView 讓雲端磁碟機隨時就緒](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [修正啟動時 Auto Mount 無法運作 — 用 RcloneView 恢復雲端磁碟機](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
