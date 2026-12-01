---
slug: migrate-seafile-to-koofr-rcloneview
title: "将 Seafile 迁移到 Koofr — 使用 RcloneView 传输文件"
authors:
  - robin
description: "使用 RcloneView 将 Seafile 服务器上的资料库迁移到 Koofr。连接两个远程，用 Dry Run 预览，进行云到云复制，并用 Folder Compare 验证。"
keywords:
  - seafile 迁移到 koofr
  - seafile 到 koofr 传输
  - 从 seafile 移动文件
  - seafile 迁移工具
  - koofr 迁移
  - 自托管迁移到云
  - 云到云传输
  - rcloneview seafile
  - rcloneview koofr
  - rclone gui seafile
tags:
  - RcloneView
  - seafile
  - koofr
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 将 Seafile 迁移到 Koofr — 使用 RcloneView 传输文件

> 通过一个可以预览、监控和验证的任务，将 Seafile 资料库复制到 Koofr，在一个窗口中让自托管的 Seafile 服务器退役。

自己运行 Seafile 能带来掌控权，但也意味着要给服务器打补丁、盯着磁盘、测试备份。许多小团队都会走到这样一步：Koofr 这样的托管服务更合理。Seafile 没有内置导出到其他云的功能，所以常见做法是先把所有内容下载到工作站，再重新上传。RcloneView 同时连接两个服务，并通过 rclone 在它们之间复制文件，因此迁移作为一个云到云任务完成。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 将 Seafile 和 Koofr 连接为远程

打开 Remote 选项卡并点击 **New Remote**。选择 Seafile，输入服务器地址和账户凭据。然后使用你的 Koofr 账户信息添加 Koofr。RcloneView 内置了 rclone 二进制文件，因此无需单独安装 rclone。

并排打开两个 Explorer 面板，左侧为 Seafile，右侧为 Koofr。每个 Seafile 资料库都显示为一个顶层文件夹。开始之前，右键单击资料库并选择 **Get Size**，将其总大小与 Koofr 账户的可用空间进行比较。

<img src="/support/images/en/blog/new-remote.png" alt="在 RcloneView 中添加 Seafile 和 Koofr 远程" class="img-large img-center" />

## 规划复制任务并用 Dry Run 预览

迁移请使用 **Copy** 任务。它只向 Koofr 添加文件，不会删除那里的任何内容。只有当 Koofr 需要完全镜像 Seafile（包括删除）时，才选择 **Sync**。

在 Job Manager 中，将一个 Seafile 资料库设为源，将一个 Koofr 文件夹设为目标。如果你的团队依赖空文件夹结构作为模板，请开启 **Create empty directories**。在 Step 3 中，过滤器可以让新账户免受杂乱文件的干扰。像 `.git/` 这样的自定义规则会跳过代码仓库文件夹，**Max file age** 则会把陈旧的归档留在原处。

在实际传输之前运行 **Dry Run**。设想一家工程咨询公司，有 400 GB 数据分布在十几个 Seafile 资料库中。Dry Run 会列出任务将复制的每个文件，让团队在投入数小时传输之前确认文件夹布局。

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="在 RcloneView 中从 Seafile 到 Koofr 的云到云复制" class="img-large img-center" />

## 运行传输并跟踪进度

启动任务，并在 Transferring 选项卡中查看进度、速度和文件数量。为每个资料库创建一个任务。如果某次运行出错，只需重新运行该资料库，其他资料库不受影响。Job History 会记录每次运行的状态、总大小和文件数，为你提供一份可与团队共享的迁移日志。

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="在 RcloneView 中监控从 Seafile 到 Koofr 的传输" class="img-large img-center" />

## 关闭 Seafile 之前用 Folder Compare 验证

在停用服务器之前，打开 **Compare**，一侧放 Seafile 资料库，另一侧放 Koofr 文件夹。筛选仅左侧存在的文件和不同的文件，找出未到达的内容，然后使用 **Copy right** 补齐缺口。如果迁移期间仍有人在 Seafile 中工作，请重新运行 Copy 任务。只有新增或更改的文件会被传输。

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="在 RcloneView 中迁移后比较 Seafile 和 Koofr 文件夹" class="img-large img-center" />

## 入门

1. 从 [rcloneview.com](https://rcloneview.com/src/download.html) **下载 RcloneView**。
2. 将你的 Seafile 服务器和 Koofr 账户添加为远程。
3. 为每个 Seafile 资料库创建一个 Copy 任务，并逐一用 Dry Run 检查。
4. 运行任务，然后在关闭 Seafile 之前用 Folder Compare 确认结果。

复制、比较和同步都包含在 FREE 许可证中，因此你可以在让服务器下线之前运行并验证整个迁移。

---

**相关指南：**

- [管理 Seafile 存储 — 使用 RcloneView 同步和备份文件](https://rcloneview.com/support/blog/manage-seafile-cloud-sync-backup-rcloneview)
- [管理 Koofr 存储 — 使用 RcloneView 同步和备份文件](https://rcloneview.com/support/blog/manage-koofr-cloud-sync-backup-rcloneview)
- [将 Box 迁移到 Koofr — 使用 RcloneView 传输文件](https://rcloneview.com/support/blog/migrate-box-to-koofr-rcloneview)

<CloudSupportGrid />
