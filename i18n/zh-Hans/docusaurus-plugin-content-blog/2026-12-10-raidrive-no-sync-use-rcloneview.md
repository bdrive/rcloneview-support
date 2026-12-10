---
slug: raidrive-no-sync-use-rcloneview
title: "RaiDrive 不能同步：在一个应用中挂载并同步你的云"
authors:
  - kai
description: "RaiDrive 不同步，它只挂载。看看 RcloneView 如何在 FREE 许可证下将 Google Drive 挂载为盘符，并同步到 OneDrive 或 Amazon S3。"
keywords:
  - RaiDrive 不能同步
  - RaiDrive 同步替代方案
  - 在一个应用中挂载并同步云存储
  - RaiDrive vs RcloneView
  - 将 Google Drive 映射为盘符并同步到 OneDrive
  - RaiDrive Amazon S3 只读
  - Windows 免费挂载云盘
  - 在 Windows 上将 Google Drive 同步到 Amazon S3
  - 在 Windows 上比较云文件夹
  - 适用于 macOS 和 Linux 的 RaiDrive 替代方案
tags:
  - RcloneView
  - comparison
  - mount
  - cloud-sync
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive 不能同步：在一个应用中挂载并同步你的云

:::tip[快速解答]

- RaiDrive 将云映射为 Windows 资源管理器中的网络驱动器，但没有同步功能（截至 2026 年 6 月）。如果你只需要为消费级云分配盘符，它的免费版就能做到。
- 如果你还想让某个文件夹与另一个云保持一致，RcloneView 在一个窗口中两者兼顾：将 Google Drive 挂载为盘符，再同步到 OneDrive 或 Amazon S3，并用 Folder Compare 检查结果。无需终端。
- 挂载、单向同步、Dry Run 和基本 Folder Compare 都是免费的，包括对 Amazon S3 的写入权限。每晚运行需要 Job Scheduling（PLUS）。

:::

你用 RaiDrive 让 Google Drive 以盘符出现在文件资源管理器中，这部分用得很好。可当你想每周把同一个文件夹复制到 OneDrive 或 Amazon S3 存储桶时，却发现没有可设置的地方：RaiDrive 只挂载，不同步。在两个盘符之间手动复制可以做一次，但下次你无法知道哪些内容变了。

<!-- truncate -->

## 一览

竞品信息来自 RaiDrive 的价格页面，截至 2026 年 6 月。版本和价格会变化，因此决定前请查看 [RaiDrive 价格](https://www.raidrive.com/pricing)页面。

| | RaiDrive（截至 2026 年 6 月） | RcloneView |
|---|---|---|
| 平台 | 以 Windows 为主，无 macOS 应用 | Windows、macOS 和 Linux |
| 将云挂载为驱动器 | 是（网络驱动器） | 是，免费（Windows 上为盘符，macOS 和 Linux 上为文件夹） |
| 文件夹同步 | 无同步功能 | 单向同步免费；Bidirection 为 Beta |
| 免费版 | 有广告、最多 8 个驱动器、论坛支持 | 无广告；包含挂载和同步 |
| Amazon S3、Azure、Backblaze B2 写入权限 | 免费版只读；从 Team 版起或在 Essential 版通过付费附加组件可写 | FREE 许可证下可读写 |
| 同时使用同一提供商的多个账号 | 不可以 | 可以，1–4 个 Explorer 面板 |
| 命令行控制 | 无 | rclone 引擎及内置 Terminal 选项卡 |
| 提供商 | 广泛的目录 | 通过 rclone 支持 90+ |

## RaiDrive 的优势

RaiDrive 是一款出色的 Windows 挂载工具。评测者称赞它无需先下载就能从云端流畅播放媒体，而且支持的提供商目录很广。它的免费版可以写入 Google Drive、OneDrive、Dropbox、WebDAV、SFTP 和 FTP。如果你只想在 Windows PC 上为其中之一分配盘符，RaiDrive 的免费版就够了。

RcloneView 使用 rclone 的 VFS 选项进行挂载，并为 Plex、Jellyfin 和视频播放器提供 **Media streaming** 挂载类型；但如果从盘符流式播放就是全部需求，两款工具都能胜任。

## RcloneView 适合的场景

下面的流程保留你在 RaiDrive 中的用法——Google Drive 作为盘符——并补上缺失的另一半：一个已保存的作业，把 Google Drive 文件夹复制到 OneDrive 或 Amazon S3 存储桶，并在运行前预览。共四步，在 FREE 许可证下即可使用。

### 步骤 1 — 将 Google Drive 挂载为盘符

1. 如果还没有，先添加 Google Drive 远程（**Remote** 选项卡 → **New Remote**，然后在浏览器中登录）。
2. 在 **Remote** 选项卡中点击 **Mount Manager**，再点击 **New mount**。
3. 选择 Google Drive 远程和一个文件夹（点击 **Browse** 选择）。
4. 选择挂载类型：文档和照片选 **Standard**，视频和音乐选 **Media streaming**。
5. 在 **Mount location** 下保留 **Auto** 或选择一个盘符，然后点击 **Save and mount**。

现在你应该在 **Mount Manager** 中看到状态为 **Mounted** 的挂载，并在文件资源管理器中看到盘符。截图拍摄于 Windows；在 macOS 和 Linux 上，挂载点是文件夹而不是盘符。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 RcloneView Mount Manager：Google Drive Music 带 Media streaming 标签挂载为 M: 盘，Home NAS 的 Family Photos 文件夹挂载为 P: 盘，状态均为 Mounted" class="img-large img-center" />

完整的选项列表见 [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

### 步骤 2 — 创建到第二个云的同步作业

1. 添加目标远程：OneDrive 在浏览器中登录；Amazon S3 需要 Access Key ID、Secret Access Key 和 Region（[获取方法](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)）。
2. 在 **Home** 选项卡打开 **Job Manager**，点击 **Add Job**。
3. 在 **Configure Storage** 中，选择 Google Drive 文件夹作为源，OneDrive 或 S3 文件夹作为目标。
4. 输入 **Job Name**，例如 `gdrive-to-s3`（仅限字母、数字、`-` 和 `_`）。
5. 方向保持为 **Modifying destination only**。目标会变得与源完全相同，因此只存在于目标中的文件会被删除。
6. 通过 **Next** 跳过 **Advanced Settings** 和 **Filtering Settings**（默认值即可），然后保存作业。

现在你应该在 **Configure Storage** 中看到源和目标并排显示。截图中的目标是一个 MEGA 远程（以 Alias 远程的星形图标显示）；使用 OneDrive 或 S3 时会看到该远程的名称。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 上 RcloneView Sync 对话框第 1 步 Configure Storage：源为 Google Drive，目标为 MEGA alias 远程，并显示同步方向提示" class="img-large img-center" />

### 步骤 3 — 用 Dry Run 预览，然后运行

1. 在 **Job Manager** 中选择作业并点击 **Dry run**。
2. 检查预览：哪些文件将被复制，哪些将从目标中删除。点击 **See details** 查看完整列表。
3. 如果列表无误，在预览中点击 **Run**，按预览内容原样运行。

现在你应该在 **Transfer** 选项卡中看到作业进度。这些步骤与我们的 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 指南一致。

### 步骤 4 — 用 Folder Compare 检查两侧

1. 在左侧 Explorer 面板打开 Google Drive 文件夹，在右侧面板打开目标文件夹。
2. 点击 **Home** 选项卡上的 **Compare**。
3. 点击 **Show left-only files**，列出右侧仍缺少的内容。
4. 要手动补齐，选择文件并点击 **Copy →**。

现在你应该看到两侧相同的文件被标为相同，同步成功后 left-only 下不会剩下任何内容。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Windows 上的 RcloneView Compare 窗口：左侧为 Google Drive 根目录，右侧为 MEGA alias 远程，三个音乐文件和 summer_010 至 summer_012 标为 Left Only，其余相同" class="img-large img-center" />

<RvCta title="保留盘符，加上同步" subtitle="RcloneView 在文件资源管理器中挂载 Google Drive，并在同一窗口中将副本保留在 OneDrive 或 Amazon S3。" bullets={["FREE 下挂载和单向同步", "免费写入 S3、Azure 和 B2", "用 Job Scheduling（PLUS）每晚运行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 切换过来

迁移比听起来简单，因为 RcloneView 不需要 RaiDrive 的设置：

1. **远程。** 在 RcloneView 中逐个添加每个云（**New Remote**）。OAuth 云在浏览器中登录；S3、Azure 和 Backblaze B2 输入密钥。
2. **盘符。** 在 **Mount Manager** 中把每个 RaiDrive 驱动器重新创建为挂载。要在 RcloneView 启动时自动挂载，请打开 **Auto mount**（PLUS — 包含在 14 天免费试用中）。没有它时，可手动挂载或从托盘菜单挂载。
3. **避免一个文件夹两个驱动器。** 一旦某个文件夹在 RcloneView 中挂载，就停止使用它在 RaiDrive 中的驱动器，以免同时通过两个挂载编辑同一个云文件夹。
4. **作业。** 创建步骤 2 中的同步作业。要每晚运行，在作业的 **Scheduling** 步骤中添加计划；Job Scheduling（PLUS）需要 RcloneView 保持运行。

## 以下情况选择 RaiDrive…

- 你只在 Windows 上工作。
- 你只需要 Google Drive、OneDrive、Dropbox、WebDAV、SFTP 或 FTP 的盘符，并且不介意免费版的广告和 8 个驱动器的限制。
- 从映射的驱动器流式播放媒体是你的主要用途。

## 以下情况选择 RcloneView…

- 你需要把文件夹复制或同步到第二个云，用 Dry Run 预览并用 Folder Compare 检查。
- 你要写入 Amazon S3、Azure 或 Backblaze B2，又不想为此购买付费版本。
- 你还使用 Mac 或 Linux 电脑，或需要并排打开同一个云的两个账号。

## 常见问题

**RcloneView 能像桌面同步客户端那样双向同步吗？** 它的双向模式 **Bidirection** 处于 Beta 阶段，属于实验性功能。对于备份副本，请使用稳定的官方模式 **Modifying destination only**。

**需要卸载 RaiDrive 吗？** 不需要。两者可以同时安装；只是不要在两者中同时挂载同一个云文件夹。

## 哪些免费，哪些需要 PLUS

- 挂载和卸载（手动）、**Media streaming** 挂载类型和 Mount Manager：免费。
- 单向同步作业、Dry Run、Job History 和基本 Folder Compare：免费。
- Amazon S3、Azure 和 Backblaze B2 的写入权限：免费。
- 启动时 Auto mount 和 Job Scheduling：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

从你在 RaiDrive 中已经依赖的挂载开始，然后添加一个同步作业并用 Dry Run 预览；[Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) 介绍了每个挂载选项。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [RaiDrive 价格](https://www.raidrive.com/pricing)

---

**相关指南：**

- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [创建 Sync 作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [传输前用 Dry Run 预览同步变更](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)
- [让挂载的 Google Drive 用起来像 Drive for desktop：关键的缓存设置](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [修复启动时 Auto mount 不工作的问题](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
