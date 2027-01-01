---
slug: back-up-phone-videos-to-pcloud-or-dropbox-automatically-rcloneview
title: "仅在 Wi-Fi 下把手机视频自动备份到 pCloud 或 Dropbox — 使用 RcloneView Mobile"
authors:
  - alex
description: "仅在 Wi-Fi 下把手机视频自动备份到 pCloud 或 Dropbox。五步设置 RcloneView Mobile 的 Media Backup，并检查每个片段是否都已到达。"
keywords:
  - 仅在 Wi-Fi 下把手机视频自动备份到 pCloud 或 Dropbox
  - 把手机视频备份到 pCloud
  - 把手机视频备份到 Dropbox
  - 仅 Wi-Fi 自动备份视频
  - 自动把 iPhone 视频上传到 Dropbox
  - 把 Android 视频备份到 pCloud
  - 原画质备份手机视频
  - 自由职业者手机素材备份
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - pcloud
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 仅在 Wi-Fi 下把手机视频自动备份到 pCloud 或 Dropbox — 使用 RcloneView Mobile

:::tip[快速回答]

- 在 RcloneView Mobile 中打开 **Media Backup**（PLUS），选择 pCloud 或 Dropbox 作为目标，并保持 **Only on Wi-Fi** 开启。它默认就是开启的。
- 在手机上五步完成。请准备好 pCloud 或 Dropbox 的登录信息和 PLUS 许可证；不需要电脑。
- 添加云、浏览云和手动上传片段都是免费的。在 iPhone 上，后台上传何时运行由 iOS 决定，所以大多数上传发生在应用打开时。
- 获取应用：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

你用手机拍工作素材：幕后花絮、产品镜头、给客户频道的简短采访。文件很大，不适合用手机流量上传，于是它们一直留在手机里，直到你想起来要搬走。你希望每个片段都以原始画质进入你已经在用的 pCloud 或 Dropbox 账号，而且不用操心。

<!-- truncate -->

## 开始之前

- 一部运行 iOS 15 或更高版本、或 Android 7.0 或更高版本的 **手机**。
- 一个能放下你视频的 **pCloud 或 Dropbox 账号**。首次运行不仅包括新视频，也包括手机上已有的视频，所以请比较图库大小和云端的可用空间。
- **PLUS 许可证。** 自动上传的功能就是 Media Backup（PLUS）。
- **一个决定：pCloud 还是 Dropbox？** 应用只有一个备份目标，所以请选择你想存放归档的账号。也可以在另一个云中保留第二份副本，下文会介绍。

如果你选择 Dropbox，并且它的桌面应用会同步整个账号，新视频也可能出现在电脑硬盘上。可以用 Dropbox 的[选择性同步](https://help.dropbox.com/sync/selective-sync-overview)把备份文件夹排除在外（截至 2027 年 1 月）。

## 设置

### 第 1 步 — 安装应用并激活 PLUS

1. 从 Google Play 或 App Store 安装 **RcloneView: Photo Backup**。
2. iPhone：在应用内购买 PLUS。Android：在 **Settings** › License Management 中，用邮箱和许可证密钥进行 **Register license**，或使用 **Import QR from desktop**。

现在应该能在 **Settings** 中看到许可证状态。

### 第 2 步 — 添加 pCloud 或 Dropbox

1. 在首个屏幕上点按 **Add manually**，打开 **Add a cloud** 选择器。
2. 在搜索框中输入 `pCloud` 或 `Dropbox`，然后点按它。
3. 取一个容易辨认的名称，例如 `Client Dropbox`。
4. 在应用内打开的页面上登录并允许访问。

现在应该能在 **Home** 选项卡的“My clouds”下看到这个云。点按一次，确认文件夹能加载，而且账号没有弄错。

### 第 3 步 — 选择视频存放位置

1. 打开 **Media Backup** 选项卡。完成介绍页面，并允许访问你的照片和视频。
2. 在“Where do we back up?”下，点按你的 pCloud 或 Dropbox 条目。
3. 在 **Backup folder path** 中输入一个文件夹，例如 `phone-videos`，或点按 **Browse folders** 选择一个。
4. 查看字段下方的预览行，然后点按 **Continue**。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 屏幕，列出四个演示云并选中其中一个，另有 Backup folder path 字段、Browse folders 按钮、路径预览和 Continue 按钮" class="img-phone img-center" />

截图中列出的是演示云；你的屏幕会显示第 2 步中的名称。现在应该能看到“Folder layout”。

### 第 4 步 — 选择文件夹布局

1. 保留推荐设置 **Year / Month folders**；如果你每天为不同的客户拍摄，也可以选择 **Year / Month / Day folders**。
2. 点按 **Continue**。

现在应该能看到“Backup rules”。

### 第 5 步 — 设置仅 Wi-Fi 和视频，然后开始

1. 保持 **Only on Wi-Fi** 开启。这样只要手机在使用移动数据，上传就会等待。
2. 检查 **Minimum battery**。默认值为 30%，低于你设置的电量时备份会暂停。如果你整天拍摄又没有充电器，请调高它。
3. 在“Media types”下，保持 **Videos** 开启。如果这个云只存视频，请关闭 **Photos**。
4. 让 **Screenshots** 保持默认的关闭状态。
5. 点按 **Start backup**。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile 的 Backup rules 屏幕，Only on Wi-Fi 已开启，Minimum battery 为 30%，Photos 和 Videos 开启，Screenshots 关闭，以及 Start backup 按钮" class="img-phone img-center" />

现在应该能看到“Looking through your media”，这时应用正在读取你的图库，随后开始上传。

<img src="/support/images/en/captures/ios/media-backup-running-ios-dark-01.png" alt="备份进行中的 RcloneView Mobile Media backup 屏幕，显示进度条、Pause 和 Open destination 按钮、目标文件夹、Done、Pending 和 Errors 计数，以及打勾的 Only on Wi-Fi 规则" class="img-phone img-center" />

**Pending** 是仍在等待的数量。**Pause** 会停止上传，直到你恢复它，在视频通话需要带宽时很有用。首次运行最耗时：请在晚上用自己的 Wi-Fi 开始，让手机充电并保持应用打开。

## 检查是否成功

1. 当 **Pending** 和 **Errors** 都显示 0 时，点按 **Open destination**，或从 **Home** 选项卡打开这个云。
2. 进入当前年份和月份的文件夹。最新的片段应该在那里。
3. 回到 **Media Backup** 选项卡，运行 **Check backup integrity**（PLUS）。它会比较手机上的媒体和云端。

现在应该能看到“All items verified”和数量。如果看到的是“Missing files detected”，应用会重新上传缺失的项目。

**获取 RcloneView Mobile**（“RcloneView: Photo Backup”）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 在另一个云中保留第二份副本

客户的作品放在两个账号里更稳妥。Media Backup 只有一个目标，但 Sync 任务（PLUS）可以把备份文件夹再复制到另一个云：

1. 按第 2 步的方法添加第二个云。
2. 在 **Sync** 选项卡上，开始一个 **New Sync job**。选择 `phone-videos` 文件夹作为来源，另一个云中的文件夹作为目标。
3. 在“Choose the operation”下，选择 **Backup**，它绝不会删除目标中的任何内容。**Sync** 则会删除。
4. 设置运行时间，打开 **Wi-Fi only**，并为任务命名。
5. 用 **Preview changes** 查看将要复制的内容，然后确认。

现在应该能在 **Sync** 选项卡中看到这个任务，每次运行都列在“Run history”下。应用没有中间服务器，所以视频会经过你手机的网络连接。因此 **Wi-Fi only** 在这里同样重要。在 iPhone 上，运行期间请保持应用打开：在 iOS 26 或更高版本上，你在应用中启动的运行可以在离开应用后继续，但在更早的版本上，大约 30 秒后就会停止。

## iPhone 与 Android

| | iPhone | Android |
|---|---|---|
| 后台上传 | 时机由 iOS 决定；大多数上传发生在应用打开时 | 持续运行，除非被手机的电池管理器停止 |
| 需要设置 | 定期在 Wi-Fi 下打开应用，最好在充电时 | 把应用的电池用量设为 **Unrestricted** |
| 受限的照片访问 | 只备份你选择的视频；用 **Change selection** 添加更多 | — |
| 获取 PLUS | 应用内购买 | 许可证密钥，或从 RcloneView Desktop 扫码导入 |

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 在外面时什么都不上传 | **Only on Wi-Fi** 已开启，而手机正在使用移动数据 | 属于正常情况。手机连上 Wi-Fi 且满足其他规则后会继续 |
| 在 Wi-Fi 下也不上传 | 电量低于 **Minimum battery** | 给手机充电，或调低该值 |
| “Backup hasn't progressed for a day” | 在 iPhone 上，应用没有被打开；在 Android 上，电池管理器停止了它 | 在 Wi-Fi 下打开应用；在 Android 上还要设置 **Unrestricted** |
| 片段列在 **Errors** 下 | 连接中断，或云端拒绝了文件，例如因为空间已满 | 阅读显示的原因，解决后点按 **Retry** |
| 上传停止，云要求登录 | pCloud 或 Dropbox 的登录已过期 | 点按 **Re-authenticate** 并重新登录 |

## 常见问题

**视频会被压缩或转换吗？** 不会。文件以原始格式上传。

**如果我从手机上删除一个片段，它会从 pCloud 或 Dropbox 中消失吗？** 不会。备份只做复制，应用中也写明“We never delete cloud files”。

**可以只备份某一个相册里的片段吗？** 没有相册选择功能。对不想上传的片段，请使用 **Exclude from backup**。在 iPhone 上，你也可以只允许应用访问选定的项目。

**可以免费做到吗？** 手动可以。在 **Home** 选项卡上打开云，点按上传按钮并选择 **Photos & videos**。每次都由你来挑选片段。

## 哪些免费，哪些需要 PLUS

- 添加 pCloud 或 Dropbox、浏览和手动上传：免费
- Media Backup，包括 Wi-Fi 和电量规则：PLUS
- Check backup integrity：PLUS
- 两个云之间的 Sync 任务：PLUS
- Free up space：PLUS

iPhone：PLUS 通过应用内购买获得。Android：许可证密钥，或从 RcloneView Desktop 扫码导入。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

当手机存满时，**Free up space**（PLUS；Android 上需 Android 11+）只删除与云端副本一致的项目。[了解它在 iPhone 上如何工作](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)。如果你使用 RcloneView Desktop，一个二维码就能把它的所有远程导入手机，一个 PLUS 许可证可同时用于两个应用。应用支持 68 个云，所以你可以用同样的方法添加客户的存储。

**获取 RcloneView Mobile**（“RcloneView: Photo Backup”）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源：** [Dropbox 帮助：选择性同步](https://help.dropbox.com/sync/selective-sync-overview)

---

**相关指南：**

- [自动登录（OneDrive、Box ...）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [释放 iPhone 存储空间又不丢照片：只删除已在云端验证的照片](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [将手机上的照片和文件上传到 NAS 或 S3 存储桶（免费）](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile：用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
