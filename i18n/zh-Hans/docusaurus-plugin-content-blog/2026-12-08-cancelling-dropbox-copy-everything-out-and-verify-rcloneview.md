---
slug: cancelling-dropbox-copy-everything-out-and-verify-rcloneview
title: "准备取消 Dropbox？先把所有内容复制出来，并确认没有遗漏"
authors:
  - robin
description: "取消 Dropbox 之前，用 RcloneView 把每个文件夹复制到 Google Drive 或 OneDrive，再用免费的 Folder Compare 证明没有遗漏，然后再关闭账户。"
keywords:
  - "取消 Dropbox 前先复制所有内容并确认没有遗漏"
  - "取消 Dropbox 前复制所有文件"
  - "取消前把 Dropbox 迁移到 Google Drive"
  - "小企业 Dropbox 迁移到 OneDrive"
  - "确认 Dropbox 迁移没有遗漏"
  - "比较 Dropbox 和 Google Drive 文件夹"
  - "rclone copy Dropbox GUI"
  - "离开 Dropbox 不丢文件"
  - "Dropbox 导出清单"
tags:
  - RcloneView
  - dropbox
  - google-drive
  - onedrive
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 准备取消 Dropbox？先把所有内容复制出来，并确认没有遗漏

:::tip[快速回答]

- 用一个 Copy 作业把整个 Dropbox 复制到 Google Drive 或 OneDrive，然后对这两个文件夹运行 Folder Compare。当摘要显示 **Left Only 0** 和 **Different 0** 时，所有内容都已到达。
- 6 个步骤，无需终端：连接两个云、创建 Copy 作业、预览、运行、比较、补齐缺失文件。
- 远程、Copy 作业、Dry Run、Folder Compare 和 Job History 都是免费的。要在比较中排除文件夹需要 Compare & Filter（PLUS）；要在切换日之前每晚重新运行需要 Job Scheduling（PLUS）。

:::

你经营一间小办公室，Dropbox 续费日快到了，团队已经在用 Google Workspace 或 Microsoft 365。没有专职 IT 人员，真正让人担心的不是复制本身，而是三个月后才发现某个客户文件夹根本没有迁过去。

<!-- truncate -->

## 开始之前

- 在一台 Windows、macOS 或 Linux 电脑上安装 **RcloneView 1.7 或更高版本**。文件的传输路径是 Dropbox → 这台电脑 → 新的云，因此复制期间请保持电脑唤醒并联网。
- 拥有这些文件的账户的 **Dropbox 登录信息**，以及目标（Google Drive 或 OneDrive）的登录信息。
- 新云中的一个 **目标文件夹**，例如 Google Drive 顶层的 `Dropbox-Archive`。把副本放在单独的文件夹里，第 5 步的检查会更清晰。
- **时间。** 至少在续费日前一周开始：大账户可能需要几小时甚至几天，而且你需要留出重新运行和检查的余地。

## 第 1 步 — 连接 Dropbox 和新的云

1. 在 **Remote** 选项卡中，点击 **+ New Remote**。
2. 在 **Provider** 选项卡中选择 **Dropbox**。输入远程名称，例如 `OfficeDropbox`。个人账户或标准账户不需要任何选项。
3. 进入 **Save** 步骤并点击 **Save**。浏览器窗口打开后，登录 Dropbox 并允许访问。
4. 对目标重复以上步骤：**Google Drive**（命名为 `OfficeGDrive`）或 **Microsoft OneDrive**。

现在你应该能在 **Remote Manager** 中看到两个远程，并且每个都能在 Explorer 窗格中打开。如果你使用 Dropbox for Business，请按照 [Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)，在 **Options** 选项卡的 **Advanced Options** 中把 `dropbox_business` 设为 `true`。

## 第 2 步 — 创建一个从 Dropbox 到存档文件夹的 Copy 作业

使用 **Copy**，而不是 **Sync**。Copy 只会在目标端添加和更新文件。这在过渡期很重要：如果有人在切换前一晚整理了 Dropbox，Sync 会把这些删除同步到你的存档中。

1. 在左侧窗格打开 `OfficeDropbox`，在右侧窗格打开 `OfficeGDrive:Dropbox-Archive`。
2. 在 **Home** 选项卡中点击 **Copy**。作业对话框会在 **Configure Storage** 页面打开，并已填好两个文件夹。
3. 检查源（Dropbox 根目录，或你要迁出的团队文件夹）和目标。
4. 只用字母、数字、`-` 或 `_` 输入 **Job Name**，例如 `dropbox-exit`。
5. 点击 **Next**。第一次运行时 **Advanced Settings** 保持默认值。点击 **Next** 跳过 **Filtering Settings**，然后点击 **Save to Jobs**。

现在你应该能在 **Job Manager** 中看到 `dropbox-exit`。[创建同步作业指南](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)解释了这些页面上的每个字段。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 版 RcloneView 作业对话框的 Configure Storage 步骤，源为 Google Drive，目标为 alias 远程，并显示方向设置及其警告" class="img-large img-center" />

*图中为演示用远程。你的 Copy 作业使用同样的 Configure Storage 页面，左侧是 Dropbox，右侧是存档文件夹。*

## 第 3 步 — 先用 Dry run 预览，再运行

1. 在 **Job Manager** 中选择 `dropbox-exit`，点击 **Dry run**。
2. 查看预览：将被复制的文件列表。Copy 作业不会列出要删除的内容。如需完整文件列表，点击 **See details**。
3. 如果没有问题，在预览中点击 **Run**。它会完全按照预览的作业运行。

现在你应该能在 **Transfer** 选项卡中看到该作业，以及进度、文件数和大小。如果复制到 Google Drive 时作业因 **Google Drive daily upload limit reached** 而停止，那是 Google 的每日上传上限（约 750 GB）。第二天再次运行作业即可：已复制的文件会被跳过。

## 第 4 步 — 在 Job History 中查看结果

1. 在 **Job Manager** 中点击作业旁边的 **History** 图标。
2. 查看最近一次运行：**Status** 应为 **Completed**，并且 **Files** 和 **Total Size** 有数值。
3. 打开该次运行的详细信息。**Changed Items** 列出每个文件及其操作。查找是否有标记为 **Failed** 的行。

**Completed** 状态只表示作业已结束，并不表示你关心的每个文件夹都已在存档中。下一步就是来检查这一点的。

## 第 5 步 — 比较 Dropbox 和存档

Folder Compare 是免费的，它从外部检查结果，而不是依赖作业自身的报告。

1. 在左侧打开 `OfficeDropbox`，在右侧打开 `OfficeGDrive:Dropbox-Archive`，层级与复制时相同。
2. 在 **Home** 选项卡中点击 **Compare**。
3. 等待 **Comparison Completed** 摘要出现。它会统计 **Left Only**、**Right Only**、**Different** 和 **Identical** 的文件数。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView 的 Comparison Completed 摘要：Left Only 10、Right Only 0、Different 0、Identical 27" class="img-large img-center" />

这样理解：

- **Left Only** = 仍然只在 Dropbox 中的文件。这个数字必须降到 0。
- **Different** = 两边都有但大小不同的文件。
- **Right Only** = 只在存档中的文件。如果是你自己添加的，这很正常。

比较依据的是名称和大小。根据 rclone 的[概览表](https://rclone.org/overview/)（截至 2026 年 12 月），Dropbox 与 Google Drive（或 OneDrive）存储的哈希类型不同，因此在它们之间做哈希比较没有可匹配的内容。

在上面的示例中，右侧仍缺少 10 个文件。

## 第 6 步 — 补齐缺失文件并再次比较

1. 在 Compare 视图中点击 **Show left-only files** 和 **Show different files**，隐藏所有已经一致的项目。
2. 选择文件（Ctrl+单击或 Shift+单击），然后点击 **Copy →** 将它们复制到存档。复制后的文件会标记为相同。
3. 再次运行 **Compare**。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView Compare 视图，三个 Music 文件以及 summer_010 到 summer_012 文件以绿色箭头标记为 Left Only，其余文件相同" class="img-large img-center" />

现在你应该看到 **Left Only 0** 和 **Different 0**。如果缺失文件很多，重新运行 `dropbox-exit` 作业比手动逐个选择更快。此视图中的每个按钮请参阅[比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

<RvCta title="带着证据离开 Dropbox，而不是凭运气" subtitle="RcloneView 用一个作业把 Dropbox 复制到 Google Drive 或 OneDrive，然后比较两边，让你在取消前亲眼看到 0。" bullets={["带 Dry Run 预览的 Copy 作业，免费", "Folder Compare 统计缺失文件，免费", "在比较中排除文件夹 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 检查是否成功

取消之前，你需要在屏幕上看到三样东西：

1. **Job History**：`dropbox-exit` 的最后一次运行为 **Completed**，且 **Changed Items** 中没有 **Failed** 行。
2. **Compare 摘要**：你迁移的文件夹显示 **Left Only 0** 和 **Different 0**。
3. **抽查**：从 Explorer 窗格打开存档中的几个文件，尤其是最近的文件和大文件。

在团队停止向 Dropbox 保存文件之后，于切换当天最后再运行一次作业和比较。之后的运行只复制新增和更改的文件，所以这最后一轮很短。

## 更进一步

有些文件夹你是有意留下的：旧的个人文件夹、临时工作区。它们在每次比较中都会显示为 **Left Only**。Compare & Filter（PLUS — 包含在 14 天免费试用中）可以排除它们，让摘要只统计你打算迁移的内容：

1. 在 Compare 界面中点击 **Filter** 图标。
2. 输入文件夹规则，例如 `Old-Scratch/`，然后点击 **Add**。它会出现在 **Others** 类别中。
3. 勾选它，点击 **OK**，然后重新运行比较。

如果过渡需要几周时间，Job Scheduling（PLUS）可以每晚重新运行 `dropbox-exit`，让存档在切换前保持最新：编辑作业，进入 **Scheduling** 步骤，选择 **Simple** 和 **Every day**，然后点击 **Simulate** 检查时间。计划作业要启动，RcloneView 必须处于运行状态。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 日志中出现 `too_many_requests` 提示，作业变慢 | Dropbox 拒绝一次性过多的请求或写操作，rclone 会等待 15 秒、有时 300 秒后再继续（[rclone Dropbox 文档](https://rclone.org/dropbox/)） | 在 **Advanced Settings** 中降低 **Number of file transfers** 并重新运行。参阅[修复 Dropbox 速率限制错误](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview) |
| Dropbox Paper 文档显示为 **Different** 或以 `.html` / `.md` 格式到达 | rclone 会以其他格式导出 Paper 文档（`--dropbox-export-formats`，默认 `html,md`） | 属于正常现象。打开导出的文件确认内容完整 |
| 别人共享给你的文件缺失 | 单独共享给你的文件不在你自己的文件夹中；rclone 只能在只读的 `shared_files` 模式下访问它们 | 向所有者索取文件，或在复制前把共享文件夹添加到你的 Dropbox |
| **Google Drive daily upload limit reached** | 目标端 Google 的每日上传上限 | 第二天重新运行作业；已复制的文件会被跳过 |
| 作业状态为 **Errored** | 部分文件失败（网络问题、复制期间被重命名） | 打开 **Changed Items**，然后重新运行作业并再次比较 |

## 常见问题

**需要安装 Dropbox 桌面应用吗？** 不需要。RcloneView 通过浏览器登录 Dropbox 并直接从云端读取文件，因此无需先同步到硬盘。

**还能在外置硬盘上保留一份副本吗？** 可以。**Configure Storage** 页面上的 **Add Destination** 可以为 Copy 作业添加第二个目标（免费）。请分别将每个目标与 Dropbox 比较。

## 哪些免费，哪些需要 PLUS

- Dropbox、Google Drive 和 OneDrive 远程：免费。
- Copy 作业、Dry Run 和 Job History：免费。
- Folder Compare 以及从中复制缺失文件：免费。
- Compare & Filter（在比较中排除文件夹）：PLUS。
- Job Scheduling（切换前每晚重新运行）：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

比较结果为 0 后，引导团队使用新文件夹，并让存档在一段时间内保持只读。如果你还想要第二份独立副本，[检查和验证云文件完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)介绍了如何用同样的方式进行比较。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone：Dropbox 后端](https://rclone.org/dropbox/) · [rclone：云存储系统概览](https://rclone.org/overview/)

---

**相关指南：**

- [比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [创建同步作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [修复 Dropbox 速率限制和 API 错误](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)
- [检查和验证云文件完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [将 Dropbox Business 迁移到 Google Workspace](https://rcloneview.com/support/blog/migrate-dropbox-business-to-google-workspace-rcloneview)

<CloudSupportGrid />
