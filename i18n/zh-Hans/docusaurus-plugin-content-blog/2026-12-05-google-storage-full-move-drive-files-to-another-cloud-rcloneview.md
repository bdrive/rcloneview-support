---
slug: google-storage-full-move-drive-files-to-another-cloud-rcloneview
title: "Google 存储空间已满?把 Drive 文件移到另一个云,不再为扩容付费 — 先复制、再核对、最后删除"
authors:
  - jay
description: "Google 存储空间已满?用 RcloneView 把 Google Drive 文件移到 OneDrive 或 pCloud:云到云复制,用 Folder Compare 核对,然后安全地释放空间。"
keywords:
  - "Google 存储空间已满?把 Drive 文件移到另一个云,不再为扩容付费"
  - 把 Google Drive 文件移到 OneDrive
  - 把 Google Drive 移到 pCloud
  - 不升级也能释放 Google 存储空间
  - Google Drive 存储空间已满怎么办
  - 无需下载把 Google Drive 复制到另一个云
  - 删除前核对云传输
  - Gmail 和 Photos 共用的 Google Drive 15 GB
  - RcloneView Google Drive 迁移
tags:
  - RcloneView
  - google-drive
  - migration
  - onedrive
  - pcloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google 存储空间已满?把 Drive 文件移到另一个云,不再为扩容付费 — 先复制、再核对、最后删除

:::tip[快速回答]

- 把大的 Google Drive 文件夹直接复制到你已有的云(OneDrive、pCloud 等),用 Folder Compare 确认没有遗漏,然后从 Drive 删除并清空 Drive 回收站。
- 在 RcloneView 中共 7 步,无需终端,也无需先下载到自己的磁盘。你需要新云的账号,以及其中足够的可用空间。
- Explorer、Copy 任务、Dry Run、Folder Compare 和 Job History 都是免费的。定时补充复制属于 Job Scheduling(PLUS)。

:::

"存储空间即将用尽"的横幅已经从 Gmail 跟到了 Drive。你已经在别处为空间付费,比如 Microsoft 365 附带的 OneDrive 或一个 pCloud 账号,比起再加一个 Google 方案,你更愿意把那里用满。安全的做法是把 Drive 文件移过去,并在删除任何东西之前证明每个文件都已到达。

<!-- truncate -->

## 开始之前

- **了解哪些内容计入配额。** 截至 2026 年 12 月,Google 表示每个账号的存储空间(免费方案最多 15 GB)由 Gmail、Google Drive 和 Google Photos 共用([Google One 帮助](https://support.google.com/googleone/answer/9312312))。本文移动的是 **Drive 文件**。Photos 和 Gmail 需要单独清理。
- **Google Photos 不在本文范围内。** RcloneView 无法读取现有的 Photos 图库(Google 的 API 只向第三方应用显示该应用自己上传的项目,而且 Google Photos 远程需要你自己的 OAuth client ID)。要导出照片,请使用 Google Takeout;参见 [如何将 Google Photos 备份到外置硬盘或 NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)。
- **目标账号**:OneDrive 或 pCloud,可用空间要大于你计划移动的文件夹。
- **RcloneView 1.7 或更高版本**,运行于 Windows、macOS 或 Linux。
- **时间**:设置约 15 分钟。复制本身在两个云之间进行,耗时取决于你的数据量。

一个现实的例子:一位自由设计师已用 14.6 GB / 15 GB,`Drive/Clients/Archive` 中有 9 GB 已完成的客户项目。这些项目移到 pCloud,进行中的工作留在 Drive。

## 第 1 步 — 找出占用空间的文件夹

1. (在浏览器中)打开 Google Drive 的存储空间页面,查看 Drive、Gmail 和 Photos 各占多少。
2. 在 RcloneView 中,在一个 Explorer 窗格里打开你的 Google Drive 远程(如果尚未连接,第 2 步会连接它)。
3. 右键单击看起来较大的文件夹,选择 **Get Size**。

现在你会看到该文件夹的总大小。对每个顶层文件夹重复此操作,记下最大的两三个。这些就是要移动的内容。

## 第 2 步 — 连接 Google Drive 和新云

1. 在 **Remote** 选项卡上单击 **New Remote**,选择 **Google Drive**,输入 **Remote name**(例如 `gdrive`),然后单击 **Add Remote**。浏览器会打开 Google 登录页面;允许访问。
2. 对目标重复操作:选择 **Microsoft OneDrive** 或 **pCloud**。两者也都通过浏览器登录。

带截图的分步说明见 [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。如果 Google Drive 表单显示共享 client ID 提示,远程仍可使用;对于大量迁移,[你自己的 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 可避免列表缓慢和 403 错误。

现在你会在空的 Explorer 窗格中看到两个远程的卡片。

## 第 3 步 — 并排打开两个云

1. 在左侧窗格中,单击窗格标题中的 **+**,选择你的 Google Drive 远程。
2. 在右侧窗格中,单击 **+**,选择目标远程。
3. 在右侧窗格中右键单击,选择 **New Folder**,命名为 `From-Google-Drive` 并打开它。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="两个 Explorer 窗格:左侧是 Google Drive 根目录文件夹,右侧是第二个云远程的根目录文件夹" class="img-large img-center" />

截图使用的是另一个目标远程;OneDrive 或 pCloud 看起来是一样的。右侧窗格的路径栏会显示目标的可用空间("`{free} free`");请与第 1 步的大小对比。

现在你会看到左侧是 Google Drive,右侧是空的 `From-Google-Drive` 文件夹。

## 第 4 步 — 设置 Copy 任务,而不是 Sync

为什么用 Copy:单向 **Sync** 会让目标与源保持一致,因此在第 7 步之后再次运行会把已移动的文件也从新云中删除。**Copy** 从不在目标端删除。

1. 在左侧窗格中选择要移动的文件夹(例如 `Clients/Archive`)。右侧窗格保持在 `From-Google-Drive`。
2. 在 **Home** 选项卡上单击 **Copy**。**Configure Storage** 步骤会打开,两个路径都已填好。
3. 用字母、数字、`-` 或 `_` 输入 **Job name**,例如 `gdrive-archive-to-pcloud`。
4. 在 **Advanced Settings** 和 **Filtering Settings** 中单击 **Next** 继续;对这次迁移来说默认值即可。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="任务对话框的 Configure Storage 步骤,源为 Google Drive,目标为第二个云远程,并显示方向和警告文字" class="img-large img-center" />

截图显示的是从 **Sync** 打开的同一个 **Configure Storage** 步骤;Copy 对话框的布局相同。Google 文档、表格和幻灯片不是普通文件:rclone 默认把它们导出为 `.docx`、`.xlsx` 和 `.pptx`([rclone Google Drive 文档](https://rclone.org/drive/#import-export-of-google-documents))。

现在你会看到已准备好运行的任务设置。

## 第 5 步 — 用 Dry Run 预览,然后运行

1. 单击 **Dry run**。此时不会复制任何内容;RcloneView 会列出将要传输和删除的内容。
2. 检查摘要:传输大小应接近第 1 步的大小,并且显示 **0 files deleted**。
3. 在预览中单击 **Run**。它会完全按照你预览的任务运行。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run 结果,显示将要传输的大小、0 files deleted、10/10 文件计数以及 Run 和 Cancel 按钮" class="img-large img-center" />

现在你会在底部的 **Transfer** 选项卡中看到该任务,以及进度、速度和文件数。复制在云与云之间进行,不经过你自己的磁盘。要保留任务以便日后使用,请在对话框中单击 **Save to Jobs**,之后可从 **Job Manager** 再次运行。更多细节:[Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)。

## 第 6 步 — 检查是否成功

在删除任何一个文件之前先做这一步。

1. 左侧保持打开 Google Drive 的文件夹,右侧保持打开复制后的文件夹。
2. 在 **Home** 选项卡上单击 **Compare**。
3. 阅读 **Comparison Completed** 摘要。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Comparison Completed 摘要,显示 Left Only 10、Right Only 0、Different 0 和 Identical 27" class="img-large img-center" />

目标是 **Left Only 0**。在截图中,有 10 个文件只存在于左侧而不在右侧:它们没有到达。单击 **Show left-only files** 列出它们,选中后单击 **Copy →**。复制后的文件会变为 **equal**。然后再次运行 Compare。

同时打开该任务的 **Job History**:状态应为 **Completed** 而不是 **Errored**,并且 **Changed Items** 会列出每个已传输的文件。完整的 Compare 说明见 [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

<RvCta title="把 Drive 复制到另一个云,然后核对" subtitle="RcloneView 把 Google Drive 文件夹直接复制到 OneDrive 或 pCloud,并在 Folder Compare 中显示哪些文件没有到达。" bullets={["移动前先 Dry Run", "在 Compare 中列出仅左侧存在的文件", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 第 7 步 — 从 Drive 删除并清空回收站

1. 在左侧窗格中右键单击已移动的文件夹,选择 **Delete** 并确认。也可以在 Google Drive 网站上删除。
2. 在浏览器中打开 Google Drive 并清空回收站。rclone 默认会把删除的 Drive 文件放入回收站([rclone 文档](https://rclone.org/drive/#deleting-files)),而 Google 将清空回收站列为解决账号已满的短期办法([Google Drive 帮助](https://support.google.com/drive/answer/6374270))。

现在你会在 Google 的存储空间页面上看到释放出的空间;Google 表示数字会在一小段时间后更新。

## 进一步操作

- **切换期间持续补充。** 如果接下来几周你仍会往 Drive 文件夹里存东西,Job Scheduling(PLUS — 包含在 14 天免费试用中)可以在 **Scheduling** 步骤中设置每天运行同一个 Copy 任务。参见 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **在核对中排除某个文件夹。** 如果你有意把某个子文件夹留在 Drive,Folder Compare with Filter(PLUS)可以将其排除,让摘要只统计你移动的文件。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| Google Drive 列表很慢,或任务因 **403** 错误停止 | 远程使用的是 rclone 的共享 client ID | 创建你自己的 client ID:[分步文章](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Google 文档文件出现在 **Show different files** 中 | rclone 在导出前无法得知 Google 文档的大小([rclone 文档](https://rclone.org/drive/#limitations-of-google-docs)) | 在目标端打开几个复制后的 `.docx` / `.xlsx` 文件,确认内容完整 |
| 删除后存储空间仍然已满 | 文件还在 Drive 回收站中,或 Gmail 和 Photos 占用了其余空间 | 清空回收站;在 Google 存储空间页面查看明细 |
| 别人共享给你的文件没有被复制 | 它们位于"与我共享",不在"我的云端硬盘"中,计入所有者的存储空间而不是你的 | 无需释放空间;如需自己的副本可以复制 |
| 任务因目标端错误中途停止 | 目标端空间不足 | 将 "`{free} free`" 数值与第 1 步对比;一次移动一个文件夹 |

## FAQ

**我能用同样的方法移动 Google Photos 吗?** 不能。对现有图库请使用 Google Takeout,然后复制导出的内容:[将 Google Photos 备份到外置硬盘或 NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)。

**如果我让账号一直处于超额状态会怎样?** 截至 2026 年 12 月,Google 表示超出配额后你将无法向 Drive 上传文件,也无法收发 Gmail,且超额满两年后内容可能被删除([Google One 帮助](https://support.google.com/googleone/answer/9312312))。

## 哪些免费,哪些需要 PLUS

- Explorer、New Remote 和 Get Size:免费。
- 手动运行的 Copy 任务、Dry Run 和 Job History:免费。
- Folder Compare:免费。Folder Compare with Filter:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免费试用中。参见 [价格](https://rcloneview.com/src/pricing.html)。

## 下一步

空间回来后,决定哪些留在 Drive,哪些放到新云。如果新云是 OneDrive,[如何从 Google Drive 迁移到 OneDrive](https://rcloneview.com/support/blog/migrate-google-drive-to-onedrive-rcloneview) 介绍了如何迁移账号中的其余内容。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Google One 帮助:Google 存储空间的运作方式](https://support.google.com/googleone/answer/9312312) · [Google Drive 帮助:管理存储空间](https://support.google.com/drive/answer/6374270) · [rclone: Google Drive](https://rclone.org/drive/)

---

**相关指南:**

- [创建 Sync 任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [为 rclone 创建自己的 Google Drive client ID — 分步指南(2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [将 Google Drive 迁移到 pCloud — 用 RcloneView 传输文件](https://rcloneview.com/support/blog/migrate-google-drive-to-pcloud-rcloneview)
- [Dry Run 预览 — 在 RcloneView 中正式执行前测试云同步](https://rcloneview.com/support/blog/dry-run-preview-cloud-sync-rcloneview)

<CloudSupportGrid />
