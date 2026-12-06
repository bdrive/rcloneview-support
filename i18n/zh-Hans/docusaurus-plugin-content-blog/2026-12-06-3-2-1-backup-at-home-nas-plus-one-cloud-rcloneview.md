---
slug: 3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview
title: "在家实现 3-2-1 备份：一台 NAS 加一个云，从桌面完成设置"
authors:
  - kai
description: "用 RcloneView 在家实现 3-2-1 备份：在桌面上用一个作业把 NAS 复制到 Backblaze B2 和 USB 驱动器，检查结果，然后设置计划。"
keywords:
  - "在家 3-2-1 备份 NAS 加一个云"
  - 3-2-1 备份 Synology Backblaze B2
  - NAS 异地备份到云
  - 将 NAS 备份到外置 USB 驱动器和云
  - rclone 将 NAS 复制到 Backblaze B2 GUI
  - 一个源多个目标备份
  - 从桌面备份家用 NAS
  - RcloneView 1:N 复制作业
  - 计划 NAS 到 B2 的备份
tags:
  - RcloneView
  - nas
  - synology
  - backblaze-b2
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 在家实现 3-2-1 备份：一台 NAS 加一个云，从桌面完成设置

:::tip[快速解答]

- 原始文件保留在 NAS 上，在桌面上运行一个 Copy 作业，把同一个文件夹写入 USB 驱动器和 Backblaze B2 存储桶。这样就有三份副本、两种介质，其中一份在异地。
- 6 个步骤，无需终端：连接 NAS、连接 B2、选择 USB 文件夹、创建有两个目标的作业、Dry Run、运行。
- 远程、1:N 作业、Dry Run 和 Job History 都免费。每晚自动运行需要 Job Scheduling（PLUS）。

:::

家庭照片、扫描的文档和媒体都存放在家里的一台 NAS 上。RAID 能应对硬盘故障，却无法应对火灾、盗窃，或加密共享文件夹的勒索软件。你想在家外再保留一份副本，又不想学习命令行。

<!-- truncate -->

## 开始之前

Backblaze [所描述的](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/)（截至 2026 年 12 月）3-2-1 规则：数据保留三份副本，存放在两种不同的存储介质上，其中一份在异地。这里分别是 NAS（副本 1）、USB 驱动器（副本 2）和 Backblaze B2（副本 3，异地）。

- **一台台式机或笔记本电脑**，安装 RcloneView 1.7 或更高版本（Windows、macOS 或 Linux）。RcloneView 是桌面 GUI 应用，不是 NAS 套件：它在你的电脑上运行，并通过网络访问 NAS。数据流向为 NAS → 电脑 → USB 驱动器和 B2，因此运行期间电脑必须开着。
- **NAS 上的文件服务**：开启 SMB、SFTP 或 WebDAV，并有一个能读取要备份的共享文件夹的 NAS 账号。
- **一个 Backblaze B2 存储桶**和应用密钥（Key ID + Application Key）。Backblaze 在 [Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) 中介绍了密钥。
- 一个连接到电脑的 **USB 驱动器**，有足够空间容纳要备份的文件夹。

## 第 1 步 — 连接 NAS

1. 如果同一网络中有 Synology NAS，RcloneView 会自动列出它（General settings 中的 **Auto-detect Synology NAS**）。选中它并选择连接方式：**WebDAV**、**SMB**、**FTP** 或 **SFTP**。
2. 否则，在 **Remote** 选项卡中点击 **+ New Remote**，自行选择 SMB、SFTP 或 WebDAV。
3. 输入主机（例如 `192.168.1.100`）和端口（WebDAV 则输入完整 URL），以及 NAS 的 **Username** 和 **Password**。将 **Remote Name** 改成清楚易懂的名称，例如 `HomeNAS`。
4. 点击 **Add Remote**。

现在在 Explorer 窗格中打开该远程，你应该能看到 NAS 的共享文件夹。我们的教程 [RcloneView 与 Synology NAS 集成](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)介绍了每种连接方式。

<img src="/support/images/en/tutorials/synology-nas-auto-detect.png" alt="RcloneView 中在本地网络上检测到的 Synology NAS 设备列表，显示设备名称、IP 地址和 DSM 端口" class="img-large img-center" />

## 第 2 步 — 连接 Backblaze B2

1. 点击 **+ New Remote**，在搜索栏中输入 `b2`。选择 **Backblaze B2**。
2. 输入 **Remote name**（例如 `B2Offsite`）。
3. 将 Key ID 粘贴到 **account**，将 Application Key 粘贴到 **key**。
4. 点击 **Add Remote**。

现在在 Explorer 窗格中打开 `B2Offsite`，你应该能看到存储桶。详情：[Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。

<img src="/support/images/en/howto/remote-storage-connection-settings/remote-configure-backblaze-b2.png" alt="RcloneView 的 Backblaze B2 远程表单，包含 Remote name、account 和 key 字段以及 Add Remote 按钮" class="img-large img-center" />

## 第 3 步 — 选择 USB 驱动器上的文件夹

1. 打开第二个 Explorer 窗格并选择本地磁盘。
2. 打开 USB 驱动器，创建一个备份文件夹，例如 `NAS-Backup`（右键 › **New Folder**）。

现在窗格中应能看到这个空文件夹。在 macOS 上，如果驱动器没有出现，请浏览 `/Volumes` 并为它创建一个 Alias 远程（参见 [macOS 上的外置 SSD](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)）。

## 第 4 步 — 创建一个有两个目标的 Copy 作业

请使用 **Copy**，而不是 **Sync**。单向同步会让每个目标与 NAS 保持一致，因此在 NAS 上被删除或被加密的文件，下次运行时在备份中也会被删除或覆盖。Copy 只添加和更新，从不删除目标中的文件。

1. 在 **Home** 选项卡中点击 **Copy**。作业对话框会在 **Configure Storage** 打开。
2. 选择源：`HomeNAS` 和要保护的共享文件夹，例如 `/photo`。
3. 选择第一个目标：`B2Offsite` 和存储桶中的文件夹，例如 `home-nas/photo`。
4. 点击 **Add Destination**，选择第 3 步中的 USB 文件夹。
5. 只用字母、数字、`-` 或 `_` 输入 **Job Name**，例如 `nas-photo-321`。
6. 点击 **Next** 依次经过 **Advanced Settings** 和 **Filtering Settings**；首次运行使用默认值即可。点击 **Save to Jobs**。

现在你应该能在 Job Manager 中看到 `nas-photo-321`。一个源到多个目标（1:N）是免费的，每个目标都会得到相同的内容。

<img src="/support/images/en/captures/macos/one-to-many-mac-dark-01.png" alt="macOS 上 RcloneView 作业对话框的 Configure Storage 步骤，显示一个源和两个目标以及 Add Destination 按钮；此示例以 Google Drive:Photos 为源，以 Home NAS:Backups 和 MEGA:Photos 为目标" class="img-large img-center" />

*这是使用演示文件夹的 Sync 对话框示例。Copy 作业使用相同的 Configure Storage 步骤；你的源是 NAS 共享文件夹，目标是 B2 和 USB 文件夹。*

## 第 5 步 — 用 Dry run 预览

1. 在 **Job Manager** 中选择该作业，点击 **Dry run**（参见[执行和管理作业](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)）。
2. 查看预览：每个目标将要复制的文件列表。Copy 作业不会列出任何要删除的内容。
3. 如果列表无误，在预览中点击 **Run**。它会完全按照预览的作业运行。

现在你应该能在底部的 **Transfer** 选项卡中看到作业正在运行，并显示进度、文件数和大小。首次运行会复制全部内容，耗时最长；之后的运行只复制新增和更改的文件。

## 第 6 步 — 检查是否成功

1. 在 **Job Manager** 中点击作业旁边的 **History** 图标。有多个目标时，每个目标都有自己的选项卡。该次运行的 **Status** 应为 **Completed**，**Files** 和 **Total Size** 都已填写。
2. 打开作业详情：**Changed Items** 会列出每个文件及其操作 **Transferred**（或 **Failed**）。
3. 在 Explorer 窗格中浏览 `B2Offsite` 和 USB 文件夹，打开几个文件。

如果状态为 **Errored**，详情中会显示哪些文件失败。重新运行作业即可：已复制的文件会被跳过。

<RvCta title="一个作业，三份 NAS 副本" subtitle="RcloneView 在桌面上用一个作业把 NAS 共享文件夹复制到 USB 驱动器和 Backblaze B2 存储桶，并在写入任何内容之前先给出预览。" bullets={["一个源，多个目标，免费", "每次运行前用 Dry Run 预览", "用 Job Scheduling 每晚运行 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

需要记着手动运行的备份，迟早会被跳过。Job Scheduling（PLUS — 包含在 14 天免费试用中）会替你运行作业：

1. 在 Job Manager 中编辑 `nas-photo-321`，进入 **Scheduling** 步骤。
2. 选择 **Simple** 和 **Every day**，或选择 **Advanced** 用 crontab 字段设置精确时间（例如在电脑开着但空闲的每晚 2:00，设置 Minute `0` 和 Hour `2`）。
3. 点击 **Simulate** 查看接下来的运行时间，然后保存。

计划作业从 RcloneView 的主窗口运行，因此请保持应用运行（可以放在系统托盘中），并防止电脑在那个时间进入睡眠。

Copy 会保留所有文件，但 NAS 上被覆盖的文件会在备份中替换旧版本。**Advanced Settings** 中的 **Keep old versions**（PLUS）会把被替换的文件移动到带时间戳的备份文件夹，**Versions to keep** 限制保留多少个这样的文件夹。备份文件夹不能与目标重叠。参见[用 backup-dir 进行版本化备份](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)。

如需在运行失败时收到通知，通过你自己的 SMTP 服务器发送电子邮件通知是免费的；参见[电子邮件作业通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| NAS 远程显示 **Sign-in failed** | NAS 密码错误；RcloneView 停止重试，以免 NAS 封锁你的 IP | 点击 **Edit Remote**，更正密码，然后点击 **Retry** |
| NAS 不在检测列表中 | NAS 位于 VLAN 或其他网段，自动检测可能找不到它 | 用 **+ New Remote** 按 IP 添加远程。参见[修复 Synology NAS 检测错误](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| macOS 上看不到 USB 驱动器 | macOS 文件权限，或该卷未列出 | 浏览 `/Volumes` 并创建 Alias 远程 |
| B2 运行以 **Errored** 结束 | 密钥无权访问该存储桶，或存储桶上限（cap） | 检查密钥的存储桶访问权限。参见[修复 Backblaze B2 上传错误](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| 夜间运行没有发生 | 电脑处于睡眠状态，或应用已关闭 | 参见[修复计划同步未运行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |

## 常见问题

**可以把 RcloneView 安装在 NAS 上吗？** 不可以。RcloneView 是 GUI 桌面应用，无法无头运行。对于服务器，请在其上运行 rclone 本身，并通过 Settings 选项卡中的 **Rclone Connections** 将 RcloneView 连接到它。

**为什么不用有两个目标的 Sync 作业？** Sync 会同步删除操作。对于备份，Copy 更安全；如果还想保留旧文件版本，请加上 **Keep old versions**。

**可以备份多个共享文件夹吗？** 可以。为每个共享文件夹创建一个 Copy 作业，或选择一个上级文件夹作为源。

## 哪些免费，哪些需要 PLUS

- NAS 和 Backblaze B2 远程、Explorer：免费。
- 有多个目标的 Copy 作业（1:N）、Dry Run、Job History：免费。
- 通过自己的 SMTP 服务器发送电子邮件通知：免费。
- Job Scheduling：PLUS。
- Keep old versions（Backup Versioning）：PLUS。

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

在需要之前先练习一次恢复：从 B2 把一个文件夹复制回测试文件夹。[创建同步作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)逐页介绍了作业对话框。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [Backblaze：3-2-1 备份策略](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) · [Backblaze：创建和管理 App Key](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**相关指南：**

- [创建同步作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [作业计划与自动执行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [用 backup-dir 进行版本化备份](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)
- [修复计划同步未运行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
