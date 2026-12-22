---
slug: google-workspace-to-personal-google-drive-leaving-company-rcloneview
title: "从 Workspace 到个人 Google Drive:在账户关闭前复制你的文件 — 分步指南"
authors:
  - tayson
description: "用 RcloneView 从 Workspace 复制到个人 Google Drive:在账户关闭前,一次运行就把可以带走的文件复制到自己的 Drive 和外接硬盘。"
keywords:
  - "从 Workspace 到个人 Google Drive:在账户关闭前复制文件"
  - Google Workspace 到个人 Google Drive
  - 将 Google Drive 工作账户转移到个人 Gmail
  - 离职 Google Drive 文件
  - 将 Google Workspace 文件复制到个人账户
  - 无法将所有权转让到组织外 Google Drive
  - 在两个 Google Drive 账户之间移动文件
  - Google Drive 复制到两个目标
  - RcloneView Google Workspace
tags:
  - RcloneView
  - google-drive
  - workspace
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 从 Workspace 到个人 Google Drive:在账户关闭前复制你的文件 — 分步指南

:::tip[快速解答]

- Google 不允许把工作文件的所有权交给个人账户,所以需要制作副本:把两个 Google 账户都添加到 RcloneView,然后将可以带走的文件夹 **Copy** 到个人 Drive;如果想多留一份,可以在同一次运行中复制到外接硬盘。
- 共六步,无需终端。你需要雇主的同意、仍可登录的工作账户,以及没有屏蔽第三方应用的 Workspace 管理员。
- 远程、复制到多个目标、Dry run 和 Folder Compare 都免费。如果要在最后一天之前按计划重复复制,则需要 Job Scheduling (PLUS)。

:::

你已经提交了辞呈,而工作 Drive 的某个角落里有属于你的东西:工资单、证书、推荐信,以及经理同意你保留的作品集。IT 部门一旦关闭账户,你就再也进不去了。

<!-- truncate -->

## 为什么不能直接更改所有者

| 途径 | Google 的说明 | 适合这个任务吗? |
|---|---|---|
| Drive 共享对话框中的**转让所有权** | 使用工作或学校账户时,只能将所有权转让给组织内的人([Google 云端硬盘帮助](https://support.google.com/drive/answer/2494892)) | 不适合,Gmail 地址在组织之外 |
| 由管理员转移文件 | 管理员可以把离职者的文件重新分配给组织内的其他用户,但不能分配给外部账户([Google Workspace 帮助](https://support.google.com/a/answer/1247799)) | 不适合,但这是团队保留文件的方式 |
| Google Takeout | 将你的数据导出为归档文件([Google 账号帮助](https://support.google.com/accounts/answer/3024190)) | 适合,前提是你愿意解压归档并重新上传 |
| 从账户复制到账户 | 你会得到由个人账户拥有的新文件 | 适合,步骤如下 |

以上均截至 2026 年 12 月。

## 开始之前

- **先获得许可。** 遵守公司政策,对拿不准的文件夹以书面形式询问人力资源部门。客户数据、源代码和内部文档通常应留在公司。
- **列出可以带走的文件夹**,例如 `Personal/Payslips` 和 `Portfolio-approved`。
- **检查空间。** 每个 Google 账号最多包含 15 GB,由 Gmail、云端硬盘和相册共用([Google One 帮助](https://support.google.com/googleone/answer/9312312),截至 2026 年 12 月)。
- **准备好 RcloneView 1.7 或更高版本**,适用于 Windows、macOS 或 Linux,并使用允许你执行此操作的电脑。

提前几天完成,这样还有时间检查副本或向 IT 部门求助。文件会经过你电脑的网络连接:RcloneView 从一个账户读取,再上传到另一个账户。

## 第 1 步 — 以只读方式连接工作账户

1. 在 **Remote** 选项卡中,点击 **New Remote** 并选择 **Google Drive**。
2. 输入 **Remote name**,例如 `WorkDrive`。
3. 点击 **Show advanced options**,将 rclone 的 `scope` 选项设为 `drive.readonly`。rclone 将其描述为对文件元数据和内容的只读访问([rclone 文档](https://rclone.org/drive/)),因此你在 RcloneView 中的任何操作都不会更改或删除公司文件。
4. 点击 **Add Remote**,在浏览器中用工作账户登录并允许访问。

现在你应该能在 Explorer 窗格中看到工作 Drive。

**如果 Google 拒绝登录,** 很可能是管理员限制了第三方应用。Workspace 管理员可以阻止应用访问云端硬盘数据,也可以自定义你看到的提示信息([Google Workspace 帮助](https://support.google.com/a/answer/7281227))。请让 IT 部门批准该应用,或直接把文件交给你。

对话框还可能提示该远程使用 rclone 的共享客户端 ID。少量复制时可以将 `client_id` 留空;如果数据量大,请[创建自己的客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

## 第 2 步 — 连接个人账户

1. 再次点击 **New Remote**,选择 **Google Drive**,并命名为 `MyDrive`。
2. 不要改动高级选项,这个远程需要写入文件。
3. 点击 **Add Remote**,在浏览器中选择个人 Gmail 地址。如果浏览器直接进入工作账户,请先在 Google 页面上切换账户,再允许访问。

现在你应该有两个远程。登录的详细过程请参阅 [Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。

## 第 3 步 — 并排打开两者并检查大小

1. 在左侧窗格打开 `WorkDrive`,在右侧窗格打开 `MyDrive`。
2. 在左侧窗格中,逐个右键点击清单上的文件夹并选择 **Get Size**。
3. 将总大小与右侧窗格路径栏中显示的可用空间进行比较。
4. 在右侧窗格中点击右键,选择 **New Folder** 并命名,例如 `From-Work-2026`。

布局如下所示,这里左侧是 Google Drive,右侧是 MEGA:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Windows 版 RcloneView,左侧窗格为 Google Drive 文件夹,右侧窗格为 MEGA 文件夹,每个路径栏都显示可用空间" class="img-large img-center" />

Google 文档、表格和幻灯片的大小无法由 rclone 预先读取([rclone 文档](https://rclone.org/drive/)),因此请多留一些空间。

## 第 4 步 — 设置一次复制、两个目标

1. 在 **Home** 选项卡中,点击 **Copy**。
2. 在 **Configure Storage** 中,点击 **Source** 旁边的文件夹图标,选择清单中的一个文件夹,例如 `WorkDrive:Personal`。
3. 将 **Destination** 设为 `MyDrive:From-Work-2026/Personal`。
4. 可选:点击 **Add Destination**,选择外接硬盘上的文件夹。这样一次运行就能写入两处。
5. 点击 **Next**。

下图是 **Sync** 对话框中的 **Configure Storage** 步骤,目标下方有 **Add Destination**。本任务请选择 **Copy**:橙色警告针对的是 Sync,它会让目标与源保持一致,可能删除目标中的文件。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView 的 Sync 对话框,处于 Configure Storage 步骤,Source 为 Google Drive,Destination 为 MEGA,显示 Add Destination 按钮以及同步可能删除目标数据的警告" class="img-large img-center" />

## 第 5 步 — 检查筛选器,然后执行 Dry run

1. 在 **Advanced Settings** 中保留默认值,点击 **Next**。
2. 在 **Filtering Settings** 中,查看预定义的 **Google Docs** 筛选器。如果已勾选,这些文件会被排除;取消勾选即可包含它们。
3. 要排除属于公司的子文件夹,请添加自定义规则,例如 `Clients/`,它会排除所有同名文件夹。
4. 点击 **Dry run**,再点击 **See details**,检查列表中是否有应当留在公司的内容。

现在你应该看到类似下面的摘要:将传输多少数据,以及要删除 0 个文件。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView 的 Dry run 结果,显示将传输 7 MB,将删除 0 个文件和 0 个目录,共 10 个文件中的 10 个,并有 See details、Cancel 和 Run" class="img-large img-center" />

Google 文档、表格和幻灯片会在传输途中导出,默认格式为 `docx`、`xlsx` 和 `pptx`([rclone 文档](https://rclone.org/drive/))。你会得到可编辑的文件,但不包含原件的评论串或版本历史记录。

## 第 6 步 — 运行

1. 在 Dry run 结果中点击 **Run**。它会运行你刚刚预览的作业。
2. 查看 **Transfer** 选项卡,直到该条目显示 **Completed at** 时间。
3. 对清单中的下一个文件夹重复第 4 步和第 5 步,或在对话框中点击 **Save to Jobs**,保存设置以便再次运行。

现在你应该能在个人 Drive 中看到这些文件夹。

## 检查是否成功

1. 在左侧打开工作文件夹,在右侧打开其副本,然后在 **Home** 选项卡中点击 **Compare**。
2. 打开 **Show left-only files**。列出的内容都还没有复制过来:选中后点击 **Copy right**。
3. 导出的 Google 文件可能因格式改变而显示为差异。打开两三个,确认内容可以正常阅读。
4. 对外接硬盘也做同样的检查。

<RvCta title="带走属于你自己的文件" subtitle="在一个窗口中打开工作和个人 Google Drive,预览列表,并在一次运行中复制到你的 Drive 和外接硬盘。" bullets={["两个 Google 账户并排显示", "一次复制到多个目标", "离职前重复运行:Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

如果离职还有几周,而获准带走的文件仍在变化,可以把复制保存为作业,让 Job Scheduling (PLUS — 包含在 14 天免费试用中)来运行:在作业的计划步骤中选择 **Simple** 和 **Every week**。届时 RcloneView 必须处于运行状态([计划指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution))。

重复复制会替换个人 Drive 中的旧版本。要保留旧版本,请在 **Advanced Settings** 中打开 **Keep old versions** (PLUS);被替换的文件会移动到带日期的备份文件夹。

在最后一天,打开 **Remote Manager**,对 `WorkDrive` 点击 **Delete**。这只会移除连接,不会删除任何文件。

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| Google 阻止工作账户登录 | 管理员限制了第三方应用 | 请 IT 部门批准,或让他们把文件交给你 |
| 副本中缺少文档和表格 | 预定义的 **Google Docs** 筛选器被勾选 | 取消勾选后重新运行 |
| 个人 Drive 已满,上传停止 | 免费额度已用完 | 把大文件夹发送到外接硬盘,或参阅 [Google 存储空间已满](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview) |
| "Google Drive daily upload limit reached" | Google 允许每位用户在 24 小时内上传 750 GB([Google Workspace 帮助](https://support.google.com/a/answer/172541),截至 2026 年 12 月) | 一天后再次运行作业;已复制的文件会被跳过 |

## FAQ

**雇主能看到我做了这件事吗?** 请假定可以。Google 管理控制台会列出访问过组织数据的第三方应用([Google Workspace 帮助](https://support.google.com/a/answer/7281227))。

**共享云端硬盘怎么办?** 其中的文件属于组织,因此本指南不涉及它们。

## 哪些免费,哪些需要 PLUS

- Google Drive 远程、双窗格 Explorer 和 **Get Size**:免费。
- 复制到多个目标、筛选器和 Dry run:免费。
- Folder Compare 和 Job History:免费。
- Job Scheduling:PLUS。
- Keep old versions:PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果想把个人 Drive 持续备份到其他位置,请参考 [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 设置可重复运行的作业。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Google 云端硬盘帮助:将其他人设为文件所有者](https://support.google.com/drive/answer/2494892) · [Google Workspace 帮助:以管理员身份将云端硬盘文件转移给新所有者](https://support.google.com/a/answer/1247799) · [Google Workspace 帮助:控制哪些应用可以访问数据](https://support.google.com/a/answer/7281227) · [rclone:Google Drive](https://rclone.org/drive/)

---

**相关指南:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Google 存储空间已满?将 Drive 文件移动到其他云](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)
- [要离职了?复制你的工作 OneDrive 文件](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)

<CloudSupportGrid />
