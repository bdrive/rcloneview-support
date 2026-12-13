---
slug: free-up-iphone-storage-delete-only-verified-photos-rcloneview
title: "释放 iPhone 存储空间又不丢照片：只删除已在云端验证的照片 — 使用 RcloneView Mobile"
authors:
  - steve
description: "释放 iPhone 存储空间又不丢照片：RcloneView Mobile 先备份到 OneDrive、Dropbox 或 S3，然后只删除与云端副本核对一致的照片。"
keywords:
  - 释放 iPhone 存储空间又不丢照片
  - 备份后安全删除 iPhone 照片
  - iPhone 存储已满 照片备份 OneDrive
  - 把 iPhone 照片备份到 Dropbox 再删除
  - 删除前验证 iPhone 照片备份
  - RcloneView Mobile Free up space iPhone
  - 不订阅 iCloud 备份 iPhone 照片
  - 用自己的云备份家庭照片
  - 最近删除 30 天 iPhone 备份
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 释放 iPhone 存储空间又不丢照片：只删除已在云端验证的照片 — 使用 RcloneView Mobile

:::tip[快速回答]

- 用 **Media Backup** (PLUS) 把相机胶卷备份到 OneDrive、Dropbox 或 S3 存储桶，然后运行 **Delete backed-up photos from phone** (PLUS)：它只移除与云端副本一致的项目，并把它们放入“最近删除”保留 30 天。
- 在 iPhone 上六个步骤，无需电脑。先检查 iCloud 照片是否开启：如果开启，在 iPhone 上删除也会在 iCloud 中删除。
- 两个功能都需要 PLUS：在应用内购买，或从 RcloneView Desktop 带过来。获取：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

iPhone 提示“储存空间几乎已满”，而其中几乎全是孩子们五年来的照片：生日、第一次迈步、用 4K 拍的学校演出。你想把这些照片放进一个已经在付费的云，例如家庭版 Microsoft 365 的 OneDrive 或工作用的 Dropbox，然后从手机上删掉，并且绝不能出现删掉的照片其实从未上传的情况。

<!-- truncate -->

## 开始之前

- 一部 iOS 15.0 或更高版本的 iPhone 和充电器。首次备份会上传整个图库。
- 一个有足够空间存放照片的云。RcloneView Mobile 可直接连接 68 个云；本指南以 OneDrive、Dropbox 或 Amazon S3 存储桶为例。Google Photos 不能作为此任务的目标，因为 Free up space (PLUS) 不支持 Google Photos 目标。
- 一个 PLUS 许可证。应用内没有试用。
- **你的 iCloud 照片设置。** 截至 2026 年 12 月，Apple 说明开启 iCloud 照片时，在一台设备上删除的照片会从登录同一 Apple 账户的所有设备上删除（[Apple 支持](https://support.apple.com/en-us/108922)）。如果另一个云现在是这些照片的归宿，这没有问题。如果想保留 iCloud 中的副本，在做出决定之前不要删除任何内容。

## 设置

### 第 1 步 — 在 iPhone 上获取 PLUS

1. 从 App Store 安装 **RcloneView: Photo Backup**。
2. 选择一种激活 PLUS 的方式：通过应用内购买 **Plus Yearly** 或 **Plus Lifetime**，或注册已有的许可证密钥，或通过从 RcloneView Desktop 的二维码导入一并带入许可证（第 2 步）。

现在你应在 **Settings** 的账户区域看到你的许可证，而不是 “Using RcloneView for free”。之前在另一部 iPhone 上买过 PLUS？使用 **Restore Purchases**。

### 第 2 步 — 连接家庭云

1. 在 **Home** 选项卡中用 **Add manually** 添加云：搜索 OneDrive 或 Dropbox，并在应用内打开的页面中登录。对于 S3 存储桶，填写访问密钥、私有密钥和区域。
2. 或者，如果云已经在电脑上的 RcloneView Desktop 中设置好，就在那里点击 **Send to Mobile**，然后在 iPhone 上点 **Import from Desktop** → **Start QR Scan** 并输入 6 位 PIN。二维码有效期为 60 秒。

现在你应在 “My clouds” 下看到这个云。点一下，确认文件夹能打开。

### 第 3 步 — 开始 Media Backup

1. 打开 **Media Backup** (PLUS) 选项卡并允许访问照片。如果选择有限访问，应用会提示 “Only the photos you selected will be backed up”；点 **Change selection** 可扩大范围。
2. 在 “Where do we back up?” 中选择云和文件夹，例如 `Family/iPhone-Mum`。
3. 保留默认的文件夹结构 **Year / Month folders**。
4. 在 “Backup rules” 中，**Only on Wi-Fi** 默认开启，**Minimum battery** 默认为 30%。包含照片和视频；截图默认不包含，除非你开启。
5. 点 **Start backup**。

现在你应先看到 “Looking through your media”，然后项目数不断增加。HEIC 照片按 HEIC 原样上传，不做转换。对于实况照片，只备份静态图像。

在 iPhone 上，应用何时能在后台运行由 iOS 决定，所以大部分上传是在应用打开时完成的。首次运行时，请连接充电器和 Wi-Fi，让应用整夜保持打开。

### 第 4 步 — 确认每个项目都已到达云端

1. 在 **Media Backup** 选项卡中向下滚动到备份设置。
2. 点完整性检查下的 **Run check now**。它会比较 iPhone 上的照片与云端副本，并上传缺失的内容。
3. 开启 **Monthly auto check**，让比较自动重复进行。

<img src="/support/images/en/captures/ios/backup-settings-ios-dark-02.png" alt="iPhone 上 RcloneView Mobile 的备份设置：Folder structure 设为 Year / Month、Monthly auto check 开关、Run check now、Delete backed-up photos from phone 和 Disable backup" class="img-phone img-center" />

现在你应看到 “All items verified (\{count\})”。如果显示 “Missing files detected”，等上传完成后再运行一次检查。

## 释放空间

### 第 5 步 — 删除前先运行检查

1. 在同一设置列表中点 **Delete backed-up photos from phone**。
2. 阅读开始界面：它会说明将检查多少个已备份项目、每个项目都会与云端副本比较，以及不会触碰云端。
3. 点 **Start check**。

<img src="/support/images/en/captures/ios/free-up-space-intro-ios-dark-01.png" alt="RcloneView Mobile 中 Delete backed-up photos from phone 的开始界面：48 个已备份项目将与云端副本核对，云端保持不变，移除的项目可在 30 天内恢复，并有 Start check 按钮" class="img-phone img-center" />

在后台，每个项目都会按云端的哈希、大小以及上传时记录的校验和重新与云端核对。只有完全一致的项目才会被列出。

### 第 6 步 — 检查后再移除

1. 查看摘要：项目数量及其占用的空间，按月份分组。
2. 查看被排除的项目及原因。“Original is only in iCloud” 表示 iPhone 上没有完整的原件，因此应用不会提供移除。“Edited — the original wasn't backed up” 会把你编辑过的照片保留在手机上。实况照片默认被排除；包含它们会丢失动态部分。
3. 点 `Remove {count} ({size})`。

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile 中的检查结果：列出 48 个可移除项目，约 136 MB，照片按月分组且全部选中，并有 Remove 48 (136 MB) 按钮" class="img-phone img-center" />

## 检查是否成功

1. 在 iOS 的设置应用中再次查看 iPhone 的可用空间。
2. 打开照片应用的 **最近删除** 相簿：移除的项目会在那里保留 30 天。
3. 在 RcloneView Mobile 中，在 **Home** 选项卡打开云并进入本月的文件夹。副本都在那里；Free up space 从不删除云端文件。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup")：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone 与 Android

| | iPhone | Android |
|---|---|---|
| Free up space | 可用 | Android 11 或更高版本 |
| 移除项目的去向 | 照片“最近删除”，30 天 | 系统回收站以及应用自带的 **Trash**，30 天 |
| 后台备份 | 在 iOS 允许时；主要在应用打开时 | 作为前台服务持续运行 |
| 获取 PLUS | 应用内购买、许可证密钥，或从 Desktop 二维码导入 | 许可证密钥，或从 RcloneView Desktop 二维码导入 |

## 失败时

| 现象 | 原因 | 解决办法 |
|---|---|---|
| “Media backup is a PLUS feature” | 这部 iPhone 没有 PLUS | 在应用内购买、使用 **Restore Purchases**，或从 Desktop 导入 |
| 一整夜备份几乎没有进展 | 应用被关闭；iOS 只会偶尔在后台运行它 | 连接充电器和 Wi-Fi 并保持应用打开 |
| “Backup hasn't progressed for a day” | 备份在等待 Wi-Fi 或电量，或者项目反复失败 | 检查备份规则并阅读失败原因，然后点 **Retry** |
| 很多照片显示为 “Original is only in iCloud” | 原件在 iCloud 中，而不在 iPhone 上 | 无需处理：这些不会被移除，因此不会丢失任何内容 |
| 列出的项目比预期少 | 有些还未与云端副本一致 | 先 **Run check now**，再次 **Start check** |

## 常见问题

**这会从我的云中删除照片吗？** 不会。备份只做复制，释放空间时也从不触碰云端副本。

**我伴侣的 iPhone 使用同一个 iCloud 账户，会怎样？** 开启 iCloud 照片时，移除的照片会从该 Apple 账户的所有设备上消失，所以请先商量好。

**能只选择某些相簿吗？** 没有按相簿选择。使用有限照片访问时，只会备份你选择的照片。

## 哪些免费，哪些需要 PLUS

- 添加 OneDrive、Dropbox 或 S3，从 Desktop 二维码导入，浏览和下载：免费
- 带完整性检查的 Media Backup：PLUS
- Delete backed-up photos from phone (Free up space)：PLUS

在 iPhone 上，PLUS 通过应用内购买获得；在 Android 上，用许可证密钥或从 RcloneView Desktop 二维码导入来激活。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

也要保护好云端副本：[家庭 3-2-1 备份](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)介绍了如何从电脑把第二份副本放到 NAS 上。如果你也在用 RcloneView Desktop，可以用一个二维码导入它的所有远程，一个 PLUS 许可证即可覆盖两个应用。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup")：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源：** [Apple 支持 — 开启 iCloud 照片时删除照片](https://support.apple.com/en-us/108922)

---

**相关指南：**

- [自动登录 (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile：用自己的云备份、流式播放和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google 存储已满？把新的手机照片持续备份到另一个云](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [家庭 3-2-1 备份：一台 NAS 加一个云，从桌面端设置](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
