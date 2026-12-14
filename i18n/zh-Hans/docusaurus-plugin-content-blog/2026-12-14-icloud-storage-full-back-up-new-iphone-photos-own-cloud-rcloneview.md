---
slug: icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview
title: "iCloud 存储空间已满?改为将新的 iPhone 照片备份到你自己的云 — Google Drive、OneDrive 或 Backblaze B2"
authors:
  - kai
description: "iCloud 存储空间已满?无需购买更多 iCloud 空间,使用 RcloneView Mobile 将新的 iPhone 照片持续备份到 Google Drive、OneDrive 或 Backblaze B2。"
keywords:
  - iCloud 存储空间已满 将新的 iPhone 照片备份到自己的云
  - iCloud 存储空间已满 照片无法上传
  - 用 Google Drive 代替 iCloud 备份 iPhone 照片
  - 自动将 iPhone 照片备份到 OneDrive
  - iPhone 照片备份到 Backblaze B2
  - 购买更多 iCloud 存储空间的替代方案
  - RcloneView Mobile Media Backup iPhone
  - 备份后释放 iCloud 和 iPhone 空间
  - 不用 iCloud+ 备份 iPhone 照片
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud 存储空间已满?改为将新的 iPhone 照片备份到你自己的云 — Google Drive、OneDrive 或 Backblaze B2

:::tip[快速解答]

- iCloud 满了之后,新照片将不再上传到 iCloud 照片。把 RcloneView Mobile 中的 **Media Backup**(PLUS)指向你已有的云存储,例如 Google Drive、OneDrive 或 Backblaze B2 存储桶,所有新照片和视频就会改存到那里。
- 在 iPhone 上完成六个步骤,无需电脑,也无需终端。之后,**Delete backed-up photos from phone**(PLUS)可以只删除与云端副本一致的照片。
- 这两项功能都需要 PLUS(没有应用内试用)。获取应用:[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

你的 iPhone 不停提醒 iCloud 存储空间已满,而你不想只为了照片再升级一次月费套餐。与此同时,你已经在别处为存储空间付费了:Microsoft 365 套餐里的 OneDrive、还有剩余空间的 Google Drive,或者一个 Backblaze B2 存储桶。目标很简单:从现在起,新照片应该安全地保存到那个云存储中,中间不需要电脑。

<!-- truncate -->

## 为什么新照片现在有风险

截至 2026 年 12 月,Apple 的页面[管理 iCloud 储存空间](https://support.apple.com/en-us/108922)指出,当 iCloud 储存空间用完时,设备将停止备份到 iCloud,新的照片和视频也不再上传到 iCloud 照片。你今天拍的每张照片,在被其他方式复制之前都只存在于手机上。

RcloneView Mobile 可以填补这个空缺。它是一款基于 rclone 的应用,直接与 68 种云存储通信,没有中间服务器,也无需创建账号。本文设置的是今后 iPhone 上照片和视频的备份,不会导出已经只存在于 iCloud 中的照片库。

## 开始之前

- 一部 iOS 15.0 或更高版本的 iPhone、Wi-Fi 和充电器。首次运行会上传手机上的所有内容,因此需要一段时间。
- 一个有剩余空间的目标位置:
  - **Google Drive** 或 **OneDrive**:在应用内打开的页面中登录。
  - **Backblaze B2**:你需要 Backblaze 账号中的 Application Key ID 和 Application Key;我们的 [Backblaze B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)说明了在哪里创建它们。
- 一个 PLUS 许可证:在 iPhone 上应用内购买、使用你已有的许可证密钥,或从 RcloneView Desktop 导入时随附的许可证。

## 设置

### 第 1 步 — 安装应用并激活 PLUS

1. 从 App Store 安装 **RcloneView: Photo Backup**。
2. 在应用中购买 **Plus Yearly** 或 **Plus Lifetime**,或注册你已有的许可证密钥。

现在,**Settings** 的账号区域应显示你的许可证类型,而不是 "Using RcloneView for free"。

### 第 2 步 — 连接用于保存照片的云存储

1. 在 **Home** 选项卡上,选择 **Add manually** 并搜索你的云存储("Search — S3, SFTP, Drive…")。
2. 对于 Google Drive 或 OneDrive,登录并允许访问。对于 Backblaze B2,粘贴密钥 ID 和应用密钥。
3. 已经在电脑上设置好了?在 RcloneView Desktop 中点击 **Send to Mobile**,然后在 iPhone 上点击 **Import from Desktop** → **Start QR Scan** 并输入 6 位 PIN。桌面版 PLUS 许可证会随导入一并带来。

现在你应该能在 "My clouds" 下看到该云存储。打开一次,确认其文件夹可以加载。

关于 Google Drive 的说明:应用使用 rclone 的共享 Google 客户端登录,而截至 2026 年 12 月,[rclone 的 Google Drive 文档](https://rclone.org/drive/#making-your-own-client-id)指出该共享客户端即将停用,因此不要指望 Google 登录能长期保持有效。使用 OneDrive 或 B2 可以避免这个问题。

### 第 3 步 — 打开 Media Backup

1. 点击 **Media Backup**(PLUS)选项卡。
2. 阅读第一个界面,然后点击 **Start backup** 并允许访问照片。

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="iPhone 上 RcloneView Mobile 的 Media Backup 选项卡:Keep your photos and videos safe,包含任意云存储、仅限 Wi-Fi 上传和从不删除云端文件的卡片,以及 Start backup 按钮" class="img-phone img-center" />

如果你只授予有限访问权限,应用会显示 "Only the photos you selected will be backed up";点击 **Change selection** 可以加入更多照片。

### 第 4 步 — 选择照片的保存位置

1. 在 "Where do we back up?" 下,点击第 2 步中的云存储。
2. 输入备份文件夹,例如 `media-backup` 或 `Photos/iPhone`。
3. 检查底部的路径预览,然后继续。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 界面,列出已连接的云存储并选中其中一个,备份文件夹设为 media-backup,并显示目标路径预览" class="img-phone img-center" />

这个列表中会显示你自己的云存储;截图中显示的是演示服务器。一个备份作业只有一个目标位置,所以请选择你最信任的云存储。

### 第 5 步 — 设置文件夹结构和规则

1. 在 "Folder layout" 下,保留 **Year / Month folders**(默认),这样每个月都有自己的文件夹。
2. 在 "Backup rules" 下,除非有特殊原因,否则保持 **Only on Wi-Fi** 开启,**Minimum battery** 为 30%。
3. 照片和视频都会包含在内。只有在你也想备份截屏时才开启截屏。
4. 点击 **Start backup**。

现在你应该会看到 "Looking through your media",然后随着文件上传,计数不断增加。HEIC 文件会以 HEIC 格式上传,不做转换。对于实况照片,只上传静态图像。

### 第 6 步 — 等待首次运行完成

在 iPhone 上,应用何时可以在后台工作由 iOS 决定,因此后台备份只会不定时进行。首次上传期间,请保持 RcloneView Mobile 打开并连接充电器;之后,每当应用获得运行时间,新照片就会跟着上传。

当计数不再增加时,滚动到备份设置并点击 **Run check now**。你应该会看到 "All items verified (\{count\})"。"Missing files detected" 表示检查发现了尚未在云端的项目,并会重新上传它们:请在 Wi-Fi 下保持应用打开,稍后再检查一次。

**获取 RcloneView Mobile**("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 为 iCloud 和 iPhone 腾出空间

单靠备份可以消除风险,但不会归还 iCloud 空间。Apple 的[储存空间页面](https://support.apple.com/en-us/108922)指出,如果开启了 iCloud 照片,在一台设备上删除照片会同时从使用同一 Apple 账户登录的所有设备上删除,而"最近删除"中的项目不计入 iCloud 储存空间。因此下一步可以同时释放 iCloud 和手机上的空间,所以如果有人共用该 Apple 账户,请先与他们确认。

1. 在备份设置中,点击 **Delete backed-up photos from phone**(PLUS)。
2. 点击 **Start check**。每个项目都会与其云端副本比较,只提供完全一致的项目。
3. 查看结果以及被排除项目的原因,然后点击 `Remove {count} ({size})`。

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="iPhone 上 RcloneView Mobile 的检查结果:48 个项目可删除,约 136 MB,照片按月分组并全部选中,以及 Remove 48 (136 MB) 按钮" class="img-phone img-center" />

注意 "Original is only in iCloud"。这些照片的完整原件不在 iPhone 上,所以应用不会处理它们。被删除的项目通常会在"照片"应用的"最近删除"相簿中保留 30 天,而云端副本永远不会被改动。同一 Apple 页面提到一个例外:当你超出 iCloud 储存空间上限时,你删除的照片和视频会被立即移除,不会进入"最近删除",因此在点击 Remove 之前请仔细查看结果界面。

## iPhone 与 Android

| | iPhone | Android |
|---|---|---|
| 后台备份 | 视机会而定:由 iOS 选择时机 | 持续运行的前台服务 |
| Delete backed-up photos from phone | 可用 | Android 11 或更高版本 |
| 激活 PLUS | 应用内购买、许可证密钥,或从 Desktop 通过 QR 导入 | 许可证密钥,或从 RcloneView Desktop 通过 QR 导入 |

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| "Media backup is a PLUS feature" | 此 iPhone 上未激活 PLUS | 在应用内购买、注册密钥,或从 Desktop 导入 |
| 一整夜计数几乎没有变化 | 应用已关闭,iOS 只短暂运行了它 | 连接充电器和 Wi-Fi 并保持应用打开 |
| "Backup hasn't progressed for a day" | 正在等待 Wi-Fi 或电量,或项目反复失败 | 检查备份规则,阅读显示的原因,点击 **Retry** |
| Google Drive 要求重新登录 | Google 登录已过期 | 在该云存储上点击 **Re-authenticate** |
| 大多数照片显示 "Original is only in iCloud" | 完整原件在 iCloud 中,不在 iPhone 上 | 正常:这些照片会保留在手机和 iCloud 中 |

## 常见问题

**这会把我原有的 iCloud 照片库复制到 Google Drive 吗?** 不会。它备份的是 iPhone 上的照片和视频。原件只存在于 iCloud 中的项目不会在清理步骤中被删除。

**我可以同时备份到 Google Drive 和 OneDrive 吗?** 不可以:一个备份作业只有一个目标位置。请为 Media Backup 选择一个云存储。

## 哪些免费,哪些需要 PLUS

- 添加 Google Drive、OneDrive 或 Backblaze B2,浏览、上传和下载文件:免费
- 从 Desktop 通过 QR 导入:免费
- 含完整性检查的 Media Backup:PLUS
- Delete backed-up photos from phone:PLUS

在 iPhone 上,你在应用内购买 PLUS;在 Android 上,通过许可证密钥或从 RcloneView Desktop 通过 QR 导入来激活。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

备份运行后,阅读[在不丢失照片的情况下释放 iPhone 存储空间](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview),深入了解清理步骤。如果你也使用 RcloneView Desktop,可以用一个 QR 码导入它的所有远程,一个 PLUS 许可证即可覆盖两个应用。

**获取 RcloneView Mobile**("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源:** [Apple 支持 — 管理 Apple 设备上的 iCloud 储存空间](https://support.apple.com/en-us/108922) · [rclone: Google Drive — Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)

---

**相关指南:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [在不丢失照片的情况下释放 iPhone 存储空间:只删除已在云端验证的照片](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [RcloneView Mobile:用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [家庭 3-2-1 备份:在桌面上设置 NAS 加一个云存储](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
