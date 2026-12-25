---
slug: android-auto-sync-phone-folder-to-cloud-schedule-rcloneview
title: "按计划自动将 Android 文件夹同步到云端 — OneDrive、Google Drive 或你的 NAS"
authors:
  - steve
description: "按计划自动将 Android 文件夹同步到云端：在 RcloneView Mobile 中设置每天或每周运行的任务，目标可以是 OneDrive、Google Drive 或你的 NAS。"
keywords:
  - 按计划自动将 Android 文件夹同步到云端
  - Android 文件夹同步到云端
  - 自动同步 Android 文件夹到 OneDrive
  - 自动同步 Android 文件夹到 Google Drive
  - 同步手机文件夹到 Synology NAS
  - Android 文件夹定时同步
  - Android 文件夹每天自动备份
  - 在 Android 上使用 rclone 同步
  - Android 闹钟和提醒权限
  - RcloneView Mobile Sync 任务
tags:
  - RcloneView
  - android
  - mobile
  - cloud-sync
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 按计划自动将 Android 文件夹同步到云端 — OneDrive、Google Drive 或你的 NAS

:::tip[快速解答]

- 在 RcloneView Mobile 中创建一个 Sync 任务（PLUS），从 **My device** 上的文件夹到你的云端，并把 **When to run?** 设为 **Run automatically**（PLUS），按你选的时间每天或每周运行。
- 共六步。Android 需要允许三件事："All files access"、"Alarms & reminders"，以及不为"Restricted"的电池用量设置。
- 连接云端和手动上传文件是免费的。Sync 任务及其计划需要 PLUS。
- 获取应用：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)

:::

录音、扫描的收据或应用导出的文件，都堆在 Android 手机的一个文件夹里。相册备份会忽略它们，因为它们不是照片。你希望这个文件夹每晚都进入自己的云端，不用运行服务器，也不用每次记着去做。

<!-- truncate -->

## 开始之前

- 一部运行 Android 7.0 或更高版本的 Android 手机，以及 RcloneView Mobile 1.2.0 或更高版本。
- 一个 OneDrive 或 Google Drive 账户，或一台提供 SMB、SFTP 或 WebDAV 的 NAS。
- 一个 PLUS 许可证。它与 RcloneView Desktop 的许可证是同一个。
- 文件夹的名称，例如 `Recordings` 或 `Documents/Receipts`。
- 一个手机通常开机、在家并且正在充电的时间。本文示例使用 22:00。

相机胶卷请改用 Media Backup（PLUS）。它专为照片和视频设计，不需要文件夹任务：[把 Android 照片备份到 OneDrive](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)。

## 设置

### 第 1 步 — 安装应用并激活 PLUS

1. 从 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 安装 **RcloneView: Photo Backup**。这是 RcloneView Mobile 在商店中的名称。
2. 打开 **Settings**，进入 License Management，点击 **Register license**。输入你的邮箱和 16 位密钥。
3. 如果 RcloneView Desktop 已经有 PLUS，请改用 **Import QR from desktop**。许可证和云端连接会一起导入，你可以跳过第 2 步。

现在 **Settings** 中应显示你的许可证状态。

### 第 2 步 — 添加云端

1. 在 **Home** 标签页点击 **+**，打开 **Add a cloud**。
2. 选择文件夹要去的地方：
   - **OneDrive 或 Google Drive：** 点击卡片，为它命名，然后在应用内打开的页面上登录。
   - **NAS：** 在"File Servers"下点击 SMB、SFTP 或 WebDAV，输入地址、用户和密码。[WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav) 和 [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) 说明了每个字段的含义。

现在"My clouds"下应显示该云端。点击一次，确认其中的文件夹能加载。

### 第 3 步 — 允许应用访问你的文件夹

1. 在 **Home** 上点击 **My device**。
2. 当应用请求"All files access"时，继续前往 Android 设置页面，为 RcloneView 打开它。
3. 返回并找到你的文件夹。

现在应能看到手机的共享存储，包括 Documents 和 Download 等文件夹。没有这项权限，任务无法读取手机上的文件夹。

## 创建计划任务

### 第 4 步 — 选择源、目标和操作

1. 打开 **Sync** 标签页，点击 **+**。**New Sync job**（PLUS）界面随即打开。
2. **选择源：** 点击 **My device** 并打开文件夹，例如 `Recordings`。
3. **选择目标：** 点击你的云端，打开为此任务准备的文件夹，例如 `Phone/Recordings`。
4. **选择操作：** 选 **Backup**。

两种操作对删除的处理不同：

| | Backup | Sync |
|---|---|---|
| 手机上新增和更改的文件 | 复制到云端 | 复制到云端 |
| 你在手机上删除的文件 | 保留在云端 | **从云端删除** |
| 适用情况 | 你想以后清理手机并保留文件 | 云端文件夹必须与手机完全一致 |

自动任务运行时没人看着，所以 **Backup** 是更稳妥的选择。两者都是单向的，从源到目标。该应用没有双向同步。

### 第 5 步 — 设置计划

1. 在 **When to run?** 下点击 **Run automatically**（PLUS）。"Notify me"只是提醒，需要你点击才会运行。
2. 选择 **Daily** 或 **Weekly**，并设置时间。
3. 点击 **Continue**。

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile 的 New Sync job 第 4 步（共 5 步）When to run，选项有 Manual only、Notify me 和 Run automatically；已选中 Run automatically，设为 Daily 和 22:00" class="img-phone img-center" />

4. 在 **Conditions + name** 中输入任务名称，例如 `Recordings nightly`。
5. 保持 **Wi-Fi only** 打开，避免使用移动数据。如果手机在那个时间充电，可打开 **Only when charging**。
6. 查看 **Summary**：操作、源、目标和时间。点击 **Create job**。

<img src="/support/images/en/captures/ios/sync-new-job-conditions-ios-dark-01.png" alt="RcloneView Mobile 第 5 步（共 5 步）Conditions + name，显示任务名称、已打开的 Wi-Fi only、已关闭的 Only when charging，以及显示 Backup 和 Auto、Daily at 22:00 的摘要" class="img-phone img-center" />

现在 **Sync** 标签页上应显示该任务。截图是在 iPhone 上以演示服务器作为源和目标拍摄的；你的界面会显示 **My device** 和你的云端。

### 第 6 步 — 让 Android 准时启动任务

下面两项设置决定任务是自行启动，还是毫无动静。

1. **Alarms & reminders。** 为 RcloneView 允许此项。截至 2026 年 12 月，Android 文档给出的开关位置是 [Settings > Apps > Special app access > Alarms & reminders](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms)。它从 Android 12 开始引入，自 Android 14 起，大多数新安装的应用默认关闭此项。没有它，你会收到带 **Run** 的通知，而不是自动运行。
2. **电池用量。** 打开该应用的电池设置，确认没有设为 **Restricted**。截至 2026 年 12 月，[Android 文档](https://developer.android.com/topic/performance/background-optimization)称此设置会"完全阻止应用在后台运行"。

菜单名称因手机厂商而异。如果找不到某个页面，请在手机设置中搜索它的名称。

## 确认是否成功

不必等到 22:00 才知道结果。

1. 在 **Sync** 标签页打开任务，使用 **Preview changes**。ADD、UPDATE 和 DELETE 标签页会列出将要发生的更改。对于 **Backup**，DELETE 应为空。
2. 立即运行任务。你可以离开应用，任务会继续。
3. 在 **Home** 上打开目标文件夹，查看你的文件。
4. 第二天早上打开 **Run history**。夜间的运行应列在 Success 下，你也应收到一条结果通知。

<img src="/support/images/en/captures/ios/sync-jobs-list-ios-dark-01.png" alt="RcloneView Mobile 的 Sync 标签页，Next auto run 为 22:00，有两个任务：一个标为 Backup，Auto、Daily at 22:00；另一个标为 Sync，Manual" class="img-phone img-center" />

**Sync** 标签页顶部的"Next auto run"卡片会显示下一个启动的任务及其时间。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 根据限制做好安排

- **错过的运行不会补上。** 如果 22:00 时手机关机，任务会等到下一个计划时间。等不及的话，请手动运行。
- **每天六小时。** 截至 2026 年 12 月，[Android 15 及更高版本](https://developer.android.com/develop/background-work/services/fgs/timeout)允许这类后台传输在 24 小时内运行 6 小时。之后应用会显示"Stopped at the system's daily limit (6 hours)"。非常大的首次复制请手动进行，必要时分几个晚上完成。已经传到且未更改的文件下次会跳过。
- **整个文件夹都会传输。** 手机端没有过滤器，所以请把任务指向只包含所需文件的文件夹。

## 出现问题时

| 现象 | 原因 | 解决方法 |
|---|---|---|
| 出现带 **Run** 的通知，但什么都没运行 | 未允许"Alarms & reminders" | 打开它（第 6 步） |
| 到了设定时间毫无反应 | 电池用量为"Restricted"，或手机已关机 | 更改电池设置；手动运行一次任务 |
| 无法读取源文件夹 | "All files access"已关闭 | 打开它（第 3 步）并重新运行 |
| "Stopped at the system's daily limit (6 hours)" | 一天内的数据太多 | 第二天再运行，或把文件夹拆分成两个任务 |
| 不在家时 NAS 任务失败 | NAS 地址只在家庭网络中有效 | 选一个你在家的时间 |
| 云端上出现"Re-authenticate" | 登录已过期 | 点击它并重新登录 |

## 常见问题

**在 iPhone 上也一样吗？** 不一样。在 iPhone 上，由 iOS 决定自动任务何时运行，所以没有确切时间；如果一小时内无法运行，你会收到一条点击即可运行的通知。那里的"My device"只是应用自己的文件夹。

**一个任务能把文件夹发送到两个云端吗？** 请用同一个源创建两个任务，每个云端一个，并设置不同的时间。

**我的文件会经过你们的服务器吗？** 不会。无论你使用它支持的 68 种云中的哪一种，应用都直接与你的云端或 NAS 通信，也没有 RcloneView 账户。

## 哪些免费，哪些需要 PLUS

- 手动或通过 RcloneView Desktop 的 QR 添加云端：免费。
- 浏览 **My device** 和你的云端，以及手动上传：免费。
- 带 **Retry** 的 **Transfers** 标签页：免费。
- Sync 任务、**Preview changes** 和 **Run automatically**：PLUS。
- Media Backup：PLUS。

在 Android 上，通过许可证密钥或从 RcloneView Desktop 扫码导入来激活 PLUS。在 iPhone 上则是应用内购买。请查看[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

现在，一个文件夹每晚都会从手机传到云端。照片也可以这样做：[把 Android 照片自动备份到 Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)。如果你也使用 RcloneView Desktop，一个 QR 就能把它的所有远程导入手机，一个 PLUS 许可证可同时用于两个应用。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源：** [Android：默认拒绝设置精确闹钟](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) · [Android：后台优化](https://developer.android.com/topic/performance/background-optimization) · [Android：前台服务超时](https://developer.android.com/develop/background-work/services/fgs/timeout)

---

**相关指南：**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [用 RcloneView 轻松集成 Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [把 Android 照片自动备份到 Synology NAS（无需 Synology Photos）](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [把手机上的照片和文件上传到 NAS 或 S3 存储桶（免费）](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Copy、Sync 与 Move：哪个会删除文件？（云备份基础）](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
