---
slug: best-expandrive-alternatives-rcloneview
title: "用于挂载和同步云存储的 ExpanDrive 替代方案 — 在一个应用中使用 S3、B2 和 Google Drive"
authors:
  - alex
description: "用于挂载和同步云存储的 ExpanDrive 替代方案：先比较支持的平台和功能范围，再用 RcloneView 挂载、比较和同步 S3、B2 与 Drive。"
keywords:
  - 用于挂载和同步云存储的 ExpanDrive 替代方案
  - ExpanDrive 替代方案
  - ExpanDrive 与 RcloneView 对比
  - 将 S3 存储桶挂载为驱动器
  - Backblaze B2 桌面客户端
  - 比较 S3 和 B2 存储桶
  - 适用于 Linux 的云盘应用
  - rclone GUI
  - 将 S3 同步到 Backblaze B2
tags:
  - RcloneView
  - comparison
  - mount
  - amazon-s3
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 用于挂载和同步云存储的 ExpanDrive 替代方案 — 在一个应用中使用 S3、B2 和 Google Drive

:::tip[快速解答]

- 如果挂载云盘就能满足需求，继续使用 ExpanDrive 即可。它对个人用途免费，可在 macOS、Windows 和 Linux 上运行。
- 如果您还需要查看两个存储桶的差异、只复制缺少的文件并运行单向同步任务，请选择 RcloneView，它支持 90 多种存储服务。
- 在 RcloneView 中，挂载、单向同步和基本的 Folder Compare 是免费的。Multi-Window (PLUS) 和 Job Scheduling (PLUS) 可按需选用。

:::

您把构建产物放在 Amazon S3，把第二份副本放在 Backblaze B2，把共享文档放在 Google Drive。挂载成驱动器后，打开单个存储桶很方便。但它不会告诉您哪些文件从未到达另一个存储桶，而开发者通常就是在这时开始寻找其他工具的。本文先比较各个选项，然后从头到尾完成这项检查。

<!-- truncate -->

## 一览

所有竞品信息均截至 2026 年 6 月。

| | 运行平台 | 主要用途 | 免费使用 |
|---|---|---|---|
| **ExpanDrive** | macOS、Windows、Linux | 将云存储挂载为驱动器，并有一定的同步能力 | 个人用途免费 |
| **RcloneView** | Windows、macOS、Linux | 挂载、单向同步、Folder Compare、文件浏览器 | FREE 许可证，无广告；部分功能需要 PLUS |
| **Mountain Duck** | macOS、Windows | 仅挂载 | 按主要版本付费授权 |
| **CloudMounter** | macOS、Windows | 仅挂载 | 功能受限的免费版 |
| **RaiDrive** | 以 Windows 为主，没有 macOS 应用 | 仅挂载 | 带广告的免费档，最多 8 个驱动器 |

对单个用户来说，ExpanDrive 和 RcloneView 的价格相差不大，因此价格不是更换的理由。如果您在 Linux 上工作，Mountain Duck 和 CloudMounter 就不在考虑之列，因为它们面向 macOS 和 Windows。前两行的区别在于您围绕挂载所做的工作。

## ExpanDrive 更强的地方

- **免费的个人档。** 如果个人用途只需要挂载驱动器，您现在就已经具备了。
- **专注的工具。** 它围绕挂载驱动器而构建，并具有多线程传输引擎。RcloneView 的面板、任务和设置更多，需要先学习才能发挥作用。

仅挂载的工具也各有所长。CloudMounter 提供客户端 AES-256 加密，Mountain Duck 则带来 Cyberduck 家族的协议支持。

## RcloneView 适合的场景

RcloneView 是基于开源 rclone 引擎构建的桌面应用。场景如下：一位数据工程师在 S3 中有一个 `reports` 存储桶，在 B2 中有一份副本，需要知道这份副本是否完整。

### 第 1 步 — 添加 S3、B2 和 Google Drive

1. 在 **Remote** 选项卡中，点击 **New Remote** 并搜索 `s3`。选择提供商 **AWS**，然后输入 **Access Key ID**、**Secret Access Key** 和存储桶的 **region**。将其保存为 `s3-reports`。
2. 再次点击 **New Remote**，选择 **Backblaze B2**。在 **account** 中填写 Application Key ID，在 **key** 中填写 Application Key。将其保存为 `b2-reports`。
3. 用同样的方法添加 **Google Drive**，并在打开的浏览器窗口中登录。

现在您应该能在 **Remote Manager** 中看到全部三个远程。各字段说明：[S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3) 和 [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。

### 第 2 步 — 挂载每天都要打开的存储桶

1. 在 **Remote** 选项卡中，点击 **Mount Manager**，然后点击 **New mount**。
2. 选择 `s3-reports`，并用 **Browse** 选择存储桶。
3. 选择 **Standard** 类型并设置 **Mount location**：在 Windows 上是盘符，在 macOS 和 Linux 上是文件夹。
4. 对于生产环境的存储桶，请打开 **Read only**，这样您电脑上的任何程序都无法通过挂载修改它。
5. 点击 **Save and mount**。

现在您应该看到该行标记为 **Mounted**，并且存储桶会在文件管理器中打开。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 RcloneView Mount Manager，Google Drive:/Music 挂载在 M:，Home NAS:/Family Photos 挂载在 P:，两者状态均为 Mounted，方式均为 WinFsp" class="img-large img-center" />

*截图来自 Windows，使用了 Google Drive 和 NAS 远程。在 macOS 和 Linux 上，**Mount point** 列显示的是文件夹而不是盘符。*

在 Linux 上，挂载需要 FUSE（推荐 fuse3）。

### 第 3 步 — 比较两个存储桶

1. 在左侧 Explorer 窗格中打开 `s3-reports`，在右侧窗格中打开 `b2-reports`，并在两边进入同一个文件夹。
2. 在 **Home** 选项卡中，点击 **Compare**。

现在您应该看到 **Comparison Completed** 以及四项计数：**Left Only**、**Right Only**、**Different Files** 和 **Identical Files**。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView 的 Comparison Completed 摘要，显示 Left Only 10 个文件、Right Only 0 个文件、Different Files 0 个文件、Identical Files 27 个文件" class="img-large img-center" />

*本步骤和下一步骤的截图比较的是 Google Drive 与 MEGA。比较两个存储桶时界面相同。*

默认情况下，文件按名称和大小匹配。**Use hashes for comparison** 则改为比较内容哈希，但仅当两个服务提供相同类型的哈希时才可行。S3 提供 MD5，B2 提供 SHA1（[rclone 概览](https://rclone.org/overview/)，截至 2026 年 12 月），因此这一组合请使用大小比较。

### 第 4 步 — 只复制缺少的文件

1. 关闭摘要。只存在于左侧的文件带有绿色箭头。
2. 点击 **Display** 旁边的 **Show left-only files** 图标，隐藏其他所有内容。
3. 用 Ctrl + 点击或 Shift + 点击选择文件，然后点击 **Copy →**。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView 的 Compare 窗口，左侧为 Google Drive，右侧为 MEGA，其中三个 Music 文件和最后几张夏季照片带有绿色箭头，因为它们只存在于左侧" class="img-large img-center" />

现在您应该看到已复制的文件被标记为相同。按钮和图标的说明见 [比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

<RvCta title="找出第二个存储桶缺少的文件" subtitle="RcloneView 可挂载您的存储桶并进行并排比较，让您只复制从未到达的文件。" bullets={["S3、Backblaze B2 和 Google Drive 集于一处", "FREE 许可证即可使用 Folder Compare", "用 Multi-Window 分开窗口 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### 第 5 步 — 将其变成可重复的任务

1. 在 **Home** 选项卡中，点击 **Sync**。选择 S3 文件夹作为源，B2 文件夹作为目标，并保持方向为 **Modifying destination only**。
2. 点击 **Dry run** 并查看列表。单向同步会删除目标中源端没有的文件；如果 B2 应保留它们，请使用 **Copy** 而不是 **Sync**。
3. 预览无误后，点击 **Run**，或保存任务供以后使用。

现在您应该能在 **Transfer** 选项卡中看到该任务。要每晚运行已保存的任务，请使用 Job Scheduling (PLUS — 包含在 14 天免费试用中)。届时 RcloneView 必须处于运行状态。

要将预发布环境和生产环境分开，请在 **Home** 选项卡中点击 **New Window**。Multi-Window (PLUS) 让每个窗口拥有独立的状态，窗口还可以连接到在另一台机器（例如 EC2 服务器）上运行的 rclone（[指南](https://rcloneview.com/support/howto/rcloneview-advanced/multi-window)）。

## 从 ExpanDrive 迁移

- **连接：** 将每个账户重新添加为远程。请准备好 S3 和 B2 的密钥；Google Drive 需要在浏览器中重新登录。
- **驱动器：** 在将同一盘符或文件夹交给 RcloneView 之前，先让 ExpanDrive 完成上传并断开该驱动器。
- **脚本中的路径：** 设置与之前相同的 **Mount location**，或更新指向旧路径的脚本。
- **试运行：** 两个应用可以同时安装。先迁移一个存储桶，使用一周，再迁移其余的。

## 何时选择 ExpanDrive / 何时选择 RcloneView

**以下情况选择 ExpanDrive：**

- 您需要供个人使用的挂载驱动器，不需要比较或任务工具。
- 您的服务都在其支持列表中，而且当前配置运行正常。

**以下情况选择 RcloneView：**

- 您在云之间移动数据，并需要确认数据已到达。
- 您使用不太常见的存储，并希望用一个应用来管理：RcloneView 可连接 90 多种服务，其中包括众多 S3 兼容服务。
- 您希望在 Windows、macOS 和 Linux 上使用同一个以 rclone 为底层的应用。

## FAQ

**RcloneView 用于 S3 和 B2（包括写入）是免费的吗？** 是的。读取、写入、挂载和单向同步都可在 FREE 许可证下使用。

**挂载能代替同步任务吗？** 不能。挂载显示的是仍保留在云端的文件。同步或复制任务会在其他位置创建第二份副本。

**可以在没有屏幕的服务器上运行吗？** 不可以。RcloneView 是桌面应用。请在服务器上运行 rclone，然后从您电脑上的 RcloneView 连接到它。

## 哪些免费，哪些需要 PLUS

- 远程、Explorer 和手动挂载：免费。
- Folder Compare 以及从比较结果中复制：免费。
- 带 Dry run 的单向 Sync 和 Copy 任务：免费。
- Job Scheduling：PLUS。
- Multi-Window：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅 [价格](https://rcloneview.com/src/pricing.html)。

## 下一步

两个存储桶一致后，请保持这种状态：[创建同步任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 介绍了如何保存带有过滤器和传输设置的 S3 到 B2 任务。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [ExpanDrive](https://www.expandrive.com) · [Mountain Duck](https://mountainduck.io) · [CloudMounter](https://cloudmounter.net) · [RaiDrive 价格](https://www.raidrive.com/pricing) · [rclone 概览：哈希](https://rclone.org/overview/)

---

**相关指南：**

- [比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [将研究数据备份到 S3 或 Backblaze B2 并用校验和验证](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy vs Sync vs Move：云文件操作详解](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
