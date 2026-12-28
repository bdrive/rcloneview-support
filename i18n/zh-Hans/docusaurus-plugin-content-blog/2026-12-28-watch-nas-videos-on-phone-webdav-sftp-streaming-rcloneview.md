---
slug: watch-nas-videos-on-phone-webdav-sftp-streaming-rcloneview
title: "通过 WebDAV 或 SFTP 在手机上观看 NAS 中的视频 — 无需下载,无需媒体服务器"
authors:
  - alex
description: "用 RcloneView Mobile 通过 WebDAV 或 SFTP 在手机上观看 NAS 中的视频:添加 NAS,打开文件夹,无需下载即可串流 MKV 或 MP4。"
keywords:
  - '通过 WebDAV 或 SFTP 在手机上观看 NAS 中的视频'
  - '将 NAS 视频串流到 iPhone'
  - '将 NAS 视频串流到 Android'
  - '手机 WebDAV 视频播放器'
  - 'SFTP 视频播放器 iPhone Android'
  - '在手机上播放 Synology NAS 中的 MKV'
  - '不用 Plex 串流 NAS 视频'
  - 'Synology WebDAV 串流应用'
  - 'RcloneView Mobile 串流'
tags:
  - RcloneView
  - mobile
  - nas
  - webdav
  - sftp
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 通过 WebDAV 或 SFTP 在手机上观看 NAS 中的视频 — 无需下载,无需媒体服务器

:::tip[快速解答]

- 在 NAS 上开启 WebDAV 或 SFTP,将其添加到 RcloneView Mobile,打开文件夹并点击视频。**Streaming**(PLUS)会直接播放,不把文件保存到手机。
- 共四步。请准备好 NAS 的地址、端口、用户名和密码。除了 NAS 自带的 WebDAV 或 SFTP 服务,无需在 NAS 上安装其他东西。
- 添加和浏览 NAS 免费;不下载直接播放属于 PLUS。可从 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 或 [App Store](https://apps.apple.com/app/id6773249753) 获取应用。

:::

你的电影和家庭视频都在 NAS 上,由 Plex 或 Jellyfin 提供给电视播放。但有些文件从未进入媒体库:昨晚刚复制过去的片段、无人机素材、一个装着原始录像的文件夹。你想在手机上点一下就看,而不必扫描媒体库,也不必先复制 8 GB。

<!-- truncate -->

## 开始之前

- 运行 iOS 15.0 或更高版本的 iPhone,或运行 Android 7.0 或更高版本的 Android 手机。
- 用于 Streaming (PLUS) 的许可证。没有许可证时,应用会改为提供 **Download and open**。
- 一个能读取视频文件夹的 NAS 用户。只是观看的话,只读权限就够了。
- 大约十分钟,其中大部分花在 NAS 一侧。

这是一个文件播放器,不是 Plex 或 Jellyfin 客户端:它播放你点击的文件,不显示海报或观看列表。媒体服务器可以继续同时运行。

## WebDAV 或 SFTP:选一个

两者都可以,只需要其中一个。端口为 Synology 的默认值,截至 2026 年 12 月。

| | WebDAV | SFTP |
|---|---|---|
| 开启方式(Synology) | 安装并打开 WebDAV Server,然后 **Settings** > **HTTP/HTTPS** > **Enable HTTPS** ([Synology](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server)) | **Control Panel** > **File Services** > **FTP** > **Enable SFTP service** ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp)) |
| 默认端口 | 5006(HTTPS)、5005(HTTP) | 22 |
| 填写内容 | 带端口的完整地址 | 主机、端口、用户、密码 |
| 适用情况 | NAS 有带有效证书的主机名 | 你在家通过 IP 地址连接,或没有证书 |

如果 SMB 已经在运行,它是第三个选择:此时路径以共享名称开头([rclone SMB](https://rclone.org/smb/))。

## 设置

### 第 1 步 — 激活 PLUS

1. 打开 **Settings**,点击 **Account** 下方的方框。
2. 在 iPhone 上,通过应用内购买选择 Plus Yearly 或 Plus Lifetime。在 Android 上,输入许可证密钥,或从 RcloneView Desktop 进行 QR 导入。

现在你应该会在该方框中看到 **PLUS** 标记。

### 第 2 步 — 添加 NAS

1. 在 **Home** 中打开 **Add a cloud** 选择界面。其中列出应用支持的 68 个云;在搜索框中输入 `WebDAV` 或 `SFTP`。
2. 填写一个容易辨认的 **Remote name**,例如 `My NAS`。
3. 对于 WebDAV,在 **Url** 中填写 `https://`、NAS 名称和端口,例如 `https://nas.example.com:5006`,然后填写 **User** 和 **Pass**。
4. 对于 SFTP,在 rclone 的 `host` 字段中填写 NAS 地址,例如 `192.168.1.20`,然后填写 `user`、`port` 和 `pass`([rclone SFTP](https://rclone.org/sftp/))。
5. 点击 **Save and verify**。

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile 的 Add WebDAV 表单,Remote name 为 My NAS,Url 为示例地址,User 为 demo,Pass 字段仍为空,底部有 Save and verify 按钮" class="img-phone img-center" />

现在你应该会在 **Home** 的 "My clouds" 下看到 NAS。

如果 RcloneView Desktop 中已经有你的 NAS,就可以省去输入。在桌面版中点击 **Send to Mobile**,用手机扫描 QR 码,并在代码 60 秒后过期之前输入 6 位 PIN。

### 第 3 步 — 点击视频

1. 打开 NAS 并进入文件夹,例如 `Videos`。
2. 点击一个文件。支持 MP4、MOV、M4V、MKV、AVI、WebM、TS、M2TS、WMV、FLV 和 3GP。

现在你应该会看到画面,其下方显示文件所在的文件夹和大小。

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile 正在播放名为 Home NAS WebDAV 的远程中 Videos 文件夹里的无人机视频 Autumn bog from above.mkv,带有进度条、速度 1.0x、Subtitles、Audio、锁定和全屏按钮" class="img-phone img-center" />

截图使用的是演示服务器。画面下方的控件:

- **Speed**:显示 `1.0×` 的按钮。
- **Subtitles**:为视频使用字幕文件。
- **Audio**:文件有多种语言时切换音轨。
- **Lock controls** 和 **Full screen**:最后两个按钮。

电影看到一半关闭,稍后再次点击:应用会提供带时间的 "Resume from",或 "Start over"。

### 第 4 步 — 决定使用移动数据时的行为

1. 打开 **Settings** 并滚动到 **Streaming**。
2. 打开 **Play only on Wi-Fi**,即可阻止视频使用你的流量套餐。关闭时,应用会在使用移动数据播放前询问。
3. 看剧集时保持 **Auto-play next item** 开启;想在每个文件后停止,就将其关闭。

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="RcloneView Mobile 的 Settings,Streaming 部分显示 Play only on Wi-Fi 关闭、Auto-play next item 开启,以及 Clear resume history" class="img-phone img-center" />

现在,出门之前你想要的播放规则已经设置好了。

## 检查是否成功

1. 播放视频一分钟,然后把进度条拖到中间。播放应从那里继续。
2. 退出视频后再次打开。"Resume from" 应显示你停下的时间。
3. 查看 **Download location**(iPhone 上为 **Files app > RcloneView**,Android 上为 Download/RcloneView)。影片不应出现在那里:串流的媒体只保留在内存中。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 离家时观看

像 `192.168.1.20` 这样的地址只存在于你的家庭网络中。要在其他地方播放,NAS 需要一个能从外部访问的地址。Synology 的[外部访问指南](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access)介绍了 DDNS 主机名、端口转发以及相应的安全设置。此时请使用基于 HTTPS 的 WebDAV 或 SFTP,不要使用普通 HTTP,并在添加 NAS 时填写该主机名。能否流畅播放则受家庭宽带上传速度的限制。

## iPhone 和 Android

| | iPhone | Android |
|---|---|---|
| 获取 PLUS | 应用内购买 | 许可证密钥,或从 RcloneView Desktop 进行 QR 导入 |
| **Download** 的保存位置 | Files app > RcloneView | Download/RcloneView |

在两者上,离开应用后画面都会停止,声音会继续。

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 密码正确,但 WebDAV 的 **Save and verify** 失败 | `https://` 地址是 IP,或证书属于另一个名称;rclone 会同时检查证书和主机名([rclone 文档](https://rclone.org/docs/#no-check-certificate)) | 使用证书上的主机名,或通过 SFTP 添加 NAS |
| "Streaming is a PLUS feature" | 这部手机上没有 PLUS 许可证 | 激活它(第 1 步),或点击 **Download and open** |
| "This format isn't supported" | 播放器无法处理该编解码器 | 点击 **Download and open in another app** |
| 视频能播放,但无法向前跳转 | 服务器没有报告文件大小 | 用另一种协议添加同一台 NAS |
| 在沙发上可以,在火车上不行 | 用的是家庭网络地址,或 **Play only on Wi-Fi** 已开启 | 参阅"离家时观看"和第 4 步 |

## FAQ

**视频会经过你们的服务器吗?** 不会。手机直接连接你的 NAS,没有中间服务器,也没有账户。

**可以保存一部电影在飞机上看吗?** 可以。在播放器下方或文件菜单中点击 **Download**。这是免费的,需要占用手机空间;串流本身不会保留离线副本。

## 哪些免费,哪些需要 PLUS

- 通过 WebDAV、SFTP 或 SMB 添加 NAS:免费。
- 浏览、**Download** 以及在其他应用中打开文件:免费。
- 串流视频、音乐和照片:PLUS。

在 iPhone 上,PLUS 是应用内购买。在 Android 上,用许可证密钥激活,或从 RcloneView Desktop 进行 QR 导入。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

同一个 NAS 远程也能播放你的音乐:[在手机上播放 Dropbox 或 NAS 中的 FLAC](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)介绍了专辑和锁屏控制。如果你使用 RcloneView Desktop,一个 QR 码就能把它的所有远程导入手机,一份 PLUS 许可证可同时用于两个应用。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源:** [Synology: WebDAV Server](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: 外部访问](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) · [rclone: SFTP](https://rclone.org/sftp/)

---

**相关指南:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [在手机上播放 Dropbox 或 NAS 中的 FLAC](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)
- [将手机上的照片和文件上传到 NAS 或 S3 存储桶](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [不卡顿的 Plex 和 Jellyfin rclone 挂载](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
