---
slug: mount-cloud-storage-on-macos-nfsmount-explained-rcloneview
title: "在 macOS 上挂载云存储:nfsmount、FUSE-T 和 macFUSE 详解 — 无需内核扩展"
authors:
  - robin
description: "在 macOS 上挂载云存储:nfsmount、FUSE-T 和 macFUSE 各自的作用,RcloneView 为什么用 nfsmount 把 Google Drive、OneDrive 或 SMB 挂载到访达,以及具体步骤。"
keywords:
  - macOS 挂载云存储 nfsmount FUSE-T macFUSE 详解
  - rclone nfsmount macOS
  - 不用 macFUSE 在 Mac 上 rclone mount
  - FUSE-T vs macFUSE vs nfsmount
  - 在访达中挂载 Google Drive
  - 在 Mac 上把 OneDrive 挂载为文件夹
  - Mac rclone 挂载 SMB 共享
  - RcloneView Mount Manager macOS
  - rclone mount Mac Sequoia
  - 无需内核扩展的 macOS 云盘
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

# 在 macOS 上挂载云存储:nfsmount、FUSE-T 和 macFUSE 详解 — 无需内核扩展

:::tip[快速回答]

- 在 macOS 上,RcloneView 使用 **nfsmount** 挂载:rclone 在你的 Mac 上运行一个小型 NFS 服务器,macOS 内置的 NFS 客户端把它挂到一个文件夹上。你不需要安装 macFUSE(内核扩展)或 FUSE-T。
- 在 Mount Manager 中四步完成,无需终端:选择远程文件夹,选择 **Standard** 或 **Media streaming**,选择一个空文件夹作为挂载位置,然后点 **Save and mount**。需要 macOS 12.7 或更高版本、RcloneView 1.7 或更高版本,并且已添加远程。
- 挂载、两种挂载类型和 Mount Manager 都是免费的。每次登录时自动重新挂载需要 **Auto mount**(PLUS)。

:::

你希望 Google Drive、OneDrive 或办公室的 SMB 共享像其他文件夹一样出现在访达中。然后你搜索"rclone mount Mac",得到三个答案:安装 macFUSE、安装 FUSE-T,或使用 nfsmount,每个都附带一个满是抱怨的论坛帖子。本文解释它们各自的作用,并设置 RcloneView 使用的那一种。

<!-- truncate -->

## nfsmount、FUSE-T 和 macFUSE:各是什么

rclone 可以通过三种方式把远程放到 Mac 文件夹上([rclone mount 文档](https://rclone.org/commands/rclone_mount/),截至 2026 年 12 月):

| 方式 | 文件夹如何出现 | 需要安装什么 | 使用者 |
|---|---|---|---|
| **nfsmount** | rclone 启动一个 NFS 服务器,用 macOS 内置的 NFS 客户端挂载([rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/)) | 无需额外安装 | macOS 上的 RcloneView(默认;Media streaming 类型始终使用它) |
| **macFUSE** | 传统 FUSE 驱动,加载 macOS 内核扩展(kext) | macFUSE,并允许其内核扩展 | rclone 命令行(`rclone mount`) |
| **FUSE-T** | 另一种 FUSE 系统,通过本地 NFSv4 服务器"挂载";无 kext | FUSE-T | rclone 命令行(`rclone mount`) |

在 macOS 26 及更高版本上,FUSE-T 还可以使用 Apple 的 FSKit。一位 rclone 论坛用户[介绍了这种设置](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608)用于命令行,并反映在系统设置中启用该扩展试了好几次。

这对你意味着:RcloneView 的挂载窗口不使用 macFUSE、FUSE-T 或 FSKit。它使用 nfsmount,所以无需安装任何东西,也不会出现内核扩展的安全提示。如果你已经为其他工具安装了 macFUSE 或 FUSE-T,可以保留;RcloneView 不需要它。

下面的步骤中有两个 nfsmount 行为很重要。没有 VFS 缓存模式时,macOS 上的 NFS 挂载是只读的。使用 `writes` 时,你保存的文件先写入本地缓存,在文件关闭并闲置几秒后再上传(rclone 的 `--vfs-write-back`,默认 5 秒)([rclone mount 文档](https://rclone.org/commands/rclone_mount/))。

## 开始之前

- macOS 12.7 或更高版本;RcloneView 1.7 或更高版本(Intel 或 Apple 芯片,同一个应用)。
- 已在 RcloneView 中添加的远程:Google Drive 或 OneDrive(在浏览器中登录),或 SMB 共享(主机、用户名和密码)。参见[添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)。
- 一个用于挂载的空文件夹,例如 `/Users/Shared/RcloneView/Work`。选择桌面、文稿和下载以外的文件夹,可以避免 macOS 隐私提示。
- 用于缓存的可用磁盘空间。
- 大约五分钟。

## 第 1 步 — 在 Mount Manager 中新建挂载

1. 点击 **Remote** 标签页,然后点击 **Mount Manager**。
2. 点击 **New mount**。
3. 选择远程,然后用 **Browse** 选择要挂载的文件夹,例如 OneDrive 上的 `Work` 或 SMB 服务器上的共享文件夹。

现在你会看到已填好远程路径的挂载窗口,顶部有两张卡片。你也可以从资源管理器开始:选择一个文件夹,点击面板工具栏中的 Mount 图标,如[挂载指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)所示。

## 第 2 步 — 选择 Standard 或 Media streaming

1. 对于你要编辑的文档、表格和照片,点击 **Standard**("For opening and saving files, such as documents and photos")。
2. 对于播放器只读取的音乐或视频库,点击 **Media streaming**。它会填入缓存和预读值,以只读方式挂载,并根据可用磁盘空间设定最大缓存。

现在你会看到所选项被高亮。在 macOS 上,Media streaming 固定使用 nfsmount。

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="macOS 上的 RcloneView 挂载窗口,为 Google Drive /Music 文件夹选择了 Media streaming 卡片,挂载位置 /Users/Shared/RcloneView/Music,已填入只读缓存和预读值,并显示关于共享 Google Drive client ID 的提示" class="img-large img-center" />

截图中的提示条会出现在没有 `client_id` 的 Google Drive 远程上:rclone 的共享 client ID 可能很慢或返回 403。访达会频繁列出文件夹,所以请先按照[使用自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 操作。

## 第 3 步 — 设置挂载位置并检查缓存模式

1. 点击 **Mount location** 旁边的 **Browse**,选择你的空文件夹。
2. **Mount type** 保持为 **nfsmount**。
3. 对于 Standard 挂载,**Cache mode** 保持为 **writes**(默认)。设为 off 会让 NFS 挂载变成只读。
4. 可选:输入一个 **Volume name**,例如 `OneDrive Work`,方便在访达中识别。

现在你会在 **Mount location** 下看到完整路径。

## 第 4 步 — 保存并挂载

1. 点击 **Save and mount**。
2. 在 Mount Manager 中,点击新行上的 **⋯**,然后点击 **Open folder**。

现在你会看到一个访达窗口,挂载位置中有你的云端文件夹。

## 检查是否成功

1. 在 Mount Manager 中,该行显示 **Mounted**、源、挂载点和方式 nfsmount。摘要行显示"\{n\} mounts · \{m\} mounted · 0 need attention"。
2. 在 Standard 挂载上,用访达把一个小文件复制到该文件夹。等几秒钟,然后在 RcloneView 资源管理器窗格中打开同一个远程并点击刷新。文件就在那里。
3. 当其他应用需要文件夹位置时,使用 **⋯** → **Copy path**。

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS 上的 RcloneView Mount Manager,有两行:带 Media streaming 标签的 Google Drive:/Music 和 Home NAS:/Family Photos,均以 nfsmount 处于 Mounted 状态,摘要为 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

<RvCta title="无需 macFUSE,把云端放进访达" subtitle="RcloneView 在 macOS 上用 nfsmount 挂载 Google Drive、OneDrive 和 SMB 共享,没有需要安装或批准的内核扩展。" bullets={["Standard 和 Media streaming 两种挂载类型", "Mount Manager 显示状态并可 Remount", "登录时 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

- **每次登录时挂载。** 在挂载窗口中打开 **Auto mount**(PLUS — 包含在 14 天免费试用中)。如果之后挂载丢失,Mount Manager 会显示 **Disconnected**("Auto mount is on, but this is not mounted")。
- **用作业代替访达进行备份。** 通过访达复制到挂载中不会显示上传进度,[rclone 论坛](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600)的用户已经发现了这一点。要每晚备份本地文件夹,请在 Job Manager 中创建一个 Copy 作业:**Transfer** 标签页显示进度,Job History 保留每次运行记录。Job Scheduling(PLUS)可以每天在固定时间运行。[创建 Sync 作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)指南会带你完成对话框。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 访达瞬间完成了大文件复制,但文件还不在云端 | 文件进入了 VFS 缓存;rclone 在文件关闭后上传 | 在卸载或退出前等待。大批量文件请用 Copy 作业并查看 **Transfer** 标签页 |
| 访达提示无法保存到该文件夹 | 挂载是 **Media streaming**(只读),或 **Cache mode** 为 off | 使用 **Cache mode** 为 writes 的 **Standard** 挂载 |
| 通过挂载读取大文件非常慢 | 一位 rclone 论坛用户[反映](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253) macOS 更新后 nfsmount 读取变慢 | 播放使用 **Media streaming**;大文件用作业复制而不是通过访达 |
| 挂载或预览卡住;iCloud 专用代理已开启 | 专用代理加上使用普通 HTTP 的远程 | Settings → Embedded Rclone → **Compatible DNS mode** |
| 状态为 **Error**,或 SMB 共享显示 **Sign-in failed** | 连接断开,或密码被拒绝 | 点击 **Remount**;登录失败时使用 **Edit Remote**,然后 **Retry** |
| "Too many open files" | macOS 默认的文件句柄限制 | [提高文件句柄限制](https://rcloneview.com/support/howto/FAQ/increase-file-handle-limit-on-macos) |

## 常见问题

**用 RcloneView 挂载云存储需要 macFUSE 吗?** 不需要。RcloneView 使用 nfsmount 挂载,它使用 macOS 已有的 NFS 客户端。

**RcloneView 能用 FUSE-T 或 FSKit 挂载吗?** 不能。它的挂载窗口使用 nfsmount。FUSE-T 和 FSKit 是 RcloneView 之外 rclone 命令行的选项。

**为什么挂载的文件夹看起来是空的?** 挂载位置可能在 macOS 保护的桌面、文稿或下载中。按照 [Mac 上看不到本地文件夹](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)授予访问权限,或挂载到 `/Users/Shared`。

## 哪些免费,哪些需要 PLUS

- 手动挂载、Standard 和 Media streaming 挂载类型:免费。
- Mount Manager、**Remount**、**Open folder**、**Copy path**:免费。
- Copy 作业、Transfer 标签页和 Job History:免费。
- 登录时 Auto mount:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果挂载的 Google Drive 打开文件时感觉慢,接下来调整缓存:[让挂载的 Google Drive 用起来像 Drive for Desktop](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)。在挂载音乐或视频库?RcloneView Mobile 也能把它串流到你的手机(PLUS),并免费浏览和传输 68 个云:[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [它能做什么](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [rclone mount 文档](https://rclone.org/commands/rclone_mount/) · [rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/) · [rclone 论坛:macOS Sequoia 上的挂载](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) · [rclone 论坛:通过 FSKit 使用 FUSE-T](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) · [rclone 论坛:macOS 上 nfsmount 很慢](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)

---

**相关指南:**

- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [让挂载的 Google Drive 用起来像 Drive for Desktop:关键的缓存设置](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [修复启动时 Auto mount 不工作 — 用 RcloneView 恢复云盘](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [不卡顿的 Plex 和 Jellyfin rclone 挂载:Media Streaming 挂载](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
