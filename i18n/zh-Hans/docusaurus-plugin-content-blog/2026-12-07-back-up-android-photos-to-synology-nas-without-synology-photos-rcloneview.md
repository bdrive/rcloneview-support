---
slug: back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview
title: "将 Android 照片自动备份到 Synology NAS（无需 Synology Photos）— 通过 SMB、SFTP 或 WebDAV"
authors:
  - casey
description: "使用 RcloneView Mobile 通过 SMB、SFTP 或 WebDAV 将 Android 照片自动备份到 Synology NAS — 无需 Synology Photos，只需一个共享文件夹和这款应用。"
keywords:
  - 将 Android 照片自动备份到 Synology NAS（无需 Synology Photos）
  - Android 照片备份到 Synology NAS
  - 不用 Synology Photos 备份 Android 照片
  - 通过 SMB 备份 Android 照片
  - 通过 SFTP 备份 Android 照片
  - 通过 WebDAV 备份 Android 照片
  - Synology NAS 照片备份 Android 应用
  - RcloneView Mobile Media Backup NAS
  - 手机自动备份到家用 NAS
tags:
  - RcloneView
  - mobile
  - android
  - synology
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 将 Android 照片自动备份到 Synology NAS（无需 Synology Photos）— 通过 SMB、SFTP 或 WebDAV

:::tip[快速解答]

- RcloneView Mobile 通过 SMB、SFTP 或 WebDAV 直接连接 Synology 上的共享文件夹，**Media Backup**（PLUS）会在后台把新旧照片和视频复制到那里。除了文件服务，NAS 上无需安装任何东西。
- 六个步骤：在 DSM 中准备用户和文件夹、激活 PLUS、添加 NAS，然后选择文件夹、布局和规则。请准备好 NAS 地址、用户名和密码。
- 添加和浏览 NAS 免费。Media Backup 属于 PLUS；在 Android 上可通过许可证密钥，或从 RcloneView Desktop 进行 QR 导入来激活。

:::

你的 Synology 上已经存放着家庭文档和旧笔记本的备份，你也想把手机相册放进去，而不必安装一套照片管理套件。你需要在手机连接家里 Wi-Fi 时，Android 手机上的每张新照片和每段新视频都自动复制到 NAS 文件夹中。

<!-- truncate -->

## 开始之前

- 一部 Android 7.0 或更高版本的 Android 手机。
- 家庭网络中的一台 Synology NAS，以及它的本地地址（例如 `192.168.1.20`）或主机名。
- 一个可以写入某个共享文件夹的 DSM 用户。使用专用用户和类似 `phone-backup` 的文件夹，可以让备份与其他数据分开。
- 在 DSM 中开启一种文件服务：SMB、SFTP 或 WebDAV（见下表）。
- PLUS 许可证：Media Backup（PLUS）需要它，且应用内没有试用。
- 首次运行会上传整个相册：请在 Wi-Fi 下、手机充电时开始。

备份会把普通文件写入共享文件夹。NAS 上不需要 Synology Photos 或其他套件。

## 选择手机连接 NAS 的方式

RcloneView Mobile 通过 rclone 的协议后端连接 NAS，这些后端属于其支持的 68 个云。请选择你的 NAS 已经提供的那一种。

| 协议 | 在 DSM 中开启 | 应用表单要求填写的内容 |
|---|---|---|
| SMB | SMB 服务（[Synology：Windows/macOS 文件服务](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_winmacnfs_winmac)）。如果你的电脑已经能打开 NAS 共享文件夹，说明它已开启 | `host`、`user`、`pass`；共享名称是路径中的第一个文件夹（[rclone SMB](https://rclone.org/smb/)） |
| SFTP | SFTP 服务（[Synology：SFTP](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_ftp_sftp)） | `host`、`user`、`pass`，如果改过端口还需 `port`（[rclone SFTP](https://rclone.org/sftp/)） |
| WebDAV | WebDAV Server 套件（[Synology：WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)） | **Url**、**User**、**Pass**（[rclone WebDAV](https://rclone.org/webdav/)） |

像 `192.168.1.20` 这样的本地地址只能在家庭网络内访问 NAS。在其他地方进行的上传会失败并等待 **Retry**，这正适合每晚回家的手机。

## 开始设置

### 第 1 步 — 在 NAS 上准备用户和文件夹

1. 在 DSM 中为备份创建共享文件夹，例如 `phone-backup`。
2. 授予你的 DSM 用户对它的读/写权限。
3. 开启你在上面选择的文件服务。

现在你应该可以在电脑上用该用户的密码打开 `phone-backup`。

### 第 2 步 — 安装应用并激活 PLUS

1. 从 Google Play 安装 **RcloneView: Photo Backup**。
2. 在 **Settings** 中打开 License Management，使用 **Register license**（你的邮箱和 16 位密钥）。如果你电脑上的 RcloneView Desktop 已经有 PLUS，**Import QR from desktop** 会把许可证连同远程一起带过来。

现在你应该在 **Settings** 中看到你的许可证，而不是 "Using RcloneView for free"。

### 第 3 步 — 添加 NAS

1. 在引导界面点按 **Add manually**，或稍后打开 **Add a cloud** 选择器。
2. 在 "File Servers" 下查找，或在搜索框中输入 `WebDAV`、`SFTP` 或 `SMB`。
3. 为远程命名，例如 `My NAS`，并按表格填写字段。对于 WebDAV，**Url** 是 NAS 地址加上 WebDAV Server 端口和 `https://`。
4. 点按 **Save and verify**。

现在你应该在 **Home** 标签页的 "My clouds" 下看到 `My NAS`。打开它并浏览到 `phone-backup`，确认该用户能看到这个文件夹。

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile 的 Add WebDAV 表单，远程名称为 My NAS，Url 为 https://nas.example.com/webdav，用户为 demo，Pass 栏为空，并有 Advanced settings 和 Save and verify 按钮" class="img-phone img-center" />

截图中的地址仅为示例。密码保存在 Android Keystore 中。

RcloneView Desktop 里已经有这台 NAS？改选 **Import**，扫描 **Send to Mobile** 的二维码并输入 6 位 PIN。这样就不用手动输入地址和密码。

### 第 4 步 — 将 Media Backup 指向 NAS 文件夹

1. 点按 **Media Backup** 标签页，浏览介绍页面并允许访问照片和视频。
2. 在 "Where do we back up?" 下选择 `My NAS`。
3. 在共享文件夹中设置备份文件夹，例如 `phone-backup/media-backup`（使用 SMB 时，共享名称排在最前）。

现在你应该看到 NAS 已选中，预览中显示完整的目标路径。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 界面，已选中 Home NAS WebDAV 远程，同时列出 SFTP Server、S3 Archive 和 Encrypted NAS，备份文件夹为 media-backup，并显示路径预览" class="img-phone img-center" />

截图使用的是名为 Home NAS WebDAV 的演示远程；你的列表中显示的是 `My NAS`。一部手机只有一个备份目标。在这里选择 NAS，需要第二份副本时再从 NAS 往外复制（见进一步操作）。

### 第 5 步 — 选择文件夹布局

1. 在 "Folder layout" 下保持 **Year / Month folders**。

现在你应该在摘要中看到该布局；NAS 上会生成 `2026/12` 这样的文件夹。

### 第 6 步 — 设置备份规则并开始

1. 在 "Backup rules" 下，保持 **Only on Wi-Fi** 开启，**Minimum battery** 为 30%。
2. 保持 **Photos** 和 **Videos** 开启；如需截图也可开启。
3. 点按 **Start backup**。

现在你应该看到应用扫描相册时显示 "Looking through your media"，随后显示上传数量。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile 的 Backup rules 界面，Only on Wi-Fi 开启，Minimum battery 为 30%，Photos 和 Videos 开启，Screenshots 关闭，并有 Start backup 按钮" class="img-phone img-center" />

文件以原始格式到达 NAS：HEIC 不会被转换，RAW+JPG 成对文件都会上传。

## 让它在后台持续运行

在 Android 上，离开应用后 Media Backup 会作为前台服务继续运行。手机厂商的电池管理仍可能将其停止，因此请按应用提示把应用的电池使用设置为 **Unrestricted**。如果一天没有进展，你会收到提醒 "Backup hasn't progressed for a day"。

## 检查是否成功

1. 在 **Home** 标签页打开 `My NAS`，进入 `Year / Month` 文件夹。最新的照片应该在那里。
2. 在 **Media Backup** 标签页的 "Check backup integrity" 下点按 **Run check now**。应用会比较手机上的媒体和 NAS 上的副本。
3. 开启 **Monthly auto check**，让比较自动重复进行。

现在你应该看到 `All items verified ({count})`。"Missing files detected" 表示有些项目没有到达；检查会重新上传它们。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone 与 Android

| | Android | iPhone |
|---|---|---|
| 后台备份 | 前台服务；将电池使用设置为 **Unrestricted** | 由 iOS 决定应用何时运行，因此大部分上传在应用打开时进行 |
| 照片访问 | 读取带位置信息的原始文件 | 如果授予了有限访问，则显示 "Only the photos you selected will be backed up" |
| 获取 PLUS | 许可证密钥，或从 RcloneView Desktop 进行 QR 导入 | 应用内购买、许可证密钥或 QR 导入 |

## 进一步操作

- **Free up space**（PLUS，位于 Media Backup 内）只有在每张照片与其 NAS 副本一致后才会从手机上删除。需要 Android 11+。点按 **Start check**，然后点按 `Remove {count} ({size})`；删除的项目会在系统回收站和应用的 **Trash** 中保留 30 天。
- **异地副本：** **Sync** 标签页中的 Sync 任务（PLUS）可以把 NAS 上的 `phone-backup` 复制到 Backblaze B2 等云。选择 **Backup** 作为操作，这样目标端不会有任何内容被删除。

## 出现故障时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| **Save and verify** 失败 | 地址、端口或密码错误，或文件服务已关闭 | 在 DSM 中检查服务，并用同一用户从电脑登录试试 |
| 外出时上传失败 | NAS 地址是家庭网络地址 | 回家后点按 **Retry**，或保持 **Only on Wi-Fi** 开启让它自动补上 |
| 屏幕关闭后上传停止 | 电池管理暂停了应用 | 将电池使用设置为 **Unrestricted** |
| "Media backup is a PLUS feature" | 手机上没有 PLUS 许可证 | 使用 **Register license**，或从 RcloneView Desktop 导入二维码 |
| 部分项目显示失败原因 | 用户没有该文件夹的写入权限 | 授予 DSM 用户对共享文件夹的读/写权限，然后点按 **Retry** |

## 常见问题

**在手机上删除照片后，NAS 上的也会消失吗？** 不会。Media Backup 只复制（"We never delete cloud files"）。

**Live Photos 会被保留吗？** 只备份静态图像。

## 免费功能与需要 PLUS 的功能

- 添加 NAS、从桌面进行 QR 导入以及浏览文件：免费。
- Media Backup 和 Check backup integrity：PLUS。
- Free up space：PLUS（Android 11+）。
- Sync 标签页中的 Sync 任务：PLUS。

iPhone：通过应用内购买获得 PLUS。Android：使用许可证密钥，或从 RcloneView Desktop 进行 QR 导入来激活。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

照片已经在 NAS 上了，再在家外保留一份副本：[家庭 3-2-1 备份：一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) 介绍如何在电脑上完成设置。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源：** [rclone SMB](https://rclone.org/smb/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone WebDAV](https://rclone.org/webdav/) · [Synology：WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**相关指南：**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [家庭 3-2-1 备份：一台 NAS 加一个云，在桌面端设置](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView Mobile：用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Synology → 云，轻松搞定：用 RcloneView 实现异地备份与同步](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
