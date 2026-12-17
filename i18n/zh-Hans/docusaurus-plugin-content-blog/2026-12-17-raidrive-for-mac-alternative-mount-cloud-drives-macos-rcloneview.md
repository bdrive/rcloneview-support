---
slug: raidrive-for-mac-alternative-mount-cloud-drives-macos-rcloneview
title: "RaiDrive 有 Mac 版吗？改为在 macOS 上挂载云盘 — 把 Google Drive、OneDrive 和 NAS 变成文件夹"
authors:
  - steve
description: "没有 Mac 版 RaiDrive？用 RcloneView 在 macOS 上把 Google Drive、OneDrive 和 SFTP NAS 挂载为文件夹，在 Mount Manager 中查看，并在登录时自动挂载。"
keywords:
  - RaiDrive 有 Mac 版吗？改为在 macOS 上挂载云盘
  - RaiDrive Mac 版
  - RaiDrive macOS 替代方案
  - 在 Mac 上把 Google Drive 挂载为文件夹
  - 在 macOS 上挂载 OneDrive
  - 在 Mac 上挂载 SFTP NAS
  - RcloneView vs RaiDrive Mac
  - macOS 免费挂载云盘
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

# RaiDrive 有 Mac 版吗？改为在 macOS 上挂载云盘 — 把 Google Drive、OneDrive 和 NAS 变成文件夹

:::tip[快速回答]

- 截至 2026 年 6 月，RaiDrive 没有 macOS 应用，以 Windows 为主。在 Mac 上，RcloneView 可以把 Google Drive、OneDrive、SFTP NAS 以及 90 多种其他服务挂载为可在 Finder 中打开的文件夹。
- 每个云盘在 **Mount Manager** 中大约四步即可完成设置，无需终端。如果 Windows 电脑上的 RaiDrive 用得好，就继续在那里用。
- 手动挂载、Mount Manager 以及单向 Copy/Sync 任务都是免费的。开机时挂载是 Auto mount（PLUS），每晚备份是 Job Scheduling（PLUS）。

:::

你从 Windows 电脑换到了 Mac，或者桌上两台都有。在 Windows 上，RaiDrive 让 Google Drive 和办公室的 NAS 以驱动器的形式出现在文件资源管理器中。在 Mac 上你搜索 "RaiDrive for Mac"，却发现并没有。但你想要的东西没变：能在 Finder 中打开、登录后就已就绪的云文件夹，以及能自动运行的备份。

<!-- truncate -->

## 一览对比

RaiDrive 的信息来自 RaiDrive 的[价格页面](https://www.raidrive.com/pricing)和我们的竞品调研，截至 2026 年 6 月。套餐会变化，决定前请先查看该页面。

| | RaiDrive（截至 2026 年 6 月） | RcloneView |
|---|---|---|
| macOS 应用 | 无 — 以 Windows 为主 | 有：一个适用于 Intel 和 Apple Silicon 的 Universal .dmg，macOS 12.7 或更高版本 |
| 挂载云存储 | Windows 上的网络驱动器 | macOS 上你指定路径的文件夹（nfsmount），免费 |
| 文件夹同步 | 无同步功能 | 单向同步和 Copy 任务，免费 |
| 免费版 | 有广告，最多 8 个驱动器，论坛支持 | 无广告 |
| 免费版可写入 | Google Drive、OneDrive、Dropbox、Naver MYBOX、WebDAV、SFTP、FTP；其余只读 | 可读写，包括 Amazon S3、Azure 和 Backblaze B2 |
| 同一服务的两个账户同时打开 | 不可以 | 可以，1–4 个 Explorer 面板 |
| 命令行 | 无 | 内置 rclone Terminal 选项卡 |

## RaiDrive 更强的地方

RaiDrive 是一款支持服务广泛、能力出色的 Windows 挂载工具，评测者称赞它无需先下载即可从云端流式播放媒体。如果你的 Windows 电脑只需要为 Google Drive、OneDrive、Dropbox、WebDAV、SFTP 或 FTP 分配盘符，它的免费版对这些都能写入。没有理由在那台电脑上替换它。

缺口在 Mac 上。本文剩余部分正是为此提供帮助。

## RcloneView 的用武之地：在 Mac 上重建你的 RaiDrive 驱动器

示例是一家小型设计工作室：客户文件夹在 Google Drive，财务文件在 OneDrive，照片存档放在通过 SFTP 访问的 NAS 上。每一个都会成为 `/Users/Shared/RcloneView/` 下的一个文件夹。

### 第 1 步 — 安装 RcloneView 并添加远程

1. 从 [rcloneview.com](https://rcloneview.com/src/download.html) 下载 .dmg，打开 `RcloneView-{version}.dmg` 安装应用。
2. 在 **Remote** 选项卡中点击 **New Remote** 并选择服务。对于 Google Drive 和 Microsoft OneDrive，输入 **Remote name** 并点击 **Add Remote**；你会在浏览器中登录（[Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)）。
3. 对于 NAS，选择 **SFTP** 并按照 [SFTP 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)输入主机和 SSH 登录信息。

现在你应该看到每个新远程都在 Explorer 窗格中打开。你可以并排打开两个远程，甚至是同一云服务的两个账户。

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="macOS 上的 RcloneView 显示两个 Explorer 窗格：左侧是 Google Drive 的 Clients 文件夹，右侧是另一个云的 Clients 文件夹，各有三个客户文件夹" class="img-large img-center" />

### 第 2 步 — 在 Mount Manager 中创建挂载

1. 在 **Remote** 选项卡中点击 **Mount Manager**，然后点击 **New mount**。
2. 选择远程，然后点击 **Browse** 选择要挂载的文件夹，例如 Google Drive 上的 `Clients`。
3. 选择挂载类型：**Standard**（"For opening and saving files, such as documents and photos"）或用于视频和音乐的 **Media streaming**。Media streaming 挂载是只读的。

现在你应该看到远程路径已填好，两张卡片下方显示了设置。你也可以从已打开的 Explorer 窗格开始：选中文件夹，然后点击窗格工具栏中的 Mount 图标。

### 第 3 步 — 设置挂载位置并保存

1. 在 **Mount location** 下点击 **Browse**，选择一个空文件夹，例如 `/Users/Shared/RcloneView/Clients`。
2. 将 **Mount type** 保持为 macOS 默认的 nfsmount，**Cache mode** 保持为 **writes**（默认）。空字段会以灰色显示 rclone 自身的值。
3. 如果希望 Finder 为你打开该文件夹，请打开 **Open in file manager after mounting**。
4. 点击 **Save and mount**。

现在你应该能在 Finder 中看到该路径下挂载的文件夹，里面是你的 Google Drive 文件夹；如果打开了 **Open in file manager after mounting**，Finder 会自动打开它。对 OneDrive 和 NAS 重复第 2 步和第 3 步。完整的选项列表见 [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

### 第 4 步 — 在一张表中查看所有挂载

1. 再次打开 **Mount Manager**。各列为 **Status / Source / Mount point / Method / Auto**。
2. 查看汇总行，例如 "2 mounts · 2 mounted · 0 need attention"。
3. 使用行上的 ⋯ 菜单执行 **Open folder**、**Copy path**、**Edit**、**Duplicate** 或 **Delete**。

现在你应该看到每个驱动器的状态为 **Mounted**，方式为 nfsmount。在截图中，Google Drive 的 `Music` 文件夹使用 **Media streaming** 类型，而名为 `Home NAS` 的 SFTP 远程（`Home NAS:/Family Photos`）挂载在它旁边。

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="macOS 上的 Mount Manager：带 Media streaming 标签的 Google Drive Music 挂载在 /Users/Shared/RcloneView/Music，旁边挂载了 SFTP 远程 Home NAS 的 Family Photos，两者均以 nfsmount 处于 Mounted 状态，并显示 2 mounts, 2 mounted, 0 need attention 一行" class="img-large img-center" />

如果某行显示 **Error**，会列出 rclone 给出的原因和 **Remount** 按钮。如果 NAS 拒绝了你的密码，RcloneView 会停止重试并提供 **Edit Remote** 和 **Retry**，这样 NAS 就不会因为反复登录失败而封锁你的 IP。

<RvCta title="让你的云盘重新回到 Mac" subtitle="RcloneView 将 Google Drive、OneDrive 和 NAS 挂载为 Finder 文件夹，并在一张表中显示每个挂载的状态。" bullets={["macOS 上手动挂载免费", "适用于 Intel 和 Apple Silicon 的 Universal 版本", "用 Auto mount（PLUS）在启动时挂载"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### 第 5 步 — 登录时挂载并按计划备份

1. 在 **Settings** > **General** 中打开 **Launch at login**（免费）。
2. 在 **Mount Manager** 中对每一行选择 **Edit** 并打开 **Auto mount**（PLUS — 包含在 14 天免费试用中）。没有它时，你需要从 Mount Manager 或 RcloneView 托盘图标的 **Mount** 菜单手动挂载。
3. 备份方面，打开 **Home** > **Job Manager** > **Add Job**。选择本地文件夹（如 `Documents/Invoices`）作为源，OneDrive 远程作为目标，然后点击 **Dry run** 预览文件。
4. 在任务的 **Scheduling** 步骤中选择 **Simple** > **Every day**。这一步属于 Job Scheduling（PLUS）。计划任务只会从 RcloneView 的主窗口运行，因此请保持应用运行。

现在你应该看到 Mount Manager 中每个挂载都标有 **Auto**，任务的运行记录在 Job History 中显示为 Scheduled。如果某个本地文件夹在 RcloneView 中显示为空，请在 **Privacy & Security** 中授予访问权限（[Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)）。

## 迁移

- **从 Windows 到 Mac：** 在 Mac 上逐个添加每个云服务（第 1 步）。如果你在 Windows 电脑上也使用 RcloneView，可以在那里使用 **Export remotes to a file…**，在 Mac 上使用 **Import remotes from a file…**，一次性迁移。这是 Remote Import & Export（PLUS；它还有自己的 7 天试用）。
- **盘符变成路径。** 在 Mac 上，挂载是你指定路径下的文件夹，而不是 `G:`。请选择固定路径，例如 `/Users/Shared/RcloneView/Clients`，这样应用和快捷方式就能一直找到它。
- **两者都用就都保留。** RaiDrive 可以继续留在 Windows 电脑上。避免在两台机器上挂载同一个云文件夹并同时编辑同一个文件。

## 这些情况选 RaiDrive

- 你所有的工作都在 Windows 电脑上完成。
- 你只需要为 Google Drive、OneDrive、Dropbox、WebDAV、SFTP 或 FTP 分配盘符，并且能接受免费版的广告和 8 个驱动器的限制。
- 主要用途是在 Windows 上从映射的驱动器流式播放媒体。

## 这些情况选 RcloneView

- 你在 Mac 上工作，或在 Mac、Windows 和 Linux 之间切换。
- 你还希望在挂载之外，拥有可用 Dry Run 预览的 Copy 或 Sync 任务。
- 你需要写入 Amazon S3、Azure 或 Backblaze B2，或并排打开同一云服务的两个账户。

## FAQ

**RcloneView 在 macOS 上如何挂载？** 默认使用 rclone 的 nfsmount；Media streaming 挂载始终使用它。详情请看我们的 [nfsmount 说明文章](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)。

**还有其他 Mac 挂载工具吗？** 截至 2026 年 6 月，CloudMounter 和 Mountain Duck 可在 macOS 和 Windows 上运行，且仅支持挂载。请参阅相关指南中的 CloudMounter 和 Mountain Duck 对比文章。

## 哪些免费，哪些需要 PLUS

- 手动挂载和卸载、Mount Manager、**Media streaming** 类型：免费。
- 单向 Copy 和 Sync 任务、Dry Run、Job History：免费。
- 开机时 Auto mount：PLUS。
- Job Scheduling：PLUS。
- Remote Import & Export：PLUS（FREE 版有 7 天试用）。
- PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

先挂载你最常打开的那个文件夹，等它按你的预期工作后再添加 Auto mount。如果重启后挂载没有恢复，[修复开机时 Auto Mount 不生效](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)会带你逐项检查。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [RaiDrive 价格](https://www.raidrive.com/pricing)

---

**相关指南：**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [在 macOS 上挂载云存储：nfsmount、FUSE-T 和 macFUSE 详解](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)
- [RcloneView vs CloudMounter：多云挂载与文件管理对比](https://rcloneview.com/support/blog/rcloneview-vs-cloudmounter-comparison)
- [RcloneView vs Mountain Duck — 云存储挂载与传输对比](https://rcloneview.com/support/blog/rcloneview-vs-mountain-duck-comparison)

<CloudSupportGrid />
