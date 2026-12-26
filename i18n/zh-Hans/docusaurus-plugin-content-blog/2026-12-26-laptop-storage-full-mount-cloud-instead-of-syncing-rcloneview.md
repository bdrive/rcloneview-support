---
slug: laptop-storage-full-mount-cloud-instead-of-syncing-rcloneview
title: "笔记本 SSD 满了？把云端挂载为驱动器，而不是同步所有内容"
authors:
  - tayson
description: "笔记本 SSD 被同步的云端文件占满？用 RcloneView 将 Google Drive、OneDrive 或 Dropbox 挂载为驱动器，限制缓存大小，再安全删除本地副本。"
keywords:
  - '笔记本 SSD 满了 将云端挂载为驱动器'
  - '笔记本存储空间不足 云同步'
  - '挂载云存储而不是同步'
  - '不同步直接挂载 Google Drive'
  - '将 OneDrive 挂载为盘符'
  - '将 Dropbox 挂载为网络驱动器'
  - '防止云同步占满 SSD'
  - 'rclone 挂载 缓存大小 笔记本'
  - 'RcloneView 挂载'
tags:
  - RcloneView
  - mount
  - google-drive
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 笔记本 SSD 满了？把云端挂载为驱动器，而不是同步所有内容

:::tip[快速解答]

- 在 RcloneView 中挂载 Google Drive、OneDrive 或 Dropbox。文件留在云端，您从文件资源管理器或 Finder 中打开，磁盘上只保留一份由您决定大小的缓存。
- 五个步骤，无需终端：连接云端、创建挂载、限制缓存、挂载，然后按正确顺序删除旧的同步副本。打开文件需要网络连接。
- 挂载和缓存设置是免费的。启动时自动重新挂载属于 Auto mount (PLUS)。

:::

您的笔记本只有 256 GB SSD，而 Google Drive、OneDrive 和 Dropbox 的同步文件夹占去了大半。一周里您大概只打开其中十来个文件，但每个文件都在磁盘上有一份完整副本。您希望它们触手可及，只是不想全部存两遍。

<!-- truncate -->

## 开始之前

- 在 Windows、macOS 或 Linux 上安装 **RcloneView 1.7 或更高版本**。
- **挂载驱动（如果您的系统需要）。** Windows 挂载使用 WinFsp；如果尚未安装，挂载窗口会显示其网址。Linux 需要 FUSE（推荐 fuse3）和桌面会话。macOS 使用内置的 NFS 客户端，无需另外安装。
- 供缓存使用的 **几 GB 可用空间**。
- **一份需要离线使用的文件夹清单。** 这些文件夹应继续同步。没有网络连接时，挂载无法打开文件。

## 同步、仅在线或挂载：什么在占用您的磁盘

| 方式 | SSD 上存放的内容 | 能否离线使用 |
|---|---|---|
| 完全同步，即 Google Drive 的“镜像” | 每个文件的完整副本 | 能 |
| 云服务自带应用中的仅在线文件 | 您打开过的文件，直到您将其改回仅在线 | 仅限打开过的文件 |
| RcloneView 挂载 | 一份由您设定大小上限的缓存 | 不能，请视为在线使用 |

如果您只用一个云端并且喜欢它的应用，仅在线文件可能就够了（步骤 5）。如果您有多个云端、希望为每个云端设定缓存上限，或者不想同时运行三个同步应用，挂载更合适。

rclone 论坛上有位用户希望挂载的 Google Drive 能像 Google 客户端那样把所有内容都保留在磁盘上，得到的答复是[挂载做不到](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539)。而对空间已满的笔记本来说，这正是目的所在。

## 步骤 1 — 连接您的云端

1. 在 **Remote** 选项卡中点击 **New Remote**。
2. 选择 **Google Drive**、**Microsoft OneDrive** 或 **Dropbox**，并为其命名。
3. 在打开的浏览器窗口中登录您的账号并允许访问。

现在您应该能在 **Remote Manager** 中看到每个云端。[自动登录指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)展示了登录界面。对于每天都要使用的 Google Drive，请[创建自己的客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)，因为 rclone 的共享 ID 可能较慢。

## 步骤 2 — 创建挂载

1. 在 **Remote** 选项卡中点击 **Mount Manager**，然后点击 **New mount**。
2. 选择远程。要挂载整个云端，请将路径留空；要选择单个文件夹，请使用 **Browse**。
3. 选择 **Standard** 卡片，它适用于打开和保存文档与照片。**Media streaming** 以只读方式挂载，因此这里不用它。
4. 在 **Basic** 下设置 **Mount location**。在 Windows 上，保留 `Auto` 或选择一个空闲盘符。
5. 输入 **Volume name**，例如 `Work Drive`。

现在您应该看到远程和位置都已填好。先不要保存。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Windows 版 RcloneView 的 Mount 窗口，Mount location 列表已展开，显示 Auto、空闲盘符、标记为本地驱动器的 C: 和 D:，以及已被 Google Drive 挂载占用的 M:" class="img-large img-center" />

*Windows 界面。在 macOS 和 Linux 上，挂载位置是文件夹而不是盘符：使用 **Browse** 选择一个空文件夹。*

其他选项请参阅[挂载指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

## 步骤 3 — 限制缓存，让挂载保持小巧

挂载仍会占用一些磁盘空间。占用多少由 **Cache** 组中的这三个字段决定。

| 字段 | SSD 将满时的设置 | 作用 |
|---|---|---|
| **Cache mode** | `writes`（RcloneView 的默认值） | 只读取的文件直接来自云端。您编辑或保存的文件会先经过磁盘再上传 |
| **Maximum cache size** | `5G` | 如果不填，rclone 不设上限 |
| **Cache retention time** | 留空（rclone 的默认值为 `1h`） | 超过这段时间无人访问的缓存文件会被清除 |

1. 打开 **Cache** 组，确认 **Cache mode** 为 `writes`。
2. 在 **Maximum cache size** 中输入 `5G`。

现在您应该在该字段中看到您设定的大小，空字段中则以灰色显示 rclone 的默认值。

这个上限并不是一堵硬墙。rclone 会定期检查，并且无法清除正在打开的文件（[rclone mount：VFS 文件缓存](https://rclone.org/commands/rclone_mount/#vfs-file-caching)，截至 2026 年 12 月）。请留一些余量。

## 步骤 4 — 挂载并用真实文件测试

1. 点击 **Save and mount**。
2. 在 **Mount Manager** 中查看该行的 **Status**。
3. 打开 ⋯ 菜单并点击 **Open folder**。
4. 从挂载中打开一个文档，改一个词，保存并关闭。
5. 在云服务的网站上查看同一个文件。

现在您应该在列表中看到 **Mounted**，并能在线看到您的修改。rclone 会在文件关闭并闲置几秒后才上传，所以请稍等片刻。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 版 RcloneView 的 Mount Manager，Google Drive 的 Music 文件夹挂载在 M:，Home NAS 的 Family Photos 文件夹挂载在 P:，两者状态均为 Mounted" class="img-large img-center" />

*Windows 界面。在 macOS 和 Linux 上，**Mount point** 列显示的是文件夹路径。*

对每个占用您磁盘的云端重复步骤 1 到 4。

## 步骤 5 — 按正确顺序删除同步副本

:::danger[不要从仍在同步的文件夹中删除文件]
同步应用保持连接时，删除其文件夹中的文件也会在云端将其删除。挂载的驱动器也是如此：它显示的就是真实的云端文件。
:::

1. 等待每个同步应用完成。其状态应显示没有待处理的内容。
2. 打开云服务的网站，确认您最近的文件都在那里。
3. 为每个云端选择其中一列：

| 云端 | 保留应用，释放空间 | 停用应用 |
|---|---|---|
| Google Drive | Settings > Preferences > Folders from Drive > **Stream files**，退出 Drive for desktop，然后删除旧的镜像文件夹（[Google](https://support.google.com/drive/answer/13401938)） | 执行相同操作，之后不再打开 Drive for desktop |
| OneDrive | 右键点击文件夹 > **Free up space**（[Microsoft](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)） | OneDrive 设置 > **Account** > **Unlink this PC**（macOS 上为 **Unlink this Mac**）（[Microsoft](https://support.microsoft.com/en-us/office/turn-off-disable-or-uninstall-onedrive-f32a17ce-3336-40fe-9c38-6efb09f944b0)），然后删除本地文件夹 |
| Dropbox | 右键点击文件夹 > **Make online-only**（[Dropbox](https://help.dropbox.com/sync/make-files-online-only)） | 卸载应用，文件夹会留在磁盘上，然后将其删除（[Dropbox](https://help.dropbox.com/installs/uninstall-dropbox)） |

*各厂商菜单截至 2026 年 12 月。*

**删除 OneDrive 文件夹前请先确认这一点。** 如果 OneDrive 备份了您的桌面、文档或图片，这些文件就位于 OneDrive 文件夹内。停止备份时，Windows 会询问是仅保留在 OneDrive 中还是仅保留在您的电脑上；在 Mac 上，它们会留在 OneDrive 文件夹中（[Microsoft](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)）。请先把要留在笔记本上的内容移出来，或者使用 **Free up space** 并保留应用。

清空回收站后，您应该看到可用空间增加，而所有文件仍在云服务的网站上。

## 检查是否成功

1. 在文件资源管理器或 Finder 中打开挂载的驱动器，浏览几个文件夹。
2. 现在查看一次系统磁盘的可用空间，几天后再看一次。如果持续减少，请调低 **Maximum cache size**。

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Windows 文件资源管理器打开了由 RcloneView 挂载的驱动器 Home NAS Family Photos (P:)，2025 Summer 文件夹中显示十二张照片缩略图" class="img-large img-center" />

*Windows 文件资源管理器中挂载的 NAS 文件夹；云端挂载的打开方式相同。在 macOS 和 Linux 上，它会以文件夹形式打开。*

<RvCta title="让云端成为驱动器，而不是副本" subtitle="RcloneView 在一个窗口中挂载 Google Drive、OneDrive 和 Dropbox，并可为每个挂载单独设定缓存上限。" bullets={["手动挂载免费", "每个挂载的缓存大小上限", "启动时 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步 — 重启后驱动器依然就绪

重启后，手动挂载需要从 **Mount Manager** 或托盘图标重新启动。若想省去这一步：

1. 在 **General settings** 中打开 **Launch at login**。
2. 在 **Mount Manager** 中卸载该驱动器，打开 ⋯ 菜单并点击 **Edit**。
3. 打开 **Auto mount** (PLUS — 包含在 14 天免费试用中) 并保存。

下次登录后，您应该会看到驱动器恢复。如果没有，Mount Manager 会将该行标记为 **Disconnected**。

删除同步副本后，云端可能保存着您文件的最后一份副本。请用 **Copy** 作业将其备份到外接硬盘或第二个云端：自己手动运行是免费的，每周自动运行则使用 Job Scheduling (PLUS)。

## 出现问题时

| 现象 | 原因 | 解决方法 |
|---|---|---|
| 磁盘又满了 | **Maximum cache size** 为空，或者 **Cache mode** 为 `full` 且上限较高 | 设置更小的值并重新挂载。请参阅[修复 VFS 缓存磁盘已满错误](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| 30 MB 的 PDF 每次打开都很慢 | 在 `writes` 模式下，每次读取都来自云端 | 使用 `full` 并设定大小上限，它也会保留您读取过的内容。请参阅[修复文件打开缓慢](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| 在火车或飞机上打不开文件 | 挂载没有网络连接 | 让这些文件夹保持同步，或在出发前将它们复制到磁盘 |
| 状态显示 **Error** | rclone 无法挂载，例如盘符已被占用 | 阅读该行中的原因，用 **Edit** 修正，然后点击 **Remount** |
| 修改还没有出现在网上 | 上传完成前笔记本进入睡眠或 RcloneView 被关闭 | 用相同设置重新挂载该驱动器；rclone 会继续未完成的上传 |

## FAQ

**我可以从挂载中运行程序或编辑视频吗？** 它很适合文档和照片。对于视频项目和数据库，请将工作文件复制到 SSD，完成后再放回去。

## 哪些免费，哪些需要 PLUS

- 连接云端、手动挂载和 Mount Manager：免费。
- 缓存模式、大小和保留时间设置：免费。
- 启动时 Auto mount：PLUS。
- 您自己运行的 Copy 作业：免费。Job Scheduling：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅 [价格](https://rcloneview.com/src/pricing.html)。

## 下一步

从占用空间最多的云端开始，用几天它的挂载，然后删除该云端的本地副本。准备长期这样使用时，请参考[启动时自动挂载](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone mount](https://rclone.org/commands/rclone_mount/) · [Google Drive 帮助：流式传输和镜像文件](https://support.google.com/drive/answer/13401938) · [Microsoft：OneDrive 文件随选](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e) · [Dropbox：仅在线文件](https://help.dropbox.com/sync/make-files-online-only)

---

**相关指南：**

- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [启动时自动挂载 — 在 RcloneView 中随时可用的云端驱动器](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [让挂载的 Google Drive 用起来像 Drive for Desktop：关键缓存设置](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [修复 VFS 缓存磁盘已满错误](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
