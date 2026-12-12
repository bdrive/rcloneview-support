---
slug: move-onedrive-work-account-files-to-personal-onedrive-rcloneview
title: "要离职了?把工作 OneDrive 文件复制到个人 OneDrive(无需下载)— 分步指南"
authors:
  - robin
description: "要离职了?用 RcloneView 把工作 OneDrive 文件复制到个人 OneDrive:并排打开两个远程,先 Dry run 预览,再运行一个 Copy 作业。无需同步客户端。"
keywords:
  - '要离职了?把工作 OneDrive 文件复制到个人 OneDrive(无需下载)'
  - 将 OneDrive for Business 复制到个人 OneDrive
  - 从工作 OneDrive 移动文件到个人 OneDrive
  - OneDrive 工作账户传输到个人账户
  - 不下载从 OneDrive 商业版到个人版
  - 离职时保留 OneDrive 文件
  - 在两个 OneDrive 账户之间复制
  - rclone copy OneDrive 商业版到个人版
  - RcloneView OneDrive 两个账户
tags:
  - RcloneView
  - onedrive
  - microsoft-365
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 要离职了?把工作 OneDrive 文件复制到个人 OneDrive(无需下载)— 分步指南

:::tip[快速解答]

- 在 RcloneView 中把工作 OneDrive 和个人 OneDrive 添加为两个远程,用 **Dry run** 预览,然后从工作文件夹向个人账户中的文件夹运行一次 **Copy**。
- 共五步,设置约 15 分钟,另加传输时间。需要两个 Microsoft 账户的登录,且工作账户必须仍处于有效状态。无需终端,硬盘上不会保存任何文件。
- 两个远程、Copy 作业、Dry run、过滤器和 Folder Compare 都是免费的。若要在最后工作日之前每晚重新运行,需要 Job Scheduling(PLUS)。

:::

你的离职交接期已经开始,工作 OneDrive 里存着多年的个人资料:简历、培训证书、个人笔记,可能有 300 GB。Microsoft 建议的方法是把两个账户都同步到电脑,再在文件夹之间复制,这需要同样多的磁盘空间和很大的耐心。下面介绍如何在一个窗口中完成云到云的复制。

<!-- truncate -->

## 开始之前

- **先查看雇主的数据政策。** 只复制属于你自己的内容。Microsoft 的页面指出,包含机密信息或知识产权的文档仍归雇主所有,除非其政策或法律明确允许,否则不得复制([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31),截至 2026 年 12 月)。如有疑问,请咨询 IT 或人事部门。
- **在最后工作日之前完成。** 工作账户一旦被停用,RcloneView 就无法再登录它。
- **RcloneView 1.7 或更高版本**,运行在 Windows、macOS 或 Linux 上,且电脑在传输期间可以保持开机。
- **一个个人 Microsoft 账户**,其 OneDrive 剩余空间足够容纳要复制的内容。
- **了解复制的传输路径。** 这不是 Microsoft 账户之间的服务器端复制。RcloneView 从工作账户读取每个文件,再通过你电脑的网络连接上传到个人账户。文件不会保存到磁盘,但数据会经过你的网络两次(下载和上传)。

## 第 1 步 — 将工作 OneDrive 添加为远程

1. 在 **Remote** 选项卡中点击 **+ New Remote**,选择 **Microsoft OneDrive**。
2. 输入 **Remote name**,例如 `WorkOneDrive`(不含空格,在作业名称中更整洁)。
3. 点击 **Add Remote**。浏览器会打开 Microsoft 的登录页面。
4. 用工作账户登录并接受权限。

现在远程应在 Explorer 窗格中打开并显示你的工作文件。如果 Microsoft 显示 "Need admin approval",说明你的租户阻止了用户同意;请参阅 ["Need admin approval" 的解决方法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)。[Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)详细介绍了 OAuth 流程。

## 第 2 步 — 将个人 OneDrive 添加为第二个远程

1. 再次点击 **+ New Remote**,选择 **Microsoft OneDrive**。
2. 命名为 `PersonalOneDrive`,然后点击 **Add Remote**。
3. 在 Microsoft 登录页面上选择你的个人账户。如果浏览器直接以工作账户登录,请选择使用其他账户,或把登录链接复制到浏览器的无痕窗口中。

现在你应该有两个远程。在左侧窗格打开工作远程,在右侧窗格打开个人远程,就是下图所示的双窗格视图(图中为其他云):

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="深色模式下 Windows 版 RcloneView 并排显示两个 Explorer 窗格,左侧为 Google Drive 根目录文件夹列表,右侧为 MEGA 根目录文件夹列表" class="img-large img-center" />

右侧窗格的路径栏会显示个人 OneDrive 的剩余空间("`{size} free`")。在左侧窗格中右键点击要复制的文件夹,选择 **Get Size** 进行比较。

## 第 3 步 — 在个人 OneDrive 中创建目标文件夹

1. 在右侧窗格中右键点击,选择 **New Folder**。
2. 按文件来源命名,例如 `From-Contoso-Work`。

现在你应该能在个人 OneDrive 中看到这个空文件夹。把副本放在单独的文件夹中,个人文件就不会被覆盖。

如果只有少量文件,到这里就可以了:把它们从左侧窗格拖到这个文件夹。在不同远程之间拖放是复制,因此工作中的原件保持不变([File Management 指南](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage))。如果是整个文件夹,请使用 Copy 作业(第 4 步):它会先显示预览并保留记录。

## 第 4 步 — 设置 Copy 并用 Dry run 预览

1. 在 **Home** 选项卡中点击 **Copy**。
2. 在 **Configure Storage** 中,选择工作文件夹作为源(例如 `WorkOneDrive:Documents/Personal`),选择 `PersonalOneDrive:From-Contoso-Work` 作为目标。
3. 点击 **Next** 进入 **Advanced Settings**,保留默认值。
4. 点击 **Next** 进入 **Filtering Settings**。在自定义过滤器中排除属于雇主的内容,例如文件夹规则 `Clients/`(所有 `Clients` 文件夹)或文件类型 `.pst`。
5. 点击 **Dry run**。

**Configure Storage** 步骤如下图所示。截图是在 **Sync** 对话框中用 Google Drive 和 MEGA 拍摄的;**Copy** 对话框有相同的步骤,只是换成你的两个 OneDrive 远程。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 版 RcloneView 的 Configure Storage 步骤,Source 为 Google Drive,Destination 为 MEGA,下方是同步方向和警告文字" class="img-large img-center" />

现在你应该看到预览:将要复制的文件列表和将要删除的文件数,对于 Copy 来说删除数必须为零。继续之前,请检查列表中是否有机密内容。这个任务请使用 **Copy**,而不是 **Sync**:Sync 会让目标与源完全一致,并删除目标中源里没有的文件。

## 第 5 步 — 运行复制

1. 在 Dry run 预览中点击 **Run**。它会完全按照预览的作业运行。
2. 在底部的 **Transfer** 选项卡中查看进度、速度和文件数。
3. 如需以后再次运行同样的复制(例如最后整理之后),用 **Save to Jobs** 将设置保存为作业,然后在 **Job Manager** 中再次运行。重新运行会跳过已存在且未更改的文件。

现在你应该在 **Transfer** 选项卡中看到传输完成,**Completed at** 中显示完成时间。

<RvCta title="在两个 OneDrive 账户之间复制" subtitle="在 RcloneView 中并排打开工作和个人 OneDrive,先用 Dry run 预览,再复制整个文件夹,无需同步客户端,也不占用本地磁盘空间。" bullets={["一个窗口中的两个 OneDrive 远程", "Dry run 先显示每个文件", "用 Job Scheduling(PLUS)每晚重新运行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 检查是否成功

1. 在 **Home** 选项卡中点击 **Compare**,比较工作源文件夹和 `PersonalOneDrive:From-Contoso-Work`。
2. 打开 **Show left-only files** 和 **Show different files**。结果为空表示全部已到达;列出的文件可以用 **Copy right** 复制过去。
3. 在 **Job Manager** 中点击作业旁边的 **History** 图标:该次运行显示 **Completed**,以及总大小和文件数。

Microsoft 会把副本视为新文件,因此 "Date created" 和 "Modified By" 等信息不会保留,你在工作账户中共享过的内容需要从个人账户重新共享([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31))。

## 更进一步

如果你还要工作几周,可以用 Job Scheduling(PLUS — 包含在 14 天免费试用中)为保存的作业设置计划,在最后工作日之前每晚收取新的个人文件。在作业对话框的第 4 步设置 **Simple** 模式,例如 **Every day**;请参阅 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。在 Settings → **Interfaces & Notifications** 中使用 **Own SMTP Server**(免费)开启电子邮件提醒,如果没有 SMTP 服务器则使用 RcloneView Email Relay(PLUS),这样某晚运行失败时你就能知道。

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 添加工作远程时浏览器显示 "Need admin approval" | 你的租户不允许用户同意应用 | 需要管理员批准;请参阅[管理员批准的解决方法](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| 浏览器登录到了错误的账户 | 浏览器已登录工作账户 | 在 Microsoft 页面上选择另一个账户,或使用无痕窗口,然后重新添加远程 |
| 部分文件失败,Job History 显示 **Errored** 并有路径长度错误 | 个人 OneDrive 中的完整路径超过了 OneDrive 允许的长度 | 使用更短的目标文件夹名称;请参阅 [OneDrive 路径过长错误](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview) |
| 运行变慢或报告 429 错误 | Microsoft 限制了大量流量 | 在 **Advanced Settings** 中降低 **Number of file transfers**;请参阅 [OneDrive 429 限流错误](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview) |
| 最后工作日之后工作远程无法加载 | 工作账户已被停用 | 你这边无法修复;请在离职前完成复制 |

## FAQ

**可以移动而不是复制,让工作账户里什么都不留吗?** 先复制,并用 Folder Compare 检查。从工作账户中删除文件是雇主的决定,删除任何内容之前请先咨询 IT。

**可以改为复制到 Google Drive 或 USB 驱动器吗?** 可以。在第 4 步中添加该远程(或选择本地文件夹)作为目标,其余步骤相同。

## 哪些免费,哪些需要 PLUS

- 两个 OneDrive 远程、Explorer 和拖放:免费。
- 带 Dry run、过滤器和 Job History 的 Copy 作业:免费。
- Folder Compare:免费。
- 使用自有 SMTP 服务器的电子邮件通知:免费。RcloneView Email Relay:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

把复制保存为作业,并在 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 中了解作业对话框的其余功能。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Microsoft Support:将文件复制、传输或导入到个人 OneDrive](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)

---

**相关指南:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [修复 OneDrive 路径过长错误](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)
- [电子邮件 SMTP 作业通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
