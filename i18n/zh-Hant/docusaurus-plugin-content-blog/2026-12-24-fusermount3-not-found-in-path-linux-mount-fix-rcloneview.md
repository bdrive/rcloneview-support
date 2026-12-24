---
slug: fusermount3-not-found-in-path-linux-mount-fix-rcloneview
title: "\"fusermount3\": executable file not found in $PATH — 修復 Linux 上的 rclone 掛載"
authors:
  - robin
description: "修復 Linux 上的 rclone 掛載錯誤 \"fusermount3\": executable file not found in $PATH：安裝 fuse3，檢查 PATH，然後在 RcloneView 中重新掛載。"
keywords:
  - '"fusermount3": executable file not found in $PATH'
  - 修復 Linux 上的 rclone 掛載
  - failed to mount FUSE fs fusermount exec
  - 為 rclone 安裝 fuse3
  - fusermount3 not found
  - rclone 掛載 fuse3 Ubuntu
  - 在 Linux 上用 rclone 掛載 Google Drive
  - Linux 圖形介面掛載 SFTP 資料夾
  - RcloneView Mount Manager Linux
tags:
  - RcloneView
  - linux
  - mount
  - troubleshooting
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "fusermount3": executable file not found in $PATH — 修復 Linux 上的 rclone 掛載

:::tip[快速解答]

- 安裝 `fuse3` 套件（在 Debian 或 Ubuntu 上：`sudo apt install fuse3`），然後重新掛載。問題不在您的遠端或其登入狀態。
- 只需三個步驟和三條簡短的終端機指令。您需要在執行 rclone 的電腦上擁有 `sudo` 權限。
- 在 RcloneView 中手動掛載和 **Remount** 都是免費的。Auto mount (PLUS) 會在 RcloneView 啟動時恢復掛載。

:::

您在桌面上使用 Linux，而 Google 沒有為它提供 Drive 桌面應用程式（[Google 雲端硬碟說明](https://support.google.com/drive/answer/2375082)，截至 2026 年 12 月），於是您打算用 rclone 把 Drive 或 SFTP 伺服器放進檔案管理員。遠端可以正常列出檔案，但掛載卻停了下來，只留下一行訊息，提到一個您從未聽過的程式。通常的原因是缺少一個套件。

<!-- truncate -->

## 「fusermount3: executable file not found in $PATH」是什麼意思

完整的訊息通常如下所示：

```text
Fatal error: failed to mount FUSE fs: fusermount: exec: "fusermount3": executable file not found in $PATH
```

FUSE 讓一般使用者無需 root 身分即可掛接檔案系統。`fusermount3` 就是負責掛接的小型輔助程式（[Debian 手冊頁](https://manpages.debian.org/bookworm/fuse3/fusermount3.1.en.html)）。rclone 要求 Linux 啟動它，而 Linux 在 `$PATH` 列出的資料夾中找不到該名稱的程式。

它經常在更新之後出現。rclone 在 1.62 版本中將 Linux 掛載從 FUSE 2 移轉到 FUSE 3（[rclone 變更記錄](https://rclone.org/changelog/)），因此只有舊版 `fusermount` 的電腦無法再掛載。rclone 論壇上有人[在 Ubuntu 22.04 上使用 Dropbox 時](https://forum.rclone.org/t/fusermount3-not-found-in-path/37977)遇到它，也有人[在伺服器剛升級後](https://forum.rclone.org/t/rclone-1-62-2-fatal-error-failed-to-mount-fuse-fs/37073)遇到它。

您可能在兩個地方遇到它：

- **在終端機中**，執行 `rclone mount` 之後，包括 RcloneView 中的 **Terminal** 分頁。
- **在 RcloneView 的 Mount Manager 中**，掛載失敗時狀態為 **Error**，旁邊顯示 rclone 給出的原因。

在 Linux 上，RcloneView 的 **Mount type** 預設是 `nfsmount`，它透過本機 NFS 伺服器進行掛接，而 `rclone mount` 使用 FUSE（[rclone 文件](https://rclone.org/commands/rclone_mount/)）。RcloneView 仍將 FUSE 列為在 Linux 上掛載的需求，並建議使用 fuse3，因此無論哪種方式都請安裝它。

## 原因與修復方法

| 原因 | 如何檢查 | 修復方法 |
|---|---|---|
| 未安裝 `fuse3` 套件 | `command -v fusermount3` 沒有任何輸出 | 安裝 `fuse3`（步驟 2） |
| 只安裝了 FUSE 2 | `command -v fusermount` 會輸出路徑，而 `command -v fusermount3` 不會 | 安裝 `fuse3`；僅有舊套件是不夠的 |
| rclone 在另一台機器或容器中執行 | RcloneView 的頁尾顯示的伺服器位址不是 `127.0.0.1`，或者您用 Docker 啟動 rclone | 在 rclone 執行的地方安裝 `fuse3`，而不是在您操作的電腦上 |
| 已安裝 `fuse3`，但 rclone 取得的 `$PATH` 較短 | 指令在終端機中可用，但指令碼或服務會失敗 | 將 `fusermount3` 所在的資料夾加入該指令碼或服務的 `PATH` |
| 系統太舊，不提供 `fuse3` | 套件管理員提示沒有可安裝的候選版本 | 升級系統，或使用步驟 4 |

## 逐步修復

### 步驟 1 — 確認缺少 fusermount3

1. 在執行 rclone 的電腦上開啟終端機。在 RcloneView 中，可以使用視窗底部的 **Terminal** 分頁。
2. 執行：

```bash
command -v fusermount3
```

現在您應該看到類似 `/usr/bin/fusermount3` 的路徑，或者完全沒有輸出。沒有輸出表示缺少該程式：請繼續步驟 2。如果看到路徑，請跳到步驟 3。

### 步驟 2 — 安裝 fuse3 套件

1. 執行適用於您的發行版的指令：

| 發行版 | 指令 |
|---|---|
| Debian、Ubuntu 及其衍生版 | `sudo apt update && sudo apt install fuse3` |
| Fedora 及其衍生版 | `sudo dnf install fuse3` |
| Arch 及其衍生版 | `sudo pacman -S fuse3` |

2. 檢查結果：

```bash
fusermount3 -V
```

現在您應該看到一行以 3 開頭的版本號碼。該套件在 [Debian](https://packages.debian.org/stable/fuse3)、[Fedora](https://packages.fedoraproject.org/pkgs/fuse3/fuse3/) 和 [Arch](https://archlinux.org/packages/extra/x86_64/fuse3/) 上都名為 `fuse3`（截至 2026 年 12 月）。在其他發行版上，請在套件管理員中搜尋 `fuse3`。

### 步驟 3 — 在 RcloneView 中重新掛載

如果掛載已經存在：

1. 在 **Remote** 分頁中，按一下 **Mount Manager**。
2. 找到狀態為 **Error** 的那一列，按一下 **Remount**。

如果您之前使用 `rclone mount`，並希望不必重新輸入旗標就得到同樣的效果：

1. 在 **Mount Manager** 中，按一下 **New mount**。
2. 選取您的 Google Drive 或 SFTP 遠端，並用 **Browse** 選擇其中的資料夾。
3. 選擇 **Standard** 掛載類型。
4. 將 **Mount location** 設定為您擁有的空資料夾，例如 `/home/you/GoogleDrive`。
5. 按一下 **Save and mount**。

現在您應該看到該列變為 **Mounted**。RcloneView 讀取的 `rclone.conf` 與命令列使用的是同一種檔案；若要尋找它所使用的檔案，請開啟 **Remote Manager**，並從其選單中選擇 **Where are my remotes saved?**。掛載視窗的說明請見 [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

### 步驟 4 — 備選方案：無法安裝 fuse3

這種情況出現在舊版系統和某些 NAS 系統上。有兩種辦法：

- **在桌上型電腦上掛載，而不是在 NAS 上。** 將 NAS 新增為 [SFTP 遠端](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)，並在裝有 `fuse3` 的 Linux 電腦上掛載它。NAS 上不會有任何變更。
- **將舊的輔助程式連結到新名稱。** rclone 論壇的使用者[回報這在 Synology 上有效](https://forum.rclone.org/t/synoloy-nas-does-not-support-fuse3/36944)，但他們引用的 FUSE 郵件論壇回覆表示，這不是受支援的變通方法。請僅將其視為權宜之計，並只用在出了問題也無妨的機器上。

現在您應該至少在一台機器上有了可用的掛載，而且遠端本身沒有變更。

## 確認已修復

1. 在 **Mount Manager** 中，該列顯示 **Mounted**，並且摘要行以 "0 need attention" 結尾。
2. 開啟該列的 **⋯** 選單，按一下 **Open folder**。檔案管理員會顯示雲端檔案。
3. 將一個小型文字檔複製到該資料夾，等待幾秒，然後在 RcloneView 的 Explorer 中重新整理同一個遠端。該檔案會出現在清單中。

<RvCta title="查明 Linux 掛載失敗的原因" subtitle="RcloneView 在一張表格中列出您的掛載，顯示 rclone 給出的錯誤原因，並讓您一鍵重新掛載。" bullets={["具備 Error 和 Remount 的 Mount Manager", "原生 .deb、.rpm 和 AppImage 組建", "應用程式啟動時 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 如果接著出現其他訊息

解決這個錯誤後，可能會暴露另一個錯誤。以下是常見的後續問題（第三方資訊截至 2026 年 12 月）：

| 訊息或症狀 | 原因 | 修復方法 |
|---|---|---|
| `fusermount3: mount failed: Permission denied` | 根據 [rclone 文件](https://rclone.org/commands/rclone_mount/)，是較新 Ubuntu 版本中的 AppArmor 限制 | 文件建議使用 `sudo aa-disable /usr/bin/fusermount3`（來自 `apparmor-utils`）。這會移除該程式的 AppArmor 設定檔，因此僅在看到此訊息時使用 |
| 僅在開啟 **Allow other** 時掛載失敗 | 在系統允許之前，FUSE 會拒絕該選項 | 關閉 **Allow other**，或像[一位論壇使用者那樣](https://forum.rclone.org/t/rclone-mount-fails-with-daemon-mode/44106)，在 `/etc/fuse.conf` 中刪除 `user_allow_other` 前面的 `#` |
| `AppImages require FUSE to run` | AppImage 本身需要 FUSE 2，這是另一個獨立的程式庫 | 在 Ubuntu 22.04 及更新版本上，除 `fuse3` 外再安裝 `libfuse2`（24.04 上為 `libfuse2t64`）（[AppImage 文件](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)），或使用 `.deb` 或 `.rpm` |

## 避免再次發生

- **安裝應用程式時一併安裝 `fuse3`。** 在新電腦上，請在首次掛載之前加入它。RcloneView 還需要 GTK+ 3 以及 X11 或 Wayland 桌面工作階段；它不能在沒有螢幕的伺服器上執行。
- **清理套件時保留 `fuse3`。** 如果有工具提示要移除它，請記住您的掛載依賴於它。
- **讓掛載自行恢復。** 編輯該掛載並開啟 **Auto mount** (PLUS — 包含在 14 天免費試用中)，然後在 Settings → **General** 下啟用 **Launch at login**。如果自動掛載失敗，Mount Manager 會顯示 **Disconnected** 或 **Error**，而不是只留給您一個沒有任何說明的空資料夾。

## 仍未解決？

1. 開啟 Settings → **Embedded Rclone**，勾選 **Enable rclone Logging**。
2. 將 **Log level** 設定為 **DEBUG**，然後按一下 **Restart Embedded Rclone**。重新啟動會停止正在執行的掛載和傳輸。
3. 再次嘗試掛載。
4. 按一下 **Open log folder**，尋找 "failed to mount" 附近的行。

請將這些行以及您的發行版及其版本發佈到 [forum.rcloneview.com](https://forum.rcloneview.com)。發佈前請先刪除帳戶名稱和權杖。

## FAQ

**我還需要安裝 rclone 嗎？** 不需要。RcloneView 自帶 rclone。只有 FUSE 套件來自您的發行版。

**我需要重新新增 Google Drive 遠端嗎？** 不需要。該錯誤與您電腦上的一個程式有關，因此遠端及其登入狀態保持不變。

**可以從 AUR、Snap 或 Flathub 取得 RcloneView 嗎？** 不可以。請從 rcloneview.com 下載 `.deb`、`.rpm` 或 `.AppImage`。

## 哪些免費，哪些需要 PLUS

- 手動掛載和卸載：免費。
- 具備錯誤原因和 **Remount** 的 Mount Manager：免費。
- 內建 Terminal 和 rclone 記錄功能：免費。
- 啟動時 Auto mount：PLUS。

PLUS 功能包含在 14 天免費試用中。請參閱 [價格](https://rcloneview.com/src/pricing.html)。

## 下一步

掛載正常運作後，請決定要在本機快取多少內容：[重要的快取設定](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview) 介紹了適用於掛載 Google Drive 的各項數值。

**[下載 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免費。

**來源：** [rclone mount 文件](https://rclone.org/commands/rclone_mount/) · [rclone 變更記錄](https://rclone.org/changelog/) · [fusermount3 手冊頁](https://manpages.debian.org/bookworm/fuse3/fusermount3.1.en.html) · [AppImage：FUSE](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)

---

**相關指南：**

- [將雲端儲存掛載為本機磁碟機](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [啟動時 Auto Mount — 在 RcloneView 中隨時可用的雲端磁碟機](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [修復 Linux 上消失的系統匣圖示](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview)
- [修復雲端掛載中開啟檔案緩慢的問題](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
