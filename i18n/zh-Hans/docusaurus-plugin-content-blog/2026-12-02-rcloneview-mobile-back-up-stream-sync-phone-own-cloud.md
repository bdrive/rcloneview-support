---
slug: rcloneview-mobile-back-up-stream-sync-phone-own-cloud
title: "RcloneView Mobile:用你自己的云备份、串流和同步手机"
authors:
  - kai
description: "RcloneView Mobile 可备份手机照片、串流媒体,并与 Google Drive、OneDrive、Amazon S3 或你的 NAS 同步文件夹 — 支持 68 种云,无需账号。"
keywords:
  - RcloneView Mobile
  - 将手机备份到自己的云
  - 手机照片备份到 Google Drive
  - 在手机上串流云端视频
  - 手机与 Amazon S3 同步
  - 手机备份到 Synology NAS
  - 适用于 Android 和 iPhone 的 rclone 应用
  - RcloneView Photo Backup
  - 将 rclone 远程导入手机
tags:
  - RcloneView
  - mobile
  - android
  - ios
  - backup
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView Mobile:用你自己的云备份、串流和同步手机

> 把手机里的照片、视频和文件夹放进你已经付费并自己掌控的存储中 — 无需命令,也无需新账号。

大多数手机备份应用都会把你推向它们自己的云。RcloneView Mobile 则恰恰相反:它无需中间服务器、无需登录,直接与 68 种云通信,包括 Google Drive、OneDrive、Amazon S3 以及你自己的 NAS。如果你从未设置过云备份,本指南将介绍这款应用能做什么,以及如何在几分钟内完成第一次备份。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

<!-- truncate -->

## 两种方式连接你的云

两种方式都免费。**Add manually** 会打开 "Add a cloud" 选择器,分为 Frequently used、Object Storage、File Servers、Cloud Drives 和 Wrappers。Google Drive 和 OneDrive 通过浏览器登录;Amazon S3 需要输入访问密钥;Synology NAS 可以从 File Servers 中添加,例如通过 SFTP 或 WebDAV。

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="iPhone 上的 RcloneView Mobile:带有 Frequently used 和 Object Storage 分组的 Add a cloud 选择界面" class="img-phone img-center" />

如果你已经在电脑上使用 RcloneView,**Import from Desktop** 会更快。在桌面端选择 **Send to Mobile**,用 "Start QR Scan" 扫描二维码并输入 6 位 PIN。二维码经过加密,60 秒后失效,且不经过任何服务器。凭据保存在 iOS Keychain 或 Android Keystore 中。

<img src="/support/images/en/captures/ios/qr-import-desktop-ios-dark-01.png" alt="iPhone 上的 RcloneView Mobile:带有 Start QR Scan 按钮的 Import from Desktop 步骤界面" class="img-phone img-center" />

在免费版中,你可以在每个已连接的云中浏览、上传、下载、重命名和删除文件。

## 自动备份照片和视频

**Media Backup**(PLUS)会将新的和已有的照片、视频上传到你选择的一个云文件夹。设置时会询问 "Where do we back up?",然后选择文件夹布局 — 默认为 "Year / Month folders"。文件保持原始格式(HEIC 不会被转换),应用绝不会删除云端文件。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="iPhone 上 RcloneView Mobile 的 Media Backup:选择照片和视频的备份位置" class="img-phone img-center" />

默认设置会保护你的流量:"Only on Wi-Fi" 处于开启状态,"Minimum battery" 为 30%。在 Android 上,备份作为前台服务运行;在 iPhone 上,由 iOS 决定应用何时可以在后台工作,因此大部分上传发生在应用打开时。项目在云端验证后,**Free up space**(PLUS,在 Android 上需要 Android 11+)只会从手机中移除匹配的副本。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="iPhone 上 RcloneView Mobile 的备份规则:Only on Wi-Fi 和最低电量 30%" class="img-phone img-center" />

## 无需下载即可串流

**Streaming**(PLUS)可直接从云端播放视频、音乐和照片 — 比如 OneDrive 上的度假视频或 S3 上的音乐文件夹 — 而无需将文件保存到手机。支持续播位置、字幕和后台音频。

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="iPhone 上的 RcloneView Mobile 直接从 NAS 播放视频,带字幕和音频控制" class="img-phone img-center" />

## 保持文件夹同步

**Sync tab**(PLUS)可在云与云之间,或手机与云之间运行文件夹任务。选择 **Backup**(目标永不删除)或 **Sync**(目标与源保持一致),并在首次运行前查看 "Preview changes"。计划可以使用 "Notify me",它会发送一条提醒,点按即可运行。"Run automatically" 会自动启动任务:在 Android 上按设定时间运行;在 iPhone 上由 iOS 决定何时运行,若一小时内无法运行,你会收到一条点按即可运行的通知。

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="iPhone 上的 RcloneView Mobile:为 Sync 任务选择 Manual only、Notify me 或 Run automatically" class="img-phone img-center" />

## 快速开始

1. 从 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 或 [App Store](https://apps.apple.com/app/id6773249753) **安装 RcloneView: Photo Backup**。
2. 手动添加你的云,或通过一个二维码从 RcloneView Desktop 导入所有远程 — 一个 PLUS 许可证即可同时用于两个应用。
3. 激活 PLUS:在 Android 上使用许可证密钥,或从桌面端二维码导入;在 iPhone 上也可以在应用内完成。
4. 打开 Media Backup,选择目标文件夹,开始你的第一次备份。

你手机里的回忆将保存在你选择的云中,并按你喜欢的方式整理好。

---

**相关指南:**

- [如何将 Google 相册备份到外部硬盘或 NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [如何使用 RcloneView 备份、迁移和管理 Rclone 配置](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [通过 GUI 在 Synology NAS 上使用 rclone:无需 SSH](https://rcloneview.com/support/blog/rcloneview-synology-rclone-gui)

<CloudSupportGrid />
