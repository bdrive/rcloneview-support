---
slug: rcloneview-wizard-first-cloud-backup-in-minutes
title: "rclone 新手入门：用 Wizard 在几分钟内完成第一次云备份 — RcloneView 分步指南"
authors:
  - jay
description: "rclone 新手入门：使用 RcloneView 的 Wizard 连接 Google Drive 或 OneDrive，预览复制内容，无需终端即可运行第一次云备份。"
keywords:
  - rclone 新手入门：用 Wizard 在几分钟内完成第一次云备份
  - rclone 新手入门
  - 第一次云备份
  - 适合新手的 rclone GUI
  - 不用命令行使用 rclone
  - 备份文档文件夹到 Google Drive
  - 把电脑备份到 OneDrive
  - rclone 设置向导
  - RcloneView Wizard
  - rclone dry run 预览
tags:
  - RcloneView
  - backup
  - rclone
  - guide
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone 新手入门：用 Wizard 在几分钟内完成第一次云备份 — RcloneView 分步指南

:::tip[快速解答]

- 在 **Home** 标签页打开 **Wizard**，选择 **Backup**，在浏览器中登录 Google Drive 或 OneDrive，选好文件夹和目标，阅读预览，然后运行。
- 共六步，无需终端。准备好云账户的密码，并想好一个文件夹。rclone 随 RcloneView 一起提供，所以没有别的要安装。
- Wizard、预览和重复运行都是免费的。按计划运行备份属于 Job Scheduling（PLUS）。

:::

你的文档只存在一台电脑上，而你读到 rclone 可以把它们复制到几十种云。然后你打开了手册。一位 Linux 用户在 2026 年 6 月[在 rclone 论坛上写道](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911)，自己失败两次后才让 rclone 正常工作。本指南先把一个真实的文件夹备份好，各种选项留到以后。

<!-- truncate -->

## 新功能

Wizard 是一个引导式设置，带你从空白的应用走到完成的任务。它包含在 Windows、macOS 和 Linux 版的 RcloneView 1.5 及更高版本中，首次启动应用时会自行打开。交互式演示从 1.6 开始提供。在 1.7 或更高版本中，你还可以直接从 Dry run 预览启动已保存的任务。

有六种任务可选：**Mount**、**Secure Your Cloud (Crypt)**、**Backup**、**Sync**、**Compare** 和 **Browse**。本指南使用 **Backup**，即单向复制。你的原始文件保持原位，目标中的内容也不会被删除。

## 开始之前

- 从[下载页面](https://rcloneview.com/src/download.html)获取的 RcloneView 1.7 或更高版本。
- 一个有足够可用空间的 Google Drive 或 OneDrive 账户。
- 一个要备份的文件夹。从小处开始，例如 `Documents/Taxes`。
- 一个存放副本的不同位置。如果你的文档文件夹已经同步到 OneDrive，请把这份备份发送到 Google Drive。

Wizard 的第一个界面写着"takes about 3 minutes"。那是设置所需的时间；上传本身取决于你的文件夹和网络连接。

## 第 1 步 — 打开 Wizard 并选择 Backup

1. 启动 RcloneView。如果 Wizard 没有打开，请在 **Home** 标签页点击 **Wizard**。
2. 在"What would you like to do?"下点击 **Backup**。
3. 点击 **Next**。

<img src="/support/images/en/captures/windows/wizard-win-dark-01.png" alt="Wizard 的 Welcome to RcloneView 界面，有六种任务：Mount、Secure Your Cloud (Crypt)、Backup、Sync、Compare 和 Browse，并带有 Demo 标签和 All demos 按钮" class="img-large img-center" />

现在应显示 **Select Cloud Provider**。Backup 卡片上的 **Demo** 标签会在浏览器中打开[此任务的演示](https://rcloneview.com/demo/backup-demo)。

## 第 2 步 — 选择存放备份的云

1. 点击 **Google Drive** 或 **Microsoft OneDrive**，或在 **Search Provider** 中输入名称。
2. 点击 **Next**。
3. 给连接起一个简短的名称，例如 `my-google-drive`。这个云在 RcloneView 各处都以此名称显示。rclone 把这样的连接称为"远程"。

<img src="/support/images/en/captures/windows/wizard-win-dark-02.png" alt="Wizard 的 Select Cloud Provider 步骤，有搜索框、分类标签页，以及 Google Drive、Microsoft OneDrive 和 Dropbox 等提供商卡片，还有 Skip remote setup 链接" class="img-large img-center" />

如果之前已经连接了云，请改为点击 **Skip remote setup**，然后转到第 4 步。

## 第 3 步 — 登录并让 Wizard 验证

1. 继续。浏览器会打开 Google 或 Microsoft 的登录页面。
2. 用要存放备份的账户登录，并允许访问。
3. 回到 RcloneView。Wizard 会测试连接。

现在应看到各项检查通过：连接、身份验证和列出顶层文件夹。密码是在提供商自己的页面上输入的，而不是在 RcloneView 中。更多信息：[自动登录（OneDrive、Box ...）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。

## 第 4 步 — 选择源和目标

1. **源：** 选择本地磁盘，然后打开要备份的文件夹，例如 `Documents/Taxes`。
2. 点击 **Next**。
3. **目标：** 选择刚刚连接的云。
4. 打开用来存放副本的文件夹，或在那里新建一个，例如 `Backup/Taxes`。
5. 点击 **Next**。

现在应以你的电脑为源，以云端为目标。请检查两遍：如果两者颠倒，复制就会朝相反方向进行。

请为每个源使用单独的目标文件夹。rclone 复制的是[源文件夹的内容](https://rclone.org/commands/rclone_copy/)，而不是文件夹本身，所以两个指向同一位置的备份会混在一起。

下一个界面提供按文件大小、时间和文件夹深度的过滤器。保留默认值，点击 **Next**。

## 第 5 步 — 阅读预览

Wizard 现在会执行一次真正的 dry run。它会列出将要复制的内容，此时还没有任何内容离开你的电脑。请看三点：

- **要复制的文件。** 数量和你预期的大致相符吗？
- **要删除的文件。** 对于 Backup，这里应为 0。
- **名称。** 你认得这些文件吗，还是选错了文件夹？

如果有不对的地方，点击 **Back** 返回并改正文件夹。预览运行时也可以取消。

## 第 6 步 — 运行备份

1. 点击 **Execute**。
2. 在主窗口底部的 **Transfer** 标签页查看进度。

现在应看到文件陆续到达，计数随之增加。Wizard 还把你的设置保存为 **Job Manager** 中的任务，所以这个文件夹不用再走一遍这些界面。

## 确认是否成功

1. 在资源管理器窗格中，用 **+** 打开新标签页并选择你的云。
2. 转到 `Backup/Taxes`。在另一个窗格中打开源文件夹。
3. 比较页脚：文件数量和总大小应一致。页脚只统计一层文件夹，所以子文件夹请在两个窗格中右键单击 > **Get Size** 检查。
4. 在云端文件夹中右键单击一个文件，选择 **Download**，然后打开它。

如果目标中原本就有其他文件，数量会更多。Backup 不会动那些文件。

<RvCta title="今天就完成第一次备份" subtitle="RcloneView 的 Wizard 会连接你的云，显示将要复制的内容，并把备份保存为可再次运行的任务。" bullets={["通过浏览器登录 Google Drive 和 OneDrive", "复制任何内容之前先预览", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

### 下周再运行一次

1. 在 **Home** 标签页点击 **Job Manager**，选择该任务。
2. 点击 **Dry run** 并阅读摘要。
3. 在预览中点击 **Run**，即可启动该任务。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Sync 对话框中的 Dry run 摘要，显示 7 MB will be transferred、0 files, 0 dirs will be deleted、10/10 files will be transferred，并有 See details、Cancel 和 Run" class="img-large img-center" />

截图显示的是 Sync 对话框中另一个云的同类摘要。未更改的文件会被跳过，所以再次运行只会复制新增或编辑过的文件。更多内容见[执行和管理任务](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)。

### 让它自己运行

Job Scheduling（PLUS — 包含在 14 天免费试用中）会替你运行任务：

1. 在 **Job Manager** 中选择任务，点击 **Edit Job**。
2. 转到 **Step 4: Scheduling**，使用 **Simple** 模式设为每天或每周运行。
3. 点击 **Simulate** 查看接下来的运行时间，然后点击 **Save**。

现在应在 **Upcoming Schedule** 下看到下一次运行。届时 RcloneView 必须处于运行状态：请查看[任务计划与自动执行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。

**Edit Job** 的 **Advanced Settings** 中还有 **Keep old versions**（PLUS）。如果你编辑了文件，下次备份会替换云端的旧副本。打开此项后，旧副本会先移到带日期的文件夹。

## 出现问题时

| 现象 | 原因 | 解决方法 |
|---|---|---|
| 登录已完成，但连接检查失败 | 你用了另一个账户登录，或没有允许访问 | 点击 **Back**，用正确的账户重新登录 |
| Wizard 不接受连接名称 | 已存在同名的远程 | 输入新名称，或用 **Skip remote setup** 使用现有的远程 |
| 在 Mac 上 Documents、Desktop 或 Downloads 看起来是空的 | macOS 尚未允许 RcloneView 访问这些文件夹 | 按照[在 Mac 上看不到本地文件夹](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)操作，然后重启 RcloneView |
| Google Drive 很慢或因 403 错误而失败 | 该远程使用 rclone 的共享客户端 ID，由很多人共用 | 以后在 **Edit Remote** 中添加你自己的 ID：[使用自己的 Google Drive 客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) |
| 预览列出的内容远超预期 | 源选高了一层文件夹 | 点击 **Back**，打开确切的文件夹 |

如果你打算继续使用 Google Drive，客户端 ID 这一行很重要。rclone 的作者[在 2026 年 11 月发帖](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)称，Google 将从 2027 年 4 月 1 日起对共享的客户端 ID 进行严格限速。

## 常见问题

**rclone 不是有自己的 GUI 吗？** 有。[`rclone gui`](https://rclone.org/gui/) 命令会在浏览器中打开一个网页，使用期间需要保持终端窗口打开。RcloneView 是基于 rclone 构建的独立桌面应用，在自己的窗口中提供这个 Wizard 和已保存的任务。

**我该选 Backup 还是 Sync？** Backup。Sync 会让目标与源一致，其中包括删除目标中的文件。请查看 [Copy、Sync 与 Move 的区别](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)。

**Wizard 也能给我一个启动时打开的云盘吗？** 可以。改选 **Mount** 即可。挂载是免费的，该步骤中的 **Auto mount**（PLUS）开关会在 RcloneView 启动时重新连接云盘。

## 哪些免费，哪些需要 PLUS

- Wizard，包括全部六种任务和演示：免费。
- Dry run，以及从预览中 **Run**：免费。
- 手动启动的已保存任务，以及 Job History：免费。
- Job Scheduling、Keep old versions 和 Auto mount：PLUS。

PLUS 功能包含在 14 天免费试用中。请查看[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

现在你在云端有了一个文件夹，还有一个可以重复它的任务。用 Wizard 添加下一个文件夹，或在任务窗口中设置：[创建同步任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone gui](https://rclone.org/gui/) · [rclone 论坛：让 rclone 更易用](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) · [rclone 论坛：Google Drive 用户需采取行动](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**相关指南：**

- [创建同步任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [任务计划与自动执行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copy、Sync 与 Move：哪个会删除文件？（云备份基础）](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [家庭 3-2-1 备份：从桌面设置一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [为 rclone 创建自己的 Google Drive 客户端 ID — 分步指南（2026）](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
