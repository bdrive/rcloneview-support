---
slug: archive-finished-video-projects-free-up-editing-drive-rcloneview
title: "剪辑硬盘满了？把已完成的视频项目归档到云端，并确认没有遗漏"
authors:
  - jay
description: "使用 RcloneView 把已完成的视频项目归档到 Backblaze B2 或 Google Drive，对比两侧，然后清理剪辑硬盘，不丢失任何片段。"
keywords:
  - 剪辑硬盘满了？把已完成的视频项目归档到云端，并确认没有遗漏
  - 视频项目归档到云端
  - 剪辑硬盘已满
  - 项目完成后原始素材怎么处理
  - 归档已完成的 Premiere Pro 项目
  - Backblaze B2 视频归档
  - Google Drive 原始素材归档
  - 删除素材前验证备份
  - 对比本地文件夹与云端
  - 释放剪辑 SSD 空间
tags:
  - RcloneView
  - video-production
  - archive
  - backblaze-b2
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 剪辑硬盘满了？把已完成的视频项目归档到云端，并确认没有遗漏

:::tip[快速解答]

- 把已完成的项目文件夹复制到 Backblaze B2 或 Google Drive，运行 Folder Compare，直到没有仅左侧存在或不同的文件，测试一个片段，最后再删除本地文件夹。
- 共六步，无需终端。请准备好项目文件夹，以及云端登录信息或 B2 密钥。
- Copy、Dry Run 和 Folder Compare 免费。按设定时间在夜间上传属于 Job Scheduling (PLUS)。

:::

视频已经发布，客户也已确认，可是 400 GB 的 4K 素材还留在下次剪辑要用的 SSD 上。您不想扔掉它，因为偏偏是删掉的那个片段，会有人在三月来要。您也不想等到那时才发现，文件夹有一半根本没有上传。

<!-- truncate -->

## 开始之前

- 剪辑电脑上装有 **RcloneView 1.7 或更高版本**（Windows、macOS 或带桌面环境的 Linux）。
- **一个已完成的项目。** 不应再有任何内容正在渲染或保存到该文件夹。
- **以下任一云端有足够空间**（第三方信息截至 2027 年 1 月）：

| | Backblaze B2 | Google Drive |
|---|---|---|
| 需要准备 | 一个存储桶、一个 Application Key ID 和一个 Application Key（[Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)） | 一个剩余空间充足的 Google 账号 |
| 需要了解 | 存储桶和密钥由您自己管理 | 每位用户 24 小时内可上传 750 GB，单个文件最大 5 TB（[Google](https://support.google.com/a/answer/172541)） |
| 适合场景 | 很少打开的长期归档 | 与客户或协作剪辑师共享的项目 |

因此，无论网速如何，3 TB 的积压素材都会用掉 Google Drive 四天的每日上传额度。

## 第 1 步 — 把整个项目放进一个文件夹

对比可以证明文件夹已经到达，却无法告诉您，配乐其实一直放在 **Downloads** 里。

1. 在剪辑软件中打开项目，查找存放在项目文件夹之外的媒体：音乐、徽标、旁白、素材库片段、LUT。把这些文件复制进来并重新链接。
2. 删除剪辑软件能重新生成的内容，例如代理文件、渲染预览和缓存文件。保留摄影机原始文件、项目文件和最终成片。
3. 关闭剪辑软件，给文件夹起一个日后能搜到的名字：

```text
E:\Projects\2026-11_lisbon-travel-vlog\
  01_footage\
  02_audio\
  03_graphics\
  04_project-files\
  05_final-export\
```

现在您应该有一个打开时不缺媒体的文件夹。上传前的清理会影响第 4 步：留在文件夹里的所有内容，云端也必须都有。

## 第 2 步 — 连接云端

1. 在 **Remote** 选项卡中点击 **New Remote**。
2. **Backblaze B2：** 选择 **Backblaze B2**，输入 **Remote name**，例如 `ProjectArchive`，把 Key ID 填入 **account**，把 Application Key 填入 **key**，然后点击 **Add Remote**。表单画面见 [Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)。
3. **Google Drive：** 选择 **Google Drive**，在浏览器打开后登录。如果表单提示 rclone 的共享 client ID，请在上传数 TB 数据之前[创建您自己的 client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

现在您应该能在 Explorer 窗格中打开该远程。

## 第 3 步 — 先预览，再复制项目

请使用 **Copy**，不要用 **Sync**，也不要用移动。Sync 会同步删除操作，所以日后清空本地文件夹再同步，归档也会被清空。

1. 在左侧窗格打开项目文件夹。在右侧窗格打开目标位置，例如 `ProjectArchive:my-videos/2026-11_lisbon-travel-vlog`。如果还不存在，请使用右键菜单中的 **New Folder**。
2. 在 **Home** 选项卡中点击 **Copy**。在 **Configure Storage** 中，确认 **Source** 是剪辑硬盘，**Destination** 是云端文件夹。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView 的 Sync 窗口停在 Configure Storage，显示 Source、Destination、Add Destination，以及同步可能删除目标文件夹现有数据的橙色警告" class="img-large img-center" />

*这是两个云端之间的 **Sync** 窗口。如果归档时看到这条橙色警告，请关闭窗口，改为点击 **Copy**。*

3. 点击 **Next** 进入 **Advanced Settings**，然后点击 **Dry run**。
4. 查看结果。传输大小应接近项目文件夹的大小，要删除的文件数应为 0。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView 中的 Dry run 结果，显示将传输的数据量、将删除 0 个文件和 0 个目录、文件数量、See details 链接以及 Cancel 和 Run 按钮" class="img-large img-center" />

5. 点击 **Run**。

现在您应该能在 **Transfer** 选项卡中看到这些片段。如果上传中断，再运行一次相同的复制即可：已完成的文件会被跳过。

## 第 4 步 — 对比两个文件夹

“Completed”只说明任务结束了。Folder Compare 则逐个文件地显示两侧内容。

1. 让本地项目文件夹保持在左侧、云端文件夹保持在右侧，在 **Home** 选项卡中点击 **Compare**。
2. 查看 **Comparison Completed** 摘要。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView 的 Comparison Completed 窗口，显示 Left Only 10 files、Right Only 0 files、Different Files 0 files、Identical Files 27 files" class="img-large img-center" />

**Left Only** 和 **Different Files** 都必须为 0。上面的示例没有通过：有十个文件只存在于左侧，别处都没有。

3. 要找出缺少的文件，请点击 **Display** 旁边的 **Show left-only files** 图标。选中它们，然后点击 **Copy →** 按钮。

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView 的 Compare 窗口，右侧没有对应文件的音乐和照片旁显示绿色箭头，顶部有 Use hashes for comparison 复选框" class="img-large img-center" />

4. 点击 **Reload**，再看一遍数字。

默认情况下，Folder Compare 检查的是名称和**大小**，而不是内容。对于无法重拍的素材，请同时勾选 **Use hashes for comparison**。这样电脑需要读取每个本地文件，可以在午休时让它运行。这里的两个云端都适用，因为 rclone 在 B2 上支持 SHA1，在 Google Drive 上支持 MD5（[rclone overview](https://rclone.org/overview/)）。

现在您应该看到 0 个仅左侧存在的文件和 0 个不同的文件。其他图标的说明见 [Compare 指南](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)。

## 第 5 步 — 取回一个片段

1. 在项目之外新建一个文件夹，例如 `E:\RestoreTest`，并在左侧窗格中打开。
2. 从云端窗格把一个较大的摄影机文件和项目文件拖进去。在不同远程之间拖动是复制，所以归档保持完整。
3. 播放该片段，然后确认项目文件可以打开。

现在，在真正需要之前，您已经知道该如何恢复了。

## 第 6 步 — 清理剪辑硬盘

只有当第 4 步的结果是 0 个仅左侧存在的文件和 0 个不同的文件时，才继续操作。

1. 在本地窗格中右键点击项目文件夹。再看一遍路径：它必须是剪辑硬盘，而不是云端。
2. 点击 **Delete** 并确认。

现在您应该看到路径栏中的可用空间增加了。如果改用文件资源管理器或 Finder 删除，请清空回收站或废纸篓才能收回空间。

<RvCta title="归档项目，并证明它已到达" subtitle="RcloneView 把已完成的项目复制到 Backblaze B2 或 Google Drive，并在您删除原件之前列出所有缺少的文件。" bullets={["Dry Run 先显示复制内容", "按大小或哈希对比的 Folder Compare，免费", "使用 Job Scheduling (PLUS) 在夜间上传"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 确认已成功

- 云端文件夹能在 RcloneView 中打开，并显示与第 1 步相同的子文件夹。
- 复制任务在 **Transfer** 选项卡中标记为 **Success**，且那里的 **Failed/Canceled** 筛选中没有它的任何条目。
- 剪辑硬盘的空间已经恢复，测试片段可以播放。

在电子表格或文本文件中加一行，记下项目名称、日期、客户和云端路径。两年后，查这份清单会比翻找文件夹更快。

## 更进一步

- **在夜间上传积压素材。** 在 Copy 窗口中使用 **Save to Jobs**，然后用 Job Scheduling (PLUS — 包含在 14 天免费试用中) 设定时间。对于要存入 Google Drive 的数 TB 归档，每天的运行会从上次因限额停下的地方继续。到时 RcloneView 必须正在运行；请参阅[计划任务指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **把代理文件留在硬盘上，但不参与对比。** Folder Compare with Filter (PLUS) 会按规则跳过文件夹。添加 `Proxies/` 后，它们就不再计为仅左侧存在。

## 出现问题时

| 现象 | 原因 | 解决方法 |
|---|---|---|
| 复制后 **Left Only** 不为 0 | 部分文件失败，或是之后才添加的 | 在 Compare 窗口中复制它们，然后点击 **Reload** |
| **Different Files** 不为 0 | 上传后又保存或导出了项目 | 关闭剪辑软件，重新运行复制，再次对比 |
| **Google Drive daily upload limit reached** | 一天内超过了约 750 GB | 第二天重新运行复制。[限额的工作方式](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |
| `can't copy - source file is being updated` | 渲染或导出仍在写入该文件（[rclone 文档](https://rclone.org/local/)） | 等它完成后，重新运行复制 |
| B2 返回 401 错误 | 输入了账号 ID，而不是 Application Key ID（[rclone 文档](https://rclone.org/b2/)） | 编辑该远程，把 Key ID 填入 **account** |

## FAQ

**可以直接从云端重新打开项目吗？** 请先计划把它复制回本地硬盘。通过互联网剪辑大体积素材取决于您的网络连接，本流程并不依赖这种方式。

**是不是应该直接删除旧素材？** 按谁可能会来要进行分类。客户作品和可复用的 B-roll 进归档。没有人会再打开的项目中的废镜头，可以在上传前删掉。

**一份云端副本够吗？** 删除本地文件夹后，它就是您唯一的副本。对于无法重做的作品，请在 **Configure Storage** 中点击 **Add Destination**，在同一次运行中再发送到第二个云端或外接硬盘。删除之前，请逐一对比每个目标位置。

## 哪些免费，哪些需要 PLUS

- Backblaze B2 和 Google Drive 远程：免费。
- Copy、多个目标位置和 Dry Run：免费。
- 按大小或哈希进行 Folder Compare：免费。
- Job Scheduling：PLUS。
- Folder Compare with Filter：PLUS。

PLUS 功能包含在 14 天免费试用中。请查看[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

今天先归档最大的已完成项目，再保护正在剪辑的项目：[每晚备份新素材](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)。

要在手机上查找已归档的片段，请使用 RcloneView Mobile：免费版可浏览 68 个云端并进行传输；PLUS 增加流媒体播放、同步、照片备份和释放空间。了解[这款应用的功能](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)，或从 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) 获取。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [Google：存储空间和上传限制](https://support.google.com/a/answer/172541) · [Backblaze：应用密钥](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [rclone：云存储系统概览](https://rclone.org/overview/) · [rclone：Backblaze B2](https://rclone.org/b2/)

---

**相关指南：**

- [对比文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [即时同步远程存储](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [每晚备份 YouTube 频道的原始素材](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [把原始素材发送到视频剪辑师的 Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [详解 Google Drive 每日 750 GB 上传限额](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
