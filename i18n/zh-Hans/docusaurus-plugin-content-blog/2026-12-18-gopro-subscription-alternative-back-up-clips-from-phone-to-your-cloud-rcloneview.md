---
slug: gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview
title: "GoPro 订阅替代方案：把手机里的视频片段备份到你自己的云 — Google Drive、OneDrive 或 Backblaze B2"
authors:
  - kai
description: "GoPro 订阅替代方案：RcloneView Mobile 把手机里的运动相机片段备份到 Google Drive、OneDrive 或 Backblaze B2，并进行校验。"
keywords:
  - GoPro 订阅替代方案 把手机里的视频片段备份到你自己的云
  - GoPro 订阅替代方案
  - 将手机中的 GoPro 片段备份到 Google Drive
  - 将运动相机视频备份到 OneDrive
  - 将手机视频备份到 Backblaze B2
  - 无需订阅备份运动相机素材
  - Android iPhone 自动备份视频到自己的云
  - RcloneView Mobile Media Backup 视频
  - 在云端校验手机视频备份
tags:
  - RcloneView
  - mobile
  - backup
  - google-drive
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# GoPro 订阅替代方案：把手机里的视频片段备份到你自己的云 — Google Drive、OneDrive 或 Backblaze B2

:::tip[快速回答]

- 先从相机的应用把片段保存到手机相册，然后让 RcloneView Mobile 的 **Media Backup**（PLUS）把每一张新照片和每一段新视频复制到 Google Drive、OneDrive 或 Backblaze B2 中的一个文件夹。
- 在手机上五步完成：激活 PLUS、添加云、选择文件夹、布局和规则。**Check backup integrity**（PLUS）确认每个片段都已到达。
- 添加云和浏览云是免费的。iPhone：应用内购买。Android：许可证密钥，或从 RcloneView Desktop 扫码导入。[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

你用运动相机拍摄，通过相机的应用把精彩片段传到手机上，而唯一的另一份副本放在你正考虑退订的订阅云里。你希望这些片段存放在你已经付费或自己掌控的存储中，并且能在 4K 文件传到一半就断线的酒店和营地 Wi-Fi 上完成上传。

<!-- truncate -->

## 开始之前

- **片段必须在手机相册中。** Media Backup（PLUS）读取 iPhone 的照片和 Android 的图库。请从 GoPro Quik 应用（或 DJI 的应用）把每个片段保存或导出到那里。RcloneView 不会连接相机或 GoPro 的云，也无法从中导入。
- **准备退订？** 退订前请查看 GoPro 的条款，了解存放在他们云中的素材会怎样。
- 运行 iOS 15 或更高版本，或 Android 7.0 或更高版本的**手机**。
- **云账户：** Google Drive、OneDrive，或带有 **Application Key ID** 和 **Application Key** 的 Backblaze B2 存储桶（[Backblaze：创建应用密钥](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)）。
- **PLUS 许可证。** Media Backup 需要它，且应用没有应用内试用。

## 设置

### 第 1 步 — 安装应用并激活 PLUS

1. 从 Google Play 或 App Store 安装 **RcloneView: Photo Backup**。
2. iPhone：在应用内购买 PLUS（“Plus Yearly”或“Plus Lifetime”）。Android：打开 **Settings** › License Management，使用 **Register license**（邮箱和 16 位密钥）或 **Import QR from desktop**。

现在 **Settings** 中应显示你的许可证，而不是“Using RcloneView for free”。

### 第 2 步 — 添加你的云

1. 在引导界面点按 **Add manually**，或从 **Home** 打开 **Add a cloud** 选择器。
2. **Google Drive 或 OneDrive：** 在搜索框中输入名称，选中它，然后在应用内浏览器中登录。
3. **Backblaze B2：** 搜索 `b2`，选中它，把 Key ID 填入 `account`，Application Key 填入 `key`（[rclone B2](https://rclone.org/b2/)）。
4. 为远程命名，例如 `ClipsB2`，然后保存。

现在应能在 **Home** 选项卡的“My clouds”下看到该云。该应用无需中间服务器即可直接连接 68 个云。已经在 RcloneView Desktop 中设置好了？改为点按 **Import**，扫描 **Send to Mobile** 二维码并输入 6 位 PIN；无需再次登录。

手机上的 Google Drive 通过 rclone 的共享 OAuth 客户端登录，因此我们无法保证该登录能稳定保持多久。如果想要一个无需操心的归档，B2 使用的是密钥。

### 第 3 步 — 选择目标文件夹

1. 打开 **Media Backup** 选项卡，完成介绍页面，并允许访问照片和视频。
2. 在“Where do we back up?”下选择你的云并输入文件夹，例如 `action-cam`。

现在应能看到已选中的云和文件夹。每部手机只有一个备份目标，所以请选择你想保留的云。

### 第 4 步 — 选择文件夹布局

1. 在“Folder layout”下保持 **Year / Month folders**。

现在摘要中应显示该布局。七月的旅行会存到 `2026/07`。

### 第 5 步 — 设置规则并开始

1. 在“Backup rules”下保持 **Only on Wi-Fi** 开启（默认），这样 4K 片段永远不会消耗移动数据。
2. 将 **Minimum battery** 保持在 30%。
3. 保持 **Videos** 开启。如果只想要片段，就关闭 **Photos**；截图默认关闭。
4. 点按 **Start backup**。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile 的 Backup rules 界面：Only on Wi-Fi 开启，Minimum battery 30%，Photos 和 Videos 开启，Screenshots 关闭，以及 Start backup 按钮" class="img-phone img-center" />

现在应用扫描相册时应显示“Looking through your media”，随后显示上传数量。新的和已有的片段都会以原始格式上传。

## 用旅途中的 Wi-Fi 上传大片段

- **上传失败：** Media Backup 会用通俗的语言说明每次失败的原因，并提供 **Retry**。连上更好的 Wi-Fi 后点按它。
- **暂停：** 你可以随时暂停备份，即使它正在等待 Wi-Fi 或充电。
- **停滞：** 如果一整天都没有进展，你会收到“Backup hasn't progressed for a day”。
- **Android：** 备份会在后台持续运行。如果手机厂商的电池管理器把它停掉，请将应用的电池使用设为 **Unrestricted**。
- **iPhone：** iOS 决定应用何时可以在后台工作，因此大部分上传都在应用打开时进行。旅途中，请在手机夜间充电时连上 Wi-Fi 并打开应用。

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile 的 Media backup 界面，显示 DONE 48 of 48 items、使用 Year / Month 文件夹和 Photos + Videos 的目标文件夹、Done 48、Pending 0、Errors 0、备份规则以及 Check backup integrity 卡片" class="img-phone img-center" />

截图使用的是演示用的 WebDAV 目标；你的界面会显示你的云和文件夹。**Done**、**Pending** 和 **Errors** 让你一眼看出是否还有片段在排队。

**获取 RcloneView Mobile**（“RcloneView: Photo Backup”）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 检查是否成功

1. 在 **Home** 选项卡上打开你的云，进入 `action-cam/2026/…`。你的片段应该在那里。
2. 在 **Media Backup** 选项卡上点按 **Check backup integrity**（PLUS），然后点按 **Run check now**。应用会比较手机上的媒体和云端。
3. 开启 **Monthly auto check**。

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="完整性检查后显示 All items verified (48) 消息的 RcloneView Mobile Media backup 界面" class="img-phone img-center" />

现在应能看到“All items verified (N)”。“Missing files detected”表示有些片段没有到达；检查会重新上传它们。

## iPhone 与 Android

| | Android | iPhone |
|---|---|---|
| 后台备份 | 持续运行；将电池使用设为 **Unrestricted** | 视时机而定；大部分上传在应用打开时进行 |
| 照片访问 | 读取带位置数据的原件 | 如果授予了有限访问，显示“Only the photos you selected will be backed up” |
| 获取 PLUS | 许可证密钥，或从 RcloneView Desktop 扫码导入 | 应用内购买、许可证密钥或扫码导入 |

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 某个片段一直没有出现在备份中 | 它仍只在相机的应用里，不在相册中 | 把它保存到手机的照片或图库，然后等待下一次扫描 |
| “Media backup is a PLUS feature” | 手机上没有 PLUS 许可证 | 激活 PLUS（第 1 步） |
| 上传等待了好几个小时 | **Only on Wi-Fi** 已开启而手机在使用移动数据，或电量低于 30% | 连接 Wi-Fi 并充电；在 iPhone 上保持应用打开 |
| Media Backup 中有失败项 | 上传途中 Wi-Fi 断开 | 在稳定的连接下点按 **Retry** |
| Google Drive 上传停止并出现登录提示 | 登录已过期 | 在该远程上点按 **Re-authenticate** |

## 常见问题

**如果我在手机上删除了片段，云端也会被删除吗？** 不会。Media Backup 只做复制：“We never delete cloud files”。

**之后可以把片段从手机上清掉吗？** 可以，使用 Media Backup 中的 **Free up space**（PLUS）。它只删除与云端副本一致的项目，这些项目会在手机回收站中保留 30 天。如果开启了 iCloud 照片，删除也会同步到 iCloud。在 Android 上需要 Android 11+。

## 哪些免费，哪些需要 PLUS

- 添加 Google Drive、OneDrive 或 B2，从桌面扫码导入，浏览和传输：免费
- Media Backup：PLUS
- Check backup integrity：PLUS
- Free up space：PLUS（Android 上需 Android 11+）

iPhone：通过应用内购买获得 PLUS。Android：许可证密钥，或从 RcloneView Desktop 扫码导入。请参阅 [价格](https://rcloneview.com/src/pricing.html)。

## 下一步

也在电脑上剪辑？RcloneView Desktop 用一个二维码就能把所有远程发送到手机，一个 PLUS 许可证可同时用于两个应用。参见 [RcloneView Mobile：备份、流式播放和同步你的手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**获取 RcloneView Mobile**（“RcloneView: Photo Backup”）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源：** [rclone B2](https://rclone.org/b2/) · [Backblaze：创建应用密钥](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**相关指南：**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [不丢照片也能释放 iPhone 存储空间：只删除云端已校验的内容](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [将 Android 照片备份到 OneDrive，然后安全释放手机空间](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)
- [无需先下载，直接把原始素材发送到视频剪辑师的 Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
