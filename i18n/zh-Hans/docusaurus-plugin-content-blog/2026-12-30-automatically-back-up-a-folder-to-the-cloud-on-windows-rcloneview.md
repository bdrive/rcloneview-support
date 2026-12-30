---
slug: automatically-back-up-a-folder-to-the-cloud-on-windows-rcloneview
title: "自动将 Windows 文件夹备份到云端(无需任务计划程序脚本) — OneDrive、Google Drive 或 Backblaze B2"
authors:
  - tayson
description: "用 RcloneView 每天把 Windows 文件夹备份到 OneDrive、Google Drive 或 Backblaze B2:一个 Copy 作业、一个计划,无需批处理文件或任务计划程序。"
keywords:
  - 自动将 Windows 文件夹备份到云端
  - 不用任务计划程序将文件夹备份到云端
  - rclone Windows 定时备份 GUI
  - Windows 11 文件夹自动备份
  - 每天将办公文件备份到 OneDrive
  - 在 Windows 上定时将文件夹备份到 Google Drive
  - Windows 文件夹备份到 Backblaze B2
  - 没有 IT 人员的小型企业云备份
  - RcloneView Job Scheduling
tags:
  - RcloneView
  - windows
  - backup
  - automation
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 自动将 Windows 文件夹备份到云端(无需任务计划程序脚本) — OneDrive、Google Drive 或 Backblaze B2

:::tip[快速解答]

- 保存一个从你的文件夹到 OneDrive、Google Drive 或 Backblaze B2 的 **Copy** 作业,然后在作业的 **Scheduling** 步骤中设为 **Every day**。无需批处理文件,无需任务计划程序条目,也无需终端。
- 共五步。你需要准备好文件夹、一个云账户,以及一台在计划时间处于唤醒状态且正在运行 RcloneView 的电脑。
- Copy 作业、Dry Run 和 Job History 免费。每日计划属于 Job Scheduling (PLUS)。

:::

你的办公室把发票、合同和电子表格都放在一台 Windows 电脑的某个文件夹里,而员工中没有人负责 IT。常见的建议是写一个调用 rclone 的批处理文件,再加一条任务计划程序条目来启动它。这办法一直管用,直到脚本需要修改,或者有人问起昨晚的备份到底有没有运行。

<!-- truncate -->

## 开始之前

- 在存放该文件夹的电脑上安装 **RcloneView 1.7 或更高版本**。
- **要保护的文件夹**,例如 `D:\Office`。
- **一个云端目标:**

| 目标 | 需要准备什么 |
|---|---|
| OneDrive | Microsoft 账户登录信息。工作账户可能需要管理员批准该应用 |
| Google Drive | Google 账户登录信息。对于每天运行的作业,[使用自己的 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 可以避免 rclone 共享 ID 的变慢和 403 错误 |
| Backblaze B2 | 一个存储桶、一个 **Application Key ID** 和一个 **Application Key** |

- **电脑开着的时间。** RcloneView 是桌面应用,不是 Windows 服务,所以到了备份时间它必须正在运行。如果大家六点都关机,午餐时间就比凌晨 2 点更合适。

## 第 1 步 — 连接云端

1. 在 **Remote** 选项卡上,点击 **+ New Remote**。
2. 选择提供商:
   - **OneDrive 或 Google Drive:** 输入 **Remote name**,例如 `OfficeCloud`,然后点击 **Add Remote**。在打开的浏览器页面上登录。
   - **Backblaze B2:** 在 **Search Provider** 中输入 `b2`,选择 **Backblaze B2**,然后把 Key ID 粘贴到 **account**,把 Application Key 粘贴到 **key**。点击 **Add Remote**。

现在你应该看到新的远程在一个 Explorer 窗格中打开。两种方式的界面见指南:[浏览器登录](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)和 [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。

## 第 2 步 — 创建 Copy 作业

请选择 **Copy**,而不是 **Sync**。Sync 会让目标与源完全一致,所以在办公室误删的文件,下次运行时也会从云端文件夹中消失。[rclone 的 copy](https://rclone.org/commands/rclone_copy/) 不会删除目标中的文件。

1. 在左侧窗格中打开要备份的文件夹。在右侧窗格中打开云端,进入用于存放备份的文件夹,例如 `OfficeCloud:Backup/Office`。在 B2 远程中,第一级文件夹就是存储桶。
2. 在 **Home** 选项卡上,点击 **Copy**。
3. 在 **Configure Storage** 中,确认 Windows 文件夹是源,云端文件夹是目标。
4. 输入 **Job Name**,例如 `office-daily`。只允许使用英文字母、数字、`-` 和 `_`。
5. 点击 **Next**。**Advanced Settings** 保持默认值。
6. 在 **Filtering Settings** 中,添加你不想上传的内容。例如,自定义规则 `.tmp` 会跳过临时文件。
7. 点击 **Save to Jobs**。

现在你应该在 **Home** 选项卡的 **Job Manager** 中看到 `office-daily`,其 **Upcoming Schedule** 下显示 **Unscheduled**。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-01.png" alt="Windows 上的 RcloneView Jobs 窗口,列出一个 Sync 作业和一个 Copy 作业,包含 Job Type、Details、Upcoming Schedule(均为 Unscheduled)、Last execution、Created At 和 History 列,以及 Add Job、Edit Job、Dry run 和 Run 按钮" class="img-large img-center" />

截图中的作业从 Google Drive 开始;你的作业会在箭头左侧显示你的 Windows 文件夹。

## 第 3 步 — 先预览,再手动运行一次

计划会重复作业所做的一切,包括错误。请趁你在旁边看着时先运行一次。

1. 在 **Job Manager** 中,选择 `office-daily` 并点击 **Dry run**。
2. 查看将要复制的文件列表。如果列表为空或显示了错误的文件,请点击 **Edit Job** 更正文件夹。
3. 在预览中点击 **Run**,启动同一个作业。

现在你应该在窗口底部的 **Transfer** 选项卡中看到文件正在传输。首次运行会上传整个文件夹,所以如果文件夹很大,请留出一个下午。之后的运行会跳过云端已有的相同文件。

## 第 4 步 — 设为每天运行

这就是 Job Scheduling (PLUS — 包含在 14 天免费试用中),它取代了任务计划程序条目。

1. 在 **Job Manager** 中选择该作业,点击 **Edit Job**,然后转到 **Scheduling**。
2. 勾选 **Enable schedule**,并保持选中 **Simple**。
3. 将 **Repeat** 设为 **Every day**,并在 **At** 旁边选择时间,例如 `12:30`。
4. 点击 **Simulate**。会出现一个日历和接下来 10 次的运行时间。
5. 点击 **Save**。

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Windows 上 RcloneView Edit Job 窗口的 Scheduling 步骤:已勾选 Enable schedule,选中 Simple,Repeat 为 Every day 02:00,有 Simulate 按钮、三个月的日历和前 10 次运行时间" class="img-large img-center" />

现在你应该在 **Upcoming Schedule** 下看到下一次运行时间。如果只想在工作日运行,请切换到 **Advanced**,输入 Minute `30`、Hour `12` 和 Day of Week `1-5`(0 是星期日)。[作业计划指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)解释了每个字段。

## 第 5 步 — 让 RcloneView 保持运行

用脚本时这部分由 Windows 负责,而在这里你需要自己设置一次。

1. 打开 **Settings** 选项卡,点击 **General settings**,然后开启 **Launch at login**。这样,有人登录 Windows 时 RcloneView 就会启动。
2. 开启 **Start minimized**,让它驻留在系统托盘,而不是在桌面上打开窗口。
3. 在 Windows 11 中,转到 **Start** > **Settings** > **System** > **Power & battery** > **Screen, sleep, & hibernate timeouts**,调高 **Make my device sleep after**,让电脑在备份时间仍处于唤醒状态([Microsoft 的电源设置页面](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734),截至 2026 年 12 月)。

下次登录后,你应该在托盘中看到 RcloneView 图标。计划作业只从 RcloneView 的主窗口运行,所以请在同一设置页面检查 **Quit on close**:如果它已开启,关闭该窗口就会退出应用,计划也随之停止。

## 检查是否成功

第一次计划时间过去之后:

1. 打开 **Job Manager**,点击该作业所在行的 **History** 图标。
2. 查看最新的一行。**Execution Type** 应为 **Scheduled**,**Status** 应为已完成(completed)。
3. 将 **Files** 和 **Total Size** 与当天的改动对比。如果没有人编辑过任何内容,零个文件是正常的。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Windows 上的 RcloneView 作业历史窗口,有一次标记为 completed 的 Manual 运行,0 B、0 个文件,以及 Today、Yesterday、Last week 和 Last month 筛选器" class="img-large img-center" />

截图显示的是手动运行;计划运行会出现在同一张表中。这个列表也取代了脚本所写的日志文件:有人问起时,用 **Yesterday** 和 **Last week** 缩小范围即可。

然后测试一次恢复。打开云端文件夹,右键点击一个文档,选择 **Download**,再打开下载的副本。

<RvCta title="一个每日备份,没有脚本要维护" subtitle="RcloneView 把办公室备份的文件夹、目标、计划和运行历史集中在一个作业里。" bullets={["Dry Run 在上传前列出文件", "用 Job Scheduling (PLUS) 每天运行", "Job History 记录每次运行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

- **保留昨天的版本。** Copy 作业会覆盖云端已更改的文件。在 **Advanced Settings** 中开启 **Keep old versions** (PLUS),被替换的文件就会改为移到带时间戳的备份文件夹。请选择位于目标之外的备份文件夹。
- **每次运行后收到邮件。** 通过你自己的 SMTP 服务器发送邮件是免费的;RcloneView Email Relay (PLUS) 则无需 SMTP 信息。请参阅[作业邮件通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)。
- **添加第二个云端。** 在 **Configure Storage** 中使用 **Add Destination**,可以免费把同一个文件夹发送到两个位置。

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 历史中没有 **Scheduled** 行 | 电脑已关机或处于睡眠状态、没有人登录,或 RcloneView 已关闭 | 重做第 5 步,或把运行时间改到工作时间。更多检查项见[修复计划同步未运行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| "can't copy - source file is being updated" | 文件在上传过程中发生了变化;rclone 会有意中止该文件([rclone 文档](https://rclone.org/local/)) | 关闭正在写入该文件的程序,或把运行安排在更空闲的时间 |
| 添加 OneDrive 时出现 "Need admin approval" | 公司的 Microsoft 365 设置阻止了新应用 | 联系管理员;参阅[两种解决办法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| "Google Drive daily upload limit reached" | 首次上传达到了 Google 每天约 750 GB 的上限([rclone 文档](https://rclone.org/drive/),截至 2026 年 12 月) | 第二天再次运行该作业;已复制的文件会被跳过 |

## FAQ

**可以每 5 分钟运行一次吗?** 可以,**Simple** 还提供 **Every X minutes**。脚本需要有防护机制,避免第一次运行尚未结束时又启动第二次复制。在这里,请查看历史中的 **Time Spent**,并选择远大于它的间隔。对于办公文档,通常每小时一次就够了。

**没有人登录 Windows 时它会运行吗?** 不会。RcloneView 是桌面应用,需要已登录的会话。如果电脑在夜间重启,那么有人登录、**Launch at login** 启动应用之后,计划才会恢复。

**我已经有 rclone 脚本了,需要从头再来吗?** 不需要。RcloneView 基于 rclone 构建。把脚本中的源和目标重新创建为一个作业,用 **Dry run** 对比结果,然后停用旧的任务计划程序条目,避免两者重叠。

## 哪些免费,哪些需要 PLUS

- 云端连接、Copy 作业和 Dry Run:免费
- Job History 和通过自己的 SMTP 服务器发送的邮件:免费
- Job Scheduling:PLUS
- Keep old versions 和 RcloneView Email Relay:PLUS

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

第一个月每周查看一次历史。等它一直稳定正常后,再增加一份本地副本:[用 NAS 加一个云端实现 3-2-1 备份](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)介绍了各部分如何配合。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone:本地文件系统](https://rclone.org/local/) · [rclone:Google Drive](https://rclone.org/drive/) · [Microsoft:Windows 11 中的电源设置](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)

---

**相关指南:**

- [作业计划与自动执行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [执行和管理作业](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [用自己的 SMTP 服务器接收作业邮件通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [家庭 3-2-1 备份:一台 NAS 加一个云端](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
