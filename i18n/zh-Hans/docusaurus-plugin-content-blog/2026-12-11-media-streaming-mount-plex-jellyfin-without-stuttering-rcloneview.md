---
slug: media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview
title: "不卡顿的 Plex 和 Jellyfin rclone 挂载：Media streaming 挂载 — Google Drive、B2 或 SFTP"
authors:
  - morgan
description: "在 RcloneView 中用 Media streaming 挂载类型为 Plex 和 Jellyfin 设置 rclone 挂载：自动填好缓存和预读值，只读，无需输入任何参数。"
keywords:
  - 不卡顿的 Plex 和 Jellyfin rclone 挂载
  - Media streaming 挂载 RcloneView
  - rclone 挂载 Plex 卡顿
  - rclone 挂载 Jellyfin 缓冲
  - Plex Google Drive 挂载设置
  - Jellyfin Backblaze B2 挂载
  - 用于 Plex 媒体库的 SFTP 挂载
  - rclone vfs read ahead Plex
  - Mount Manager RcloneView
  - 媒体服务器用的只读云挂载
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

# 不卡顿的 Plex 和 Jellyfin rclone 挂载：Media streaming 挂载 — Google Drive、B2 或 SFTP

:::tip[快速回答]

- 在 RcloneView 1.7 或更高版本中，创建挂载时选择 **Media streaming**。它会填好适合视频播放器的缓存和预读值，并以只读方式挂载文件夹，无需手动调整 VFS 参数。
- 在 Mount Manager 中四步完成，无需终端：选择远程文件夹，选择 **Media streaming**，设置挂载位置，然后点击 **Save and mount**。请先添加好远程（Google Drive、Backblaze B2 或 SFTP）。
- 挂载和 Mount Manager 是免费的。每次启动时自动重新挂载需要 **Auto mount**（PLUS）。

:::

你把电影和剧集库放在 Google Drive、Backblaze B2 存储桶或通过 SFTP 访问的机器上，Plex 或 Jellyfin 通过 rclone 挂载读取它。剧集跳帧、停下来缓冲，或者要半分钟才开始播放，而每个论坛帖子给出的都是一串不同的 `--vfs-*` 参数。

<!-- truncate -->

## 新功能

在 Windows、macOS 和 Linux 上的 RcloneView 1.7 或更高版本中，新建和编辑挂载窗口以两张卡片开始。**Standard** 是"For opening and saving files, such as documents and photos"。**Media streaming** 填入缓存和预读值，"so Plex, Jellyfin and video players can read videos without stuttering"。它还会以只读方式挂载，并根据磁盘可用空间确定最大缓存大小。Mount Manager 会为这类挂载加上"Media streaming"标签。两张卡片在 Windows、macOS 和 Linux 上都是免费的。

预设改变的是读取路径。rclone 会在播放器之前预先读取 `--buffer-size` 加 `--vfs-read-ahead` 的数据，前者在内存中，后者在磁盘上（[rclone mount 文档](https://rclone.org/commands/rclone_mount/)，截至 2026 年 12 月）。Media streaming 卡片会替你填好缓存和预读值。各缓存模式的作用请阅读[用 RcloneView 的 VFS 缓存优化 Plex 性能](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)；本文只讲设置。

## 开始之前

- RcloneView 1.7 或更高版本，安装在运行 Plex Media Server 或 Jellyfin 的同一台电脑上。挂载是本地文件夹或盘符，所以媒体服务器必须在它旁边。RcloneView 是桌面应用，需要显示器；在无头服务器上，请直接在该服务器上使用 rclone 命令行。
- 已添加存放媒体库的远程：Google Drive（在浏览器中登录）、Backblaze B2（Application Key ID 和 Application Key，见 [Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)）或 SFTP（主机和 SSH 登录，见 [SFTP 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)）。
- 用于缓存的磁盘可用空间。预设根据可用空间确定缓存大小，系统盘快满时可用的缓存空间就很少。
- 大约五分钟。

## 第 1 步 — 打开 Mount Manager 并新建挂载

1. 点击 **Remote** 选项卡，然后点击 **Mount Manager**。
2. 点击 **New mount**。
3. 选择远程，然后用 **Browse** 选择媒体库文件夹，例如 `Movies` 或 `Music`。

现在应看到已填好远程路径的挂载窗口。也可以从资源管理器开始：选中文件夹并点击面板工具栏中的 Mount 图标，如[挂载指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)所示。

## 第 2 步 — 选择 Media streaming

1. 在窗口顶部点击 **Media streaming** 卡片。
2. 缓存和预读字段保持预设填入的值。空字段会以灰色显示 rclone 自己的值，你不需要输入任何内容。

现在应看到 **Media streaming** 已选中，**Read only** 已打开。

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="macOS 上的 RcloneView 挂载窗口：已选择用于 Plex 和 Jellyfin 的 Media streaming 类型，只读并已填好缓存和预读值，Google Drive /Music 的挂载位置为 /Users/Shared/RcloneView/Music，并显示关于共享 client ID 的提示" class="img-large img-center" />

`client_id` 为空的 Google Drive 远程会显示截图中的提示：rclone 的共享 client ID 可能很慢或返回 403。媒体库会列出大量文件夹，因此在让 Plex 指向挂载之前，请按照[使用你自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 操作。

## 第 3 步 — 设置挂载位置

1. 在 **Mount location** 中，Windows 上保留 **Auto** 以分配盘符，或从列表中选择一个。macOS 和 Linux 上点击 **Browse**，选择一个空文件夹，例如 `/Users/Shared/RcloneView/Movies`。
2. 对于会收到新文件的 SFTP 媒体库，在挂载设置中设置 **Refresh new files**，这样新剧集无需重新挂载即可显示。在 Windows 上，当 cmount 作为单独进程运行时此选项不可用。

现在应在 **Mount location** 下看到实际路径（Windows 上还有资源管理器中的驱动器名称）。在 macOS 上，Media streaming 始终使用 nfsmount，因此无需额外安装任何东西。

## 第 4 步 — 保存并挂载

1. 点击 **Save and mount**。

现在应在 Mount Manager 中看到状态为 **Mounted** 并带有"Media streaming"标签的行。

## 检查是否成功

1. 在 Mount Manager 中查看汇总行："\{n\} mounts · \{m\} mounted · 0 need attention"。
2. 点击该行的 **⋯**，然后点击 **Open folder**。媒体库文件夹会在 Finder 或文件资源管理器中打开。
3. 使用 **⋯** → **Copy path**，把该路径粘贴到 Plex 或 Jellyfin 媒体库的文件夹列表中。
4. 从头到尾播放一个较长的文件，然后向前跳转一次。

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS 上的 RcloneView Mount Manager：带 Media streaming 标签的 Google Drive:/Music 挂载到 /Users/Shared/RcloneView/Music，Home NAS:/Family Photos 也已挂载，两者均为 nfsmount 且状态为 Mounted，汇总为 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

如果挂载断开，状态会变为 **Error** 并显示 rclone 给出的原因和时间，点击 **Remount** 按钮即可恢复。

<RvCta title="为 Plex 挂载你的媒体库" subtitle="选择 Media streaming 后，RcloneView 会填好视频播放所需的缓存和预读值，无需手写 VFS 参数即可挂载媒体库。" bullets={["Media streaming 挂载类型，只读", "Mount Manager 显示状态并可 Remount", "启动时 Auto mount（PLUS）"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

- **在媒体服务器启动前准备好媒体库。** 在挂载窗口中打开 **Auto mount**（PLUS — 包含在 14 天免费试用中）。之后只要挂载缺失，Mount Manager 就会显示 **Disconnected**（"Auto mount is on, but this is not mounted"），夜间重启过的服务器一眼就能发现。[启动时 Auto Mount](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview) 有详细步骤。
- **要把服务器迁移到另一台电脑？** 在 Remote Manager 中打开提示为"Back up or restore remotes"的菜单，使用 **Export remotes to a file…**（Remote Import & Export（PLUS），7 天试用），然后在新电脑上使用 **Import remotes from a file…**。除非勾选了 **Leave out passwords and tokens**，否则请妥善保管该文件。

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| Plex 无法添加文件或删除媒体 | Media streaming 挂载设计上就是只读的 | 用资源管理器或同步作业添加文件，或另建一个用于写入的 **Standard** 挂载 |
| Mount Manager 中状态为 **Error** | 连接断开；会显示 rclone 的原因 | 点击 **Remount**；SFTP 出现 **Sign-in failed** 时，使用 **Edit Remote**，然后 **Retry** |
| Google Drive 列表很慢或返回 403 | 远程使用的是 rclone 的共享 client ID | [创建你自己的 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 并在 Edit Remote 中填入 |
| 重启后 Plex 媒体库为空 | 服务器启动时挂载尚未挂上 | 在 Mount Manager 中挂载后重新扫描；或打开 Auto mount（PLUS） |
| 只有一台设备卡顿 | 可能不是挂载的问题：在一个 [rclone 论坛帖子](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148)中，日志显示是从缓存播放的，发帖人随后怀疑是浏览器播放器 | 修改挂载设置前，先在另一个播放器上测试同一文件 |

## 常见问题

**仍然在缓冲，是挂载的问题吗？** 先查清时间花在哪里。在一个 [rclone 论坛帖子](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)中，日志显示文件已在缓存中，问题因此转向服务器、到播放器的网络或转码。确认 Plex 是直接播放还是转码，以及服务器和播放器是否相距很远。

**可以修改预设填入的值吗？** 可以。设置分为 Basic、Cache、Playback、Folder listing、Writing、Permissions 和 Other 几组，所有字段都可以编辑。

**Jellyfin 和其他播放器也能用吗？** 可以。挂载就是普通的文件夹或驱动器，那台电脑上的任何媒体服务器都能读取。

## 哪些免费，哪些需要 PLUS

- Media streaming 挂载类型和手动挂载：免费。
- Mount Manager、**Remount**、**Open folder** 和 **Copy path**：免费。
- 启动时 Auto mount：PLUS。
- Remote Import & Export：PLUS（7 天试用）。

PLUS 功能包含在 14 天免费试用中。请查看[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

播放稳定后，用[用 RcloneView 的 VFS 缓存优化 Plex 性能](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)按磁盘和媒体库大小调整缓存。想在手机上也看同一个媒体库？RcloneView Mobile 可以从云端串流视频（PLUS），并可免费浏览和传输 68 种云：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [它能做什么](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone mount 文档](https://rclone.org/commands/rclone_mount/) · [rclone 论坛：Plex 播放时 VFS 挂载卡顿](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) · [rclone 论坛：通过 rclone 挂载的 Plex 频繁缓冲](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)

---

**相关指南：**

- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [用 RcloneView 的 VFS 缓存优化 Plex 性能 — 流畅的云端播放](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)
- [启动时 Auto Mount — 用 RcloneView 让云驱动器随时就绪](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [修复启动时 Auto Mount 不工作 — 用 RcloneView 恢复云驱动器](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
