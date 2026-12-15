---
slug: graduating-move-school-google-drive-to-personal-account-rcloneview
title: "即将毕业？在学校 Google Drive 被删除前将其迁移到个人账号 — 分步指南"
authors:
  - morgan
description: "即将毕业？在学校删除账号之前，用 RcloneView 将学校 Google Drive 复制到个人 Google 账号：两个远程、一次 Dry run、一个 Copy 任务。"
keywords:
  - 即将毕业？在学校 Google Drive 被删除前将其迁移到个人账号
  - 将学校 Google Drive 迁移到个人账号
  - 将大学 Google Drive 复制到个人 Gmail
  - 毕业前保存学校 Google Drive 文件
  - 从学校账号向个人账号传输 Google Drive
  - 毕业后被删除的学生 Google Drive 账号
  - 无需下载在两个账号之间复制 Google Drive
  - 用 rclone 将学校 Google Drive 复制到个人 Drive
  - RcloneView Google Drive 两个账号
tags:
  - RcloneView
  - google-drive
  - education
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 即将毕业？在学校 Google Drive 被删除前将其迁移到个人账号 — 分步指南

:::tip[快速解答]

- 在 RcloneView 中将学校 Google Drive 和个人 Google Drive 连接为两个远程，用 **Dry run** 预览传输，然后向个人 Drive 中的一个文件夹运行一次 **Copy**。
- 共六步；设置约需 15 分钟，之后复制会自行进行。你需要两个 Google 账号的登录信息、一个仍然有效的学校账号，以及个人账号中足够的可用空间。无需终端，也无需下载到笔记本电脑。
- 远程、Copy 任务、Dry run 和 Folder Compare 均免费。若要在账号关闭前每周重新运行复制，需要使用 Job Scheduling（PLUS）。

:::

你的学校账号即将关闭，而它的 Google Drive 里存着四年的论文、毕业设计和作品集。大多数学校会在你离校后按固定时间表关闭学生账号，文件也随之消失。作品属于你，账号却不是。

<!-- truncate -->

## 哪种方法适合你

Google 为此提供了自己的工具。如果学校启用了它，**Transfer your content** 会将你拥有的 Drive 文件（以及 Gmail）复制到个人 Google 账号；Google 表示可能需要长达一周（[Google 账号帮助](https://support.google.com/accounts/answer/6386856)，截至 2026 年 12 月）。如果学校没有启用，就无法使用。

当该工具不可用、你想挑选文件夹，或者还想在 USB 驱动器上保留一份副本时，请使用 RcloneView。

## 开始之前

- 在学校 IT 页面上**确认截止日期**，并至少提前两周开始：大容量 Drive 需要时间，而且 Google 限制每个账号每天的上传量。
- **确认学校规定。** 研究数据或属于实验室的文件可能不归你所有。如有疑问请询问。
- **了解你的空间。** 个人 Google 账号最多包含 15 GB，由 Gmail、Google Drive 和 Google Photos 共享（[Google One 帮助](https://support.google.com/googleone/answer/9312312)，截至 2026 年 12 月）。如果学校 Drive 更大，只复制需要的内容，或将其余部分复制到外置硬盘（第 4 步会说明方法）。
- Windows、macOS 或 Linux 上的 **RcloneView 1.7 或更高版本**，以及一台在复制期间可以保持开机的电脑。
- **数据如何传输。** RcloneView 从学校 Drive 读取每个文件，并通过你的网络上传到个人 Drive。不会保存到你的磁盘。

## 第 1 步 — 连接学校 Google Drive

1. 在 **Remote** 选项卡中点击 **New Remote**，然后选择 **Google Drive**。
2. 输入 **Remote name**，例如 `SchoolDrive`。
3. 点击 **Add Remote**。浏览器会打开 Google 登录页面。
4. 使用学校账号登录（通常会经过学校自己的登录页面）并允许访问。

现在你应该能在 Explorer 窗格中看到学校的 **My Drive**。如果 Google 显示应用已被阻止的页面，说明学校的 Google Workspace 管理员限制了哪些第三方应用可以打开 Drive 数据（[Google Workspace 管理员帮助](https://support.google.com/a/answer/7281227)）。只有学校能解除该限制；请询问 IT 部门，或改用 Google 的传输工具或下载。

如果对话框提示 rclone 的共享客户端 ID 可能较慢或返回 403，你可以继续；如果之后复制时出现 403 错误，请参阅[使用你自己的 Google Drive 客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

## 第 2 步 — 连接个人 Google Drive

1. 再次点击 **New Remote**，选择 **Google Drive** 并将其命名为 `PersonalDrive`。
2. 点击 **Add Remote**。在 Google 的账号选择页面上选择你的个人 Gmail 账号。如果浏览器直接进入学校账号，请选择使用其他账号，或将登录链接粘贴到隐私窗口中。

现在你应该有两个远程。在左侧窗格打开 `SchoolDrive`，在右侧窗格打开 `PersonalDrive`。下图中左侧是 Google Drive，右侧是 MEGA alias 远程：

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="深色模式下 Windows 版 RcloneView 的两个 Explorer 窗格：左侧为 Google Drive 根文件夹列表，右侧为 MEGA 根文件夹列表" class="img-large img-center" />

右侧窗格的路径栏会显示个人账号的可用空间（`{free} free`）。在左侧窗格中右键点击你打算复制的文件夹，选择 **Get Size**。如果放不下，就去掉一些。

## 第 3 步 — 在个人 Drive 中创建接收文件夹

1. 在右侧窗格中右键点击，选择 **New Folder**。
2. 按来源命名，例如 `School-Drive-2026`。

现在你应该能看到这个空文件夹。单独的文件夹可以把学校文件分开存放，也让第 6 步的检查更简单。

## 第 4 步 — 设置 Copy 并运行 Dry run

1. 在 **Home** 选项卡中点击 **Copy**。
2. 在 **Configure Storage** 中，选择 `SchoolDrive:`（或其中的某个文件夹）作为源，`PersonalDrive:School-Drive-2026` 作为目标。任务名称可设为 `school-to-personal`。
3. 可选：点击 **Add Destination** 并添加外置硬盘上的一个文件夹。一次运行即可将相同的文件送到两个位置（1:N，免费）。
4. 点击两次 **Next** 进入 **Filtering Settings**。如果预定义过滤器中勾选了 **Google Docs**，请取消勾选，否则你的 Docs、Sheets 和 Slides 会被跳过。
5. 点击 **Dry run**。

**Configure Storage** 步骤如下所示。截图来自以 Google Drive 为源、MEGA 为目标的 **Sync** 对话框；**Copy** 对话框也有相同的步骤。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 版 RcloneView 的 Configure Storage 步骤：Source 为 Google Drive，Destination 为 MEGA，下方是方向选项和警告文字" class="img-large img-center" />

现在你应该能看到预览，列出了所有将被复制的文件，以及 0 个将被删除的文件。请选择 **Copy**，而不是 **Sync**：Sync 会让目标与源保持一致，可能删除目标中的文件。

运行前需要了解：Google Docs、Sheets 和 Slides 无法通过普通复制以 Google 文件的形式在账号之间迁移。rclone 会将它们导出，默认格式为 `docx`、`xlsx` 和 `pptx`（[rclone Google Drive 文档](https://rclone.org/drive/)）。它们会以 Office 文件的形式到达，你仍可在个人 Drive 中用 Google 文档打开和编辑，但评论和版本历史不会一起迁移。

## 第 5 步 — 运行复制

1. 在 Dry run 预览中点击 **Run**。它会完全按照你预览的任务运行。
2. 在底部的 **Transfer** 选项卡中查看进度。
3. 如果以后想从 **Job Manager** 再次运行相同的复制，请点击 **Save to Jobs**。第二次运行只会复制新增或已更改的文件。

现在你应该能在 **Transfer** 选项卡中看到任务完成，并带有 **Completed at** 时间。

<RvCta title="毕业后保留你的学业成果" subtitle="先用 Dry run 预览，再将学校 Google Drive 直接复制到个人 Google 账号，无需手动下载再上传。" bullets={["一个窗口管理两个 Google 账号", "Dry run 先列出所有文件", "用 Job Scheduling（PLUS）每周重新运行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 第 6 步 — 检查是否成功

1. 在左侧窗格选择学校的源文件夹，在右侧窗格选择 `PersonalDrive:School-Drive-2026`。
2. 在 **Home** 选项卡中点击 **Compare**。
3. 出现摘要后，打开 **Show left-only files**。列出的项目都没有到达；选中它们并点击 **Copy right**。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Windows 版 RcloneView 的 Comparison Completed 摘要：Left Only 10、Right Only 0、Different 0、Identical 27" class="img-large img-center" />

像这样的结果（10 个仅在左侧的文件）表示这些文件仍需复制。由于导出的文件与原文件不同，Docs、Sheets 和 Slides 可能会被标记；在个人 Drive 中打开一个，确认它已到达。**Job Manager** 中的 **Job History** 也会显示该次运行为 **Completed**，并附有总大小和文件数。

## 他人与你共享的文件

**Shared with me** 中的文件属于其他人，因此上面的复制会跳过它们。若要保留可以带走的文件，请添加第三个 Google Drive 远程：在 **New Remote** 中点击 **Show advanced options**，将 `shared_with_me` 设为 **true**，用学校账号登录，然后复制需要的文件。[管理 Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview) 会逐步讲解。

## 进一步操作

四月复制但六月才毕业？用 Job Scheduling（PLUS — 包含在 14 天免费试用中）为已保存的任务设置计划，每周获取新的课程作业：在任务对话框第 4 步中选择 **Simple** 模式、**Every week**。参阅[任务计划与自动执行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。使用你自己 SMTP 服务器的邮件通知是免费的；RcloneView Email Relay（PLUS）无需 SMTP 服务器即可发送通知。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 使用学校账号登录时 Google 提示应用已被阻止 | 学校限制第三方访问 Drive | 请 IT 允许访问，或在已启用时使用 Google 的 **Transfer your content** |
| 第二个远程再次打开了学校 Drive | 浏览器重用了学校的登录 | 在 Google 页面上选择其他账号，或在隐私窗口中登录 |
| 上传因存储配额错误而失败 | 个人账号存储空间已满 | 减少要复制的文件夹，或用 **Add Destination** 将大文件夹发送到外置硬盘 |
| "Google Drive daily upload limit reached" | Google 对单个账号的每日上传限制 | 第二天再次运行任务；已复制的文件会被跳过（[每日限制说明](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)） |
| 复制期间出现大量 403 错误 | rclone 共享客户端 ID 的速率限制 | [创建你自己的客户端 ID](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) 后重新运行 |

## 常见问题

**学校 Google Photos 中的照片怎么办？** RcloneView 无法读取现有的 Google Photos 图库：Google 只允许第三方应用看到它们自己上传的照片，而且 Google Photos 远程需要你自己的 OAuth 客户端 ID。请改用 Google Takeout 导出图库；[这篇 Takeout 指南](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)介绍了具体步骤。

**共享设置会一起迁移吗？** 不会。副本是个人账号拥有的新文件；请在需要的地方重新共享。

## 哪些免费，哪些需要 PLUS

- Google Drive 远程、Explorer 和 **Get Size**：免费。
- 包含 Dry run、过滤器和 1:N 目标的 Copy 任务：免费。
- Folder Compare 和 Job History：免费。
- 使用你自己 SMTP 服务器的邮件通知：免费。RcloneView Email Relay：PLUS。
- Job Scheduling：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

在[创建 Sync 任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)中了解任务对话框的其余部分，包括如何重新运行已保存的任务。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [Google 账号帮助：将学校账号中的内容复制到其他账号](https://support.google.com/accounts/answer/6386856) · [Google One 帮助：Google 存储空间的运作方式](https://support.google.com/googleone/answer/9312312) · [Google Workspace 管理员帮助：控制哪些应用可以访问 Google Workspace 数据](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**相关指南：**

- [创建 Sync 任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [管理 Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [已达到 Google Drive 每日上传限制](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)
- [为 rclone 创建 Google Drive 客户端 ID](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
