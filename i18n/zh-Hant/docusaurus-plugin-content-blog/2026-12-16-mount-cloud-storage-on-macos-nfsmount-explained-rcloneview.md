---
slug: mount-cloud-storage-on-macos-nfsmount-explained-rcloneview
title: "在 macOS 上掛載雲端儲存:nfsmount、FUSE-T 與 macFUSE 詳解 — 不需要核心延伸功能"
authors:
  - robin
description: "在 macOS 上掛載雲端儲存:nfsmount、FUSE-T 與 macFUSE 各自的作用,RcloneView 為何用 nfsmount 把 Google Drive、OneDrive 或 SMB 掛載到 Finder,以及具體步驟。"
keywords:
  - macOS 掛載雲端儲存 nfsmount FUSE-T macFUSE 詳解
  - rclone nfsmount macOS
  - 不用 macFUSE 在 Mac 上 rclone mount
  - FUSE-T vs macFUSE vs nfsmount
  - 在 Finder 中掛載 Google Drive
  - 在 Mac 上把 OneDrive 掛載為資料夾
  - Mac rclone 掛載 SMB 分享
  - RcloneView Mount Manager macOS
  - rclone mount Mac Sequoia
  - 不需核心延伸功能的 macOS 雲端硬碟
tags:
  - RcloneView
  - macos
  - mount
  - google-drive
  - onedrive
  - smb
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 在 macOS 上掛載雲端儲存:nfsmount、FUSE-T 與 macFUSE 詳解 — 不需要核心延伸功能

:::tip[快速解答]

- 在 macOS 上,RcloneView 使用 **nfsmount** 掛載:rclone 在你的 Mac 上執行一個小型 NFS 伺服器,macOS 內建的 NFS 用戶端把它接到一個資料夾上。你不需要安裝 macFUSE(核心延伸功能)或 FUSE-T。
- 在 Mount Manager 中四個步驟,不需要終端機:選擇遠端資料夾,選擇 **Standard** 或 **Media streaming**,選一個空資料夾作為掛載位置,然後按 **Save and mount**。需要 macOS 12.7 或更新版本、RcloneView 1.7 或更新版本,並已新增遠端。
- 掛載、兩種掛載類型與 Mount Manager 都是免費的。每次登入時重新掛載需要 **Auto mount**(PLUS)。

:::

你希望 Google Drive、OneDrive 或辦公室的 SMB 分享像其他資料夾一樣出現在 Finder 中。接著你搜尋「rclone mount Mac」,得到三個答案:安裝 macFUSE、安裝 FUSE-T,或使用 nfsmount,每一個都附帶一串滿是抱怨的論壇討論。本文說明它們各自的作用,並設定 RcloneView 使用的那一種。

<!-- truncate -->

## nfsmount、FUSE-T 與 macFUSE:各是什麼

rclone 可以用三種方式把遠端放到 Mac 資料夾上([rclone mount 文件](https://rclone.org/commands/rclone_mount/),截至 2026 年 12 月):

| 方式 | 資料夾如何出現 | 需要安裝什麼 | 使用者 |
|---|---|---|---|
| **nfsmount** | rclone 啟動 NFS 伺服器,並用 macOS 內建的 NFS 用戶端掛載([rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/)) | 不需額外安裝 | macOS 上的 RcloneView(預設;Media streaming 類型一律使用) |
| **macFUSE** | 傳統的 FUSE 驅動程式,會載入 macOS 核心延伸功能(kext) | macFUSE,並允許其核心延伸功能 | rclone 命令列(`rclone mount`) |
| **FUSE-T** | 另一種 FUSE 系統,透過本機 NFSv4 伺服器「掛載」;沒有 kext | FUSE-T | rclone 命令列(`rclone mount`) |

在 macOS 26 及更新版本上,FUSE-T 也能使用 Apple 的 FSKit。一位 rclone 論壇使用者[說明了這種設定](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608)用於命令列,並回報在系統設定中啟用該延伸功能試了好幾次。

這對你代表:RcloneView 的掛載視窗不使用 macFUSE、FUSE-T 或 FSKit。它使用 nfsmount,所以不需要安裝任何東西,也不會出現核心延伸功能的安全性提示。如果你已經為其他工具安裝了 macFUSE 或 FUSE-T,可以保留;RcloneView 不需要它。

以下步驟中有兩個 nfsmount 行為很重要。沒有 VFS 快取模式時,macOS 上的 NFS 掛載是唯讀的。使用 `writes` 時,你儲存的檔案會先寫入本機快取,在檔案關閉並閒置幾秒後才上傳(rclone 的 `--vfs-write-back`,預設 5 秒)([rclone mount 文件](https://rclone.org/commands/rclone_mount/))。

## 開始之前

- macOS 12.7 或更新版本;RcloneView 1.7 或更新版本(Intel 或 Apple 晶片,同一個 App)。
- 已在 RcloneView 中新增的遠端:Google Drive 或 OneDrive(在瀏覽器中登入),或 SMB 分享(主機、使用者名稱與密碼)。請參閱[新增與管理遠端儲存](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)。
- 一個用來掛載的空資料夾,例如 `/Users/Shared/RcloneView/Work`。選擇桌面、文件和下載項目以外的資料夾,可避免 macOS 隱私權提示。
- 供快取使用的可用磁碟空間。
- 大約五分鐘。

## 步驟 1 — 在 Mount Manager 中新增掛載

1. 按一下 **Remote** 分頁,再按 **Mount Manager**。
2. 按一下 **New mount**。
3. 選擇遠端,然後用 **Browse** 選擇要掛載的資料夾,例如 OneDrive 上的 `Work` 或 SMB 伺服器上的分享資料夾。

現在你會看到已填好遠端路徑的掛載視窗,上方有兩張卡片。你也可以從檔案總管開始:選擇一個資料夾,按一下面板工具列中的 Mount 圖示,如[掛載指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)所示。

## 步驟 2 — 選擇 Standard 或 Media streaming

1. 對於你會編輯的文件、試算表和照片,按一下 **Standard**("For opening and saving files, such as documents and photos")。
2. 對於播放器只會讀取的音樂或影片庫,按一下 **Media streaming**。它會填入快取與預讀值,以唯讀方式掛載,並依可用磁碟空間設定最大快取。

現在你會看到所選項目被醒目標示。在 macOS 上,Media streaming 固定使用 nfsmount。

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="macOS 上的 RcloneView 掛載視窗,為 Google Drive /Music 資料夾選擇了 Media streaming 卡片,掛載位置 /Users/Shared/RcloneView/Music,已填入唯讀快取與預讀值,並顯示關於共用 Google Drive client ID 的提示" class="img-large img-center" />

截圖中的提示條會出現在沒有 `client_id` 的 Google Drive 遠端上:rclone 的共用 client ID 可能很慢或回傳 403。Finder 會頻繁列出資料夾,所以請先依照[使用自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 操作。

## 步驟 3 — 設定掛載位置並檢查快取模式

1. 按一下 **Mount location** 旁的 **Browse**,選擇你的空資料夾。
2. **Mount type** 保持 **nfsmount**。
3. 對於 Standard 掛載,**Cache mode** 保持 **writes**(預設)。設為 off 會讓 NFS 掛載變成唯讀。
4. 選用:輸入 **Volume name**,例如 `OneDrive Work`,方便在 Finder 中辨認。

現在你會在 **Mount location** 下方看到完整路徑。

## 步驟 4 — 儲存並掛載

1. 按一下 **Save and mount**。
2. 在 Mount Manager 中,按一下新列上的 **⋯**,再按 **Open folder**。

現在你會看到一個 Finder 視窗,掛載位置裡有你的雲端資料夾。

## 確認是否成功

1. 在 Mount Manager 中,該列顯示 **Mounted**、來源、掛載點與方式 nfsmount。摘要列顯示「\{n\} mounts · \{m\} mounted · 0 need attention」。
2. 在 Standard 掛載上,用 Finder 把一個小檔案複製到該資料夾。等幾秒鐘,然後在 RcloneView 檔案總管窗格中開啟同一個遠端並按重新整理。檔案就在那裡。
3. 當其他 App 需要資料夾位置時,使用 **⋯** → **Copy path**。

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS 上的 RcloneView Mount Manager,有兩列:帶 Media streaming 標籤的 Google Drive:/Music 與 Home NAS:/Family Photos,皆以 nfsmount 處於 Mounted 狀態,摘要為 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

<RvCta title="不用 macFUSE,把雲端放進 Finder" subtitle="RcloneView 在 macOS 上以 nfsmount 掛載 Google Drive、OneDrive 與 SMB 分享,沒有需要安裝或核准的核心延伸功能。" bullets={["Standard 與 Media streaming 兩種掛載類型", "Mount Manager 顯示狀態並可 Remount", "登入時 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更進一步

- **每次登入時掛載。** 在掛載視窗中開啟 **Auto mount**(PLUS — 包含在 14 天免費試用中)。如果之後掛載不見了,Mount Manager 會顯示 **Disconnected**("Auto mount is on, but this is not mounted")。
- **用工作取代 Finder 來備份。** 透過 Finder 複製到掛載中不會顯示上傳進度,[rclone 論壇](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600)的使用者已經發現這一點。要每晚備份本機資料夾,請在 Job Manager 中建立 Copy 工作:**Transfer** 分頁顯示進度,Job History 保留每次執行紀錄。Job Scheduling(PLUS)可以每天在固定時間執行。[建立 Sync 工作](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)指南會帶你完成對話框。

## 失敗時

| 症狀 | 原因 | 解決方法 |
|---|---|---|
| Finder 瞬間完成大型複製,但檔案還不在雲端 | 檔案進入了 VFS 快取;rclone 會在檔案關閉後上傳 | 卸載或結束前先等待。大批檔案請用 Copy 工作並查看 **Transfer** 分頁 |
| Finder 表示無法儲存到該資料夾 | 掛載是 **Media streaming**(唯讀),或 **Cache mode** 為 off | 使用 **Cache mode** 為 writes 的 **Standard** 掛載 |
| 透過掛載讀取大型檔案非常慢 | 一位 rclone 論壇使用者[回報](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253) macOS 更新後 nfsmount 讀取變慢 | 播放使用 **Media streaming**;大型檔案用工作複製,而不是透過 Finder |
| 掛載或預覽卡住;iCloud 私密轉送已開啟 | 私密轉送加上使用一般 HTTP 的遠端 | Settings → Embedded Rclone → **Compatible DNS mode** |
| 狀態為 **Error**,或 SMB 分享顯示 **Sign-in failed** | 連線中斷,或密碼被拒絕 | 按 **Remount**;登入失敗時使用 **Edit Remote**,再按 **Retry** |
| "Too many open files" | macOS 預設的檔案控制代碼上限 | [提高檔案控制代碼上限](https://rcloneview.com/support/howto/FAQ/increase-file-handle-limit-on-macos) |

## 常見問題

**用 RcloneView 掛載雲端儲存需要 macFUSE 嗎?** 不需要。RcloneView 以 nfsmount 掛載,它使用 macOS 既有的 NFS 用戶端。

**RcloneView 能用 FUSE-T 或 FSKit 掛載嗎?** 不能。它的掛載視窗使用 nfsmount。FUSE-T 與 FSKit 是 RcloneView 之外 rclone 命令列的選項。

**為什麼掛載的資料夾看起來是空的?** 掛載位置可能在 macOS 保護的桌面、文件或下載項目中。依照 [Mac 上看不到本機資料夾](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)授予存取權,或掛載到 `/Users/Shared`。

## 哪些免費,哪些需要 PLUS

- 手動掛載、Standard 與 Media streaming 掛載類型:免費。
- Mount Manager、**Remount**、**Open folder**、**Copy path**:免費。
- Copy 工作、Transfer 分頁與 Job History:免費。
- 登入時 Auto mount:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果掛載的 Google Drive 開啟檔案時感覺很慢,接著調整快取:[讓掛載的 Google Drive 用起來像 Drive for Desktop](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)。正在掛載音樂或影片庫?RcloneView Mobile 也能把它串流到你的手機(PLUS),並可免費瀏覽與傳輸 68 個雲端:[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [它能做什麼](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 與 Linux 上免費。

**來源:** [rclone mount 文件](https://rclone.org/commands/rclone_mount/) · [rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/) · [rclone 論壇:macOS Sequoia 上的掛載](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) · [rclone 論壇:透過 FSKit 使用 FUSE-T](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) · [rclone 論壇:macOS 上 nfsmount 很慢](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)

---

**相關指南:**

- [將雲端儲存掛載為本機磁碟](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [讓掛載的 Google Drive 用起來像 Drive for Desktop:關鍵的快取設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [修正開機時 Auto mount 無法運作 — 用 RcloneView 恢復雲端硬碟](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [不卡頓的 Plex 與 Jellyfin rclone 掛載:Media Streaming 掛載](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
