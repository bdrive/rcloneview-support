---
slug: copy-vs-sync-vs-move-cloud-files-explained-rcloneview
title: "Copy vs Sync vs Move:哪一个会删除文件?(云备份基础)"
authors:
  - morgan
description: "Copy vs Sync vs Move:Copy 不删除任何文件,Sync 在目标端删除,Move 在源端删除。先在 RcloneView 中用 Dry run 预览。"
keywords:
  - "Copy vs Sync vs Move:哪一个会删除文件?(云备份基础)"
  - "云备份 copy 与 sync 的区别"
  - "同步会删除文件吗"
  - "rclone copy vs sync"
  - "同步删除了我的文件"
  - "云备份基础"
  - "Google Drive 备份到 OneDrive"
  - "rclone move vs copy"
  - "dry run 云同步"
  - "RcloneView copy 任务"
tags:
  - RcloneView
  - sync
  - copy
  - backup
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copy vs Sync vs Move:哪一个会删除文件?(云备份基础)

:::tip[快速解答]

- **Copy** 不删除任何文件。**Sync** 会删除目标端中源端没有的文件。**Move** 在文件送达后从源端删除它们。
- 做备份请用 **Copy**。下面用 Google Drive 和 OneDrive 分五步演示,无需终端,并在任何事情发生之前显示 Sync 会删除什么。
- Copy、单向 Sync 和 Dry run 是 Free。为每个被更改或删除的文件保留旧版本的功能是 Keep old versions(PLUS)。

:::

你想在 OneDrive 中再存一份 Google Drive 照片,却看到三个听起来都像"把我的文件放到那边"的操作。选错了,一边的清理就可能清空另一边的备份。本文说明哪个操作会删除什么,然后让你在一个小文件夹上逐一尝试。

<!-- truncate -->

## 哪一个会删除文件?

| | Copy | Sync(单向) | Move |
|---|---|---|---|
| 源端的新文件 | 添加到目标端 | 添加到目标端 | 添加到目标端 |
| 源端已更改的文件 | 在目标端被覆盖 | 在目标端被覆盖 | 在目标端被覆盖 |
| 目标端有而源端没有的文件 | 保留 | **被删除** | 保留 |
| 操作之后源端的文件 | 保留 | 保留 | **被删除** |
| 适用于 | 备份 | 完全一致的镜像 | 彻底搬走文件 |

RcloneView 内部的引擎 rclone 是这样定义的:[copy](https://rclone.org/commands/rclone_copy/)"不会从目标端删除文件",[sync](https://rclone.org/commands/rclone_sync/) 使目标端与源端一致,"必要时包括删除文件",[move](https://rclone.org/commands/rclone_move/) 在传输后移除原文件。

一个月后,差别是这样的。你把 `Photos/2025 Summer` 从 Google Drive 备份到 OneDrive,之后不小心从 Google Drive 删除了 40 张照片:

- 再次运行 **Copy**:这 40 张照片仍在 OneDrive 中。
- 再次运行 **Sync**:这 40 张照片也会从 OneDrive 中删除。

Copy 有一个缺口:它仍然会覆盖。如果 Google Drive 中的某张照片损坏或被改坏,下一次 Copy 就会替换 OneDrive 中完好的版本。"更进一步"一节会解决这个问题。

## 开始之前

- Windows、macOS 或 Linux 上的 RcloneView 1.7 或更高版本。
- 已添加为远程的 Google Drive 和 OneDrive。两者都通过浏览器登录:[自动登录(OneDrive、Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。
- Google Drive 中的一个小测试文件夹,例如装有十几张照片的 `Photos/2025 Summer`。
- OneDrive 中一个同名的空文件夹,例如 `Backup/2025 Summer`。rclone 传输的是源文件夹的内容,而不是文件夹本身,所以请为每个备份准备单独的文件夹。

## 第 1 步 — 并排打开两个文件夹

1. 在左侧资源管理器窗格中点击 **+** 标签页,打开 Google Drive 并进入 `Photos/2025 Summer`。
2. 在右侧窗格中打开 OneDrive 并进入 `Backup/2025 Summer`。

现在左侧应显示你的照片,右侧是一个空文件夹。左侧标签页会成为源端,右侧标签页会成为目标端,所以继续之前请核对左右。

## 第 2 步 — 用 Copy 备份

1. 在 **Home** 标签页上点击 **Copy**。
2. 在 **Configure Storage** 中,确认 **Source** 是 Google Drive,**Destination** 是 OneDrive。
3. 点击 **Next**,然后点击 **Dry run**。此时还没有传输任何内容。
4. 阅读摘要。对于 Copy,将被删除的文件数应为 0。
5. 点击 **Run**。它运行的正是你预览过的任务。

现在你应该能在窗口底部的 **Transfer** 标签页中看到该任务,完成后右侧窗格中会出现照片。

## 第 3 步 — 设置 Sync,但先不要运行

要看出差别,先给 Sync 一个可删除的文件。

1. 在 OneDrive 的 `Backup/2025 Summer` 中随便添加一个多余的文件,例如 `only-in-backup.jpg`。
2. 在 **Home** 标签页上点击 **Sync**。再次核对 **Source** 和 **Destination**。
3. 让 **Sync direction** 保持为 **Modifying destination only**。这就是单向同步。
4. 阅读橙色提示:"Performing a sync operation may delete existing data in the destination folder."(执行同步操作可能会删除目标文件夹中的现有数据。)

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Configure Storage 步骤的 Sync 对话框:Source 为 Google Drive,Destination 为 MEGA,已选择 Modifying destination only,橙色提示说明同步可能删除目标文件夹中的现有数据" class="img-large img-center" />

现在对话框中应显示你的两个文件夹。截图中的目标端是 MEGA,你的会显示 OneDrive。指南 **即时同步远程存储** 介绍了[该对话框中的每个字段](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)。

## 第 4 步 — 阅读 Dry run 中的删除行

1. 点击 **Next**,然后点击 **Dry run**。
2. 找到以"will be deleted"结尾的那一行。
3. 点击 **See details**,按名称列出文件。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run 结果显示 7 MB will be transferred、0 files, 0 dirs will be deleted 和 10/10 files will be transferred,以及 See details、Cancel 和 Run" class="img-large img-center" />

截图中的运行没有可删除的内容,所以显示"0 files, 0 dirs will be deleted"。你的结果中现在应显示 1 个文件:`only-in-backup.jpg`。这就是 Copy 与 Sync 的全部差别。

4. 要保留该文件,点击 **Cancel**。只有当你希望 OneDrive 成为完全一致的镜像,并且列表中的每个文件都可以消失时,才点击 **Run**。

## 第 5 步 — 谨慎地移动文件

Move 用于搬迁文件,而不是备份:操作之后只剩新位置的一份。

- **直接移动:** 右键点击文件并选择 **Cut**,然后在另一个窗格中右键点击并选择 **Paste**。
- **中间加一次核对:** 按第 2 步运行 **Copy**,用 **Home** 标签页上的 **Compare** 比较两个文件夹,确认没有缺失后再自己删除原文件。

现在文件应出现在目标端,而源端不再有。对于无法替代的文件,请走第二种方式。

拖放有自己的规则。在两个不同的远程之间,拖放是**复制**。在同一个远程内,拖放是**移动**。

## 确认是否成功

1. 打开 **Transfer** 标签页。Copy 应显示 **Success** 和 100%,每个文件各占一行。
2. 比较两个窗格底部的统计。Copy 之后文件数和总大小应当一致;第 3 步的测试文件会让 OneDrive 一侧多出一个。
3. 如果以后想回看,用 **Save to Jobs** 保存任务,从 **Job Manager** 运行它,并在那里打开 **History**。**Job Type** 字段会告诉你某次运行是 Copy 还是 Sync。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="左侧为 Google Drive 文件夹,右侧为 Home NAS 文件夹,各有 12 个文件、13.7 MB,Transfer 标签页中的 Copy 任务标记为 Success、100%" class="img-large img-center" />

截图显示的是一次已完成的到 NAS 的 Copy。到 OneDrive 的 Copy 会以同样的方式列出。

<RvCta title="在删除发生之前先看到它" subtitle="在 RcloneView 中预览两个云之间的 Copy 或 Sync,查看将被删除的文件列表,然后运行的正是那个任务。" bullets={["Dry run 列出复制和删除", "Run 启动你预览过的任务", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

**Keep old versions**(PLUS — 包含在 14 天免费试用中)补上了覆盖这个缺口。运行时本会被覆盖或删除的文件,会改为移到一个带时间戳的文件夹中。

1. 再次打开 **Copy** 或 **Sync**,进入 **Advanced Settings**。
2. 打开 **Keep old versions**。
3. 检查 **Backup folder**。它不能与目标文件夹重叠。
4. 可选:打开 **Auto-clean old versions** 并设置 **Versions to keep**,例如 `10`。

<img src="/support/images/en/captures/windows/backup-versioning-win-dark-01.png" alt="Sync 对话框的 Advanced Settings:Keep old versions 已打开,Backup folder 位于 Home NAS,Auto-clean old versions 已打开,Versions to keep 设为 10" class="img-large img-center" />

现在文件夹字段下方应显示一个带日期和时间的示例路径。下一次产生更改的运行之后,被替换的文件就在该文件夹中。

当备份符合你的预期后,Job Scheduling(PLUS)可以每天或每周运行保存的任务,这样就不再依赖你的记忆。

## 出错时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| "我的 Copy 任务删除了文件" | 那个任务很可能是 Sync。在 [rclone 论坛的一个帖子](https://forum.rclone.org/t/rclone-copy-deleting-data-in-destination/35702)中,rclone 的开发者指出,用户当作"copy"贴出的日志其实来自 sync | 在任务的 **History** 中查看 **Job Type**,然后用 **Copy** 重新创建 |
| Dry run 想删除的文件远超预期 | 源端深了一级,或者目标端还存放着其他文件夹 | 点击 **Cancel**,为该源端指定单独的目标文件夹 |
| Sync 没有清理旧文件:`not deleting files as there were IO errors` | 只要运行期间出现任何错误,rclone 就会[跳过删除](https://rclone.org/commands/rclone_sync/)。一位[论坛用户](https://forum.rclone.org/t/sync-not-removing-deleted-files/30865)报告了这个错误,看起来只有一个文件无法读取 | 在 **Log** 标签页中找到失败的文件,修复或排除它,然后再次运行 Sync |
| 备份中仍保留着你很久以前删除的文件 | 这正是 Copy 的设计行为 | 在目标端手动删除,或在 Dry run 之后使用 Sync |

## FAQ

**Sync 删除的文件还能找回来吗?** 如果动作够快,通常可以。rclone 默认会把删除的文件送到 [Google Drive](https://rclone.org/drive/#deleting-files) 和 [OneDrive](https://rclone.org/onedrive/#deleting-files) 的回收站。截至 2026 年 12 月,[Google Drive](https://support.google.com/drive/answer/2375102) 会在 30 天后清空回收站,个人版 [OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) 会将已删除的文件保留 30 天。其他存储可能根本没有回收站,所以请把 Sync 的删除视为不可恢复。

**Bidirection 有什么作用?** 它合并两侧的更改,包括删除。双向同步处于 Beta 阶段,所以不要把它用在你仅有的一份备份上。

**Sync 有适合备份的时候吗?** 如果需要与源端完全一致的镜像,那么有。请搭配 Keep old versions 使用,或另外保留一份 Copy。

## 哪些免费,哪些需要 PLUS

- Copy、单向 Sync 以及云之间的 Cut/Paste:Free。
- Dry run,以及从预览中 Run:Free。
- Compare 和 Job History:Free。
- Keep old versions:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

测试文件夹已经备份好了,接下来对重要的文件夹重复第 2 步,并把每一个都保存为任务:[创建同步任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)介绍了做法。如果手机上的照片也需要备份,RcloneView Mobile([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753))可以用 Media Backup(PLUS)把它们[备份到你自己的云](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone sync](https://rclone.org/commands/rclone_sync/) · [rclone move](https://rclone.org/commands/rclone_move/) · [Google Drive 帮助:删除 Google Drive 中的文件](https://support.google.com/drive/answer/2375102)

---

**相关指南:**

- [即时同步远程存储](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [执行和管理任务](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [在家实现 3-2-1 备份:一台 NAS 加一个云,从桌面完成设置](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Google 存储空间已满?把 Drive 文件移到另一个云 — 先复制、再核对、最后删除](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)

<CloudSupportGrid />
