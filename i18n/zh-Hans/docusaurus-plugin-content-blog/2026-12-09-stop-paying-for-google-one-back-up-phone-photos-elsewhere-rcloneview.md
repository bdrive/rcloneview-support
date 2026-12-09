---
slug: stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview
title: "Google 存储空间已满？让新拍的手机照片持续备份到另一个云 — OneDrive、Dropbox 或 pCloud"
authors:
  - steve
description: "Google 存储空间已满？用 RcloneView Mobile 的 Media Backup，把新拍的手机照片持续备份到 OneDrive、Dropbox 或 pCloud，支持 iPhone 和 Android，分步说明。"
keywords:
  - 'Google 存储空间已满时把新手机照片备份到另一个云'
  - Google 存储空间已满 手机照片
  - 用 OneDrive 代替 Google 相册备份手机照片
  - iPhone 照片自动备份到 Dropbox
  - Android 照片备份到 pCloud
  - 不用 Google One 备份家庭照片
  - 照片自动备份到其他云
  - RcloneView Mobile Media Backup
  - RcloneView Photo Backup 应用
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google 存储空间已满？让新拍的手机照片持续备份到另一个云 — OneDrive、Dropbox 或 pCloud

:::tip[快速回答]

- 把手机的照片备份指向一个还有空间的云：RcloneView Mobile 的 **Media Backup**（PLUS）会把手机上的照片和视频上传到 OneDrive、Dropbox 或 pCloud 的文件夹，并持续加入新拍的内容。
- 在 iPhone 或 Android 应用中完成六个步骤，然后关闭 Google 相册的备份，让新照片不再占用 Google 的配额。请准备好 OneDrive、Dropbox 或 pCloud 的登录信息。
- 添加云和浏览文件是免费的。Media Backup 需要 PLUS：iPhone 通过应用内购买；Android 通过许可证密钥，或从 RcloneView Desktop 导入二维码。
- **获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

"存储空间已满"的横幅不断出现，原因就是孩子们的照片。每个 Google 账号的免费存储空间由 Gmail、Google 云端硬盘和 Google 相册共享（[Google One 帮助](https://support.google.com/googleone/answer/9312312)，截至 2026 年 12 月），所以每多一段学校演出的视频，邮箱的空间也跟着减少。你已经在为 Microsoft 365 家庭版、Dropbox 或 pCloud 账号付费，更希望新照片存到那里。

<!-- truncate -->

## 会改变什么，不会改变什么

- **范围是手机上的照片和视频**：已有的，以及之后拍的每一张。
- **不会迁移你现有的 Google 相册图库。** 第三方应用无法通过 Google 的 API 读取它：自 2025 年 3 月 31 日起，Google Photos Library API 只能管理应用自己上传的媒体（[Google Photos APIs updates](https://developers.google.com/photos/support/updates)，截至 2026 年 12 月）。要获取 Google 相册中已有全部内容的副本，请使用 Google Takeout，参见[用 Google Takeout + RcloneView 备份 Google 相册](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)。

## 开始之前

- 一部 iOS 15 或更高版本、或 Android 7.0 或更高版本的手机。
- 一个有空间存放照片的 OneDrive、Dropbox 或 pCloud 账号及其密码。
- 一个 PLUS 许可证：Media Backup（PLUS）需要它，应用内没有试用。
- 首次运行时准备好 Wi-Fi 和充电器：它会上传手机上已有的所有内容。

## 设置

### 第 1 步 — 安装应用并获取 PLUS

1. 从 App Store 或 Google Play 安装 **RcloneView: Photo Backup**。
2. 获取 PLUS：
   - **iPhone：** 在应用内购买（"Plus Yearly" 或 "Plus Lifetime"）。购买后还会把许可证密钥发到你的邮箱，RcloneView Desktop 也能使用。
   - **Android：** 使用 **Register license**，填入邮箱和 16 位密钥，或从 RcloneView Desktop 导入二维码。

现在你应该在 **Settings** 中看到你的许可证，例如 "Lifetime License" 或 "Subscription · until \{date\}"，而不是 "Using RcloneView for free"。

### 第 2 步 — 添加 OneDrive、Dropbox 或 pCloud

1. 在第一个界面点按 **Add manually**（如果这个云已经在 RcloneView Desktop 中，则点 **Import**）。
2. 在 "Add a cloud" 的搜索框中输入 `OneDrive`、`Dropbox` 或 `pCloud` 并选择。
3. 在应用内打开的页面上登录并允许访问。

现在你应该在 **Home** 选项卡的 "My clouds" 下看到这个云。点进去打开一次文件夹，确认登录有效。

### 第 3 步 — 打开 Media Backup 并允许访问照片

1. 点按 **Media Backup** 选项卡，按照介绍操作。
2. 手机询问时，允许访问照片和视频。

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="RcloneView Mobile Media Backup 首屏：Keep your photos and videos safe，显示任意云、仅 Wi-Fi、从不删除云端文件三张卡片，以及 Start backup 按钮" class="img-phone img-center" />

在 iPhone 上如果只允许访问部分照片，应用会提示 "Only the photos you selected will be backed up"。若要保存家庭相册，请允许完全访问，或稍后点按 "Change selection"。

现在下一个界面应该询问 "Where do we back up?"。

### 第 4 步 — 选择云和文件夹

1. 在 "Where do we back up?" 下，点按第 2 步中添加的云。
2. 设置备份文件夹。如果父母两人备份到同一个 OneDrive 或 Dropbox，请为每部手机设置单独的文件夹，例如 `photos-mom` 和 `photos-dad`。
3. 在预览行中检查完整路径。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 界面：在 SFTP Server、S3 Archive 和 Encrypted NAS 中选中 Home NAS WebDAV，备份文件夹填写 media-backup，并显示路径预览" class="img-phone img-center" />

截图显示的是演示服务器；你的云会出现在同一个列表中。

每部手机只有一个备份目标。

### 第 5 步 — 选择文件夹结构

1. 在 "Folder layout" 下，保留默认的 **Year / Month folders**。

按年和月分文件夹，多年后也能轻松找到"2026 年圣诞节"。

### 第 6 步 — 设置规则并开始

1. 在 "Backup rules" 下保持 **Only on Wi-Fi** 开启，这样出国度假时不会耗费流量。
2. **Minimum battery** 保持 30%。
3. 保持 **Photos** 和 **Videos** 开启。截图默认关闭，只有需要时才打开。
4. 点按 **Start backup**。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile Backup rules 界面：Only on Wi-Fi 开启，Minimum battery 30%，Photos 和 Videos 开启，Screenshots 关闭，以及 Start backup 按钮" class="img-phone img-center" />

现在应用扫描时你应该看到 "Looking through your media"，随后显示上传数量。照片以原始格式上传：HEIC 仍是 HEIC，RAW+JPG 成对的文件两个都会上传。

### 第 7 步 — 不再让 Google 相册占满 Google 存储空间

只有在"检查是否成功"中的完整性检查显示所有项目都已验证之后再做这一步，以免出现空档。

1. 打开 Google 相册应用，点按你的头像。
2. 点按 **Photos settings** › **Backup**，关闭 **Backup**（[Google 相册帮助](https://support.google.com/photos/answer/6193313)，Android 步骤，截至 2026 年 12 月）。

现在你应该看到 Google 相册中的 **Backup** 开关已关闭；新照片只会进入你的另一个云。

## 检查是否成功

1. 在 **Media Backup** 选项卡的 "Check backup integrity" 下点按 **Run check now**。它会比较手机上的媒体和云端的副本。
2. 等待显示 "All items verified (\{count\})"。如果显示 "Missing files detected"，应用会重新上传缺失的内容；之后再检查一次。
3. 打开 **Monthly auto check**。
4. 在 **Home** 选项卡或电脑上打开这个云，查看某个 `Year/Month` 文件夹里的内容。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone 与 Android

| | iPhone | Android |
|---|---|---|
| 后台上传 | 应用何时能在后台运行由 iOS 决定，所以大部分上传发生在应用打开时。请时不时在 Wi-Fi 下打开应用 | 作为前台服务运行。请把应用的电池使用设为 "Unrestricted"，以免厂商的省电功能将其停止 |
| 实况照片 | 只备份静态图像 | — |
| 获取 PLUS | 应用内购买 | 许可证密钥，或从 RcloneView Desktop 导入二维码 |
| Free up space (PLUS) | 可用 | Android 11 或更高版本 |

## 更进一步：顺便清理手机

检查显示全部已验证后，**Free up space**（PLUS，位于 Media Backup 内）只会从手机中删除与云端副本一致的项目。点按 **Start check**，然后点按 `Remove {count} ({size})` 按钮。删除的项目在 iPhone 上会进入"最近删除"，在 Android 上会进入系统回收站和应用的 **Trash**，保留 30 天。OneDrive、Dropbox 或 pCloud 中的副本永远不会被动到。在开启了 iCloud 照片的 iPhone 上，删除照片也会从 iCloud 和你的其他 Apple 设备上删除。

## 出现问题时

| 现象 | 原因 | 解决 |
|---|---|---|
| "Media backup is a PLUS feature" | 这部手机没有 PLUS 许可证 | 在应用内购买 PLUS（iPhone），或使用 **Register license** / 从桌面导入二维码（Android） |
| "Backup hasn't progressed for a day" | 没有 Wi-Fi，或电量低于 **Minimum battery** | 连接 Wi-Fi 并充电，或调整 "Backup rules" |
| 关闭应用后上传停止（Android） | 省电功能限制了应用 | 把电池使用设为 "Unrestricted" |
| iPhone 上上传很慢 | iOS 只偶尔允许应用在后台运行 | 首次运行完成前，在 Wi-Fi 和充电状态下保持应用打开 |
| 某个项目失败并提示登录 | OneDrive、Dropbox 或 pCloud 的登录已过期 | 对该云使用 "Re-authenticate"，然后点按 **Retry** |

## 常见问题

**这样能释放我 Google 账号的空间吗？** 本身不能。关闭 Google 相册备份后，只是新照片不再增加占用。只有从 Google 相册中删除项目，空间才会回来，所以请先用 Takeout 备份一份。

**它支持 68 个云，还是只支持这三个？** RcloneView Mobile 支持 68 个云。OneDrive、Dropbox 和 pCloud 只是家庭常用的选择。

## 哪些免费，哪些需要 PLUS

- 添加 OneDrive、Dropbox 或 pCloud，浏览、上传和下载文件：免费。
- Media Backup（照片和视频自动备份）：PLUS。
- Check backup integrity：PLUS，属于 Media Backup 的一部分。
- Free up space：PLUS（在 Android 上需要 Android 11 或更高版本）。

iPhone：在应用内购买 PLUS。Android：用许可证密钥，或从 RcloneView Desktop 导入二维码激活。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

Google 相册里已经有好几年的照片？按照[用 Google Takeout + RcloneView 备份 Google 相册](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)，用 Google Takeout 导出一次，再复制到同一个云。如果你在电脑上使用 RcloneView，可以用一个二维码（**Send to Mobile**）导入所有远程，而不用在每部手机上重新登录，而且一个 PLUS 许可证可同时用于两个应用。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源：** [Google One 帮助：Google 存储空间的运作方式](https://support.google.com/googleone/answer/9312312) · [Google 相册帮助：备份照片和视频](https://support.google.com/photos/answer/6193313) · [Google Photos APIs：更新](https://developers.google.com/photos/support/updates)

---

**相关指南：**

- [RcloneView 许可证类型](https://rcloneview.com/support/howto/rcloneview-basic/free-license-vs-plus-license)
- [RcloneView Mobile：用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [如何把 Google 相册备份到外置硬盘或 NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [云存储已满？在多个云之间释放空间的 5 种方法](https://rcloneview.com/support/blog/cloud-storage-full-free-up-space-multiple-clouds-rcloneview)

<CloudSupportGrid />
