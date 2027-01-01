---
slug: upload-drone-footage-on-hotel-wifi-job-retries-rcloneview
title: "用酒店 Wi-Fi 上传无人机或 GoPro 素材？让任务自己重试"
authors:
  - robin
description: "用酒店 Wi-Fi 上传无人机或 GoPro 素材：RcloneView 的 Copy 任务会在断线后自己重试。设置重试次数、等待时间和第二个云。"
keywords:
  - 用酒店 Wi-Fi 上传无人机或 GoPro 素材
  - 把无人机素材上传到 Google Drive
  - 旅行途中把 GoPro 视频上传到云端
  - 酒店 Wi-Fi 上传总是失败
  - 自动重试失败的云上传
  - rclone retries-sleep GUI
  - 把 SD 卡备份到 SSD 和云端
  - 旅行视频备份工作流程
  - 把素材复制到 Google Drive 和 OneDrive
  - RcloneView 任务重试
tags:
  - RcloneView
  - feature
  - video-production
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 用酒店 Wi-Fi 上传无人机或 GoPro 素材？让任务自己重试

:::tip[快速回答]

- 用已保存的 Copy 任务上传，而不是拖动文件。在 RcloneView 1.7 或更高版本中，失败的任务会自己再次运行，跳过已复制的片段并发送其余部分。
- 5 个步骤，无需终端：把存储卡复制到 SSD、连接云、创建 Copy 任务、设置重试次数和间隔、运行。请准备好移动 SSD 和云账号登录信息。
- Copy 任务、重试、第二个云目标、Dry Run 和 Job History 都是免费的。要在固定时间开始上传，需要 Job Scheduling（PLUS）。

:::

飞了一天回来，手里是装满的存储卡、一台笔记本电脑，还有一个楼里人一多就断的网络。你开始上传，去睡觉，醒来却发现任务只跑了一个小时就失败了。而明天的拍摄还需要把这些卡清空。

<!-- truncate -->

## 新变化

从 1.7 版本开始，Windows、macOS 和 Linux 上的 RcloneView 会自己重新运行失败的 Sync 或 Copy 任务。这项设置叫 **Retry the entire operation if it fails this many times**，即使你从未改动它也会生效，默认值为 3。任务等待下一次尝试时，会显示 `Retrying in {n}s`。

旧版本中也有这个字段，但它不起任何作用，所以请先更新。重试不适用于双向同步。

每次尝试都会跳过已完整到达的片段。中途被切断的片段会从头重新发送，而不是从停下的位置继续。

## 开始之前

- 笔记本电脑上安装 **RcloneView 1.7 或更高版本**。
- 一块能装下当天素材的 **移动 SSD**，以及一个读卡器。
- 有足够可用空间的 **Google Drive 或 OneDrive 账号**。如果可以，请在出发前连接好。
- **接通电源，不要睡眠。** 睡眠中的笔记本电脑不会上传任何内容，所以请插上电源，并在夜间关闭自动睡眠。

在第 1 步检查完成之前，不要格式化任何存储卡。

## 第 1 步 — 把存储卡复制到 SSD 并检查

1. 插入存储卡并连接 SSD。在 RcloneView 的左侧窗格中，打开存储卡上的素材文件夹。
2. 在右侧窗格中打开 SSD，为当天创建一个文件夹，例如 `Footage/2027-01-01-coast`。
3. 在左侧选中片段，右键单击并选择 **Copy**，然后在右侧窗格中右键单击并选择 **Paste**。不要拖动：存储卡和 SSD 都属于本地磁盘，在同一存储内拖动会把文件从卡上移走。
4. 当 **Transfer** 选项卡显示复制已完成时，在 **Home** 选项卡上点击 **Compare**。选项 **Use hashes for comparison** 会检查内容而不是大小。
5. 打开 **Show left-only files** 和 **Show different files**。

现在列表中应该没有任何文件，这表示卡上的每个片段都已在 SSD 上。在 Mac 上，如果看不到 SSD，请浏览到 `/Volumes`（[指南](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)）。

## 第 2 步 — 连接 Google Drive 或 OneDrive

1. 在 **Remote** 选项卡上点击 **New Remote**，选择 **Google Drive** 或 **Microsoft OneDrive**。
2. 输入一个名称，例如 `TripDrive`，然后保存。
3. 在浏览器打开的页面中登录并允许访问。

现在应该能在资源管理器窗格中看到云端的文件夹。详细说明见[自动登录指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。

对于 Google Drive，如果远程没有自己的客户端 ID，RcloneView 会显示提示，因为 rclone 的共享 ID 可能很慢或返回 403 错误。请在出发前[创建你自己的 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

## 第 3 步 — 创建 Copy 任务

选择 **Copy**，而不是 **Sync**。Sync 会让目标与来源一致，因此当你为下一次旅行清空 SSD 后，Sync 会从云端删除同样的片段。Copy 只会添加和更新。

1. 在左侧打开 SSD 的 `Footage` 文件夹，在右侧打开这次旅行的云文件夹。这样同一个任务也会处理明天的素材。
2. 在 **Home** 选项卡上点击 **Copy**。
3. 在 **Configure Storage** 下，检查 **Source** 和 **Destination**。
4. 可选：点击 **Add Destination**，选择第二个云中的文件夹。这是免费的，但每个片段会向每个云各上传一次。如果网络较弱，先完成一个云，回家后再添加另一个。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 上 RcloneView 的 Sync 对话框，第 1 步 Configure Storage，显示 Source 和 Destination 行、文件夹按钮以及 Add Destination 按钮" class="img-large img-center" />

截图显示的是包含两个云文件夹的 Sync 对话框。在你的 Copy 任务中，**Source** 是 SSD 上的文件夹。

## 第 4 步 — 设置重试次数和等待时间

1. 点击 **Next** 打开 **Advanced Settings**，向下滚动到 **Error control**。
2. 如果当晚 Wi-Fi 很差，在 **Retry the entire operation if it fails this many times** 中输入 `10`。留空则使用 rclone 的默认值 3。
3. 在 **Custom Flags** 中，添加两次尝试之间的停顿：

```
--retries-sleep 2m
```

4. 在同一页面靠上的位置，把 **Number of file transfers** 降到 `1` 或 `2`。这样断线时正在传输的片段更少，需要从头开始的片段也更少。
5. 点击 **Save to Jobs** 并为任务命名，例如 `trip-upload`（只能使用字母、数字、`-` 和 `_`）。

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="macOS 上滚动到 Error control 的 RcloneView Advanced Settings，Retry the entire operation if it fails this many times 字段显示 rclone 的默认值 3，下方是 Custom Flags 输入框" class="img-large img-center" />

默认情况下，rclone 在两次尝试之间不留间隔（[rclone 文档](https://rclone.org/docs/#retries-int)，截至 2027 年 1 月），所以一次短暂的断网就可能一下子用完所有尝试。两分钟可以给网络恢复留出时间。

现在应该能在 **Job Manager** 中看到 `trip-upload`。其他字段的说明见[创建同步任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)。

## 第 5 步 — 预览、运行，然后放着不管

1. 在 **Job Manager** 中选择该任务并点击 **Dry run**。预览会列出将要复制的片段，这样选错文件夹现在就能发现，而不是等到早上。
2. 在预览中点击 **Run**。
3. 打开底部的 **Transfer** 选项卡，检查第一个片段是否在传输。

现在应该能看到进度、文件数和大小。一次尝试失败后，会显示 `Retrying in {n}s`。不要动它：旁边的 ✕ 会取消整个运行。

## 检查是否成功

1. 早上打开 **Job Manager**，点击任务旁边的 **History** 图标。**Status** 应为 **Completed**。
2. 打开这次运行的详细信息。**Changed Items** 会把每个片段列为 **Transferred** 或 **Failed**。
3. 如果状态是 **Errored**，再运行一次任务。已在云端的片段会被跳过。
4. 最后再检查一遍：并排打开 SSD 文件夹和云文件夹，点击 **Compare**。没有仅在左侧的文件，也没有不同的文件，就表示上传已完成。

当天的素材现在既在 SSD 上，也在云端，可以格式化存储卡了。

<RvCta title="让失败的上传自己重试" subtitle="Wi-Fi 断线后，RcloneView 会再次运行失败的 Copy 任务，并跳过已经到达的片段。" bullets={["任务重试在 1.7 或更高版本中有效", "一个 Copy 任务上传到两个云", "夜间上传可用 Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

- **在网络空闲时开始。** 使用 Job Scheduling（PLUS — 包含在 14 天免费试用中）：点击 **Edit Job**，进入 **Scheduling** 步骤，打开 **Enable schedule**，选择 **Simple** 和 **Every day**，再挑一个空闲的时间。到时 RcloneView 必须正在运行。参见[计划任务指南](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **在手机上收到结果。** Remote Control（PLUS）会把任务状态消息发送到 Telegram、Slack 或 Discord。参见 [Telegram 指南](https://rcloneview.com/support/tutorials/telegram-remote-control)。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 每次尝试都在几分钟内失败 | Wi-Fi 要求你在它的网页上重新登录 | 打开浏览器登录，然后再次运行任务 |
| 设置了重试，任务仍以 **Errored** 结束 | 断网时间超过了所有尝试和停顿的总和 | 增加重试次数或 `--retries-sleep`，然后再次运行 |
| 同一个大片段每次都从头开始 | 网络保持的时间从来不够传完这个文件 | 把 **Number of file transfers** 设为 `1`，或把这个片段留到网络更好时再传 |
| “Google Drive daily upload limit reached” | Google 允许每个用户在 24 小时内上传 750 GB（[Google](https://support.google.com/a/answer/172541)，截至 2027 年 1 月） | RcloneView 会停止任务。请在[限额刷新后](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)再次运行 |

## 常见问题

**片段到了 SSD 上，就可以格式化存储卡吗？** 可以，但在上传完成之前，SSD 就是你唯一的副本。如果有备用卡，第二天换用新卡，并保留已满的卡，直到任务显示 **Completed**。

## 哪些免费，哪些需要 PLUS

- Copy 任务、任务重试和自定义标志：免费
- 同一任务中的第二个目标（1:N）：免费
- Dry Run、Job History 和 Folder Compare：免费
- Job Scheduling：PLUS
- Remote Control（Telegram、Slack、Discord）：PLUS

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

素材进入云端后，你可以[把它发送到剪辑师的 Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)，无需再次下载。

对于已经传到手机上的片段，可以使用 RcloneView Mobile：免费即可在 68 个云中浏览和传输，PLUS 则增加流媒体播放、同步、照片备份和释放空间。了解[它能做什么](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)，或从 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) 获取。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone 文档：retries](https://rclone.org/docs/#retries-int) · [Google Workspace 管理员帮助：存储和上传限制](https://support.google.com/a/answer/172541)

---

**相关指南：**

- [创建同步任务](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [执行和管理任务](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [无需先下载，把原始素材发送到视频剪辑师的 Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [每晚把 YouTube 频道的原始素材备份到 Backblaze B2 或 Wasabi](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [GoPro 订阅替代方案：把手机里的视频片段备份到你自己的云](https://rcloneview.com/support/blog/gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview)

<CloudSupportGrid />
