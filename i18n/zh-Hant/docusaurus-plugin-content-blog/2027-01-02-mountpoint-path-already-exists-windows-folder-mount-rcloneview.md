---
slug: mountpoint-path-already-exists-windows-folder-mount-rcloneview
title: "「mountpoint path already exists」— 修正在 Windows 上掛載到資料夾時的錯誤"
authors:
  - steve
description: "修正 Windows 上的「mountpoint path already exists」：掛載資料夾不能事先存在。找出該位置有什麼，穩妥地移除，然後在 RcloneView 中重新掛載。"
keywords:
  - '在 Windows 上掛載到資料夾時出現 "mountpoint path already exists"'
  - mountpoint path already exists
  - rclone 掛載到資料夾 Windows
  - failed to mount FUSE fs Windows
  - WinFsp mount point in use
  - 把 OneDrive 掛載到資料夾
  - 把 Dropbox 掛載到資料夾 Windows
  - rclone mount C 槽資料夾
  - RcloneView Mount to local path
tags:
  - RcloneView
  - windows
  - mount
  - troubleshooting
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "mountpoint path already exists" — 修正在 Windows 上掛載到資料夾時的錯誤

:::tip[快速解答]

- 在 Windows 上，要掛載到的資料夾**不能**事先存在。只建立上層資料夾（`C:\Clouds`），不要建立最後一層資料夾（`C:\Clouds\OneDrive`），然後重新掛載。
- 四個步驟，兩條簡短指令。如果資料夾裡有檔案，請換一個新名稱，而不是刪除它。切勿刪除 OneDrive 或 Dropbox 應用程式正在同步的資料夾。
- 手動掛載和 Mount Manager 免費。啟動時掛載屬於 Auto mount (PLUS)。

:::

您希望在 `C:\Clouds\OneDrive` 這樣的路徑開啟 OneDrive 或 Dropbox，而不是再占用一個磁碟機代號。於是您照常理先建好了資料夾。結果掛載無法啟動，而它抱怨的那個資料夾是空的。

<!-- truncate -->

## 「mountpoint path already exists」的意思

完整的一行如下所示，末尾是您自己的路徑：

```text
Fatal error: failed to mount FUSE fs: mountpoint path already exists: C:\tmp\mount
```

您可能在終端機執行 `rclone mount` 後看到它，也可能在 RcloneView 的 **Mount Manager** 中看到：失敗的掛載狀態會變為 **Error**，並顯示 rclone 提供的原因。

在這一點上，Windows 和 Linux 的行為正好相反。在 Linux 和 macOS 上，rclone 掛載到已經存在的空資料夾。在 Windows 上，路徑必須是「現有上層目錄或磁碟機下一個不存在的子目錄」（[rclone mount 文件](https://rclone.org/commands/rclone_mount/)，截至 2027 年 1 月）。最後一層資料夾由掛載自己建立。如果已經有同名的內容，就算是空資料夾，rclone 也會停止。

這也是資料夾為空仍無濟於事的原因。在關於這則訊息的 [rclone 論壇討論串](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812)中，使用者的資料夾裡沒有資料，也沒有其他 rclone 在執行。得到的建議是刪除該資料夾，再重新執行掛載。

## 原因與解決方法

| 原因 | 如何檢查 | 解決方法 |
|---|---|---|
| 您自己建立了掛載資料夾 | 顯示為 `<DIR>`，且為空 | 移除空資料夾（步驟 3） |
| 資料夾裡有檔案 | 顯示為 `<DIR>`，且有內容 | 保持不動，掛載到新名稱（步驟 4） |
| 該路徑是您的 OneDrive 或 Dropbox 同步資料夾 | 它是同步應用程式使用的資料夾，例如 `C:\Users\you\OneDrive` | 選擇其他路徑。不要刪除這個資料夾 |
| 另一個掛載正在使用該路徑 | 顯示為 `<JUNCTION>` | 卸載另一個掛載（步驟 2） |
| 指令碼或程式會重新建立該資料夾 | 移除後又出現 | 從指令碼中刪除 `mkdir` 那一行，或使用其他路徑 |

## 逐步修正

範例以 `C:\Clouds` 作為上層資料夾，以 `C:\Clouds\OneDrive` 作為掛載路徑。請把兩者都換成您自己的。

### 步驟 1 — 查看該路徑上有什麼

1. 開啟「開始」功能表，輸入 `cmd`，然後開啟 **Command Prompt**（命令提示字元）。
2. 列出上層資料夾的內容，包括隱藏項目：

```bat
dir /a "C:\Clouds"
```

現在您應該在 `OneDrive` 旁邊看到以下三種情況之一：

- `<DIR>`：有一個普通資料夾擋在那裡。前往步驟 3。
- `<JUNCTION>`：一個連結，在[論壇上貼出的目錄清單](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812)中，已掛載的資料夾就是這樣顯示的。前往步驟 2。
- 完全沒有 `OneDrive` 這一行：路徑可以使用。前往步驟 4。

如果 Windows 連 `C:\Clouds` 本身都找不到，請建立它。上層資料夾必須存在。

### 步驟 2 — 釋放仍在使用該資料夾的掛載

1. 在 RcloneView 中開啟 **Remote** 分頁，點選 **Mount Manager**。
2. 在 **Mount point** 欄中尋找相同的路徑。如果該列顯示 **Mounted**，請關閉從中開啟的所有檔案，然後點選 **Unmount**。
3. 如果您是在終端機中用 `rclone mount` 啟動的掛載，請前往該視窗並按 `Ctrl+C`。
4. 再次執行步驟 1 中的 `dir` 指令。

現在您應該看不到 `OneDrive` 這一行了。如果還留有普通的 `<DIR>`，請繼續步驟 3。

不要在工作管理員中把找到的每個 `rclone.exe` 都結束掉。RcloneView 執行著自己的 rclone，停止它會中斷您的其他掛載和傳輸。

### 步驟 3 — 移除空資料夾

**如果這是 OneDrive 或 Dropbox 應用程式正在同步的資料夾，請就此停下。** 刪除其中的僅限線上檔案，也會把它從雲端和您的其他裝置上刪除（[Microsoft](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows)、[Dropbox](https://help.dropbox.com/sync/make-files-online-only)）。請前往步驟 4，使用其他路徑。

否則，在 **Command Prompt** 中執行：

```bat
rmdir "C:\Clouds\OneDrive"
```

請照原樣輸入，不要加 `/s`。普通的 `rmdir` 會拒絕刪除含有檔案的資料夾，並傳回 `The directory is not empty`（[Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir)）。因此在這裡它比 Delete 鍵更合適。加上 `/s` 會把內容一併刪除。

現在您應該看不到任何訊息，資料夾也已消失。如果看到「not empty」，請保留該資料夾，並在下一步中使用新名稱。

### 步驟 4 — 掛載到尚不存在的路徑

1. 在 **Mount Manager** 中，開啟失敗那一列的 **⋯** 選單，點選 **Edit**。如果是第一次掛載，則點選 **New mount**。
2. 選擇 **Standard**。然後選擇 **Remote**；如果只需要其中一個資料夾，再選擇 **Remote path**。
3. 在 **Mount location** 下勾選 **Mount to local path**，並輸入完整路徑，例如 `C:\Clouds\OneDrive`。不要建立最後一層資料夾。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Windows 上 RcloneView 的 Mount 視窗 Basic 區段，顯示 Remote、Remote path、設為 M: 磁碟機的 Mount location，以及旁邊未勾選的 Mount to local path 核取方塊" class="img-large img-center" />

*截圖顯示的是掛載到磁碟機代號 M: 的 Media streaming 掛載。要掛載到資料夾，請勾選磁碟機代號旁邊的 **Mount to local path**。*

4. 保持 **Network drive** 關閉。rclone 的網路磁碟機模式支援磁碟機代號，不支援資料夾路徑（[rclone 文件](https://rclone.org/commands/rclone_mount/)）。
5. 點選 **Save and mount**。

現在您應該看到該列變為 **Mounted**。其他欄位的說明請見[把雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

**不需要資料夾路徑？** 不要勾選 **Mount to local path**，並讓 **Mount location** 保持為 `Auto`。系統會分配一個可用的磁碟機代號，也就不會因資料夾而出現這個錯誤。如果是磁碟機代號本身衝突，請參閱[修正掛載磁碟機代號衝突](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)。

## 確認已修正

1. 在 **Mount Manager** 中，**Status** 為 **Mounted**，**Mount point** 顯示您的資料夾路徑，底部那一行以「0 need attention」結尾。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 RcloneView Mount Manager，兩列狀態均為 Mounted，包含 Source、Mount point、Method 和 Auto 欄，以及摘要 2 mounts、2 mounted、0 need attention" class="img-large img-center" />

*這兩個掛載使用的是磁碟機代號。如果掛載到資料夾，**Mount point** 欄會改為顯示路徑。*

2. 開啟 **⋯** 選單，點選 **Open folder**。檔案總管會顯示您的 OneDrive 或 Dropbox 檔案。
3. 卸載後再掛載一次。如果第二次也成功，表示沒有什麼在背後重新建立該資料夾。

<RvCta title="把 OneDrive 或 Dropbox 掛載到資料夾" subtitle="RcloneView 讓您在表單中輸入資料夾路徑，掛載失敗時，Mount Manager 會顯示 rclone 提供的原因。" bullets={["資料夾路徑或磁碟機代號", "錯誤原因和 Remount 按鈕", "啟動時 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 如果出現其他訊息

| 訊息或症狀 | 原因 | 解決方法 |
|---|---|---|
| `Cannot create WinFsp-FUSE file system: mount point in use` | 同一個問題，由[舊版 rclone](https://forum.rclone.org/t/windows-rclone-mount-refuses-pathname-mount-point-winfsp-issue/15264) 回報 | 依步驟 1 至 4 操作 |
| `--allow-non-empty flag does nothing on Windows` | 該旗標是從 Linux 指南中複製來的。它[在 Windows 上不受支援](https://rclone.org/commands/rclone_mount/) | 刪除它。它無法讓 rclone 使用現有資料夾 |
| 最後一層資料夾已不存在，掛載仍然失敗 | 上層資料夾或其所在磁碟機不存在 | 建立上層資料夾，或重新連接磁碟機 |
| **Sign-in failed** | SFTP、FTP、WebDAV 或 SMB 遠端的密碼被拒絕 | 點選 **Edit Remote**，更正後點選 **Retry** |

## 避免再次發生

- **為掛載固定一個上層資料夾。** 只建立一次 `C:\Clouds`，並且不要在其中手動建立任何內容。
- **替每個掛載取不同的名稱**，例如 `C:\Clouds\OneDrive` 和 `C:\Clouds\Dropbox`。兩個掛載不能共用一個路徑。
- **避開同步資料夾。** 如果裝有 OneDrive 或 Dropbox 應用程式，不要在它管理的資料夾內掛載。
- **讓 RcloneView 啟動掛載。** 在 `rclone mount` 之前執行 `mkdir` 的批次檔，會讓這個錯誤在每次登入時重現。請編輯掛載並開啟 **Auto mount** (PLUS — 包含在 14 天免費試用中)，然後在 **General** 設定中開啟 **Launch at login**。

## 仍未解決？

1. 前往 Settings → **Embedded Rclone**，勾選 **Enable rclone Logging**。
2. 把 **Log level** 設為 **DEBUG**，然後點選 **Restart Embedded Rclone**。這會停止正在執行的掛載和傳輸。
3. 再試一次掛載，然後點選 **Open log folder**，找到包含「mountpoint」的行。

請把這些行以及對上層資料夾執行 `dir /a` 的輸出張貼到 [forum.rcloneview.com](https://forum.rcloneview.com)。請先去掉名稱和權杖。

## FAQ

**移除空資料夾會刪除我的雲端檔案嗎？** 您為掛載而建立的空資料夾與雲端沒有關聯。在移除任何內容之前，請確認那裡沒有掛載任何東西，而且它不是同步應用程式的資料夾。

**可以在一個資料夾下掛載多個雲端嗎？** 可以。為每個雲端新增一個掛載，並在同一個上層資料夾下為每個掛載指定各自的子資料夾名稱。

## 哪些免費，哪些需要 PLUS

- 手動掛載到資料夾或磁碟機代號：免費。
- 具備錯誤原因和 **Remount** 的 Mount Manager：免費。
- rclone 記錄：免費。
- 啟動時 Auto mount：PLUS。

PLUS 功能包含在 14 天免費試用中。請查看[價格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果從新資料夾開啟檔案很慢，接下來請檢查[快取模式設定](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone mount 文件](https://rclone.org/commands/rclone_mount/) · [Microsoft：rmdir](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir) · [Microsoft：OneDrive 檔案隨選](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) · [Dropbox：僅限線上檔案](https://help.dropbox.com/sync/make-files-online-only)

---

**相關指南：**

- [把雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [修正 Windows 上的掛載磁碟機代號衝突](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [修正啟動時 Auto Mount 無法運作的問題](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [修正雲端掛載開啟檔案緩慢的問題](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
