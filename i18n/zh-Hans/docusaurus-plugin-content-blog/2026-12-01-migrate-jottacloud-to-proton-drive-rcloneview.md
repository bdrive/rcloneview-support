---
slug: migrate-jottacloud-to-proton-drive-rcloneview
title: "将 Jottacloud 迁移到 Proton Drive — 使用 RcloneView 传输文件"
authors:
  - jay
description: "使用 RcloneView 将 Jottacloud 迁移到 Proton Drive:连接两个远程,用 Dry Run 预览,云到云复制,并用 Folder Compare 验证每个文件夹。"
keywords:
  - Jottacloud 迁移到 Proton Drive
  - Jottacloud 到 Proton Drive 传输
  - Jottacloud Proton Drive 迁移
  - RcloneView Proton Drive
  - RcloneView Jottacloud
  - 云到云迁移
  - 从 Jottacloud 移动文件
  - 隐私云存储迁移
  - rclone GUI Proton Drive
tags:
  - RcloneView
  - jottacloud
  - proton-drive
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 将 Jottacloud 迁移到 Proton Drive — 使用 RcloneView 传输文件

> 以云到云的方式将 Jottacloud 归档移动到 Proton Drive,复制前先预览,复制后逐个文件夹检查。

许多决定整合到 Proton Drive 的 Jottacloud 用户,最终会把所有内容下载到笔记本电脑再重新上传——这个过程很慢,而且一遇到网络波动就会中断。RcloneView 将 Jottacloud 和 Proton Drive 并排连接,并在两者之间直接执行传输,让你在一个窗口中规划、预览和验证迁移。RcloneView 在 Windows、macOS 和 Linux 上,通过一个窗口即可挂载并同步 90 多个提供商。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 将 Jottacloud 和 Proton Drive 连接为远程

打开 **Remote** 选项卡并点击 **New Remote**,先添加 Jottacloud,按照账户提示操作。然后添加 Proton Drive:它使用你的 Proton 邮箱和密码,如果账户启用了双重身份验证,还可以选择输入 2FA 验证码。Proton Drive 支持需要 rclone v1.69 或更高版本——RcloneView 自带的 embedded rclone 满足这一要求,你可以在底部栏查看版本。

> **Proton Drive 注意事项：** Proton Drive 的 rclone 后端仍处于实验阶段（experimental）。当 Proton 更新其服务时，它可能会失效或发生变化，因此请为重要文件另存一份副本，并在依赖某次传输之前先检查结果（例如使用 Compare）。

<img src="/support/images/en/blog/new-remote.png" alt="Adding Jottacloud and Proton Drive remotes in RcloneView" class="img-large img-center" />

保存两个远程后,在两个 Explorer 面板中打开它们。对 Jottacloud 的顶级文件夹使用 **Get Size**,查看需要迁移的数据量,并在 Proton Drive 中创建一个目标文件夹,例如 `Jottacloud-Import`,让迁移的内容与已有内容分开。

## 使用 Dry Run 预览迁移

在 Home 选项卡中点击 **Sync**。在 Step 1 中,选择一个 Jottacloud 文件夹作为源,选择 Proton Drive 文件夹作为目标,并为作业取一个清晰的名称,例如 `jotta-to-proton-photos`。保持单向方向("Modifying destination only"),让 Jottacloud 保持不变,作为你的后备副本。

正式运行之前,先使用 **Dry Run**。它会列出将被复制的文件以及目标上将被删除的文件,而不做任何更改。对于一个包含 300 GB 照片和扫描文档的家庭归档,你可以在这里发现意外的文件夹或排除过多内容的过滤器。

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud transfer from Jottacloud to Proton Drive in RcloneView" class="img-large img-center" />

## 调整并运行传输

在 Step 2(Advanced Settings)中,如果遇到错误或速度变慢,可以考虑降低文件传输数和 equality checker 数;RcloneView 建议对较慢的后端使用 4 个或更少的 equality checker。将 **Retry the entire operation if it fails this many times** 保留为默认值 3,这样临时错误不会导致作业结束。Step 3 可让你跳过 `.tmp` 文件等杂项,或按大小限制文件。

运行作业并在 **Transferring** 选项卡中查看进度。大型资料库拆分为多个作业(每个顶级文件夹一个)会更容易管理,这样每个作业完成后都可以单独检查。

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring Jottacloud to Proton Drive transfer progress in RcloneView" class="img-large img-center" />

## 使用 Folder Compare 和 Job History 进行验证

每个作业完成后,打开 **Compare**,左侧放 Jottacloud 文件夹,右侧放 Proton Drive 文件夹。筛选仅左侧存在的文件和不同的文件,找出未到达的内容,然后使用 **Copy right** 补齐缺失部分。**Job History** 会记录每次运行的状态、大小和文件数,为迁移提供记录。

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Jottacloud and Proton Drive folders after migration in RcloneView" class="img-large img-center" />

## 开始使用

1. 从 [rcloneview.com](https://rcloneview.com/src/download.html) **下载 RcloneView**。
2. 通过 **New Remote** 将 Jottacloud 和 Proton Drive 添加为远程。
3. 为每个顶级文件夹创建单向 Sync 作业,并用 **Dry Run** 预览。
4. 运行作业,然后用 **Folder Compare** 和 **Job History** 确认结果。

一次迁移一个文件夹,在所有比较结果都无差异之前,保持 Jottacloud 不变。

---

**相关指南:**

- [使用 RcloneView 管理 Proton Drive 文件和云同步](https://rcloneview.com/support/blog/manage-proton-drive-cloud-sync-rcloneview)
- [将 pCloud 迁移到 Proton Drive — 使用 RcloneView 传输文件](https://rcloneview.com/support/blog/migrate-pcloud-to-proton-drive-rcloneview)
- [修复 Jottacloud 同步错误 — 使用 RcloneView 排查并解决](https://rcloneview.com/support/blog/fix-jottacloud-sync-errors-rcloneview)

<CloudSupportGrid />
