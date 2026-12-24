---
slug: fusermount3-not-found-in-path-linux-mount-fix-rcloneview
title: "\"fusermount3\": executable file not found in $PATH — 修复 Linux 上的 rclone 挂载"
authors:
  - robin
description: "修复 Linux 上的 rclone 挂载错误 \"fusermount3\": executable file not found in $PATH：安装 fuse3，检查 PATH，然后在 RcloneView 中重新挂载。"
keywords:
  - '"fusermount3": executable file not found in $PATH'
  - 修复 Linux 上的 rclone 挂载
  - failed to mount FUSE fs fusermount exec
  - 为 rclone 安装 fuse3
  - fusermount3 not found
  - rclone 挂载 fuse3 Ubuntu
  - 在 Linux 上用 rclone 挂载 Google Drive
  - Linux 图形界面挂载 SFTP 文件夹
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

# "fusermount3": executable file not found in $PATH — 修复 Linux 上的 rclone 挂载

:::tip[快速解答]

- 安装 `fuse3` 软件包（在 Debian 或 Ubuntu 上：`sudo apt install fuse3`），然后重新挂载。问题不在您的远程或其登录状态。
- 只需三个步骤和三条简短的终端命令。您需要在运行 rclone 的电脑上拥有 `sudo` 权限。
- 在 RcloneView 中手动挂载和 **Remount** 都是免费的。Auto mount (PLUS) 会在 RcloneView 启动时恢复挂载。

:::

您在桌面上使用 Linux，而 Google 没有为它提供 Drive 桌面应用（[Google 云端硬盘帮助](https://support.google.com/drive/answer/2375082)，截至 2026 年 12 月），于是您打算用 rclone 把 Drive 或 SFTP 服务器放进文件管理器。远程可以正常列出文件，但挂载却停了下来，只留下一行信息，提到一个您从未听说过的程序。通常的原因是缺少一个软件包。

<!-- truncate -->

## “fusermount3: executable file not found in $PATH”是什么意思

完整的消息通常如下所示：

```text
Fatal error: failed to mount FUSE fs: fusermount: exec: "fusermount3": executable file not found in $PATH
```

FUSE 让普通用户无需 root 身份即可挂接文件系统。`fusermount3` 就是负责挂接的小型辅助程序（[Debian 手册页](https://manpages.debian.org/bookworm/fuse3/fusermount3.1.en.html)）。rclone 请求 Linux 启动它，而 Linux 在 `$PATH` 列出的文件夹中没有找到该名称的程序。

它经常在更新之后出现。rclone 在 1.62 版本中将 Linux 挂载从 FUSE 2 迁移到 FUSE 3（[rclone 更新日志](https://rclone.org/changelog/)），因此只有旧版 `fusermount` 的电脑无法再挂载。rclone 论坛上有人[在 Ubuntu 22.04 上使用 Dropbox 时](https://forum.rclone.org/t/fusermount3-not-found-in-path/37977)遇到它，也有人[在服务器刚升级后](https://forum.rclone.org/t/rclone-1-62-2-fatal-error-failed-to-mount-fuse-fs/37073)遇到它。

您可能在两个地方遇到它：

- **在终端中**，运行 `rclone mount` 之后，包括 RcloneView 中的 **Terminal** 选项卡。
- **在 RcloneView 的 Mount Manager 中**，挂载失败时状态为 **Error**，旁边显示 rclone 给出的原因。

在 Linux 上，RcloneView 的 **Mount type** 默认是 `nfsmount`，它通过本地 NFS 服务器进行挂接，而 `rclone mount` 使用 FUSE（[rclone 文档](https://rclone.org/commands/rclone_mount/)）。RcloneView 仍将 FUSE 列为在 Linux 上挂载的要求，并推荐 fuse3，因此无论哪种方式都请安装它。

## 原因与修复方法

| 原因 | 如何检查 | 修复方法 |
|---|---|---|
| 未安装 `fuse3` 软件包 | `command -v fusermount3` 没有任何输出 | 安装 `fuse3`（第 2 步） |
| 只安装了 FUSE 2 | `command -v fusermount` 会输出路径，而 `command -v fusermount3` 不会 | 安装 `fuse3`；仅有旧软件包是不够的 |
| rclone 运行在另一台机器或容器中 | RcloneView 的页脚显示的服务器地址不是 `127.0.0.1`，或者您用 Docker 启动 rclone | 在 rclone 运行的地方安装 `fuse3`，而不是在您操作的电脑上 |
| 已安装 `fuse3`，但 rclone 获得的 `$PATH` 较短 | 命令在终端中可用，但脚本或服务会失败 | 将 `fusermount3` 所在的文件夹添加到该脚本或服务的 `PATH` |
| 系统太旧，不提供 `fuse3` | 软件包管理器提示没有可安装的候选版本 | 升级系统，或使用第 4 步 |

## 分步修复

### 第 1 步 — 确认缺少 fusermount3

1. 在运行 rclone 的电脑上打开终端。在 RcloneView 中，可以使用窗口底部的 **Terminal** 选项卡。
2. 运行：

```bash
command -v fusermount3
```

现在您应该看到类似 `/usr/bin/fusermount3` 的路径，或者完全没有输出。没有输出表示缺少该程序：请继续第 2 步。如果看到路径，请跳到第 3 步。

### 第 2 步 — 安装 fuse3 软件包

1. 运行适用于您的发行版的命令：

| 发行版 | 命令 |
|---|---|
| Debian、Ubuntu 及其衍生版 | `sudo apt update && sudo apt install fuse3` |
| Fedora 及其衍生版 | `sudo dnf install fuse3` |
| Arch 及其衍生版 | `sudo pacman -S fuse3` |

2. 检查结果：

```bash
fusermount3 -V
```

现在您应该看到一行以 3 开头的版本号。该软件包在 [Debian](https://packages.debian.org/stable/fuse3)、[Fedora](https://packages.fedoraproject.org/pkgs/fuse3/fuse3/) 和 [Arch](https://archlinux.org/packages/extra/x86_64/fuse3/) 上都名为 `fuse3`（截至 2026 年 12 月）。在其他发行版上，请在软件包管理器中搜索 `fuse3`。

### 第 3 步 — 在 RcloneView 中重新挂载

如果挂载已经存在：

1. 在 **Remote** 选项卡中，点击 **Mount Manager**。
2. 找到状态为 **Error** 的那一行，点击 **Remount**。

如果您之前使用 `rclone mount`，并希望不必重新输入参数就得到同样的效果：

1. 在 **Mount Manager** 中，点击 **New mount**。
2. 选择您的 Google Drive 或 SFTP 远程，并用 **Browse** 选择其中的文件夹。
3. 选择 **Standard** 挂载类型。
4. 将 **Mount location** 设置为您拥有的空文件夹，例如 `/home/you/GoogleDrive`。
5. 点击 **Save and mount**。

现在您应该看到该行变为 **Mounted**。RcloneView 读取的 `rclone.conf` 与命令行使用的是同一种文件；要查找它所使用的文件，请打开 **Remote Manager**，并从其菜单中选择 **Where are my remotes saved?**。挂载窗口的说明见 [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

### 第 4 步 — 备选方案：无法安装 fuse3

这种情况出现在旧版系统和某些 NAS 系统上。有两种办法：

- **在桌面电脑上挂载，而不是在 NAS 上。** 将 NAS 添加为 [SFTP 远程](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)，并在装有 `fuse3` 的 Linux 电脑上挂载它。NAS 上不会有任何变化。
- **将旧的辅助程序链接到新名称。** rclone 论坛的用户[反馈称这在 Synology 上有效](https://forum.rclone.org/t/synoloy-nas-does-not-support-fuse3/36944)，但他们引用的 FUSE 邮件列表回复表示，这不是受支持的变通方法。请仅将其视为权宜之计，并只用在出了问题也无妨的机器上。

现在您应该至少在一台机器上有了可用的挂载，而且远程本身没有改动。

## 确认已修复

1. 在 **Mount Manager** 中，该行显示 **Mounted**，并且摘要行以 "0 need attention" 结尾。
2. 打开该行的 **⋯** 菜单，点击 **Open folder**。文件管理器会显示云端文件。
3. 将一个小文本文件复制到该文件夹，等待几秒，然后在 RcloneView 的 Explorer 中刷新同一个远程。该文件会出现在列表中。

<RvCta title="查明 Linux 挂载失败的原因" subtitle="RcloneView 在一张表中列出您的挂载，显示 rclone 给出的错误原因，并让您一键重新挂载。" bullets={["带有 Error 和 Remount 的 Mount Manager", "原生 .deb、.rpm 和 AppImage 构建", "应用启动时 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 如果接着出现其他消息

解决这个错误后，可能会暴露另一个错误。以下是常见的后续问题（第三方信息截至 2026 年 12 月）：

| 消息或症状 | 原因 | 修复方法 |
|---|---|---|
| `fusermount3: mount failed: Permission denied` | 根据 [rclone 文档](https://rclone.org/commands/rclone_mount/)，是较新 Ubuntu 版本中的 AppArmor 限制 | 文档建议使用 `sudo aa-disable /usr/bin/fusermount3`（来自 `apparmor-utils`）。这会移除该程序的 AppArmor 配置文件，因此仅在看到此消息时使用 |
| 仅在开启 **Allow other** 时挂载失败 | 在系统允许之前，FUSE 会拒绝该选项 | 关闭 **Allow other**，或像[一位论坛用户那样](https://forum.rclone.org/t/rclone-mount-fails-with-daemon-mode/44106)，在 `/etc/fuse.conf` 中删除 `user_allow_other` 前面的 `#` |
| `AppImages require FUSE to run` | AppImage 本身需要 FUSE 2，这是另一个独立的库 | 在 Ubuntu 22.04 及更高版本上，除 `fuse3` 外再安装 `libfuse2`（24.04 上为 `libfuse2t64`）（[AppImage 文档](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)），或使用 `.deb` 或 `.rpm` |

## 避免再次发生

- **安装应用时一并安装 `fuse3`。** 在新电脑上，请在首次挂载之前添加它。RcloneView 还需要 GTK+ 3 以及 X11 或 Wayland 桌面会话；它不能在没有屏幕的服务器上运行。
- **清理软件包时保留 `fuse3`。** 如果有工具提示要移除它，请记住您的挂载依赖于它。
- **让挂载自行恢复。** 编辑该挂载并打开 **Auto mount** (PLUS — 包含在 14 天免费试用中)，然后在 Settings → **General** 下启用 **Launch at login**。如果自动挂载失败，Mount Manager 会显示 **Disconnected** 或 **Error**，而不是只留给您一个没有任何说明的空文件夹。

## 仍未解决？

1. 打开 Settings → **Embedded Rclone**，勾选 **Enable rclone Logging**。
2. 将 **Log level** 设置为 **DEBUG**，然后点击 **Restart Embedded Rclone**。重启会停止正在运行的挂载和传输。
3. 再次尝试挂载。
4. 点击 **Open log folder**，查找 "failed to mount" 附近的行。

请将这些行以及您的发行版及其版本发布到 [forum.rcloneview.com](https://forum.rcloneview.com)。发布前请先删除账户名称和令牌。

## FAQ

**我还需要安装 rclone 吗？** 不需要。RcloneView 自带 rclone。只有 FUSE 软件包来自您的发行版。

**我需要重新添加 Google Drive 远程吗？** 不需要。该错误与您电脑上的一个程序有关，因此远程及其登录状态保持不变。

**可以从 AUR、Snap 或 Flathub 获取 RcloneView 吗？** 不可以。请从 rcloneview.com 下载 `.deb`、`.rpm` 或 `.AppImage`。

## 哪些免费，哪些需要 PLUS

- 手动挂载和卸载：免费。
- 带有错误原因和 **Remount** 的 Mount Manager：免费。
- 内置 Terminal 和 rclone 日志记录：免费。
- 启动时 Auto mount：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅 [价格](https://rcloneview.com/src/pricing.html)。

## 下一步

挂载正常工作后，请决定要在本地缓存多少内容：[重要的缓存设置](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview) 介绍了适用于挂载 Google Drive 的各项数值。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone mount 文档](https://rclone.org/commands/rclone_mount/) · [rclone 更新日志](https://rclone.org/changelog/) · [fusermount3 手册页](https://manpages.debian.org/bookworm/fuse3/fusermount3.1.en.html) · [AppImage：FUSE](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)

---

**相关指南：**

- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [启动时 Auto Mount — 在 RcloneView 中随时可用的云盘](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [修复 Linux 上缺失的系统托盘图标](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview)
- [修复云挂载中打开文件缓慢的问题](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
