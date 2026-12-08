---
slug: back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview
title: "每晚把 YouTube 频道的原始素材备份到 Backblaze B2 或 Wasabi"
authors:
  - alex
description: "用 RcloneView 每晚把 YouTube 原始素材备份到 Backblaze B2 或 Wasabi：从剪辑硬盘或 NAS 建一个 Copy 作业，设置计划，结束后收到邮件。"
keywords:
  - "每晚把 YouTube 频道原始素材备份到 Backblaze B2 或 Wasabi"
  - "把原始视频素材备份到 Backblaze B2"
  - "把视频素材备份到 Wasabi"
  - "YouTuber 夜间素材备份"
  - "视频剪辑师云备份计划"
  - "Synology NAS 素材备份到 B2"
  - "rclone copy 素材到对象存储 GUI"
  - "大视频文件 upload concurrency"
  - "备份作业邮件通知 SMTP"
  - "备份后释放剪辑硬盘空间"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 每晚把 YouTube 频道的原始素材备份到 Backblaze B2 或 Wasabi

:::tip[快速回答]

- 从素材文件夹（剪辑硬盘或 NAS 共享文件夹）到 Backblaze B2 或 Wasabi 存储桶创建一个 Copy 作业，计划为每晚运行，并在结束时收到邮件。
- 6 个步骤，无需终端：连接存储桶、（可选）连接 NAS、创建 Copy 作业、预览并运行一次、设置计划、设置邮件。
- Copy 作业、Upload concurrency、Dry Run、Job History 以及通过自己的 SMTP 服务器发送邮件都是免费的。每晚的计划属于 Job Scheduling（PLUS）；无需设置的 RcloneView Email Relay 也是 PLUS。

:::

每次拍摄都会让剪辑硬盘或 NAS 多出几百 GB 的相机文件，而上个月素材的唯一副本，正是你为腾出空间即将覆盖的那一份。你希望每次新导入的存储卡内容第二天早上都已在云端，而不需要记得手动启动任何东西。

<!-- truncate -->

## 开始之前

- 在能访问素材的电脑上安装 **RcloneView 1.7 或更高版本**：你的剪辑工作站，或与 NAS 在同一网络中的任意台式机。
- Backblaze B2 或 Wasabi 中的一个 **存储桶** 及其密钥：
  - B2：**Application Key ID** 和 **Application Key**（[Backblaze：Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)）。
  - Wasabi：**Access Key**、**Secret Key** 以及存储桶所在区域的端点（[Wasabi：Creating a New Access Key](https://docs.wasabi.com/docs/creating-a-new-access-key)、[各区域的服务 URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)）。
- **你的素材文件夹**，例如 `D:\Footage\Raw` 或 NAS 共享 `/video/raw`。
- **一台夜间保持开机的电脑。** RcloneView 是桌面应用，不是 Windows 服务。计划作业只会在 RcloneView 运行时从其主窗口启动；它可以最小化到系统托盘。

## 第 1 步 — 连接 Backblaze B2 或 Wasabi

**Backblaze B2：**

1. 在 **Remote** 选项卡中点击 **+ New Remote**。在 **Search Provider** 栏中输入 `b2`，选择 **Backblaze B2**。
2. 输入 **Remote name**，例如 `B2Footage`。
3. 把 Key ID 粘贴到 **account**，把 Application Key 粘贴到 **key**。点击 **Add Remote**。

**Wasabi：**

1. 点击 **+ New Remote**，搜索 `Wasabi`，选择 **Wasabi** 磁贴。
2. 输入 **Remote name**（`WasabiFootage`）、**Access Key ID**、**Secret Access Key**，以及存储桶所在区域的 **Endpoint**（例如 `s3.ap-northeast-2.wasabisys.com`）。点击 **Add Remote**。

现在你应该能在 **Remote Manager** 中看到该远程，在 Explorer 窗格中打开时存储桶会显示为文件夹。分步截图：[Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)和[在 RcloneView 中使用 Wasabi](https://rcloneview.com/support/tutorials/how-do-i-use-rcloneview-with-wasabi)。

## 第 2 步 — 连接 NAS（素材在本地硬盘时跳过）

1. 如果 Synology NAS 在同一网络中，RcloneView 会自动列出它。选择它并选择连接方式：**WebDAV**、**SMB**、**FTP** 或 **SFTP**。
2. 输入主机和端口（WebDAV 需完整 URL），以及 NAS 的 **Username** 和 **Password**。将远程重命名，例如 `StudioNAS`。点击 **Add Remote**。

现在你应该能在 Explorer 窗格中看到 NAS 共享文件夹。本地硬盘不需要远程：它会列在本地磁盘下。每种方式请参阅[RcloneView 与 Synology NAS 集成](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)。

## 第 3 步 — 创建 Copy 作业

使用 **Copy**，而不是 **Sync**。项目结束后，你会在本地删除原始片段以释放空间。如果用 Sync，第二天晚上的运行就会把它们从存储桶中删除。Copy 只会添加和更新，因此你备份过的每个片段都会保留在云端。

1. 在左侧窗格打开素材文件夹，在右侧窗格打开存储桶，例如 `B2Footage:channel-raw/footage`。
2. 在 **Home** 选项卡中点击 **Copy**。在 **Configure Storage** 中检查源和目标，并输入 **Job Name**，例如 `yt-raw-nightly`（只能使用字母、数字、`-` 和 `_`）。
3. 点击 **Next** 进入 **Advanced Settings**。找到 **Upload concurrency (backend)**。它只为此作业设置 rclone 的 `upload_concurrency`：同一个文件同时上传的分块数量。留空则使用 rclone 的默认值（根据 [rclone B2 文档](https://rclone.org/b2/)，B2 为 4，截至 2026 年 12 月）。分块保存在内存中，同一时间最多有 **Number of file transfers** × upload concurrency 个，因此在你也用来剪辑的工作站上要谨慎调高。
4. 点击 **Next** 进入 **Filtering Settings**。如果项目文件夹里有剪辑软件反正会重建的渲染预览或缓存文件夹，可以添加 `Cache/` 之类的自定义规则来跳过它们。
5. 点击 **Save to Jobs**。

现在你应该能在 **Job Manager** 中看到 `yt-raw-nightly`。每个字段都在[创建同步作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)中有说明。

## 第 4 步 — 预览并运行第一次复制

1. 在 **Job Manager** 中选择作业，点击 **Dry run**。预览会列出将被复制的文件；Copy 作业不会列出要删除的内容。
2. 在预览中点击 **Run**，完全按该作业开始运行。

现在你应该能在 **Transfer** 选项卡中看到传输，以及进度、文件数和大小。第一次运行会上传整个存档，耗时最长。此后每次运行只发送新增和更改的文件。

## 第 5 步 — 计划为每晚运行

Job Scheduling（PLUS — 包含在 14 天免费试用中）：

1. 在 **Job Manager** 中选择 `yt-raw-nightly`，点击 **Edit Job**。进入 **Scheduling** 步骤。
2. 打开 **Enable schedule**，选择 **Simple**，然后选择 **Every day**，并设置时间，例如你不剪辑的 `02:00`。
3. 点击 **Simulate**。会显示日历和接下来的运行时间。确认后保存。

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Windows 版 RcloneView Edit Job 的 Scheduling 步骤，Enable schedule 已打开，Simple 模式，每天 02:00，Simulate 结果显示日历和接下来 10 次运行时间" class="img-large img-center" />

现在你应该能在 **Job Manager** 的 **Upcoming Schedule** 下看到下一次运行。只想在工作日运行？选择 **Advanced** 并使用 crontab 字段，具体见[作业计划指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。

## 第 6 步 — 作业结束时收到邮件

通过自己的 SMTP 服务器发送邮件是免费的。

1. 打开 **Settings** › **Interfaces & Notifications** › **Email notifications**，打开 **Send email when job completes**。
2. 保持选择 **Own SMTP Server**。填写 **SMTP host**、**Port**（587）、**Username**、**From email address** 和 **Password / App key**。
3. 在 **Notification recipients** 下添加你的地址。
4. 可选：设置 **Only send email for jobs larger than**，这样没有新素材的夜晚就不会给你发邮件。

现在每次运行你都会收到一封邮件。如果你不想自己维护 SMTP 设置，RcloneView Email Relay（PLUS）无需设置即可发送同样的邮件。更多细节：[邮件作业通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)。

<RvCta title="早上醒来，原始素材已在云端" subtitle="RcloneView 每晚把剪辑硬盘或 NAS 上的新片段复制到 Backblaze B2 或 Wasabi，并通过邮件告诉你结果。" bullets={["Copy 绝不会删除存储桶中的片段", "用 Job Scheduling 每晚运行 (PLUS)", "通过自己的 SMTP 发送邮件，免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 检查是否成功

1. 第二天早上打开 **Job Manager**，点击 `yt-raw-nightly` 旁边的 **History** 图标。
2. 最新一行应显示 **Execution Type** 为 **Scheduled**、**Status** 为 **Completed**。**Files** 和 **Total Size** 显示发送的内容；没有新素材的夜晚显示 0 个文件。
3. 打开该次运行的详细信息：**Changed Items** 会把每个片段列为 **Transferred** 或 **Failed**。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Windows 版 RcloneView 作业历史窗口，显示一次手动运行已 completed 以及日期筛选按钮" class="img-large img-center" />

截图显示的是手动运行；计划运行会以执行类型 **Scheduled** 出现在同一列表中。

## 更进一步

在从剪辑硬盘删除已完成项目的原始片段之前，先证明它们已在存储桶中。左侧打开项目文件夹，右侧打开存储桶中的同一文件夹，在 **Home** 选项卡中点击 **Compare** 并等待摘要。**Left Only 0** 表示每个片段都已在云端。Folder Compare 是免费的；请参阅[比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 历史中没有计划运行 | 当时电脑处于睡眠状态或 RcloneView 已关闭 | 让应用在托盘中保持运行，并在该时段阻止睡眠。参阅[修复计划同步未运行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| B2 运行以 **Errored** 结束 | 应用程序密钥无权访问该存储桶 | 检查密钥的存储桶访问权限。参阅[修复 Backblaze B2 上传错误](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Wasabi 远程无法打开存储桶 | 端点与存储桶所在区域不匹配 | 编辑远程，使用 Wasabi 列表中该区域的服务 URL |
| 运行期间工作站变慢 | 内存中同时有许多大分块 | 降低此作业的 **Upload concurrency (backend)** 或 **Number of file transfers** |
| 没有收到邮件 | SMTP 主机、端口、用户名或密码错误，或大小阈值跳过了较小的运行 | 重新检查 SMTP 字段和 **Only send email for jobs larger than** |

## 常见问题

**B2 和 Backblaze 的电脑备份是一回事吗？** 不是。B2 是由你自己掌控的对象存储：存储桶、文件夹结构以及复制哪些内容都由你决定。

**NAS 能自己运行这个作业吗？** 用 RcloneView 不行：它是 GUI 桌面应用，不能作为服务运行。请让它在一台能访问 NAS 的台式机上保持运行。

**能把素材同时发送到 B2 和第二块硬盘吗？** 可以。**Configure Storage** 页面上的 **Add Destination** 可以让一个 Copy 作业拥有多个目标（免费）。

## 哪些免费，哪些需要 PLUS

- B2、Wasabi 和 NAS 远程：免费。
- Copy 作业、Upload concurrency、Dry Run、Job History 和 Folder Compare：免费。
- 通过自己的 SMTP 服务器发送邮件通知：免费。
- Job Scheduling（每晚运行）：PLUS。
- RcloneView Email Relay：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

夜间作业连续一周正常后，试一次恢复：从存储桶复制一个片段到测试文件夹并播放。如果想在家里再保留一份副本，请参阅[用 NAS 加一个云实现 3-2-1 备份](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)。

也用手机拍摄？RcloneView Mobile 可以使用相同的存储桶：Free 可以在 68 个云之间浏览和传输，PLUS 增加流媒体播放、同步、照片备份和释放空间。查看 [RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)，或从 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) 获取。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone：Backblaze B2](https://rclone.org/b2/) · [Backblaze：Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi：各区域的服务 URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**相关指南：**

- [作业计划与自动执行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [创建同步作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [使用自己的 SMTP 服务器发送邮件作业通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [修复计划同步未运行](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)
- [在家实现 3-2-1 备份：NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
