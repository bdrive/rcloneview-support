---
slug: mountpoint-path-already-exists-windows-folder-mount-rcloneview
title: "“mountpoint path already exists”— 修复在 Windows 上挂载到文件夹时的错误"
authors:
  - steve
description: "修复 Windows 上的“mountpoint path already exists”：挂载文件夹不能事先存在。找出该位置有什么，稳妥地移除，然后在 RcloneView 中重新挂载。"
keywords:
  - '在 Windows 上挂载到文件夹时出现 "mountpoint path already exists"'
  - mountpoint path already exists
  - rclone 挂载到文件夹 Windows
  - failed to mount FUSE fs Windows
  - WinFsp mount point in use
  - 把 OneDrive 挂载到文件夹
  - 把 Dropbox 挂载到文件夹 Windows
  - rclone mount C 盘文件夹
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

# "mountpoint path already exists" — 修复在 Windows 上挂载到文件夹时的错误

:::tip[快速解答]

- 在 Windows 上，要挂载到的文件夹**不能**事先存在。只创建父文件夹（`C:\Clouds`），不要创建最后一级文件夹（`C:\Clouds\OneDrive`），然后重新挂载。
- 四个步骤，两条简短命令。如果文件夹里有文件，请换一个新名称，而不是删除它。切勿删除 OneDrive 或 Dropbox 应用正在同步的文件夹。
- 手动挂载和 Mount Manager 免费。启动时挂载属于 Auto mount (PLUS)。

:::

您希望在 `C:\Clouds\OneDrive` 这样的路径打开 OneDrive 或 Dropbox，而不是再占用一个盘符。于是您按常理先建好了文件夹。结果挂载无法启动，而它抱怨的那个文件夹是空的。

<!-- truncate -->

## “mountpoint path already exists”的含义

完整的一行如下所示，末尾是您自己的路径：

```text
Fatal error: failed to mount FUSE fs: mountpoint path already exists: C:\tmp\mount
```

您可能在终端运行 `rclone mount` 后看到它，也可能在 RcloneView 的 **Mount Manager** 中看到：失败的挂载状态会变为 **Error**，并显示 rclone 给出的原因。

在这一点上，Windows 和 Linux 的行为正好相反。在 Linux 和 macOS 上，rclone 挂载到已经存在的空文件夹。在 Windows 上，路径必须是“现有父目录或驱动器下一个不存在的子目录”（[rclone mount 文档](https://rclone.org/commands/rclone_mount/)，截至 2027 年 1 月）。最后一级文件夹由挂载自己创建。如果已经有同名的内容，哪怕是空文件夹，rclone 也会停止。

这也是文件夹为空仍无济于事的原因。在关于这条消息的 [rclone 论坛帖子](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812)中，用户的文件夹里没有数据，也没有其他 rclone 在运行。得到的建议是删除该文件夹，再重新运行挂载。

## 原因与解决方法

| 原因 | 如何检查 | 解决方法 |
|---|---|---|
| 您自己创建了挂载文件夹 | 显示为 `<DIR>`，且为空 | 移除空文件夹（第 3 步） |
| 文件夹里有文件 | 显示为 `<DIR>`，且有内容 | 保持不动，挂载到新名称（第 4 步） |
| 该路径是您的 OneDrive 或 Dropbox 同步文件夹 | 它是同步应用使用的文件夹，例如 `C:\Users\you\OneDrive` | 选择其他路径。不要删除这个文件夹 |
| 另一个挂载正在使用该路径 | 显示为 `<JUNCTION>` | 卸载另一个挂载（第 2 步） |
| 脚本或程序会重新创建该文件夹 | 移除后又出现 | 从脚本中删除 `mkdir` 那一行，或使用其他路径 |

## 分步修复

示例以 `C:\Clouds` 作为父文件夹，以 `C:\Clouds\OneDrive` 作为挂载路径。请把两者都换成您自己的。

### 第 1 步 — 查看该路径上有什么

1. 打开“开始”菜单，输入 `cmd`，然后打开 **Command Prompt**（命令提示符）。
2. 列出父文件夹的内容，包括隐藏项目：

```bat
dir /a "C:\Clouds"
```

现在您应该在 `OneDrive` 旁边看到以下三种情况之一：

- `<DIR>`：有一个普通文件夹挡在那里。转到第 3 步。
- `<JUNCTION>`：一个链接，在[论坛上贴出的目录列表](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812)中，已挂载的文件夹就是这样显示的。转到第 2 步。
- 完全没有 `OneDrive` 这一行：路径是空闲的。转到第 4 步。

如果 Windows 连 `C:\Clouds` 本身都找不到，请创建它。父文件夹必须存在。

### 第 2 步 — 释放仍在使用该文件夹的挂载

1. 在 RcloneView 中打开 **Remote** 选项卡，点击 **Mount Manager**。
2. 在 **Mount point** 列中查找相同的路径。如果该行显示 **Mounted**，请关闭从中打开的所有文件，然后点击 **Unmount**。
3. 如果您是在终端中用 `rclone mount` 启动的挂载，请转到该窗口并按 `Ctrl+C`。
4. 再次运行第 1 步中的 `dir` 命令。

现在您应该看不到 `OneDrive` 这一行了。如果还留有普通的 `<DIR>`，请继续第 3 步。

不要在任务管理器中把找到的每个 `rclone.exe` 都结束掉。RcloneView 运行着自己的 rclone，停止它会中断您的其他挂载和传输。

### 第 3 步 — 移除空文件夹

**如果这是 OneDrive 或 Dropbox 应用正在同步的文件夹，请就此停下。** 删除其中的仅联机文件，也会把它从云端和您的其他设备上删除（[Microsoft](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows)、[Dropbox](https://help.dropbox.com/sync/make-files-online-only)）。请转到第 4 步，使用其他路径。

否则，在 **Command Prompt** 中运行：

```bat
rmdir "C:\Clouds\OneDrive"
```

请原样输入，不要加 `/s`。普通的 `rmdir` 会拒绝删除含有文件的文件夹，并返回 `The directory is not empty`（[Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir)）。因此在这里它比 Delete 键更合适。加上 `/s` 会把内容一并删除。

现在您应该看不到任何消息，文件夹也已消失。如果看到“not empty”，请保留该文件夹，并在下一步中使用新名称。

### 第 4 步 — 挂载到尚不存在的路径

1. 在 **Mount Manager** 中，打开失败那一行的 **⋯** 菜单，点击 **Edit**。如果是第一次挂载，则点击 **New mount**。
2. 选择 **Standard**。然后选择 **Remote**；如果只需要其中一个文件夹，再选择 **Remote path**。
3. 在 **Mount location** 下勾选 **Mount to local path**，并输入完整路径，例如 `C:\Clouds\OneDrive`。不要创建最后一级文件夹。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Windows 上 RcloneView 的 Mount 窗口 Basic 部分，显示 Remote、Remote path、设为 M: 盘的 Mount location，以及旁边未勾选的 Mount to local path 复选框" class="img-large img-center" />

*截图显示的是挂载到盘符 M: 的 Media streaming 挂载。要挂载到文件夹，请勾选盘符旁边的 **Mount to local path**。*

4. 保持 **Network drive** 关闭。rclone 的网络驱动器模式支持盘符，不支持文件夹路径（[rclone 文档](https://rclone.org/commands/rclone_mount/)）。
5. 点击 **Save and mount**。

现在您应该看到该行变为 **Mounted**。其他字段的说明见[把云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

**不需要文件夹路径？** 不要勾选 **Mount to local path**，并让 **Mount location** 保持为 `Auto`。系统会分配一个空闲盘符，也就不会因文件夹而出现这个错误。如果是盘符本身冲突，请参阅[修复挂载盘符冲突](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)。

## 确认已修复

1. 在 **Mount Manager** 中，**Status** 为 **Mounted**，**Mount point** 显示您的文件夹路径，底部那一行以“0 need attention”结尾。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 RcloneView Mount Manager，两行状态均为 Mounted，包含 Source、Mount point、Method 和 Auto 列，以及摘要 2 mounts、2 mounted、0 need attention" class="img-large img-center" />

*这两个挂载使用的是盘符。如果挂载到文件夹，**Mount point** 列会改为显示路径。*

2. 打开 **⋯** 菜单，点击 **Open folder**。文件资源管理器会显示您的 OneDrive 或 Dropbox 文件。
3. 卸载后再挂载一次。如果第二次也成功，说明没有什么在背后重新创建该文件夹。

<RvCta title="把 OneDrive 或 Dropbox 挂载到文件夹" subtitle="RcloneView 让您在表单中输入文件夹路径，挂载失败时，Mount Manager 会显示 rclone 给出的原因。" bullets={["文件夹路径或盘符", "错误原因和 Remount 按钮", "启动时 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 如果出现其他消息

| 消息或现象 | 原因 | 解决方法 |
|---|---|---|
| `Cannot create WinFsp-FUSE file system: mount point in use` | 同一个问题，由[旧版 rclone](https://forum.rclone.org/t/windows-rclone-mount-refuses-pathname-mount-point-winfsp-issue/15264) 报告 | 按第 1 至 4 步操作 |
| `--allow-non-empty flag does nothing on Windows` | 该标志是从 Linux 指南中复制来的。它[在 Windows 上不受支持](https://rclone.org/commands/rclone_mount/) | 删除它。它无法让 rclone 使用现有文件夹 |
| 最后一级文件夹已不存在，挂载仍然失败 | 父文件夹或其所在驱动器不存在 | 创建父文件夹，或重新连接驱动器 |
| **Sign-in failed** | SFTP、FTP、WebDAV 或 SMB 远程的密码被拒绝 | 点击 **Edit Remote**，更正后点击 **Retry** |

## 避免再次发生

- **为挂载固定一个父文件夹。** 只创建一次 `C:\Clouds`，并且不要在其中手动创建任何内容。
- **给每个挂载起不同的名称**，例如 `C:\Clouds\OneDrive` 和 `C:\Clouds\Dropbox`。两个挂载不能共用一个路径。
- **避开同步文件夹。** 如果装有 OneDrive 或 Dropbox 应用，不要在它管理的文件夹内挂载。
- **让 RcloneView 启动挂载。** 在 `rclone mount` 之前运行 `mkdir` 的批处理文件，会让这个错误在每次登录时重现。请编辑挂载并开启 **Auto mount** (PLUS — 包含在 14 天免费试用中)，然后在 **General** 设置中开启 **Launch at login**。

## 仍未解决？

1. 转到 Settings → **Embedded Rclone**，勾选 **Enable rclone Logging**。
2. 把 **Log level** 设为 **DEBUG**，然后点击 **Restart Embedded Rclone**。这会停止正在运行的挂载和传输。
3. 再试一次挂载，然后点击 **Open log folder**，找到包含“mountpoint”的行。

请把这些行以及对父文件夹运行 `dir /a` 的输出发布到 [forum.rcloneview.com](https://forum.rcloneview.com)。请先去掉名称和令牌。

## FAQ

**移除空文件夹会删除我的云端文件吗？** 您为挂载而创建的空文件夹与云端没有关联。在移除任何内容之前，请确认那里没有挂载任何东西，并且它不是同步应用的文件夹。

**可以在一个文件夹下挂载多个云端吗？** 可以。为每个云端添加一个挂载，并在同一父文件夹下为每个挂载指定各自的子文件夹名称。

## 哪些免费，哪些需要 PLUS

- 手动挂载到文件夹或盘符：免费。
- 带有错误原因和 **Remount** 的 Mount Manager：免费。
- rclone 日志记录：免费。
- 启动时 Auto mount：PLUS。

PLUS 功能包含在 14 天免费试用中。请查看[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果从新文件夹打开文件很慢，接下来请检查[缓存模式设置](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone mount 文档](https://rclone.org/commands/rclone_mount/) · [Microsoft：rmdir](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir) · [Microsoft：OneDrive 文件随选](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) · [Dropbox：仅在线文件](https://help.dropbox.com/sync/make-files-online-only)

---

**相关指南：**

- [把云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [修复 Windows 上的挂载盘符冲突](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [修复启动时 Auto Mount 不工作的问题](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [修复云端挂载打开文件缓慢的问题](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
