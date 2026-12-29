---
slug: archive-stream-vods-before-twitch-deletes-them-backblaze-b2-wasabi-rcloneview
title: "Twitch 删除 VOD 后仍保留你的直播:把本地录像归档到 Backblaze B2 或 Wasabi"
authors:
  - steve
description: "Twitch 会在一定时间后删除 VOD。用 RcloneView 把本地直播录像归档到 Backblaze B2 或 Wasabi,核对无误后再清理游戏盘。"
keywords:
  - "Twitch 删除 VOD 后仍保留你的直播:把本地录像归档到 Backblaze B2 或 Wasabi"
  - "归档 Twitch VOD"
  - "Twitch VOD 保留多久"
  - "直播录像备份到云端"
  - "直播录像存储到 Backblaze B2"
  - "直播录像 Wasabi"
  - "Cloudflare R2 视频归档"
  - "清理游戏盘中的录像"
  - "上传大型 MKV 文件到 B2"
  - "删除前核对云备份"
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

# Twitch 删除 VOD 后仍保留你的直播:把本地录像归档到 Backblaze B2 或 Wasabi

:::tip[快速解答]

- 直播时在本地录制,用复制作业把录像文件夹复制到 Backblaze B2 或 Wasabi 存储桶,用 Folder Compare 确认,之后再删除本地文件。
- 共五步,无需终端。请准备好存储桶密钥和录像文件夹。RcloneView 上传的是已在你磁盘上的文件,不会从 Twitch 下载。
- 复制作业、Upload concurrency、Dry Run 和 Folder Compare 免费。在设定时间上传属于 Job Scheduling (PLUS)。

:::

你每周直播四晚,每一场都会在存放游戏的同一块硬盘上再留下一个巨大的录像。硬盘已满,上个月的 VOD 正从频道里消失,而你希望等到终于要剪那支精彩集锦时,手里还有原始文件。

<!-- truncate -->

## Twitch 会保留 VOD 多久

开启 **Store past broadcasts** 后,Twitch 会在有限的时间内保存每场直播。[Streamlabs 的指南](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams)给出了以下期限(截至 2026 年 12 月):

| 账号 | VOD 保留时间 |
|---|---|
| 普通用户 | 7 天 |
| Affiliate | 14 天 |
| Partner、Turbo 或 Prime | 60 天 |

到期后 VOD 会被删除,同一份指南说它将永久消失,并建议在直播时进行本地录制。规则可能变化,请在 [Twitch 的帮助页面](https://help.twitch.tv/s/article/video-on-demand)查看适用于你账号的规定。

## 开始之前

- **你的录像文件夹**,例如 `D:\Recordings`。在 Streamlabs Desktop 中,位置在 Settings → Output → Recording。用 Twitch 自带工具保存的 VOD 也可以放进同一个文件夹。
- **一个私有存储桶及其密钥**,来自以下任一提供商:

| 提供商 | 你需要什么 | 在哪里获取 |
|---|---|---|
| Backblaze B2 | Application Key ID、Application Key | [Backblaze 应用密钥](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) |
| Wasabi | 访问密钥、私有密钥、存储桶所在区域的端点 | [Wasabi 访问密钥](https://docs.wasabi.com/docs/creating-a-new-access-key)、[区域端点](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) |
| Cloudflare R2 | 访问密钥、私有密钥、账号端点 | [R2 凭据指南](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) |

- **RcloneView 1.7 或更高版本**,安装在直播电脑上:Windows、macOS 或带桌面环境的 Linux。
- **留给首次上传的时间。** 积压的录像可能需要很多个小时,请安排在休息日。

## 第 1 步 — 连接存储桶

1. 在 **Remote** 选项卡中点击 **New Remote**,搜索你的提供商。
2. 输入 **Remote name**,例如 `StreamArchive`。
3. 填写密钥:
   - **Backblaze B2:** Key ID 填入 **account**,Application Key 填入 **key**。不要使用账号 ID:rclone 的文档说明,那样 B2 会返回 401 错误([rclone B2](https://rclone.org/b2/))。
   - **Wasabi 或 Cloudflare R2:** 填写访问密钥、私有密钥和端点。
4. 点击 **Add Remote**。

现在,在 Explorer 窗格中打开该远程时,你应该能看到存储桶显示为一个文件夹。[Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) 和 [S3 兼容](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)指南展示了这些表单。

## 第 2 步 — 上传前先命名并整理录像

请在首次上传之前完成。复制作业按路径和名称识别文件:之后再给录像改名,整个文件会以新名称重新上传,旧文件则留在存储桶里。

1. 每个月建一个文件夹,把录像移进去。
2. 给每个文件起一个一年后仍能搜到的名称:

```text
Recordings/
  2026-12/
    2026-12-20_elden-ring_part-04.mkv
    2026-12-22_just-chatting_christmas-qna.mkv
```

现在你应该有了一套放在存储桶里也乐于浏览的文件夹结构,因为复制会原样保留它。

## 第 3 步 — 创建复制作业

选择 **Copy**,而不是 **Sync**。你接下来要删除本地录像,而 Sync 会为了保持一致把存储桶里的也删掉。

1. 在一个窗格中打开 `D:\Recordings`,在另一个窗格中打开存储桶,例如 `StreamArchive:my-streams/recordings`。
2. 在 **Home** 选项卡中点击 **Copy**。在 **Configure Storage** 中,确认 **Source** 是本地文件夹,**Destination** 是存储桶。
3. 点击 **Next** 打开 **Advanced Settings**,找到 **Upload concurrency (backend)**。它设定一个文件同时上传多少个分块,仅对此作业生效。请参考下表。
4. 点击 **Save to Jobs**,给作业命名,例如 `stream-archive`。

现在你应该能在 **Job Manager** 中看到 `stream-archive`。其他字段见[创建同步作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)。

这些分块会在内存中等待,这对同时运行游戏的电脑很重要。占用量为 **Number of file transfers** × 上传并发数 × 分块大小。按 rclone 的默认值(截至 2026 年 12 月):

| 后端 | 默认值 | 大文件最多占用内存 |
|---|---|---|
| Backblaze B2([文档](https://rclone.org/b2/)) | 4 个传输 × 4 个分块 × 96 MiB | 约 1.5 GiB |
| Wasabi、R2([S3 文档](https://rclone.org/s3/)) | 4 个传输 × 4 个分块 × 5 MiB | 约 80 MiB,超大文件会更多 |

如果电脑卡顿,把 **Number of file transfers** 设为 `1` 或 `2`。如果内存有余且上传带宽没有占满,可把 **Upload concurrency (backend)** 提高到 `8`,看看是否有帮助。

## 第 4 步 — 先预览,再上传

1. 先停止录制软件。rclone 会拒绝在读取过程中发生变化的文件。
2. 在 **Job Manager** 中选择 `stream-archive`,点击 **Dry run**。预览会显示要传输的数据量和文件数。删除数应为 0。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView 的 Dry run 结果,显示将传输 7 MB,将删除 0 个文件和 0 个目录,共 10 个文件中的 10 个,带有 See details 链接以及 Cancel 和 Run 按钮" class="img-large img-center" />

3. 点击 **Run**。

现在你应该能在 **Transfer** 选项卡中看到每个录像及其进度。截图显示的是两个云之间的一次小型 Sync;你的总量会大得多。如果上传中断,再次运行作业即可:已完整到达的文件会被跳过。

## 第 5 步 — 先比较,再清理游戏盘

作业完成是个好迹象。但在删除原始文件之前,你要看的是比较结果。

1. 在左侧打开 `D:\Recordings\2026-12`,在右侧打开存储桶中的同一文件夹。
2. 在 **Home** 选项卡中点击 **Compare**。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView 的 Compare 窗口,两个文件夹并排显示,绿色箭头标记仅存在于左侧的文件,等号标记匹配的文件,列表上方有 Copy 和删除按钮" class="img-large img-center" />

3. 绿色箭头标记存储桶中缺少的录像。选择这些文件,点击 **Copy →**。
4. Compare 按大小匹配文件。要更严格地检查,请勾选 **Use hashes for comparison**。由于必须完整读取每个本地文件,耗时会更长。
5. 当没有缺失或不同的文件时,在左侧选择录像,点击左侧的垃圾桶图标。此删除是永久性的,请务必确认你在本地一侧。

现在游戏盘的空间应该已经回来了,而存储桶里仍保存着每个文件。[比较指南](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)解释了每个图标。

## 检查是否成功

1. 删除之前,阅读 **Comparison Completed** 摘要。你需要看到 **Left Only: 0 files** 和 **Different Files: 0 files**。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView 的 Comparison Completed 摘要,列出 Left Only 10 个文件、Right Only 0 个文件、Different Files 0 个文件和 Identical Files 27 个文件" class="img-large img-center" />

这个例子还不能删除:**Left Only: 10 files** 表示有十个文件在另一侧没有副本。

2. 在 **Job Manager** 中,点击作业旁的 **History** 图标。**Status** 应为 **Completed**。
3. 从存储桶下载一个录像到另一个文件夹,从中间播放一分钟。

<RvCta title="把播完的直播移出游戏盘" subtitle="RcloneView 把你的录像复制到 Backblaze B2、Wasabi 或 Cloudflare R2,并在你删除任何内容之前显示缺少了什么。" bullets={["复制作业绝不会删除存储桶中的文件", "Folder Compare 免费", "在设定时间上传 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

- **在你睡觉时上传。** Job Scheduling (PLUS — 包含在 14 天免费试用中)每天在你从不直播的时段运行作业。届时 RcloneView 必须处于运行状态。界面见[计划指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **在 Discord 上接收消息。** Remote Control (PLUS) 会以 Discord 私信的形式向你发送作业通知。请按照 [Discord 教程](https://rcloneview.com/support/tutorials/discord-remote-control)操作。

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| `can't copy - source file is being updated` | 录像仍在写入([rclone 文档](https://rclone.org/local/)) | 停止录制,再次运行作业 |
| B2 返回 401 | **account** 中填的是账号 ID,而不是 Application Key ID | 编辑远程。请参阅[修复 Backblaze B2 上传错误](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Wasabi 远程已连接,但存储桶打不开 | 端点属于另一个区域 | 输入存储桶所在区域的端点。请参阅[修复 Wasabi 同步错误](https://rcloneview.com/support/blog/fix-wasabi-sync-errors-rcloneview) |
| 上传时游戏或直播卡顿 | 作业正在占用内存和上传带宽 | 在直播结束后上传,或降低 **Number of file transfers** |
| 同一录像在存储桶中出现两次 | 上传后被改名或移动 | 删除存储桶中的旧副本,以后在上传前改名(第 2 步) |

## FAQ

**RcloneView 能直接从 Twitch 保存 VOD 吗?** 不能。它处理的是你磁盘上的文件。请在本地录制,或在过期前用 Twitch 的工具下载你自己的 VOD,然后归档该文件。

**可以把归档存放在两个地方吗?** 可以。**Configure Storage** 中的 **Add Destination** 能让一个作业同时发送到 B2 和 Wasabi。此功能免费。

## 哪些免费,哪些需要 PLUS

- B2、Wasabi 和 R2 远程:免费。
- 复制作业、多个目标、Upload concurrency、Dry Run 和 Job History:免费。
- Folder Compare,无论是否使用哈希:免费。
- Job Scheduling:PLUS。
- 用于 Discord 的 Remote Control:PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

按月处理积压的录像:复制、比较、删除。如果你也为 YouTube 剪辑,[这份每晚素材备份指南](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)会设置计划和邮件报告。

RcloneView Mobile 可在手机上打开同一个存储桶:免费版可浏览 68 个云并进行传输,PLUS 增加流式播放、同步、照片备份和释放空间。阅读 [RcloneView Mobile 能做什么](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud),或从 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) 获取。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Streamlabs:如何观看过去的 Twitch 直播](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) · [rclone:Backblaze B2](https://rclone.org/b2/) · [rclone:S3 存储提供商](https://rclone.org/s3/) · [rclone:本地文件系统](https://rclone.org/local/)

---

**相关指南:**

- [比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [创建同步作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [每晚备份 YouTube 频道的原始素材](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [在家实现 3-2-1 备份:一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [把素材交给你的视频剪辑师](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
