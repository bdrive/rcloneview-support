---
slug: raidrive-for-mac-alternative-mount-cloud-drives-macos-rcloneview
title: "RaiDrive 有 Mac 版嗎？改在 macOS 上掛載雲端硬碟 — 將 Google Drive、OneDrive 和 NAS 變成資料夾"
authors:
  - steve
description: "沒有 Mac 版 RaiDrive？用 RcloneView 在 macOS 上將 Google Drive、OneDrive 和 SFTP NAS 掛載為資料夾，在 Mount Manager 中檢查，並在登入時自動掛載。"
keywords:
  - RaiDrive 有 Mac 版嗎？改在 macOS 上掛載雲端硬碟
  - RaiDrive Mac 版
  - RaiDrive macOS 替代方案
  - 在 Mac 上將 Google Drive 掛載為資料夾
  - 在 macOS 上掛載 OneDrive
  - 在 Mac 上掛載 SFTP NAS
  - RcloneView vs RaiDrive Mac
  - macOS 免費掛載雲端硬碟
  - Mount Manager macOS rclone GUI
tags:
  - RcloneView
  - comparison
  - macos
  - mount
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive 有 Mac 版嗎？改在 macOS 上掛載雲端硬碟 — 將 Google Drive、OneDrive 和 NAS 變成資料夾

:::tip[快速解答]

- 截至 2026 年 6 月，RaiDrive 沒有 macOS 應用程式，以 Windows 為主。在 Mac 上，RcloneView 可將 Google Drive、OneDrive、SFTP NAS 以及 90 多種其他服務掛載為可在 Finder 中開啟的資料夾。
- 每個雲端硬碟在 **Mount Manager** 中大約四個步驟即可設定，不需要終端機。如果 Windows 電腦上的 RaiDrive 用得順手，就繼續在那裡使用。
- 手動掛載、Mount Manager 和單向 Copy/Sync 工作都是免費的。開機時掛載是 Auto mount（PLUS），每晚備份是 Job Scheduling（PLUS）。

:::

你從 Windows 電腦換到 Mac，或桌上兩台都有。在 Windows 上，RaiDrive 讓 Google Drive 和辦公室的 NAS 以磁碟機的形式出現在檔案總管中。在 Mac 上你搜尋 "RaiDrive for Mac"，卻發現沒有。但你想要的東西沒變：能在 Finder 中開啟、登入後就準備好的雲端資料夾，以及會自行執行的備份。

<!-- truncate -->

## 一覽比較

RaiDrive 的資訊來自 RaiDrive 的[價格頁面](https://www.raidrive.com/pricing)與我們的競品調查，截至 2026 年 6 月。方案會變動，決定前請先查看該頁面。

| | RaiDrive（截至 2026 年 6 月） | RcloneView |
|---|---|---|
| macOS 應用程式 | 無 — 以 Windows 為主 | 有：一個適用於 Intel 與 Apple Silicon 的 Universal .dmg，macOS 12.7 或更新版本 |
| 掛載雲端 | Windows 上的網路磁碟機 | macOS 上你指定路徑的資料夾（nfsmount），免費 |
| 資料夾同步 | 無同步功能 | 單向同步與 Copy 工作，免費 |
| 免費方案 | 有廣告、最多 8 個磁碟機、論壇支援 | 無廣告 |
| 免費方案可寫入 | Google Drive、OneDrive、Dropbox、Naver MYBOX、WebDAV、SFTP、FTP；其餘唯讀 | 可讀寫，包括 Amazon S3、Azure 與 Backblaze B2 |
| 同一服務的兩個帳戶同時開啟 | 不可以 | 可以，1–4 個 Explorer 面板 |
| 命令列 | 無 | 內建 rclone Terminal 分頁 |

## RaiDrive 較強的地方

RaiDrive 是一款支援服務廣泛、能力出色的 Windows 掛載工具，評論者稱讚它不必先下載就能從雲端串流媒體。如果你的 Windows 電腦只需要為 Google Drive、OneDrive、Dropbox、WebDAV、SFTP 或 FTP 指派磁碟機代號，它的免費方案都能寫入。沒有理由在那台電腦上替換它。

缺口在 Mac。本文其餘部分就是為此提供協助。

## RcloneView 的用武之地：在 Mac 上重建你的 RaiDrive 磁碟機

範例是一間小型設計工作室：客戶資料夾在 Google Drive，會計檔案在 OneDrive，照片封存放在透過 SFTP 連線的 NAS。每一個都會成為 `/Users/Shared/RcloneView/` 下的資料夾。

### 步驟 1 — 安裝 RcloneView 並新增遠端

1. 從 [rcloneview.com](https://rcloneview.com/src/download.html) 下載 .dmg，開啟 `RcloneView-{version}.dmg` 安裝應用程式。
2. 在 **Remote** 分頁按一下 **New Remote** 並選擇服務。Google Drive 和 Microsoft OneDrive 請輸入 **Remote name** 並按一下 **Add Remote**；接著會在瀏覽器中登入（[Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)）。
3. NAS 請選擇 **SFTP**，並依照 [SFTP 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)輸入主機與 SSH 登入資訊。

現在你應該會看到每個新遠端在 Explorer 窗格中開啟。你可以並排開啟兩個遠端，甚至是同一雲端的兩個帳戶。

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="macOS 上的 RcloneView 顯示兩個 Explorer 窗格：左側是 Google Drive 的 Clients 資料夾，右側是另一個雲端的 Clients 資料夾，各有三個客戶資料夾" class="img-large img-center" />

### 步驟 2 — 在 Mount Manager 中建立掛載

1. 在 **Remote** 分頁按一下 **Mount Manager**，再按一下 **New mount**。
2. 選擇遠端，然後按一下 **Browse** 挑選要掛載的資料夾，例如 Google Drive 上的 `Clients`。
3. 選擇掛載類型：**Standard**（"For opening and saving files, such as documents and photos"）或用於影片和音樂的 **Media streaming**。Media streaming 掛載為唯讀。

現在你應該會看到遠端路徑已填入，兩張卡片下方顯示設定。你也可以從已開啟的 Explorer 窗格開始：選取資料夾，然後按一下窗格工具列中的 Mount 圖示。

### 步驟 3 — 設定掛載位置並儲存

1. 在 **Mount location** 下按一下 **Browse**，選擇一個空資料夾，例如 `/Users/Shared/RcloneView/Clients`。
2. 將 **Mount type** 保持為 macOS 預設的 nfsmount，**Cache mode** 保持為 **writes**（預設）。空白欄位會以灰色顯示 rclone 本身的值。
3. 如果希望 Finder 幫你開啟資料夾，請開啟 **Open in file manager after mounting**。
4. 按一下 **Save and mount**。

現在你應該能在 Finder 中看到該路徑上掛載的資料夾，裡面是你的 Google Drive 資料夾；若已開啟 **Open in file manager after mounting**，Finder 會自動開啟。對 OneDrive 和 NAS 重複步驟 2 和 3。完整的選項清單請見 [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

### 步驟 4 — 在一張表中檢查所有掛載

1. 再次開啟 **Mount Manager**。欄位為 **Status / Source / Mount point / Method / Auto**。
2. 查看摘要列，例如 "2 mounts · 2 mounted · 0 need attention"。
3. 使用列上的 ⋯ 選單執行 **Open folder**、**Copy path**、**Edit**、**Duplicate** 或 **Delete**。

現在你應該會看到每個磁碟機的狀態為 **Mounted**，方式為 nfsmount。在螢幕截圖中，Google Drive 的 `Music` 資料夾使用 **Media streaming** 類型，而名為 `Home NAS` 的 SFTP 遠端（`Home NAS:/Family Photos`）掛載在它旁邊。

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS 上的 Mount Manager：帶有 Media streaming 標籤的 Google Drive Music 掛載於 /Users/Shared/RcloneView/Music，旁邊掛載了 SFTP 遠端 Home NAS 的 Family Photos，兩者皆以 nfsmount 處於 Mounted 狀態，並顯示 2 mounts, 2 mounted, 0 need attention 一列" class="img-large img-center" />

如果某列顯示 **Error**，會列出 rclone 的原因與 **Remount** 按鈕。如果 NAS 拒絕你的密碼，RcloneView 會停止重試並提供 **Edit Remote** 與 **Retry**，這樣 NAS 就不會因為反覆登入失敗而封鎖你的 IP。

<RvCta title="讓你的雲端硬碟回到 Mac" subtitle="RcloneView 將 Google Drive、OneDrive 和 NAS 掛載為 Finder 資料夾，並在一張表中顯示每個掛載的狀態。" bullets={["macOS 上手動掛載免費", "適用於 Intel 與 Apple Silicon 的 Universal 版本", "以 Auto mount（PLUS）在啟動時掛載"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### 步驟 5 — 登入時掛載並依排程備份

1. 在 **Settings** > **General** 中開啟 **Launch at login**（免費）。
2. 在 **Mount Manager** 中對每一列選擇 **Edit** 並開啟 **Auto mount**（PLUS — 包含在 14 天免費試用中）。沒有它時，你需從 Mount Manager 或 RcloneView 系統匣圖示的 **Mount** 選單手動掛載。
3. 備份部分，開啟 **Home** > **Job Manager** > **Add Job**。選擇本機資料夾（例如 `Documents/Invoices`）作為來源、OneDrive 遠端作為目的地，然後按一下 **Dry run** 預覽檔案。
4. 在工作的 **Scheduling** 步驟中選擇 **Simple** > **Every day**。這個步驟屬於 Job Scheduling（PLUS）。排程工作只會從 RcloneView 的主視窗執行，因此請讓應用程式保持執行。

現在你應該會看到 Mount Manager 中每個掛載都標示 **Auto**，工作的執行紀錄在 Job History 中顯示為 Scheduled。如果本機資料夾在 RcloneView 中看起來是空的，請在 **Privacy & Security** 中授予存取權（[Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)）。

## 轉換

- **從 Windows 到 Mac：** 在 Mac 上逐一新增每個雲端（步驟 1）。如果你在 Windows 電腦上也使用 RcloneView，可在那裡使用 **Export remotes to a file…**，在 Mac 上使用 **Import remotes from a file…**，一次搬移。這是 Remote Import & Export（PLUS；它另有 7 天試用）。
- **磁碟機代號變成路徑。** 在 Mac 上，掛載是你指定路徑的資料夾，而不是 `G:`。請選擇固定路徑，例如 `/Users/Shared/RcloneView/Clients`，讓應用程式和捷徑能一直找到它。
- **兩者都用就都保留。** RaiDrive 可以繼續留在 Windows 電腦上。避免在兩台機器上掛載同一個雲端資料夾並同時編輯同一個檔案。

## 這些情況選 RaiDrive

- 你所有的工作都在 Windows 電腦上進行。
- 你只需要為 Google Drive、OneDrive、Dropbox、WebDAV、SFTP 或 FTP 指派磁碟機代號，並能接受免費方案的廣告與 8 個磁碟機的限制。
- 主要用途是在 Windows 上從對應的磁碟機串流媒體。

## 這些情況選 RcloneView

- 你在 Mac 上工作，或在 Mac、Windows 和 Linux 之間切換。
- 除了掛載，你還想要可用 Dry Run 預覽的 Copy 或 Sync 工作。
- 你需要寫入 Amazon S3、Azure 或 Backblaze B2，或並排開啟同一雲端的兩個帳戶。

## FAQ

**RcloneView 在 macOS 上如何掛載？** 預設使用 rclone 的 nfsmount；Media streaming 掛載一律使用它。詳情請見我們的 [nfsmount 說明文章](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)。

**還有其他 Mac 掛載工具嗎？** 截至 2026 年 6 月，CloudMounter 和 Mountain Duck 可在 macOS 與 Windows 上執行，且僅支援掛載。請參閱相關指南中的 CloudMounter 與 Mountain Duck 比較文章。

## 哪些免費，哪些需要 PLUS

- 手動掛載與卸載、Mount Manager、**Media streaming** 類型：免費。
- 單向 Copy 與 Sync 工作、Dry Run、Job History：免費。
- 開機時 Auto mount：PLUS。
- Job Scheduling：PLUS。
- Remote Import & Export：PLUS（FREE 版有 7 天試用）。
- PLUS 功能包含在 14 天免費試用中。請參閱[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

先掛載你最常開啟的那個資料夾，確認運作符合預期後再加上 Auto mount。如果重新開機後掛載沒有恢復，[修正開機時 Auto Mount 無法運作](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)會帶你逐項檢查。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [RaiDrive 價格](https://www.raidrive.com/pricing)

---

**相關指南：**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [在 macOS 上掛載雲端儲存：nfsmount、FUSE-T 與 macFUSE 說明](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)
- [RcloneView vs CloudMounter：多雲端掛載與檔案管理比較](https://rcloneview.com/support/blog/rcloneview-vs-cloudmounter-comparison)
- [RcloneView vs Mountain Duck — 雲端儲存掛載與傳輸比較](https://rcloneview.com/support/blog/rcloneview-vs-mountain-duck-comparison)

<CloudSupportGrid />
