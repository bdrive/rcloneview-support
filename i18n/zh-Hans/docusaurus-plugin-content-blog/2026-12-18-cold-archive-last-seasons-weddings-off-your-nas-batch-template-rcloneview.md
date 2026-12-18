---
slug: cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview
title: "用 Cold archive 模板把上一季的婚礼照片从 NAS 移到冷存储 — 先预览，再移动"
authors:
  - tayson
description: "使用 RcloneView 的 Cold archive 批处理模板、Dry Run 预览和免费的检查步骤，把上一季的婚礼照片从 Synology NAS 移到 Backblaze B2 或 Wasabi。"
keywords:
  - 用 Cold archive 模板把上一季的婚礼照片从 NAS 移到冷存储
  - 将 NAS 上的旧婚礼照片归档到云端
  - Cold archive 批处理模板 RcloneView
  - 将旧 RAW 文件从 Synology 移到 Backblaze B2
  - 将旧婚礼文件夹移到 Wasabi
  - 婚礼摄影师释放 NAS 空间
  - rclone move 早于 N 天的文件 GUI
  - 移动旧文件的批处理任务模板
  - 从 NAS 删除前验证归档
tags:
  - RcloneView
  - photography
  - synology
  - backblaze-b2
  - wasabi
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 用 Cold archive 模板把上一季的婚礼照片从 NAS 移到冷存储 — 先预览，再移动

:::tip[快速回答]

- 在 Batch Job（PLUS）中加载 **Cold archive (move old files only)** 模板，把步骤的源指向 NAS 上上一季的文件夹、目标指向 Backblaze B2 或 Wasabi 存储桶，用 **Dry Run** 预览，然后点击 **Run**。
- 共六步，无需终端。请准备好 NAS 登录信息、存储桶密钥和季度文件夹路径。
- Batch Jobs 及其模板属于 PLUS（FREE 上有 7 天试用）。连接 NAS 和存储桶、Copy 任务的 Dry Run、Folder Compare 和 Job History 都是免费的，因此同样的归档也可以手动完成。

:::

这一季的作品已经交付，图库已经上线，NAS 里塞满了那些在周年相册请求之前可能都不会联系你的新人们的 RAW 原片。你想把上一季移出 NAS，放进自己掌控的存储桶，同时不能丢失任何一个还没到达那里的文件。

<!-- truncate -->

## 新功能

RcloneView 1.7 在 Windows、macOS 和 Linux 上为 Batch Jobs（PLUS — FREE 许可证上有 7 天试用）加入了模板。其中的 **Cold archive (move old files only)** 在卡片上的说明是“Automatically move files older than N days to cheaper storage”，加载后为一个步骤。Batch Jobs 在 1.7 中结束了 Beta。如果试用结束，已保存的批处理任务会保留，但会被锁定。

## 开始之前

- 与 NAS 处于同一网络的台式电脑上的 **RcloneView 1.7 或更高版本**。RcloneView 是通过网络访问 NAS 的 GUI 应用，不安装在 NAS 上。
- NAS 上的**季度文件夹**，例如 `photo/Weddings/2025`。每一季单独一个文件夹，归档边界才清晰。
- Backblaze B2 或 Wasabi 的**存储桶**及其密钥：B2 的 **Application Key ID** 和 **Application Key**（[Backblaze：创建应用密钥](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)），或 Wasabi 的访问密钥和秘密密钥（[Wasabi：创建访问密钥](https://docs.wasabi.com/docs/creating-a-new-access-key)）。
- **看一下日期。** 在 RcloneView 中查看季度文件夹的 **Modified** 列。时间规则依据这个日期判断文件；如果你的导入工具把复制当天的日期写进了文件，它们就会显得很新。
- **你的保留条款。** RAW 文件保留多久由你的客户合同决定。本文只移动文件，不决定删除什么。

## 第 1 步 — 连接 NAS

1. 确认 **General** 设置中的 **Auto-detect Synology NAS** 已开启。你的 NAS 会连同名称和 IP 出现在检测列表中。
2. 选中它并选择连接方式：**WebDAV**（默认）、**SMB**、**FTP** 或 **SFTP**。
3. 输入 URL 和端口（WebDAV）或主机和端口，以及 DSM 的 **Username** 和 **Password**。把远程重命名，例如 `StudioNAS`，然后保存。

现在在 Explorer 窗格中打开 `StudioNAS` 时，应能看到 NAS 共享文件夹。所有方式都在 [RcloneView 与 Synology NAS 集成](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) 中有介绍。

## 第 2 步 — 连接 Backblaze B2 或 Wasabi

1. 在 **Remote** 选项卡上点击 **+ New Remote**。
2. **B2：** 在 **Search Provider** 中输入 `b2`，选择 **Backblaze B2**，输入 **Remote name**（如 `B2Archive`），把 Key ID 粘贴到 **account**、Application Key 粘贴到 **key**，然后点击 **Add Remote**。
3. **Wasabi：** 搜索 `wasabi`，选择 **S3**，将 **provider** 设为 Wasabi，输入 **Access Key ID**、**Secret Access Key** 以及存储桶所在区域的 **endpoint**，把远程命名为 `WasabiArchive` 并保存。

现在应能在 **Remote Manager** 中看到该远程，存储桶会像文件夹一样打开。各字段的截图：[Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) 和 [AWS S3 及 S3 兼容存储](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)。

## 第 3 步 — 加载 Cold archive 模板

1. 在 **Home** 选项卡上打开 **Job Manager** 菜单（▾），选择 **Add Batch Job**。
2. 在左侧 **Templates** 面板的 **Search templates...** 中输入 `cold`，或按类别筛选。
3. 点击 **Cold archive (move old files only)**。卡片上显示“1 steps”。

现在应能看到 Batch Job 编辑器，步骤行中有一个步骤，后面是 **Add step** 和 **Schedule**。

<img src="/support/images/en/captures/windows/batch-jobs-win-dark-01.png" alt="Windows 上的 RcloneView Batch Job 编辑器，Templates 面板列出 Drop folder to Upload and cleanup、Safe Sync、Cleanup history、Cold archive (move old files only)、Multi-cloud dual backup 和 Media server automation，以及一个带有 Source 和 Destination 字段的 Copy Folder 步骤" class="img-large img-center" />

截图中加载的是另一个任务（一个 Copy Folder 步骤）；**Cold archive** 卡片是列表中的第四个。

## 第 4 步 — 把步骤指向上一季

1. 输入 **Job name**，例如 `weddings-2025-archive`。
2. 在步骤的 **Basic** 选项卡中，点击 **Source** 下的 **Select**，选择 `StudioNAS` 和路径 `photo/Weddings/2025`。
3. 点击 **Destination** 下的 **Select**，选择 `B2Archive`（或 `WasabiArchive`）和 `wedding-archive/2025` 之类的路径。
4. 滚动到底部的 **Expected rclone CLI Preview** 并阅读命令。这就是该步骤将运行的 rclone 命令，包括模板应用的时间规则。rclone 中“只处理早于此时间的文件”的选项是 `--min-age`（[rclone 过滤](https://rclone.org/filtering/)）；如果显示的时间不是你想要的，请在继续之前在步骤中调整。

现在应能在预览行中同时看到源、目标和时间规则。

## 第 5 步 — 用 Dry Run 预览

1. 点击编辑器工具栏中的 **Dry Run**。
2. 阅读列表。其中应只有上一季的文件，不应有本季的任何作品。

此时还没有移动任何文件。如果列表不对，请修正步骤（见失败时），然后再次运行 **Dry Run**。

## 第 6 步 — 执行移动

1. 点击 **Save**，再点击 **Run**。若想在上传期间继续工作，选择 **Run in background**，并在 **Transfer** 选项卡中查看进度。
2. 关注步骤进度，直到步骤完成。

rclone 的 move 会复制每个文件，并且只有在复制没有错误时才删除原文件（[rclone move](https://rclone.org/commands/rclone_move/)）。失败的文件会留在 NAS 上；使用 **Retry Failed Steps** 再次发送。

<RvCta title="一次批处理归档已完成的一季" subtitle="RcloneView 加载 Cold archive 模板，显示确切的 rclone 命令，并让你在文件离开 NAS 之前预览每一个文件。" bullets={["Cold archive 模板 (PLUS)", "移动任何文件之前先 Dry Run", "Backblaze B2、Wasabi 和 Synology NAS"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 检查是否成功

1. 打开 `B2Archive:wedding-archive/2025`。各对新人的文件夹应该都在。
2. 如果你在拍摄当天也把存储卡导入了外置硬盘，请在左侧打开该硬盘的 2025 文件夹、右侧打开归档，然后在 **Home** 选项卡上点击 **Compare**。**Show left-only files** 会列出硬盘上有但从未到达存储桶的文件；如果没有，归档就是完整的。Folder Compare 是免费的；参见 [比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。
3. 回到 NAS，`photo/Weddings/2025` 中只剩时间规则留下的文件。空文件夹可能会保留：除非设置了 `--delete-empty-src-dirs`，rclone 的 move 会保留空文件夹（[rclone move](https://rclone.org/commands/rclone_move/)）。

## 更进一步

点击 **Save as Template**，下一季只需改一下年份，就能从 **My Templates** 重用这个批处理。若要让批处理自己验证归档，点击 **Add step**，将 **Operation** 设为 **Check**，比较外置硬盘的季度文件夹和归档文件夹。从 1.7 开始，文件不一致时 Check 步骤会失败（[rclone check](https://rclone.org/commands/rclone_check/) 比较大小和哈希，不会更改任何一侧）。

## 没有 PLUS？用免费任务完成

1. 在 **Home** 选项卡上点击 **Copy**。源为 `StudioNAS:photo/Weddings/2025`，目标为 `B2Archive:wedding-archive/2025`，填写 **Job Name**，然后点击 **Save to Jobs**。
2. 在 **Job Manager** 中点击 **Dry run**，检查列表，然后在预览中点击 **Run**。
3. 在 NAS 文件夹和归档之间运行 **Compare**。当没有仅在左侧的文件时，再自行删除 NAS 上的季度文件夹。

Copy 任务、Dry Run、Folder Compare 和 Job History 都是免费的。[创建 Sync 任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 解释了每个字段。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| **Dry Run** 没有列出任何文件 | 文件的 Modified 日期比时间规则更新 | 检查 **Modified** 列；在步骤中调整时间，或使用免费的先 Copy 再 Compare 的方式 |
| **Dry Run** 列出了本季的文件夹 | 源 **Path** 层级太高（例如 `photo/Weddings`） | 将路径设为季度文件夹本身 |
| NAS 远程显示 **Sign-in failed** | DSM 密码已更改或输错 | 点击 **Edit Remote**，修正密码，然后点击 **Retry** |
| B2 步骤一开始就失败 | 应用密钥没有该存储桶的访问权限 | 创建有该存储桶访问权限的密钥并编辑远程。参见 [修复 Backblaze B2 上传错误](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| 批处理打开了许可证对话框 | 7 天的 Batch Jobs 试用已结束 | 激活 PLUS 以解锁已保存的批处理，或使用上面的免费方式 |

## 常见问题

**如果上传失败，模板会删除我的文件吗？** 不会。复制失败的文件会留在源端；只有成功复制的文件才会从 NAS 中删除。

## 哪些免费，哪些需要 PLUS

- 添加 NAS（自动检测）和 B2 或 Wasabi 存储桶：免费
- Copy 任务、Dry Run、Folder Compare 和 Job History：免费
- Batch Jobs，包括 **Cold archive** 模板、**Save as Template** 和 Check 步骤：PLUS（FREE 上有 7 天试用；首次安装时的 14 天免费试用也包含 PLUS）

请参阅 [价格](https://rcloneview.com/src/pricing.html)。

## 下一步

上一季归档完成后，让本季从第一天起就有一份异地副本：[在家做 3-2-1 备份：一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) 会设置每晚运行的任务。用手机拍幕后花絮？RcloneView Mobile 可免费浏览和传输 68 个云，PLUS 还提供流媒体播放、同步、照片备份和释放空间（[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)；[功能介绍](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)）。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone move](https://rclone.org/commands/rclone_move/) · [rclone 过滤](https://rclone.org/filtering/) · [rclone check](https://rclone.org/commands/rclone_check/) · [Backblaze：创建应用密钥](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi：创建访问密钥](https://docs.wasabi.com/docs/creating-a-new-access-key)

---

**相关指南：**

- [RcloneView 与 Synology NAS 集成](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [使用 RcloneView 的 Check 和 Compare 功能验证云文件完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [在家做 3-2-1 备份：从桌面设置一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [婚礼摄影师的云存储 — 用 RcloneView 备份和交付](https://rcloneview.com/support/blog/cloud-storage-wedding-photography-rcloneview)

<CloudSupportGrid />
