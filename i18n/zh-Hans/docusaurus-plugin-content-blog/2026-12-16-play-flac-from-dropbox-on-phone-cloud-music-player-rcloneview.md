---
slug: play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview
title: "无需下载,在手机上播放 Dropbox 或 NAS 中的 FLAC — 使用 RcloneView Mobile"
authors:
  - alex
description: "无需下载,在手机上播放 Dropbox 或 NAS 中的 FLAC:RcloneView Mobile 直接从云端串流音乐,并支持锁屏控制。"
keywords:
  - 无需下载在手机上播放 Dropbox 或 NAS 中的 FLAC
  - 在 iPhone 上串流 Dropbox 的 FLAC
  - 在 Android 上串流 NAS 的 FLAC
  - FLAC 云音乐播放器
  - 在手机上播放 WebDAV 音乐
  - Synology NAS 音乐串流应用
  - RcloneView Mobile 串流
  - 播放云存储中的无损音乐
  - Dropbox 音乐播放器应用
tags:
  - RcloneView
  - mobile
  - dropbox
  - nas
  - webdav
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 无需下载,在手机上播放 Dropbox 或 NAS 中的 FLAC — 使用 RcloneView Mobile

:::tip[快速回答]

- RcloneView Mobile 通过 **Streaming**(PLUS)直接播放 Dropbox 或 NAS(经由 WebDAV)中的 FLAC、MP3、M4A、AAC、OGG、Opus 和 WAV。手机上不保存任何内容,锁屏后播放继续。
- 四步:激活 PLUS,添加 Dropbox 或 NAS,打开音乐文件夹,点击曲目。请准备好 Dropbox 登录信息,或 NAS 地址、用户名和密码。
- 添加云和浏览是免费的。Streaming 是 PLUS 功能:在 iPhone 上通过应用内购买;在 Android 上使用许可证密钥,或从 RcloneView Desktop 进行 QR 导入。

:::

你翻录的 CD 以 FLAC 文件的形式存放在 Dropbox 或家里的 Synology 上,几百 GB,手机根本装不下。你想在火车上挑一张专辑直接播放,而不是先逐个下载文件,之后再删除以腾出空间。

<!-- truncate -->

## 开始之前

- 运行 iOS 15.0 或更高版本的 iPhone,或运行 Android 7.0 或更高版本的 Android 手机。
- 来自 Google Play 或 App Store 的 **RcloneView: Photo Backup**(RcloneView Mobile 的商店名称)。
- PLUS 许可证:Streaming(PLUS)需要许可证,且应用内没有试用。
- Dropbox:你的 Dropbox 登录信息。
- NAS:WebDAV 地址、用户名和密码。在 Synology 上,这是 WebDAV Server 套件;其默认 HTTPS 端口为 5006([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server),截至 2026 年 12 月)。
- 按艺术家或专辑分文件夹存放的音乐。应用不支持云端内搜索,所以你需要浏览到专辑。

## 设置

### 第 1 步 — 激活 PLUS

1. 在应用中打开 **Settings**,进入 License Management。
2. 在 iPhone 上,在应用内购买 "Plus Yearly" 或 "Plus Lifetime"。在 Android 上,用你的邮箱和 16 位密钥使用 **Register license**;如果电脑上的 RcloneView Desktop 已经有 PLUS,也可以使用 **Import QR from desktop**。

现在你会在 **Settings** 的账户区域看到你的许可证,而不是 "Using RcloneView for free"。

### 第 2 步 — 添加 Dropbox 或 NAS

1. 在引导界面点击 **Add manually**,或之后从 **Home** 标签页打开 **Add a cloud** 选择器。
2. 对于 Dropbox,从列表中选择或在搜索框输入 `Dropbox`,然后登录。登录页面在应用内的浏览器中打开。
3. 对于 NAS,在 "Frequently used" 下选择 **WebDAV**。输入 **Remote name**(例如 `Home NAS`)、**Url**(例如 `https://192.168.1.20:5006`,即 NAS 地址和 WebDAV 端口)、**User** 和 **Pass**,然后点击 **Save and verify**([rclone WebDAV](https://rclone.org/webdav/))。

现在你会在 **Home** 标签页的 "My clouds" 下看到新的远程。

已经在 RcloneView Desktop 中使用 Dropbox 或 NAS?请改选 **Import**:在电脑上点击 **Send to Mobile**,然后在应用中点击 **Start QR Scan** 并输入 6 位 PIN。QR 在 60 秒后过期,桌面版的 PLUS 许可证也会一并导入。

### 第 3 步 — 打开音乐文件夹

1. 在 **Home** 标签页点击该远程。
2. 逐层点击进入专辑文件夹,例如 `Music` › `Artist` › `Album`。可以在列表和网格之间切换,按 **Name** 排序以保持曲目顺序。

现在你会看到专辑的 `.flac` 文件及其大小。

<img src="/support/images/en/captures/ios/file-browser-nas-root-ios-dark-01.png" alt="RcloneView Mobile 文件浏览器,显示名为 Home NAS WebDAV 的 WebDAV NAS 远程根目录,列出五个文件夹:Documents、Encrypted、Music、Photos 和 Videos" class="img-phone img-center" />

截图中的远程是一个名为 Home NAS WebDAV 的演示 WebDAV 服务器;你的列表会显示你自己的 NAS 或 Dropbox 文件夹。

### 第 4 步 — 点击曲目播放

1. 点击第一个 FLAC 文件。rclone 从云端获取文件的同时开始播放;不会向手机存储写入任何内容。
2. 使用 **Next track**、**Shuffle** 或 **Repeat**(全部或单曲)播放文件夹中的其余曲目。
3. 锁定手机。音频继续播放,锁屏 / Now Playing 控件可以暂停和跳过。

现在你会听到专辑,并在锁屏上看到曲目。

**获取 RcloneView Mobile**("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 为移动数据设置串流

1. 打开 **Settings** 并滚动到 **Streaming**。
2. 如果用移动数据播放 FLAC 专辑会耗尽你的套餐,请打开 **Play only on Wi-Fi**。保持关闭时,应用会改为显示蜂窝数据警告。
3. 保持 **Auto-play next item** 开启,让文件夹连续播放。
4. **Clear resume history** 会清除已保存的播放位置。

现在你会看到三个 Streaming 选项及你的设置。

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="RcloneView Mobile 的 Settings 界面,账户区域显示 PLUS Lifetime License,还有 Appearance、Language、Clear cache 0 B、Download location Files app > RcloneView,以及 Streaming 部分:Play only on Wi-Fi 关闭、Auto-play next item 开启和 Clear resume history" class="img-phone img-center" />

FLAC 文件比 MP3 大,因此无损专辑每分钟消耗更多数据。通过 `192.168.1.20` 这类家庭地址访问的 NAS,只能在家里的 Wi-Fi 上串流。

## 检查是否成功

1. 完整播放一首曲目,然后用 **Next track** 跳到下一首。
2. 锁定手机,在锁屏上暂停,然后继续播放。
3. 播放另一个文件夹中的第二张专辑,确认整个音乐库都可访问。

## iPhone 和 Android

| | iPhone | Android |
|---|---|---|
| 获取 PLUS | 应用内购买、许可证密钥或 QR 导入 | 许可证密钥,或从 RcloneView Desktop 进行 QR 导入(无应用内购买) |
| 后台音频 | 继续播放,支持锁屏控制 | 继续播放,支持锁屏控制 |
| **Download** 保存文件的位置 | Files app > RcloneView | Download/RcloneView |

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| "Streaming is a PLUS feature" | 这部手机上没有 PLUS 许可证 | 激活 PLUS(第 1 步),或使用 **Download and open** |
| "This format isn't supported" | 播放器不支持该文件的编解码器 | 点击 **Download and open in another app** |
| 离开家后 NAS 无法打开 | WebDAV **Url** 是家庭网络地址 | 在家庭 Wi-Fi 上播放 NAS 内容,或把旅行用的专辑放在 Dropbox |
| Dropbox 要求重新登录 | 登录已过期 | 在该远程上点击 **Re-authenticate** |
| 使用移动数据时无法播放 | **Play only on Wi-Fi** 已开启 | 在 **Settings** › **Streaming** 中关闭 |

## 常见问题

**能在飞机上离线收听吗?** Streaming 不会为离线使用缓存文件。出发前,打开每个文件的 ⋯ 菜单并点击 **Download**,即可在手机上保存一份副本(免费)。

**应用会从 Bdrive 服务器读取我的文件吗?** 不会。应用直接与 Dropbox 或你的 NAS 通信;没有中间服务器,也没有账户。

**能从同一台 NAS 串流视频吗?** 可以。Streaming(PLUS)也能播放 MP4、MKV、MOV 等视频格式,并且无需下载即可查看照片。

## 哪些免费,哪些需要 PLUS

- 添加 Dropbox 或 NAS,以及从桌面版 QR 导入:免费。
- 浏览文件夹、**Download**、**Transfers** 标签页:免费。
- 串流音乐、视频和照片:PLUS。

iPhone:通过应用内购买获取 PLUS。Android:使用许可证密钥,或从 RcloneView Desktop 进行 QR 导入来激活。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

专辑能播放后,同一个应用还可以用 Media Backup(PLUS)把相机胶卷备份到 NAS:[自动将 Android 照片备份到 Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)。

**获取 RcloneView Mobile**("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源:** [rclone WebDAV](https://rclone.org/webdav/) · [rclone Dropbox](https://rclone.org/dropbox/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**相关指南:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView Mobile:用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [自动将 Android 照片备份到 Synology NAS(无需 Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [不卡顿的 Plex 和 Jellyfin rclone 挂载:Media Streaming 挂载](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
