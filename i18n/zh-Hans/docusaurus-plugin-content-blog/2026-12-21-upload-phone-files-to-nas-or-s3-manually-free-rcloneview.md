---
slug: upload-phone-files-to-nas-or-s3-manually-free-rcloneview
title: "将手机上的照片和文件上传到 NAS 或 S3 存储桶(免费)— 使用 RcloneView Mobile 分步操作"
authors:
  - steve
description: "使用 RcloneView Mobile 免费将手机上的照片和文件上传到 NAS 或 S3 存储桶:添加存储、选择文件,并在 Transfers 中跟踪。"
keywords:
  - 将手机上的照片和文件上传到 NAS 或 S3 存储桶(免费)
  - 从手机上传照片到 NAS
  - 从 iPhone 上传文件到 S3 存储桶
  - 上传到 S3 存储桶的 Android 应用
  - 通过 WebDAV 将手机照片上传到 Synology NAS
  - 从手机上传照片到 Wasabi
  - 免费 S3 上传应用 iPhone Android
  - RcloneView Mobile 上传
  - 手机到 NAS 文件传输应用
tags:
  - RcloneView
  - mobile
  - nas
  - s3
  - photography
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 将手机上的照片和文件上传到 NAS 或 S3 存储桶(免费)— 使用 RcloneView Mobile 分步操作

:::tip[快速回答]

- 把你的 NAS(WebDAV、SFTP 或 SMB)或 S3 存储桶(Amazon S3、Wasabi 及其他 S3 兼容存储)添加到 RcloneView Mobile,打开目标文件夹,点击上传并选择 **Photos & videos**、**Take photo** 或 **Files**。
- 共五步。准备好 NAS 地址、用户名和密码,或存储桶的访问密钥、私有密钥和端点。无需账户,中间没有服务器。
- 手动上传以及带 **Retry** 的 **Transfers** 选项卡是 Free。整个相机胶卷的自动备份是 Media Backup(PLUS)。

:::

你在外景拍摄,在手机上挑出精选:几张照片、几段视频,也许还有从相机导入"文件"应用的 RAW 文件。你希望这些原始文件存放在家里的 NAS 和异地的 S3 存储桶中,两份副本都由你掌控,而且不想只为了搬运它们去订阅一个应用。

<!-- truncate -->

## 开始之前

- iOS 15.0 或更高版本的 iPhone,或 Android 7.0 或更高版本的 Android 手机。
- **NAS:** 手机能访问的文件服务,以及对共享文件夹有写入权限的用户。在 Synology 上,可以是 [WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) 套件、SFTP 或 SMB。
- **存储桶:** 能写入该存储桶的访问密钥 ID 和私有访问密钥,以及存储桶的区域和端点。
- 首次设置约五分钟。之后每次上传只需点三下。

## 设置

### 第 1 步 — 安装 RcloneView Mobile

1. 从 Google Play 或 App Store 安装 **RcloneView: Photo Backup**。
2. 打开它。无需注册:引导界面提供 **Import**、**Add manually** 和 **Maybe later**。

现在你应该看到引导界面 "Your desktop, in your hand."。

已经在 RcloneView Desktop 中添加了 NAS 和存储桶?点击 **Import**,然后在电脑上的 **Remote** 选项卡中点击 **Send to Mobile**,扫描二维码并输入 6 位 PIN。二维码 60 秒后过期。两个远程会一次性导入,你可以直接跳到第 4 步。

### 第 2 步 — 添加 NAS

1. 点击 **Add manually**。**Add a cloud** 选择器涵盖应用支持的 68 种云,并以 "Frequently used"、"Object Storage"、"File Servers"、"Cloud Drives" 和 "Wrappers" 分组打开。
2. 在 "File Servers" 下,点击你的 NAS 提供的协议。这里使用 WebDAV。
3. 填写表单:
   - **Remote name:** `My NAS`
   - **Url:** 带 `https://` 和 WebDAV Server 套件中设置的端口的 NAS 地址,格式为 `https://nas.example.com:port`
   - **User** 和 **Pass:** 可以写入共享文件夹的 NAS 用户
4. 点击 **Save and verify**。

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile 的 Add WebDAV 表单:Remote name 为 My NAS,Url 为 https://nas.example.com/webdav,User 为 demo,Pass 为空,以及 Advanced settings 和 Save and verify 按钮" class="img-phone img-center" />

现在你应该在 **Home** 选项卡的 "My clouds" 下看到 `My NAS`。密码保存在 iOS Keychain 或 Android Keystore 中;应用不会在手机上保存 rclone.conf 文件。

对于 SFTP,表单会要求填写 rclone 的 `host`、`user` 和 `pass`;对于 SMB,共享名是路径的第一个文件夹([rclone SFTP](https://rclone.org/sftp/)、[rclone SMB](https://rclone.org/smb/))。

### 第 3 步 — 添加 S3 存储桶

1. 再次打开 **Add a cloud** 选择器,在搜索框中输入 `S3`,或在 "Object Storage" 下查找。
2. 点击你的提供商的卡片,例如 Amazon S3 或 Wasabi。
3. 填写表单中显示的字段。它们是 rclone 的 S3 选项([rclone S3](https://rclone.org/s3/)):`access_key_id`、`secret_access_key`、`region`,对于 Wasabi 还有存储桶所在区域的 `endpoint`。截至 2026 年 12 月,Wasabi 的[服务 URL 列表](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)给出 US East 1 的地址为 `s3.wasabisys.com`。
4. 为它命名,例如 `Offsite Bucket`,然后保存。

现在你应该在 **Home** 选项卡上看到 `Offsite Bucket` 位于 `My NAS` 旁边。打开它:你的存储桶会显示为顶层文件夹。

### 第 4 步 — 打开目标文件夹

1. 在 **Home** 中点击 `My NAS`,浏览到本次拍摄的文件夹,例如 `Photos/2026 Summer`。
2. 如果还不存在,使用 **New folder**。

<img src="/support/images/en/captures/ios/file-browser-photos-list-ios-dark-01.png" alt="RcloneView Mobile 文件浏览器位于 Home NAS WebDAV、Photos、2026 Summer,列出 IMG_2041 到 IMG_2049 的 jpg 文件及其大小、日期和上传按钮" class="img-phone img-center" />

现在你应该看到文件夹内容及其大小和日期。截图使用了一个名为 Home NAS WebDAV 的演示远程。

### 第 5 步 — 上传文件

1. 点击上传按钮。弹出的面板显示目标文件夹和三种来源。
2. 选择来源:
   - **Photos & videos** — 从照片图库中挑选照片和视频。
   - **Take photo** — 现在拍摄,并直接上传到此文件夹。
   - **Files** — 从"文件"应用(iPhone)或文件选择器(Android)中挑选文档或 RAW 文件。

<img src="/support/images/en/captures/ios/upload-source-sheet-ios-dark-01.png" alt="目标为 Home NAS WebDAV、Documents 的 RcloneView Mobile 上传面板,包含 Photos and videos、Take photo 和 Files 选项" class="img-phone img-center" />

3. 选择文件并确认。

现在你应该在 **Transfers** 选项卡中看到上传项位于 "Preparing" 和 "In progress" 下,随后进入 "Recently completed"。如果文件夹中已有同名文件,**Add numbers and continue** 会保留两个文件。

### 制作第二份副本

对 `Offsite Bucket` 重复第 4 步和第 5 步。从手机再上传一次:文件浏览器中的 **Move** 和 **Copy** 只在同一个云内有效,因此无法把 NAS 文件夹复制到存储桶。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 检查是否成功

1. 打开 `My NAS` 和拍摄文件夹。每个文件都应列出大小和日期。
2. 打开 **Transfers** 选项卡。"Failed" 下应该没有任何内容。**Transfer history** 在你关闭应用后仍会保留记录。
3. 对于想与编辑分享的文件,点击它,选择 **Get info** 和 **Copy path**。

## iPhone 与 Android

| | iPhone | Android |
|---|---|---|
| 上传来源 | **Photos & videos**、**Take photo**、**Files** | 相同 |
| 应用中的 "My device" | 仅应用自己的文件夹:文件 > 我的 iPhone > RcloneView | 授予 "All files access" 后为整个共享存储 |
| **Download** 保存位置 | 文件应用 > RcloneView | Download/RcloneView |
| 获取 PLUS | 应用内购买 | 许可证密钥,或从 RcloneView Desktop 扫码导入 |

## 失败时

| 症状 | 原因 | 解决 |
|---|---|---|
| NAS 的 **Save and verify** 失败 | URL、端口、用户名或密码错误,或 WebDAV/SFTP/SMB 服务未开启 | 在电脑上用同一用户打开同一地址,修正表单后重新验证 |
| 离家时上传进入 "Failed" | NAS 地址只在家庭网络中可用 | 回到家庭 Wi-Fi 后点击 **Retry all** |
| 存储桶为空或打开时报错 | `region` 或 `endpoint` 错误,或密钥没有写入权限 | 从提供商的区域列表复制端点,并检查密钥权限 |
| 出现 "Re-authenticate" | 云登录已过期 | 点击它重新登录;远程设置会保留 |
| "Media backup is a PLUS feature" | 你在 Free 下打开了 **Media Backup**(PLUS)选项卡 | 从文件浏览器手动上传仍然是 Free;Media Backup(PLUS)需要 PLUS 许可证 |

## 更进一步

手动上传适合精选的拍摄内容。如果你希望每张新照片和视频都自动离开手机,那就是 **Media Backup**(PLUS):它会把相机胶卷中新的和已有的项目复制到你选定的一个文件夹,从不删除云端文件,并备份 RAW+JPG 配对中的两个文件。之后,**Sync** 选项卡中的 Sync 作业(PLUS)可以把该文件夹从 NAS 复制到存储桶,实现云到云复制。

## 哪些免费,哪些需要 PLUS

- 添加 NAS 或 S3 存储桶,以及从 RcloneView Desktop 扫码导入:Free。
- 在同一个云内浏览、上传、下载、**New folder**、重命名、移动和复制:Free。
- **Transfers** 选项卡、**Retry** 和 **Transfer history**:Free。
- Media Backup 和 Sync 作业:PLUS。

iPhone:通过应用内购买获取 PLUS。Android:使用许可证密钥,或从 RcloneView Desktop 扫码导入来激活。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

拍摄内容已经放在 NAS 和存储桶中后,阅读 [RcloneView Mobile:用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud),看看应用还能用这两个远程做什么。已经在用 RcloneView Desktop?用一个二维码就能把它的所有远程导入手机,一个 PLUS 许可证同时覆盖两个应用。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源:** [rclone S3](https://rclone.org/s3/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone SMB](https://rclone.org/smb/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) · [Wasabi 服务 URL](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**相关指南:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [AWS S3 与 S3 兼容存储](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [自动将 Android 照片备份到 Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [RcloneView Mobile:用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [家庭 3-2-1 备份:一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
