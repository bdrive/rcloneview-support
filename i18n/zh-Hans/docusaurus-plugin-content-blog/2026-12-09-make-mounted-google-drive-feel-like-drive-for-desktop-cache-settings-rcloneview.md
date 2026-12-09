---
slug: make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview
title: "让挂载的 Google Drive 用起来像 Drive for Desktop：真正重要的缓存设置"
authors:
  - jay
description: "让 Windows 上挂载的 Google Drive 用起来像 Drive for Desktop：四个关键的 RcloneView 缓存设置、该填什么值，以及如何检查。"
keywords:
  - 让挂载的 Google Drive 用起来像 Drive for Desktop
  - rclone 挂载 Google Drive 缓存设置
  - Google Drive 挂载 Windows 盘符
  - vfs cache mode full Google Drive
  - 像 Google Drive for desktop 一样的 rclone 挂载
  - Google Drive 挂载打开文件慢
  - Folder listing cache time Google Drive
  - Maximum cache size rclone 挂载
  - 开机自动挂载 Google Drive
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

# 让挂载的 Google Drive 用起来像 Drive for Desktop：真正重要的缓存设置

:::tip[快速回答]

- 挂载 Google Drive 时，把 **Cache mode** 设为 `full`，**Maximum cache size** 设为磁盘能容纳的大小，并把 **Cache retention time** 和 **Folder listing cache time** 设得长一些。打开过一次的文件之后会从本地磁盘打开，接近 Drive for desktop 的流式传输模式。
- 在 RcloneView 1.7 或更高版本中，无需终端，四步完成：连接 Drive、创建挂载、设置四个缓存字段、保存并挂载。
- 挂载和所有缓存设置都是免费的。RcloneView 启动时自动挂载驱动器的功能是 Auto mount（PLUS）。

:::

你想不装 Drive for desktop，也能像它那样把 Google Drive 作为文件资源管理器中的盘符使用。用默认值挂载后，每次打开一个 30 MB 的 PDF 都要等很久，同事在网页上添加的文件也要几分钟后才出现。决定这两点的正是缓存设置。

<!-- truncate -->

## 开始之前

- **Windows** 和 **RcloneView 1.7 或更高版本**。下面的缓存字段从 1.7 起使用这些名称。
- **一个 Google Drive 远程。** 如果还没添加，第 1 步会介绍。
- **用于缓存的可用磁盘空间**，最好是 SSD。按每周使用的文件夹大小来规划，而不是整个 Drive。
- **大约 10 分钟。**

## 能从 Drive for desktop 复制什么，不能复制什么

Google 介绍了 Drive for desktop 的两种模式。在**流式传输**模式下，文件存放在云端，本地存储只用于你正在处理的文件以及最近或经常使用的文件。在**镜像**模式下，电脑上保存一份完整副本（[Google 云端硬盘帮助：流式传输和镜像文件](https://support.google.com/drive/answer/13401938)，截至 2026 年 12 月）。

rclone 挂载可以接近流式传输。在 rclone 的 `full` 缓存模式下，读取过的数据会保留在磁盘上，而且缓存文件是稀疏文件：如果应用只读取文件开头，就只存储那一部分（[rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching)）。它不是镜像。从未打开过的文件不在你的磁盘上，rclone 论坛的一位志愿者说得很直接：挂载[无法模拟 Google Drive 客户端](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539)。下面的设置能让常用文件用起来像本地文件。

## 第 1 步 — 连接 Google Drive

1. 在 **Remote** 选项卡中点击 **New Remote**，选择 **Google Drive**。
2. 在打开的浏览器中登录 Google 账号并允许访问。
3. 如果表单提示 rclone 的共享客户端 ID 可能很慢或返回 403，请按照 **How to create your own client ID** 操作，然后在远程中填入你的 `client_id` 和 `client_secret`。

现在你应该能在 **Remote Manager** 中看到这个 Google Drive 远程。对于整天都要用的驱动器，花十分钟创建自己的客户端 ID 是值得的：[使用自己的 Google Drive 客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

## 第 2 步 — 创建挂载

1. 在 **Remote** 选项卡中点击 **Mount Manager**，然后点击 **New mount**。
2. 选择你的 Google Drive 远程。若要挂载整个"我的云端硬盘"，路径留空；若要挂载 `Work` 这样的文件夹，用 **Browse** 选择。
3. 选择 **Standard** 卡片（"For opening and saving files, such as documents and photos"）。**Media streaming** 用于 Plex、Jellyfin 和视频播放器，并以只读方式挂载。
4. 在 **Basic** 中，把 **Mount location** 设为 `Auto` 或 `G:` 这样的空闲盘符。在 **Volume name** 中输入 `Google Drive` 之类的名称，让文件资源管理器显示易读的名字。

先不要保存。挂载窗口的完整说明见[将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

## 第 3 步 — 设置四个缓存字段

设置分为 **Basic / Cache / Playback / Folder listing / Writing / Permissions / Other** 几组。空字段会以灰色显示 rclone 自身的值。值使用 rclone 的语法，例如 `24h` 或 `20G`。

| 字段（组） | 填写 | 原因 |
|---|---|---|
| **Cache mode** (Cache) | `full` | RcloneView 的默认值是 `writes`，只缓存你保存的内容。`full` 还会保留读取过的内容，因此再次打开的 PDF 来自磁盘 |
| **Maximum cache size** (Cache) | 例如 `20G` | rclone 的默认值是不限制。请选择磁盘能腾出的大小 |
| **Cache retention time** (Cache) | 例如 `720h`（30 天） | rclone 的默认值是 `1h`：一小时未使用的文件会被清除，下次需要重新下载 |
| **Folder listing cache time** (Folder listing) | 例如 `24h` | rclone 的默认值是 `5m`。时间越长，打开文件夹时越多地从内存读取，而不是每次询问 Google |

1. 在 **Cache** 中，把 **Cache mode** 设为 `full`。
2. 填写 **Maximum cache size** 和 **Cache retention time**。
3. 在 **Folder listing** 中，填写 **Folder listing cache time**。

现在这四个字段应以黑色显示你填写的值，其他字段显示 rclone 的灰色默认值。

为什么在 Google Drive 上设置较长的文件夹列表时间是安全的：通过挂载所做的更改会立即显示；对于支持轮询的远程，rclone 会在轮询间隔 `--poll-interval`（默认 `1m`）内获取在其他地方所做的更改（[rclone mount 文档](https://rclone.org/commands/rclone_mount/)，截至 2026 年 12 月）。在 rclone 论坛上，一位志愿者指出 Google Drive 是支持轮询的远程，并[建议为 Drive 挂载使用远长于](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109) 24 小时的列表时间。如果缓存大小设得较小，文件只是会更早被移出缓存。Drive 中不会丢失任何内容。

## 第 4 步 — 保存并挂载

1. 点击 **Save and mount**。
2. 让窗口停留在 **Mount Manager** 列表上。

现在你应该看到新行的 **Status** 为 `Mounted`，**Mount point** 下显示盘符，汇总行也把它计为已挂载。

## 检查是否成功

1. 在 **Mount Manager** 中确认该行显示 **Mounted**。用 ⋯ 菜单 → **Open folder** 直接打开。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 RcloneView Mount Manager，列出带 Media streaming 标签、位于 M: 的 Google Drive:/Music 挂载和位于 P: 的 Home NAS Family Photos 挂载，状态均为 Mounted" class="img-large img-center" />

你的 Standard 挂载显示方式相同，只是没有 **Media streaming** 标签。

2. 在文件资源管理器中，挂载就是一个带有你设置的 **Volume name** 的普通驱动器，照片文件夹会像本地磁盘一样显示缩略图。

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Windows 文件资源管理器显示由 RcloneView 挂载的驱动器 Home NAS Family Photos (P:)，打开 2025 Summer 文件夹，有十二张大图标照片缩略图" class="img-large img-center" />

3. 打开一个大 PDF，关闭后再次打开。第二次会从缓存读取，而不是重新下载。
4. 在网页版 Google Drive 中添加一个文件。它应在 rclone 的轮询间隔（默认一分钟）内出现在文件资源管理器中，无需等待文件夹列表时间。

<RvCta title="可自行调校的盘符版 Google Drive" subtitle="RcloneView 把 Google Drive 挂载的所有 rclone 缓存选项都放在带标签的字段中，无需编写挂载命令即可设置缓存模式、大小和保留时间。" bullets={["手动挂载和缓存字段免费", "Mount Manager 显示状态和错误", "启动时 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步 — 登录时 G: 就已就绪

Drive for desktop 会随 Windows 启动。要获得同样的体验，在 **General settings** 中打开 **Launch at login**，然后从 ⋯ 菜单用 **Edit** 打开挂载并开启 **Auto mount**（PLUS — 包含在 14 天免费试用中）。这样 RcloneView 每次启动时都会自动挂载 `G:`。如果希望驱动器在屏幕上打开，也请开启 **Open in file manager after mounting**。更多内容：[开机自动挂载](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)。

如果开启了 **Auto mount** 的挂载没有挂上，Mount Manager 会将其标记为 **Disconnected**："Auto mount is on, but this is not mounted"。

## 出现问题时

| 现象 | 原因 | 解决 |
|---|---|---|
| 大文件每次打开都很慢 | **Cache mode** 为 `writes` 或 `off`，或 **Cache retention time** 仍为 `1h` | 设置 `full` 和更长的保留时间，然后重新挂载。参见[解决云挂载打开文件慢的问题](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| 系统盘被占满 | 使用 `full` 模式但未设置 **Maximum cache size** | 填写 `20G` 之类的大小。参见[解决 VFS 缓存磁盘已满错误](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| 文件夹打开很慢，或 Drive 返回 403 | rclone 的共享客户端 ID 被限流 | 创建自己的客户端 ID。参见[rclone 下 Google Drive 慢或 403](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| 网页上编辑过的文件几分钟后看起来仍是旧的 | 轮询已关闭（自定义标志设置了 `--poll-interval 0`），只有 **Folder listing cache time** 会刷新列表 | 删除该标志，或缩短 **Folder listing cache time** 并重新挂载。参见[解决挂载显示过期文件的问题](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview) |
| Mount Manager 中状态为 **Error** | rclone 无法挂载，例如盘符已被占用 | 阅读状态旁显示的原因，用 **Edit** 修正，然后点击 **Remount** |

## 常见问题

**能像镜像模式那样让所有文件离线可用吗？** 挂载做不到。如果需要把整个 Drive 放在磁盘上，请用 Copy 或单向 Sync 作业复制到本地文件夹，挂载则用于浏览。

**可以同时挂载两个 Google 账号吗？** 可以，每个远程一个挂载，各自有自己的盘符和缓存设置。

**缓存会占用我的 Google 存储空间吗？** 不会。它是你磁盘上的本地副本。

## 哪些免费，哪些需要 PLUS

- Google Drive 远程和自己的客户端 ID：免费。
- 挂载、Mount Manager 和所有缓存字段：免费。
- Launch at login 和 Open in file manager after mounting：免费。
- 启动时 Auto mount：PLUS。

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

使用这个驱动器一周后，看看缓存实际占用了多少，再调整 **Maximum cache size**。如果同一个 Drive 中的视频播放卡顿，可以像 [Plex VFS 缓存设置](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)中那样，用 **Media streaming** 卡片再挂载一次那个文件夹。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [Google 云端硬盘帮助：使用 Drive for desktop 流式传输和镜像文件](https://support.google.com/drive/answer/13401938) · [rclone mount](https://rclone.org/commands/rclone_mount/) · [rclone 论坛：让挂载的 Google Drive 像 Google 应用一样工作的设置](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539) · [rclone 论坛：Google Drive 远程的挂载标志](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)

---

**相关指南：**

- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [使用自己的 Google Drive 客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [开机自动挂载 — 在 RcloneView 中让云盘随时可用](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [解决挂载显示过期文件的问题 — Dir Cache Time 详解](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)
- [解决 VFS 缓存磁盘已满错误](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
