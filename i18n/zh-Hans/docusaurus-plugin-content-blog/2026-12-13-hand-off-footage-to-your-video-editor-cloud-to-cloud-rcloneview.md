---
slug: hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview
title: "无需先下载，把原始素材发送到视频剪辑师的 Google Drive — 直接从 Dropbox 或 NAS 复制"
authors:
  - jay
description: "无需先下载，就能把原始素材发送到剪辑师的 Google Drive：在 RcloneView 中把 Dropbox 或 Synology NAS 上的片段直接拖到共享文件夹。"
keywords:
  - 无需先下载把原始素材发送到视频剪辑师的 Google Drive
  - 向剪辑师的 Google Drive 发送大视频文件
  - 不下载直接从 Dropbox 复制到 Google Drive
  - 与视频剪辑师共享原始素材
  - 从 NAS 复制到 Google Drive 共享文件夹
  - Google Drive 与我共享 上传 rclone
  - 云到云传输视频文件
  - Google Drive 750 GB 每日上传限制 素材
  - RcloneView 云之间拖放
tags:
  - RcloneView
  - video-production
  - google-drive
  - dropbox
  - cloud-to-cloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 无需先下载，把原始素材发送到视频剪辑师的 Google Drive — 直接从 Dropbox 或 NAS 复制

:::tip[快速回答]

- 在 RcloneView 中把剪辑师共享的 Google Drive 文件夹添加为远程，在另一个窗格打开 Dropbox 或 NAS，然后把片段拖过去。RcloneView 在远程之间直接复制，无需先下载到本地再上传。
- 六个步骤，无需终端。你需要：剪辑师已把文件夹共享给你的 Google 账号（带编辑权限）、你的 Dropbox 或 NAS 登录信息，以及 RcloneView 1.7 或更高版本。
- 拖放复制、Transfer 选项卡和达到每日上限时停止都是免费的。按计划重新发送“给剪辑师”的文件夹需要 Job Scheduling (PLUS)。

:::

拍摄结束了，A 机和 B 机的存储卡已经导入 Dropbox 或 Synology NAS，而剪辑师在自己的 Google Drive 里工作。常见做法是把 200 GB 的片段下载到一台没有空间的笔记本上，再重新上传，祈祷浏览器标签页能撑过一整夜。

<!-- truncate -->

## 开始之前

- **剪辑师的共享文件夹。** 共享在 Google Drive 中进行，而不是在 RcloneView 中：剪辑师把 `Incoming – Episode 42` 之类的文件夹共享给你将要登录的 Google 账号，并给你 **Editor** 权限（[Google 共享帮助](https://support.google.com/drive/answer/2494822)）。Viewer 权限只能看到文件夹，无法向其中复制。
- **你的来源。** 一个 Dropbox 账号，或位于同一网络、已在 DSM 中开启 WebDAV、SMB 或 SFTP 的 Synology NAS。
- Windows、macOS 或 Linux 上的 **RcloneView 1.7 或更高版本**。下文介绍的每日上限停止功能是在 1.7 中加入的。
- **时间。** 设置只需几分钟。复制本身取决于你的上传带宽：数据从来源经由你电脑的网络连接传到 Google，所以在 Transfer 选项卡显示 Success 之前请保持电脑唤醒。

## 第 1 步 — 连接素材来源

1. 点击 **+ New Remote**。
2. 对于 Dropbox，在 **Provider** 选项卡中选择 **Dropbox**，跳过 **Options**，点击 **Save**，然后在打开的浏览器页面中登录。
3. 对于 Synology NAS，让 RcloneView 的自动检测列出 NAS，选择 **WebDAV**（默认），然后输入 URL、端口以及 DSM 用户名和密码。所有字段见 [Synology NAS 教程](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)。

现在你应该能在 Explorer 窗格中看到新的远程以及素材文件夹列表。

## 第 2 步 — 把剪辑师的文件夹添加为 “Shared with me” 远程

别人拥有的文件夹不在你自己的 My Drive 中，因此普通的 Google Drive 远程看不到它。请再创建一个读取 “Shared with me” 列表的 Google Drive 远程。

1. 点击 **+ New Remote**，在 **Provider** 选项卡中选择 **Google Drive**。
2. 起一个容易识别的名字，例如 `editor-shared`。
3. 在 **Options** 选项卡中点击 **Show advanced options**，找到 `shared_with_me` 并设为 **true**。
4. 点击 **Save**，并用剪辑师共享文件夹时所用的 Google 账号登录。

现在你应该能在新远程的顶层看到剪辑师的文件夹。rclone 文档说明该选项既可用于列出共享项目，也可用于向共享项目复制（[rclone Google Drive 文档](https://rclone.org/drive/)）。[Auto Login 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)中也有相同的 Advanced Options 界面。

如果 New Remote 显示提示，说 rclone 的共享客户端 ID 可能较慢或返回 403，请在发送大任务前按 **How to create your own client ID** 操作。我们的[自建客户端 ID 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)有完整步骤。

## 第 3 步 — 并排打开来源和目标

1. 在左侧窗格中打开 Dropbox 或 NAS 远程，进入拍摄文件夹，例如 `2026/Episode-42/RAW`。
2. 在右侧窗格中点击 **+** 选项卡，选择 `editor-shared`，打开剪辑师的接收文件夹。
3. 如果窗格的排列方向不对，可在 **Settings > Layout** 中切换。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Windows 上的 RcloneView 并排显示两个 Explorer 窗格：左侧为 Google Drive 根目录，右侧为另一个远程的文件夹列表" class="img-large img-center" />

现在你应该一边看到片段，另一边看到剪辑师（可能为空）的文件夹。

## 第 4 步 — 选择片段

1. 点击第一个片段，然后 **Shift + Click** 最后一个以选择一个范围。
2. 用 **Ctrl + Click** 添加或去掉单个文件，例如不想发送的损坏镜头。
3. 想在发送前确认总量，可右键点击所选内容并选择 **Get Size**。

现在你应该看到所选文件被高亮，执行 **Get Size** 后会显示剪辑师将收到的总量。

## 第 5 步 — 拖到剪辑师的文件夹

1. 从左侧窗格拖动所选内容，放到右侧窗格。
2. 在两个不同远程之间拖动始终是 **Copy**，因此 Dropbox 或 NAS 上的内容不会被删除。
3. 在询问是否确定将这些项目复制到目标文件夹的对话框中确认。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="RcloneView 的确认对话框，显示 Are you sure you want to copy 6 items to 2025 Summer?，并勾选了 Confirm drag and drop 复选框" class="img-large img-center" />

现在窗口底部的 **Transfer** 选项卡中应出现一行新的 Copy。若下次想跳过对话框，取消勾选 **Confirm drag and drop**；之后可在 **Settings > General settings** 中重新开启。

## 第 6 步 — 关注 Transfer 选项卡

**Transfer** 选项卡会显示复制的进度、速度、文件数和大小，以及用于取消的 ✕。每段数 GB 的一小时录像需要一些时间，耐心等待即可。如果误取消了资源管理器中的传输，会出现 **Retry** 按钮。

## 检查是否成功

1. 在 **Transfer** 选项卡中等待 Copy 行显示 **Success** 和 100%。
2. 在右侧窗格按 F5（Mac 上为 Cmd+R）刷新剪辑师的文件夹。
3. 在那里选中已复制的片段，右键选择 **Get Size**，与第 4 步记下的总量比较。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="RcloneView 中拖放复制完成后：目标窗格列出已复制的照片，Transfer 选项卡显示 Copy 任务为 Success 100%，每个文件一行" class="img-large img-center" />

大小一致后，通知剪辑师即可。他们照常在自己的 Google Drive 中打开文件夹，不需要 RcloneView。

<RvCta title="云到云交付素材" subtitle="在两个窗格之间拖动，把 Dropbox 或 NAS 上的片段复制到剪辑师共享的 Google Drive 文件夹。" bullets={["远程之间拖动始终是复制，不会移动", "在 Google 每日上传上限处干净地停止", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Google Drive 每日上传上限

截至 2026 年 12 月，Google 允许每个用户在 24 小时内向 Drive 上传和复制 750 GB（[Google Drive 限制](https://support.google.com/a/answer/172541)）。该上限计入执行复制的账号，也就是你的账号。一整季的 6K 素材可能会超过它。

从 1.7 版本起，RcloneView 会在此时以 “Google Drive daily upload limit reached” 停止任务，而不是连续几天重试。上限重置后再次运行同样的复制：已复制的文件会被跳过，只上传其余部分。没有任何设置可以绕过该上限，所以大批量交付请分两天安排。详情见我们关于 [750 GB 上限](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)的文章。

## 更进一步

如果你每隔几天就给剪辑师发送新素材，可以把素材放进 NAS 上的 `to-editor` 文件夹，并把交付做成一个从该文件夹到 `editor-shared` 的已保存 Copy 任务（[创建同步任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)）。手动运行已保存的任务是免费的，**Dry Run** 可以先显示将复制的内容。**Job Scheduling** (PLUS — 包含在 14 天免费试用中) 可让它每小时或每晚自动运行，**Email Notifications** 可在完成时通知你：使用自己的 SMTP 服务器免费，无需邮件设置的 RcloneView Email Relay 则为 PLUS。

## 失败时

| 现象 | 原因 | 解决办法 |
|---|---|---|
| `editor-shared` 中看不到剪辑师的文件夹 | 远程未设置 `shared_with_me`，或登录的 Google 账号与剪辑师共享的账号不同 | 编辑远程，把 `shared_with_me` 设为 **true**，并用正确账号重新认证 |
| 能看到文件夹，但 Transfer 选项卡中文件失败 | 你只有 Viewer 权限 | 请剪辑师在 Google Drive 中把你的权限改为 Editor，然后再拖一次 |
| “Google Drive daily upload limit reached” | 达到每个用户每天 750 GB 的配额 | 等待重置后重复复制；已复制的文件会被跳过（[详情](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)） |
| Google Drive 列表缓慢或出现 403 错误 | 远程使用的是 rclone 的共享客户端 ID | 创建自己的客户端 ID（[指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)） |
| NAS 远程显示 **Sign-in failed** | NAS 拒绝了密码；RcloneView 停止重试以避免 IP 被封 | 点击 **Edit Remote** 修正密码，然后 **Retry**（[NAS 连接错误](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)） |

## 常见问题

**我必须先把片段下载到电脑吗？** 不需要。RcloneView 一步完成从一个远程到另一个远程的复制。数据经过你电脑的网络连接，而不是第三方服务器，所以在复制完成前请保持电脑在线。

**剪辑师需要 RcloneView 账号或应用吗？** 不需要。他们在 Google Drive 中共享文件夹并照常工作。

**能一次从 Dropbox 和 NAS 发送吗？** 每个来源拖一次，共拖两次。两个复制会在 Transfer 选项卡中显示为不同的行。

## 哪些免费，哪些需要 PLUS

- 添加远程、双窗格 Explorer 以及远程之间的拖放复制：免费
- Transfer 选项卡、已取消传输的 Retry 以及每日上限停止：免费
- 手动运行的已保存 Copy 任务和 Dry Run：免费
- Job Scheduling：PLUS
- Email Notifications：使用自己的 SMTP 服务器免费；RcloneView Email Relay 为 PLUS

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

如需定期交付，可通过[创建同步任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)把复制保存为任务。用手机拍 B-roll？RcloneView Mobile 可免费浏览并在 68 个云之间传输，PLUS 则增加流媒体、同步、照片备份和释放空间：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — 参见[适用于手机的 RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [Google Drive 存储和上传限制](https://support.google.com/a/answer/172541) · [从 Google Drive 共享文件](https://support.google.com/drive/answer/2494822) · [rclone Google Drive 后端 (`shared_with_me`)](https://rclone.org/drive/)

---

**相关指南：**

- [使用 RcloneView 管理文件](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [RcloneView 轻松集成 Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [每晚把 YouTube 频道的原始素材备份到 Backblaze B2 或 Wasabi](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [管理 Google Drive 与我共享 — 用 RcloneView 同步和备份文件](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Google Drive 每日上传上限详解](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
