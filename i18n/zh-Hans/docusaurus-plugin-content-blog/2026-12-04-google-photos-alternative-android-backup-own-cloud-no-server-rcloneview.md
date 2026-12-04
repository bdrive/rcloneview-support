---
slug: google-photos-alternative-android-backup-own-cloud-no-server-rcloneview
title: "无需服务器的 Google Photos 替代方案：把 Android 照片备份到你自己的云 — Backblaze B2、OneDrive 或你的 NAS"
authors:
  - alex
description: "无需服务器的 Google Photos 替代方案：RcloneView Mobile 自动把 Android 照片和视频备份到 Backblaze B2、OneDrive 或 Synology NAS。"
keywords:
  - 无需服务器的 Google Photos 替代方案
  - 把 Android 照片备份到自己的云
  - Android 照片备份到 Backblaze B2
  - Android 照片备份到 Synology NAS
  - Android 照片备份到 OneDrive
  - 无需 Docker 的自托管照片备份
  - Android 自动照片备份应用
  - RcloneView Mobile Media Backup
  - 检查照片备份完整性
  - RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - android
  - backup
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 无需服务器的 Google Photos 替代方案：把 Android 照片备份到你自己的云 — Backblaze B2、OneDrive 或你的 NAS

:::tip[快速答案]

- 安装 RcloneView Mobile，添加 Backblaze B2、OneDrive 或你的 NAS，然后开启 **Media Backup**（PLUS）：手机上的新照片和视频以及已有的照片和视频都会上传到你选择的文件夹。无需托管任何东西，无需 Docker，无需帐户。
- 在应用中共七步。准备好云的登录信息或密钥，首次运行请在 Wi-Fi 下进行。
- 添加云和浏览文件免费。Media Backup、Check backup integrity 和 Free up space 属于 PLUS（Android：许可证密钥，或从 RcloneView Desktop 扫码导入）。
- **获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

手机不断提醒 Google 存储空间已满，常见的出路是 Immich 这样的自托管图库，但它需要一台你自己安装并一直运行的服务器。你想要的更简单：把 Android 手机上的每张照片和每段视频自动复制到你已经掌控的存储中，无论是 Backblaze B2 存储桶、本来就在付费的 OneDrive 套餐，还是放在柜子里的 Synology NAS。

<!-- truncate -->

## 开始之前

- 一部 Android 7.0 或更高版本的 Android 手机。可选的最后一步 Free up space（PLUS）需要 Android 11+。
- 一个目标位置及其登录信息：
  - **Backblaze B2：** Application Key ID 和 Application Key（[获取方法](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)）。
  - **OneDrive：** 你的 Microsoft 帐户；登录在应用内的浏览器中完成。
  - **Synology NAS：** 开启 SFTP 或 WebDAV，并准备用户名和密码（[SFTP 设置](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)）。
- PLUS 许可证：Media Backup（PLUS）需要许可证，且 RcloneView Mobile 没有应用内试用。
- 首次运行会上传手机上已有的全部内容，请准备 Wi-Fi 并为手机充好电。

它不做什么：它备份的是存储在手机上的照片和视频。只存在于 Google Photos 中的照片不会被触及，第三方应用也无法通过 Google 的 API 取出它们：自 2025 年 3 月 31 日起，Google Photos Library API 只管理连接它的应用自己上传的媒体（截至 2026 年 12 月，[Google 的公告](https://developers.google.com/photos/support/updates)）。导出这些照片请使用 Google Takeout（[Takeout + RcloneView 指南](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)）。本指南不会连接 Google Photos 远程。

## 开始设置

### 第 1 步 — 安装应用并激活 PLUS

1. 从 Google Play 安装 **RcloneView: Photo Backup**。
2. 激活 PLUS。Android 上没有应用内购买：使用 **Register license**（电子邮件加 16 位密钥），或者如果 RcloneView Desktop 已有你的 PLUS 许可证，使用 **Import QR from desktop**。

现在你应该能在 **Settings** 中看到许可证状态。

### 第 2 步 — 添加你的云

1. 在引导界面选择 **Add manually**（如果你的远程已在 RcloneView Desktop 中，选择 **Import**）。
2. 在 "Add a cloud" 的搜索框中输入服务商，例如 "B2"、"OneDrive" 或 "SFTP"。
3. 填写表单：B2 需要密钥对；OneDrive 会打开登录页面；SFTP 或 WebDAV 需要 NAS 地址、用户名和密码。

现在你应该能在 **Home** 选项卡的 "My clouds" 下看到该云。打开一次并浏览某个文件夹，确认登录有效。凭据保存在 Android Keystore 中。

### 第 3 步 — 打开 Media Backup 并允许访问照片

1. 点按 **Media Backup** 选项卡。
2. 按照介绍操作，并在 Android 询问时允许访问照片和视频。

现在你应该看到设置从 "Where do we back up?" 开始。Media Backup 会读取保留位置信息的原始文件。

### 第 4 步 — 选择备份位置

1. 在 "Where do we back up?" 下，选择第 2 步中的云。
2. 设置备份文件夹，例如 `media-backup`，并查看路径预览。

现在你应该看到所选的云被高亮显示，下方显示完整的目标路径。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup：Where do we back up? 界面，已选中 Home NAS WebDAV，列出 SFTP Server、S3 Archive 和 Encrypted NAS，备份文件夹为 media-backup 并显示路径预览" class="img-phone img-center" />

一部手机只备份到一个目标位置。如果你想要第二份副本，就在这里备份到一个云，再从那里继续复制，例如使用应用 **Sync** 选项卡中的云到云 Sync 作业（PLUS）。

### 第 5 步 — 选择文件夹结构

1. 在 "Folder layout" 下，选择 **Year / Month folders**（默认）、**Year / Month / Day folders** 或 **Flat folder**。

现在你应该在摘要中看到所选结构。Year / Month 让 NAS 或 B2 存储桶在多年后依然便于浏览。

### 第 6 步 — 设置备份规则

1. 在 "Backup rules" 下，除非你有无限移动数据，否则保持 **Only on Wi-Fi** 开启（默认）。
2. 将 **Minimum battery** 保持在 30% 或调高。
3. 选择要包含的内容：**Photos** 和 **Videos** 默认开启；截图默认关闭。

现在你应该在最后一步前看到规则摘要。

### 第 7 步 — 开始备份

1. 点按 **Start backup**。
2. 等待 "Looking through your media" 扫描图库，随后开始上传。

现在你应该看到进度计数，最终显示完成项、0 个待处理和 0 个错误。

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup 已完成：DONE 48/48 items，Done 48、Pending 0、Errors 0，以及备份规则和 Check backup integrity 卡片" class="img-phone img-center" />

文件以原始格式上传。HEIC 仍是 HEIC，RAW+JPG 成对的文件都会保留。应用从不删除云端文件。

## 让它在 Android 上持续运行

Android 以前台服务运行 Media Backup，因此关闭应用后它仍会继续工作。但手机厂商的省电功能仍可能让它停止。打开应用的电池设置，把电池使用设为 **Unrestricted**，这也是应用自己建议的设置。如果上传停滞一天，应用会以 "Backup hasn't progressed for a day" 提醒你。

## 检查是否成功

1. 在 **Media Backup** 选项卡中，找到比较手机媒体与云端副本的 "Check backup integrity"（PLUS），点按 **Run check now**。
2. 等待结果。

现在你应该看到带有数量的 "All items verified"。如果结果是 "Missing files detected"，检查会替你重新上传缺失的项目。开启 **Monthly auto check** 后会自动运行。

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="执行 Check backup integrity 后的 RcloneView Mobile：底部提示条显示 All items verified (48)" class="img-phone img-center" />

你也可以在 **Home** 选项卡中打开该云，浏览 `Year/Month` 文件夹查看文件。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone 和 Android

| | Android | iPhone |
|---|---|---|
| 后台备份 | 前台服务；把电池使用设为 "Unrestricted" | iOS 决定应用何时可以运行，因此大部分上传发生在应用打开时 |
| Free up space | Android 11+ | 可用 |
| 获取 PLUS | 许可证密钥，或从桌面版扫码导入 | 应用内购买、许可证密钥或扫码导入 |

## 更进一步：释放手机空间

备份验证完成后，**Free up space** 只会从手机中移除与云端副本一致的项目（"Only items that match their cloud copy are removed"）。点按 **Start check**，查看列表，然后点按 `Remove {count} ({size})`。每个项目都会先与云端再次核对，在 Android 上被移除的照片会在系统回收站和应用的 **Trash** 中保留 30 天。云端副本永远不会被改动。当 Google Photos 是目标位置时不可用。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 屏幕关闭后备份停止 | 省电功能限制了应用 | 把电池使用设为 **Unrestricted** |
| "Backup hasn't progressed for a day" | 没有 Wi-Fi，或电量低于最低值 | 连接 Wi-Fi 并充电，或调整 **Backup rules** |
| 某个项目显示失败原因 | 登录已过期或无法访问目标位置 | 点按 **Retry**；如果登录已过期，重新验证该云 |
| "Media backup is a PLUS feature" | 这部手机上没有 PLUS 许可证 | **Register license**，或从 RcloneView Desktop 扫码导入 |
| "Missing files detected" | 部分上传没有到达云端 | 让完整性检查重新上传，然后再运行一次 |

## 常见问题

**需要服务器吗？** 不需要。Immich 需要服务器；RcloneView Mobile 支持 68 个云，无需中间服务器和帐户，直接与你的云或 NAS 通信。

**它会搬走 Google Photos 中已有的内容吗？** 不会。它备份手机上的新媒体和已有媒体。对于只存在于 Google Photos 中的照片，请使用 Google Takeout。

**能跳过某些照片吗？** 可以：为项目标记 **Exclude from backup**，它们会显示在 "Excluded" 筛选器下。

## 哪些免费，哪些需要 PLUS

- 添加云、从桌面版扫码导入、浏览和传输：免费。
- Media Backup：PLUS。
- Check backup integrity：PLUS（Media Backup 的一部分）。
- Free up space：PLUS（Android 上需要 Android 11+）。

iPhone：通过应用内购买获取 PLUS。Android：使用许可证密钥，或从 RcloneView Desktop 扫码导入来激活。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

已经在电脑上使用 RcloneView？无需在手机上输入密钥，只要一个二维码（**Send to Mobile**）就能从 RcloneView Desktop 导入所有远程，而且一个 PLUS 许可证可同时用于两个应用。想了解包括流媒体和同步在内的概览，请阅读 [RcloneView Mobile：备份、串流和同步你的手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**相关指南：**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView Mobile：用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [如何把 Google Photos 备份到外置硬盘或 NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Synology → 云端，轻松搞定：用 RcloneView 进行异地备份与同步](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
