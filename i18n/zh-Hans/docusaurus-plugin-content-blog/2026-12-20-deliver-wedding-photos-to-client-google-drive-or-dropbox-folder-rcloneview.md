---
slug: deliver-wedding-photos-to-client-google-drive-or-dropbox-folder-rcloneview
title: "把最终婚礼照片交付到客户的 Google Drive 或 Dropbox 文件夹（只传 JPEG）— RAW 文件留在本地"
authors:
  - robin
description: "用 RcloneView 把最终婚礼照片交付到客户的 Google Drive 或 Dropbox 文件夹：带 RAW 过滤器的 Copy 作业只发送 JPEG，并先用 Dry Run 检查。"
keywords:
  - 把最终婚礼照片交付到客户的 Google Drive 或 Dropbox 文件夹
  - 发送婚礼照片到客户 Google Drive
  - 交付照片到客户 Dropbox 文件夹
  - 只复制 JPEG 文件排除 RAW
  - 从 Synology NAS 交付婚礼照片
  - 排除 CR3 NEF ARW 文件的同步过滤器
  - Google Drive 与我共享 上传照片
  - 交付照片前 Dry Run
  - 摄影师客户交付流程
  - RcloneView Copy 作业过滤器
tags:
  - RcloneView
  - photography
  - google-drive
  - dropbox
  - filters
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 把最终婚礼照片交付到客户的 Google Drive 或 Dropbox 文件夹（只传 JPEG）— RAW 文件留在本地

:::tip[快速回答]

- 从修好的婚礼文件夹向客户共享的 Google Drive 或 Dropbox 文件夹运行 **Copy** 作业，并用自定义过滤器排除 RAW 扩展名（`.CR3`、`.NEF`、`.ARW`…）和 `.xmp` 附属文件。只有 JPEG 会被传输。
- 四个步骤，无需终端。准备：客户的共享文件夹（客户在 Google Drive 或 Dropbox 中共享给你）、NAS 或本地编辑文件夹，以及 RcloneView 1.7 或更高版本。
- Copy 作业、第 3 步过滤器和 Dry Run 均免费。把过滤器组合保存为可重复使用的作业也免费；按定时运行需要 Job Scheduling（PLUS）。

:::

婚礼是三周前办的，修图已完成，新人发来一个名为 `Our Wedding Photos` 之类的 Google Drive 或 Dropbox 文件夹链接。你在 Synology NAS 上这场婚礼的文件夹里，600 张导出的 JPEG 与 2,400 个 RAW 文件及其附属文件放在一起。你只想把这 600 张放进客户文件夹，而不是在浏览器里一批批拖拽上传。

<!-- truncate -->

## 开始之前

- **客户的文件夹。** 共享在 Google Drive 或 Dropbox 中设置，而不是在 RcloneView 中：客户把文件夹共享给你要登录的账号，并给你编辑权限（[Google Drive 共享](https://support.google.com/drive/answer/2494822)、[Dropbox 共享](https://help.dropbox.com/share/share-with-others)）。链接有效期以及谁能看到文件夹也在那里设置。
- **你的编辑文件夹。** 位于 Synology NAS（通过 WebDAV、SMB 或 SFTP 连接）或本地磁盘，例如 `Weddings/2026-11-29-Kim-Lee`。
- **你的 RAW 扩展名。** 在 RcloneView 的 Explorer 中打开文件夹，准确记下扩展名的写法。Canon `.CR3`、Nikon `.NEF`、Sony `.ARW`、Fujifilm `.RAF`、DNG 导出和 Lightroom `.xmp` 附属文件是常见组合。大小写有区别（见第 3 步）。
- Windows、macOS 或 Linux 上的 **RcloneView 1.7 或更高版本**。从 Dry Run 预览直接运行作业是 1.7 新增的。
- **时间。** 设置约十分钟；之后上传所需时间取决于你的网络传输这些 JPEG 的速度。

## 第 1 步 — 连接 NAS 和客户的文件夹

1. 点击 **+ New Remote**。NAS 以 **WebDAV**、SMB 或 SFTP 远程添加；[Synology NAS 教程](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)列出了每个字段。如果修好的照片在本地磁盘上，可跳过此步。
2. **Google Drive 客户：** 再次点击 **+ New Remote**，在 **Provider** 标签中选择 **Google Drive**，命名为 `client-shared`，在 **Options** 标签中点击 **Show advanced options**，将 `shared_with_me` 设为 **true**。别人共享给你的文件夹位于"与我共享"，而不是"我的云端硬盘"，这个选项让它可见（[Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)、[rclone Google Drive 文档](https://rclone.org/drive/)）。
3. **Dropbox 客户：** 先在 Dropbox 中接受客户的邀请。你加入的共享文件夹会出现在你自己的 Dropbox 中，因此平常的 **Dropbox** 远程就能列出它。
4. 点击 **Save**，并在打开的浏览器页面中登录。

现在你应该能在 `client-shared` 顶部或 Dropbox 文件夹中看到客户的文件夹。

## 第 2 步 — 并排查看两个文件夹

1. 在左侧窗格中打开 NAS 远程和婚礼文件夹。
2. 在右侧窗格中打开 `client-shared`（或 Dropbox）和客户的文件夹。
3. 用 **Type** 列区分哪些是 JPEG、哪些是 RAW，并记下导出文件夹中 JPEG 的数量（底部显示文件数和总大小）。最后会用它来核对。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="Windows 上 RcloneView 的两个 Explorer 窗格：左侧是含 12 张照片的 Google Drive Photos/2025 Summer 文件夹，右侧是含 6 张照片的 Home NAS Family Photos/2025 Summer 文件夹" class="img-large img-center" />

现在一侧是混合的婚礼文件夹，另一侧是空的（或部分填充的）客户文件夹。

## 第 3 步 — 创建排除 RAW 文件的 Copy 作业

1. 左侧选中婚礼文件夹、右侧选中客户文件夹，点击 **Home** 标签中的 **Copy**。
2. **Configure Storage：** 检查源和目标，并只用字母、数字、`-` 和 `_` 给作业命名，例如 `Kim-Lee-delivery`。**Copy** 只向客户文件夹添加文件，绝不删除已有内容，正适合客户也在使用的文件夹。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 上 RcloneView 作业对话框的 Configure Storage 步骤（Sync 作业画面）：Google Drive 源、名为 MEGA 的 alias 远程作为目标，以及方向提示" class="img-large img-center" />

截图显示的是 Sync 作业的这一步；**Copy** 打开的是同一个四步对话框。

3. **Advanced Settings：** 保持默认值。
4. **Filtering Settings：** 在自定义过滤器中，为每个 RAW 扩展名添加一条规则：

```
.CR3
.cr3
.NEF
.ARW
.RAF
.DNG
.xmp
```

每条规则会排除该扩展名的文件，与指南中 `.iso` 示例排除所有 `.iso` 文件的方式相同（[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)）。rclone 过滤模式默认区分大小写，因此 `.CR3` 不会匹配 `.cr3`；如果文件夹里两种写法都有，请都添加（[rclone 过滤](https://rclone.org/filtering/)）。把规则组合保存为过滤器预设，下一场婚礼只需点一下。

<img src="/support/images/en/howto/rcloneview-basic/jobs-filtering-setttings-details.png" alt="RcloneView 作业的 Filtering Settings 步骤：文件大小、文件时间和文件夹深度字段，预定义过滤器和自定义过滤规则" class="img-large img-center" />

现在你的 RAW 规则会列在自定义过滤器下。一次性交付可以跳过对话框的最后一步。

## 第 4 步 — 先 Dry run，再从预览运行

1. 点击 **Dry run**。不会上传任何内容；RcloneView 会列出作业将要复制的内容。
2. 阅读摘要行：文件数应与第 2 步的 JPEG 数量一致，大小应是 JPEG 的大小，而不是整场拍摄的大小。点击 **See details** 并滚动查看：不应出现 `.CR3` 或 `.xmp`。
3. 如果数字正确，在预览中点击 **Run**。它会完全按刚才预览的作业运行。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView Dry run 结果：On the MEGA: 7 MB will be transferred, 0 files deleted, 10/10 files，以及 Run 和 Cancel 按钮" class="img-large img-center" />

现在你应该在 **Transfer** 标签中看到复制正在运行，文件数接近 JPEG 数量。

如果 Dry run 中出现 RAW 文件，说明缺少规则或大小写不对。点击 **Cancel**，修正第 3 步后再 Dry run 一次。

## 检查是否成功

1. 在 **Transfer** 标签中等待作业完成。
2. 在右侧窗格中刷新客户文件夹（F5，Mac 上为 Cmd+R），把项目数和总大小与 JPEG 数量对比。右键 → **Get Size** 可得到总大小。
3. 在 **Job Manager** 中打开作业的历史（作业旁的 **History** 图标）。该次运行的 **Changed Items** 列表会把每个文件显示为 Transferred，如果有文件未成功则显示 Failed 行（[Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)）。

<RvCta title="发送 JPEG，保留 RAW" subtitle="只把交付文件从 NAS 复制到客户共享的 Google Drive 或 Dropbox 文件夹，先用 Dry Run 检查。" bullets={["按扩展名设置排除规则", "先 Dry Run，再从预览运行", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

然后告诉新人照片已经上传。他们像平常一样在 Google Drive 或 Dropbox 中打开文件夹，不需要 RcloneView。把 RAW 和 JPEG 的自有存档副本留在 NAS 上；客户文件夹由客户自行整理或删除。

## 更进一步

如果你分批交付（先发精选预览，之后发全部），请点击 **Save to Jobs** 而不是一次性运行，之后每次导出更多照片时，从 **Job Manager** 重新运行 `Kim-Lee-delivery`。Copy 只发送客户文件夹中还没有的文件。如果修图周期较长、每晚导出几十张，**Job Scheduling**（PLUS — 包含在 14 天免费试用中）可以每晚运行作业，**Email Notifications** 可在完成时给你发邮件：使用自己的 SMTP 服务器免费，或通过 RcloneView Email Relay（PLUS）无需设置邮件。要在新电脑上重用交付作业，**Job Import & Export**（PLUS，7 天试用）可以把它作为文件迁移。

## 出现问题时

| 现象 | 原因 | 解决 |
|---|---|---|
| `client-shared` 中看不到客户文件夹 | 未设置 `shared_with_me`，或登录的 Google 账号与客户共享的账号不同 | 编辑远程，将 `shared_with_me` 设为 **true**，用正确账号重新登录 |
| Dry run 列出了 `.CR3` 或 `.xmp` 文件 | 缺少规则或大小写不对 | 添加 Explorer 中显示的准确写法，然后再 Dry run（[过滤器未排除文件](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)） |
| Transfer 标签中文件因权限错误失败 | 客户只给了你查看权限 | 请客户在 Google Drive 或 Dropbox 中把你的权限改为编辑 |
| Dropbox 中看不到客户文件夹 | 尚未接受邀请 | 在 Dropbox 中接受后刷新远程 |
| "Google Drive daily upload limit reached" | Google 对每个账号每天约 750 GB 的上传量后停止上传 | 稍后再次运行作业；已复制的文件会被跳过（[详情](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)） |

## 常见问题

**作业会删除客户文件夹中的内容吗？** 不会。Copy 作业只添加和更新文件。单向 Sync 会删除客户添加的文件，所以本文使用 Copy。

**需要先把修好的照片下载到电脑上吗？** 不需要。作业从 NAS 读取并一次性写入云端文件夹。

## 哪些免费，哪些需要 PLUS

- 远程、双窗格 Explorer 和手动运行的 Copy 作业：免费
- 第 3 步过滤器和过滤器预设：免费
- Dry Run 和从预览运行、带 Changed Items 的 Job History：免费
- Job Scheduling 和 Job Import & Export：PLUS
- Email Notifications：使用自己的 SMTP 免费；RcloneView Email Relay 为 PLUS

PLUS 功能包含在 14 天免费试用中（Job Import & Export 另有自己的 7 天试用）。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

现在就保存过滤器预设和交付作业，下一场婚礼只需更换源和目标。[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 指南介绍了保存和编辑作业。客户会把当天的手机照片发给你吗？RcloneView Mobile 可免费浏览并在 68 个云之间传输，PLUS 还增加流媒体、同步、照片备份和释放空间：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — 参见[手机上的 RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [在 Google Drive 中共享文件](https://support.google.com/drive/answer/2494822) · [Dropbox：共享文件和文件夹](https://help.dropbox.com/share/share-with-others) · [rclone 过滤（区分大小写）](https://rclone.org/filtering/) · [rclone Google Drive 后端（`shared_with_me`）](https://rclone.org/drive/)

---

**相关指南：**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [使用 RcloneView 轻松集成 Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [把上一季的婚礼照片从 NAS 移到冷存储](https://rcloneview.com/support/blog/cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview)
- [家庭 3-2-1 备份：一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [修复同步过滤器未排除文件的问题](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)

<CloudSupportGrid />
