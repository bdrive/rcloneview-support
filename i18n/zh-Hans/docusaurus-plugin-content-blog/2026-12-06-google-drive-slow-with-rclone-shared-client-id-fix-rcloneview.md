---
slug: google-drive-slow-with-rclone-shared-client-id-fix-rcloneview
title: "用 rclone 访问 Google Drive 很慢或报 403？原因很可能是 Client ID — Plex 和 Jellyfin 的解决方法"
authors:
  - tayson
description: "在 Plex 或 Jellyfin 中通过 rclone 访问 Google Drive 很慢或报 403？区分两种 403 原因，在 RcloneView 中设置自己的 client ID，然后为流媒体重新挂载。"
keywords:
  - "用 rclone 访问 Google Drive 很慢或报 403"
  - rclone 共享 client ID 慢
  - rclone Google Drive 403 rateLimitExceeded
  - userRateLimitExceeded Google Drive 上传
  - Plex Google Drive rclone 挂载 慢
  - Jellyfin Google Drive rclone 403
  - rclone 自己的 client_id Google Drive
  - RcloneView Media streaming 挂载
  - Google Drive 每日 750 GB 上传上限
  - RcloneView Google Drive client ID
tags:
  - RcloneView
  - google-drive
  - plex
  - mount
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 用 rclone 访问 Google Drive 很慢或报 403？原因很可能是 Client ID — Plex 和 Jellyfin 的解决方法

:::tip[快速解答]

- 如果 Plex 或 Jellyfin 扫描已挂载的 Google Drive 时文件夹列表极慢或报 403 失败，那么这个远程几乎可以肯定在使用 rclone 的共享 client ID。填入你自己的 `client_id` 和 `client_secret`，重新登录，然后重新挂载。
- 5 个步骤，无需终端：1 步在 Google Cloud 控制台，4 步在 RcloneView 1.7 或更高版本中。
- 只在大量上传时出现的 403（`userRateLimitExceeded`，或每日 750 GB 上限）是另一种限制；自己的 client ID 无法解除它。
- client ID 提示、Edit Remote 和挂载（包括 **Media streaming**）都是免费的。Auto mount（PLUS）会在重启后重新挂载驱动器。

:::

你的电影库存放在 Google Drive 中，并用 rclone 挂载，好让 Plex 或 Jellyfin 读取。最近一次库扫描要花很久，海报一张一张地慢慢加载，服务器日志里出现 403 错误。在调整缓存设置之前，先检查这个远程用的是哪个 client ID 登录。

<!-- truncate -->

## 开始之前

- Windows、macOS 或 Linux 上的 RcloneView 1.7 或更高版本，并且已添加 Google Drive 远程。
- 一个用于 Google Cloud 控制台的 Google 账号。它不必是 Drive 的所有者。
- 操作期间请停止 Plex 或 Jellyfin 的扫描：远程需要重新登录 Google，你会在第 5 步重新挂载媒体库。
- Windows 挂载需要 WinFsp；Linux 挂载需要 FUSE（推荐 fuse3）。

## 第 1 步 — 判断是哪一种 403

Google Drive 会针对两种不同的限制返回 403。Google 的[错误参考文档](https://developers.google.com/workspace/drive/api/guides/handle-errors)（截至 2026 年 12 月）将它们区分开来：`rateLimitExceeded` 表示达到了*项目*的速率限制，`userRateLimitExceeded` 表示达到了*每用户*的限制。

| 发生时机 | 可能原因 | 自己的 client ID 能解决吗？ |
|---|---|---|
| 连接、列出文件夹、库扫描、打开挂载 | 远程使用 rclone 的共享 client ID，因此该"项目"配额由所有将 `client_id` 留空的 rclone 用户共享 | 能 |
| 大批量上传新媒体 | `userRateLimitExceeded`，或你账号每日 750 GB 的上传上限 | 不能 — 等待后重新运行 |

检查远程的方法：

1. 在 **Remote** 选项卡中点击 **Remote Manager**，然后在 Google Drive 远程的卡片上点击 **Edit**。
2. 查看对话框顶部。会显示一条提示，说明该远程使用 rclone 的共享 client ID，可能很慢或返回 403，并附有 **How to create your own client ID** 链接。

现在你应该知道自己属于哪种情况。有提示且扫描时出问题：继续第 2 步。没有提示且只在上传时报错：跳到"失败时"。

在没有 client ID 的情况下创建 Google Drive 远程时，**Add Google Drive** 对话框中也会显示同样的提示：

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Windows 上 RcloneView 的 Add Google Drive 对话框，显示远程使用 rclone 共享 client ID 的提示、How to create your own client ID 链接和远程名称 Team Drive" class="img-large img-center" />

为什么现在这很重要：rclone 的[文档](https://rclone.org/drive/#making-your-own-client-id)说共享 client ID 即将停用，而在 2026 年 11 月 26 日，rclone 作者[在 rclone 论坛上报告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)，Google 将改为从 2027 年 4 月 1 日起对其进行严格的速率限制。扫描成千上万个文件夹的媒体服务器会最先感受到影响。

## 第 2 步 — 在 Google Cloud 控制台中创建 client ID

带截图的完整步骤请见我们的指南[使用自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。以下是简要版本，使用截至 2026 年 12 月的控制台标签：

1. 在 [Google Cloud 控制台](https://console.cloud.google.com/)中创建一个项目并启用 **Google Drive API**。
2. 在 **APIs & Services** › **Credentials** 下点击 **Configure consent screen**，然后点击 **Get started**。输入 **App name**，在 **Audience** 下选择 **External**，然后点击 **Create**。
3. 在 **Data Access** 下点击 **Add or remove scopes**，添加 `https://www.googleapis.com/auth/docs`、`https://www.googleapis.com/auth/drive` 和 `https://www.googleapis.com/auth/drive.metadata.readonly`。点击 **Save**。
4. 在 **Audience** 下，将拥有该 Drive 的 Google 账号添加为测试用户。
5. 在 **Clients** 下，创建一个 **Application type** 为 **Desktop app** 的客户端。点击 **OK** 之前先复制 **Client ID** 和 **Client secret**：密钥之后无法再次查看。

现在你应该已将这两个值保存在安全的地方。

媒体服务器无人值守运行，因此要注意发布状态。[rclone 文档](https://rclone.org/drive/#making-your-own-client-id)指出（截至 2026 年 12 月），处于 **Testing** 状态的应用，其登录授权会在一周后过期。对于需要连续数月读取的服务器，请发布应用，或计划每周重新登录一次。

## 第 3 步 — 将 client ID 粘贴到远程中

1. 打开 **Remote Manager**，再次点击该远程的 **Edit**。
2. 点击 **Show advanced options**。
3. 将 client ID 粘贴到 **client_id**，将密钥粘贴到 **client_secret**。
4. 点击 **Save**。

一旦 **client_id** 有值，共享 client ID 提示就会立即消失。RcloneView 会将这两个值写入你的 `rclone.conf`，因此使用同一配置文件的 rclone 命令行也会采用它们。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="已填写 client_id 和 client_secret、共享 client ID 提示已消失的 Edit Google Drive 对话框" class="img-large img-center" />

## 第 4 步 — 重新登录 Google

为共享 client ID 签发的令牌不能用于你自己的 client ID。

1. 点击 **Save** 后，浏览器会打开 Google 的登录页面。选择你添加为测试用户的账号。
2. Google 会警告它尚未验证该应用；那就是你在第 2 步中创建的应用。点击 **Advanced**，然后点击继续前往你的应用的链接，并允许访问。
3. 出现 rclone 的成功页面后关闭该标签页。

现在你应该能在 Explorer 窗格中打开远程并看到媒体库文件夹。如果旧远程仍然失败，请在 **Remote** 选项卡中点击 **+ New Remote**，从提供商列表中选择 **Google Drive**，输入 **Remote name**，打开 **Show advanced options**，粘贴同样的两个值，然后点击 **Add Remote**。之后删除旧远程。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Windows 上 RcloneView 的 New Remote 对话框，显示提供商列表及其分类选项卡" class="img-large img-center" />

## 第 5 步 — 为流媒体重新挂载媒体库

1. 在 **Remote** 选项卡中点击 **Mount Manager**。如果该远程的旧挂载正在运行，请先卸载。
2. 点击 **New mount**，用 **Browse** 选择远程和媒体库文件夹（例如 `/Movies`）。
3. 选择 **Media streaming** 卡片，而不是 **Standard**。它会填入适合 Plex、Jellyfin 和视频播放器的缓存与预读值，以只读方式挂载，并根据可用磁盘空间确定最大缓存大小。
4. 检查 **Mount location**：Windows 上是盘符，macOS 和 Linux 上是文件夹。
5. 点击 **Save and mount**。

现在你应该会在 Mount Manager 中看到该挂载显示为 **Mounted**，并带有"Media streaming"标签。将 Plex 或 Jellyfin 的媒体库指向该盘符或文件夹。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Windows 上 RcloneView 的 Mount 窗口，为 Google Drive /Music 选择了 Media streaming 类型，挂载位置为驱动器 M:，由于远程尚无 client_id，共享 client ID 横幅仍然显示" class="img-large img-center" />

*这是设置 client ID 之前拍摄的 Windows 截图：挂载获得盘符 M:。在 macOS 和 Linux 上，挂载位置是文件夹而不是盘符，并且 macOS 的 Media streaming 始终使用 nfsmount。*

## 检查是否成功

1. 再次打开该远程的 **Edit**：不应再有共享 client ID 提示。
2. 在文件管理器中打开挂载并浏览几个文件夹。
3. 开始一次库扫描。观察 Mount Manager：该行应保持 **Mounted**。**Error** 状态会显示 rclone 给出的原因和 **Remount** 按钮。

<RvCta title="先修复 Client ID，再开始流媒体" subtitle="RcloneView 会显示哪些 Google Drive 远程仍在使用 rclone 的共享 client ID，并用适合流媒体的缓存值挂载修复后的远程。" bullets={["对 client_id 为空的远程显示提示", "Media streaming 挂载类型，免费", "启动时 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

媒体服务器总会重启，如果驱动器没有恢复，Plex 就会看到一个空文件夹。**Auto mount**（PLUS — 包含在 14 天免费试用中）会在 RcloneView 启动时重新挂载媒体库；在挂载设置中开启它后，Mount Manager 会把应当已挂载却未挂载的挂载标记为 **Disconnected**。

如果你还会定期把新下载的文件复制到 Drive，Batch Jobs（PLUS，有单独的 7 天试用）提供"Media server automation (Plex/Jellyfin)"模板。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 上传时出现 `403 User Rate Limit Exceeded` | 每用户限制（[Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)） | 在作业的 Advanced Settings 中降低 **Number of file transfers**，稍后重新运行。参见[修复 Google Drive 403 错误](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |
| "Google Drive daily upload limit reached" | 每用户每天 750 GB（[Google](https://developers.google.com/workspace/drive/api/guides/limits)，针对 Workspace 用户说明） | 24 小时后重新运行；RcloneView 会跳过已复制的文件 |
| 正常使用一周后出现登录错误 | 应用处于 **Testing**：授权一周后过期 | 重新登录，或发布应用 |
| 浏览器中出现 `redirect_uri_mismatch` | 客户端不是 **Desktop app** 客户端 | 参见[修复 redirect_uri_mismatch](https://rcloneview.com/support/blog/google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview) |
| 播放卡顿，缓存磁盘写满 | 缓存相对磁盘过大 | 参见[修复 VFS 缓存磁盘已满错误](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |

## 常见问题

**一个 client ID 可以用于多个远程吗？** 可以。每个远程都必须用它重新登录。

**为什么不直接加大缓存？** 缓存有助于读取已打开过的文件。扫描通过 API 列出文件夹，这些请求计入 client ID 的配额。

**Media streaming 能让 Plex 写入文件吗？** 不能。它以只读方式挂载。上传请使用 **Standard** 挂载或复制作业。

## 哪些免费，哪些需要 PLUS

- 共享 client ID 提示、New Remote 和 Edit Remote：免费。
- 挂载（包括 **Media streaming** 类型）和 Mount Manager：免费。
- Auto mount：PLUS。
- Batch Jobs：PLUS，提供 7 天试用。

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

设置好 client ID 并挂载媒体库后，再调整播放：[将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)介绍了 Mount Manager 和托盘菜单。

想在手机上使用同一个媒体库？RcloneView Mobile 可免费在 68 个云之间浏览和传输，PLUS 还增加流媒体、同步、照片备份和释放空间：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)。参见 [RcloneView Mobile：用你自己的云备份、流媒体播放和同步](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone：创建自己的 client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google Drive API：解决错误](https://developers.google.com/workspace/drive/api/guides/handle-errors) · [Google Drive API：使用限制](https://developers.google.com/workspace/drive/api/guides/limits) · [rclone 论坛：client ID 公告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**相关指南：**

- [使用自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [为 rclone 创建自己的 Google Drive client ID — 分步指南](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [用 RcloneView 解决 Plex 缓冲问题](https://rcloneview.com/support/blog/plex-buffering-fix-rcloneview)
- [修复 VFS 缓存磁盘已满错误](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
