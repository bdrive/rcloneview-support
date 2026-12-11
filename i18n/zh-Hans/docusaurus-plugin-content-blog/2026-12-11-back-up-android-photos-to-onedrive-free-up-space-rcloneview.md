---
slug: back-up-android-photos-to-onedrive-free-up-space-rcloneview
title: "把 Android 照片备份到 OneDrive，再安全释放手机空间 — 只删除已验证的副本"
authors:
  - casey
description: "用 RcloneView Mobile 把 Android 照片备份到 OneDrive，检查每一项后再安全释放手机空间：只有与 OneDrive 副本一致的照片才会被删除。"
keywords:
  - 把 Android 照片备份到 OneDrive，再安全释放手机空间
  - 备份 Android 照片到 OneDrive
  - Android 备份后释放手机空间
  - 安全删除手机上已备份的照片
  - Android 照片备份 OneDrive 应用
  - RcloneView Mobile Free up space
  - RcloneView Mobile Media Backup OneDrive
  - Android 11 释放照片空间
  - 手机存储已满 照片 OneDrive
tags:
  - RcloneView
  - mobile
  - android
  - onedrive
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 把 Android 照片备份到 OneDrive，再安全释放手机空间 — 只删除已验证的副本

:::tip[快速回答]

- RcloneView Mobile 的 **Media Backup**（PLUS）会把 Android 上的照片和视频复制到 OneDrive 文件夹。随后 **Free up space**（PLUS）只从手机上删除与 OneDrive 副本一致的项目，并在回收站中保留 30 天。
- 全部在手机上完成，共七步：激活 PLUS、添加 OneDrive、运行备份、运行完整性检查，然后进行空间检查并删除。Free up space 需要 Android 11 或更高版本。
- 添加和浏览 OneDrive 是免费的。Media Backup 和 Free up space 属于 PLUS；在 Android 上通过许可证密钥或从 RcloneView Desktop 扫码导入来激活。

:::

手机提示存储空间快满了，大部分是相机胶卷，而你已经通过 Microsoft 365 为 OneDrive 付费。你想先把照片放进 OneDrive，再从手机上删掉，不用搭建服务器，也不用担心删掉一张从没上传到云端的照片。

<!-- truncate -->

## 开始之前

- 一部 Android 手机。Media Backup（PLUS）可在 Android 7.0 或更高版本上运行；Free up space（PLUS）需要 Android 11 或更高版本。
- 一个有足够空间放下相机胶卷的 OneDrive 账户（个人或工作），以及它的登录信息。
- 两项功能都需要的 PLUS 许可证。应用没有内置试用。
- 首次运行所需的时间和电量：它会上传整个图库，所以请连上 Wi-Fi 并插上充电器后再开始。

RcloneView Mobile 直接与 OneDrive 通信，OneDrive 是它支持的 68 种云之一。手机和 Microsoft 之间没有任何中转，也不需要创建 RcloneView 账户。

## 设置

### 第 1 步 — 安装应用并激活 PLUS

1. 从 Google Play 安装 **RcloneView: Photo Backup**。
2. 打开 **Settings**，进入 License Management，点击 **Register license**。输入你的邮箱和 16 位密钥。

现在 **Settings** 中应显示"Lifetime License"或"Subscription · until \{date\}"，而不是"Using RcloneView for free"。如果 RcloneView Desktop 已经有 PLUS，第 2 步的扫码导入会一并带上许可证，你可以跳过这一步。

### 第 2 步 — 添加 OneDrive

任选一种方式：

1. **在手机上：** 点击 **Add manually**，在"Add a cloud"中搜索 `OneDrive`，然后在应用内打开的页面中登录 Microsoft。
2. **从 RcloneView Desktop：** 如果桌面端已经有 OneDrive 远程（[添加方法](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)），在桌面端的 **Remote** 选项卡中点击 **Send to Mobile**。在手机上点击 **Import from Desktop** → **Start QR Scan**，输入 6 位 PIN，然后点击 **Import**。二维码 60 秒后失效。

现在应在 **Home** 选项卡的"My clouds"下看到 OneDrive。打开一次，确认登录有效。

### 第 3 步 — 选择 OneDrive 文件夹

1. 打开 **Media Backup** 选项卡，完成介绍页，并允许访问照片和视频。
2. 在"Where do we back up?"下选择你的 OneDrive 远程。
3. 设置一个备份文件夹，例如 `Pictures/phone-backup`，让备份与其他设备放进 OneDrive 的内容分开。

现在应看到 OneDrive 已选中，预览中显示完整路径。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 界面：已选中演示远程 Home NAS WebDAV，列出其他演示远程，备份文件夹为 media-backup，并显示目标路径预览" class="img-phone img-center" />

截图是在 iPhone 上用演示远程拍摄的；你的列表中显示的是 OneDrive。一部手机只能备份到一个目标。

### 第 4 步 — 选择布局和规则，然后开始

1. 在"Folder layout"下保留 **Year / Month folders**（推荐）。
2. 在"Backup rules"下保持 **Only on Wi-Fi** 开启，**Minimum battery** 为 30%。保持 **Photos** 和 **Videos** 开启。
3. 点击 **Start backup**。

现在应先看到"Looking through your media"，然后是上传计数。文件以原始格式上传：HEIC 仍是 HEIC，RAW+JPG 成对的文件都会上传。

让应用在后台继续运行。Android 会以前台服务的方式保持它运行，但部分手机厂商的省电功能会停止它：应用提示时，把应用的电池使用设为 **Unrestricted**。

## 检查是否成功

在这项检查通过之前，不要释放任何空间。

1. 在 **Media Backup** 选项卡上，等到计数显示全部完成且错误为 0。
2. 在"Check backup integrity"下点击 **Run check now**。应用会将手机上的媒体与 OneDrive 副本进行比较，并重新上传缺失的内容。
3. 在 **Home** 选项卡上打开 OneDrive，浏览进入本月的文件夹。

现在应看到"All items verified (\{count\})"。"Missing files detected"表示检查发现了缺失并正在上传；完成后请再运行一次。

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup 已完成：DONE 48/48 items，Done 48、Pending 0、Errors 0，备份规则和 Check backup integrity 卡片" class="img-phone img-center" />

同时开启 **Monthly auto check**，比较就会自动定期重复。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 释放手机空间

### 第 5 步 — 运行空间检查

1. 在 **Media Backup** 选项卡上打开 **Delete backed-up photos from phone**。
2. 点击 **Start check**。

应用会再次将每张照片和每段视频与其 OneDrive 副本进行核对，依据云端的哈希值、文件大小和上传时记录的校验和。只有通过核对的项目才会被列为可删除。

### 第 6 步 — 查看将被删除的内容

1. 阅读摘要：可删除的项目数量以及它们占用的空间。
2. 查看被排除的项目及原因，例如"Edited — the original wasn't backed up"或"Saved with another original (such as RAW) that wasn't backed up"。这些项目会留在手机上。

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile 释放空间检查界面：48 items can be removed，约 136 MB，验证行 Verified by cloud hash 0 · by size 48，已选照片的按月网格和 Remove 48 (136 MB) 按钮" class="img-phone img-center" />

"Verified by cloud hash … · by size …"这一行说明每个项目是如何核对的。截图（在 iPhone 上拍摄）来自一台不提供哈希值的演示服务器，所以那里的 48 个项目都是按大小核对的。

### 第 7 步 — 删除并保留安全网

1. 点击 `Remove {count} ({size})`。

现在应看到手机的可用空间增加。删除的项目会进入 Android 系统回收站和应用自带的 **Trash**，30 天内可恢复。OneDrive 上的副本不会被改动。

## iPhone 与 Android

| | Android | iPhone |
|---|---|---|
| Free up space | Android 11 或更高版本 | 可用；开启 iCloud 照片时，删除也会同步到你的其他 Apple 设备 |
| 删除的项目去向 | 系统回收站和应用内 **Trash**，30 天 | "最近删除"，30 天 |
| 后台备份 | 前台服务；电池使用设为 **Unrestricted** | 由 iOS 决定应用何时运行；大部分上传在应用打开时进行 |
| 获取 PLUS | 许可证密钥，或从 RcloneView Desktop 扫码导入 | 应用内购买、许可证密钥或扫码导入 |

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| "Media backup is a PLUS feature" | 手机上没有 PLUS 许可证 | 使用 **Register license**，或从 RcloneView Desktop 扫码导入 |
| 工作 OneDrive 登录要求管理员批准 | 你的组织阻止了未经批准的应用；应用使用 rclone 的共享 client ID 登录 | 请管理员批准（参见 [连接 OneDrive for Business 时出现"Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) 中的 Path A） |
| 正常运行几周后项目开始失败 | OneDrive 登录已过期 | 在该云上使用"Re-authenticate"，然后 **Retry** |
| 息屏后上传停止 | 电池管理暂停了应用 | 把电池使用设为 **Unrestricted** |
| 可删除的项目比预期少 | 它们与云端副本不一致，或经过编辑 | 阅读排除原因；运行 **Run check now** 后再检查一次 |

## 常见问题

**从手机删除照片会把 OneDrive 上的也删掉吗？** 不会。Free up space 只处理手机，Media Backup 从不删除云端文件。

**我删了一张想留在手机上的照片，能找回吗？** 可以，30 天内可从系统回收站或应用内 **Trash** 恢复。之后，可以在应用的文件浏览器中从 OneDrive 下载。

**需要像自托管照片应用那样搭建服务器吗？** 不需要。应用直接连接 OneDrive；家用服务器是可选的，不是必需的。

## 哪些免费，哪些需要 PLUS

- 添加 OneDrive、从桌面端扫码导入、浏览和下载：免费。
- Media Backup 和 Check backup integrity：PLUS。
- Free up space：PLUS（Android 11+）。

iPhone：通过应用内购买获得 PLUS。Android：用许可证密钥或从 RcloneView Desktop 扫码导入来激活。请查看[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

相机胶卷安全存入 OneDrive 后，可以在 [RcloneView Mobile：用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) 中看看这个应用还能用这个云做什么。已经在用 RcloneView Desktop？扫一次二维码即可导入全部远程，一个 PLUS 许可证同时适用于两个应用。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**相关指南：**

- [自动登录（OneDrive、Box ...）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile：用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google 存储空间已满？把新的手机照片持续备份到另一个云 — OneDrive、Dropbox 或 pCloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [家庭 3-2-1 备份：在桌面端设置 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
