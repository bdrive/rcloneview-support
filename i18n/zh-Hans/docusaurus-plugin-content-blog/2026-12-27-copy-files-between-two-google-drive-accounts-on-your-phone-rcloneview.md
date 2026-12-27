---
slug: copy-files-between-two-google-drive-accounts-on-your-phone-rcloneview
title: "在手机上把文件从一个 Google Drive 账户复制到另一个账户，云到云 — 使用 RcloneView Mobile"
authors:
  - casey
description: "使用 RcloneView Mobile，在 iPhone 或 Android 手机上把文件夹从一个 Google Drive 账户复制到另一个账户：添加两个账户、预览、运行复制。"
keywords:
  - 在手机上于两个 Google Drive 账户之间复制文件
  - Android 在 Google Drive 账户之间传输文件
  - iPhone 在 Google Drive 账户之间传输文件
  - 手机上 Google Drive 复制到 Google Drive
  - 把 Google Drive 文件夹移到另一个账户
  - 一个应用管理两个 Google Drive 账户
  - rclone Android Google Drive 到 Google Drive
  - 云到云传输应用
  - RcloneView Mobile 同步任务
tags:
  - RcloneView
  - google-drive
  - mobile
  - cloud-to-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 在手机上把文件从一个 Google Drive 账户复制到另一个账户，云到云 — 使用 RcloneView Mobile

:::tip[快速解答]

- 在 RcloneView Mobile 中添加两个 Google 账户，然后创建一个 Sync 任务（PLUS），从一个 Drive 的文件夹复制到另一个 Drive 的文件夹。请选择 **Backup**，它绝不会删除目标中的任何内容。
- 共六步，不需要电脑，也不需要终端。请准备好两个 Google 账户的登录信息，并使用 Wi-Fi。
- 添加账户、浏览、下载和上传都是免费的，所以少量文件不用 PLUS 也能转过去。
- 获取应用：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

一个 Google 账户已满，或者它是你即将弃用的旧账户，里面的文件夹需要放到另一个账户。而你手边只有一部手机。逐个共享文件再手动创建副本，对三份文档来说没问题，但对装着多年扫描件的文件夹树就行不通了。

<!-- truncate -->

## 设置

### 第 1 步 — 添加两个 Google 账户

1. 从 Google Play 或 App Store 安装 **RcloneView: Photo Backup**。这是 RcloneView Mobile 在商店中的名称。
2. 点击 **Add manually**，然后在 **Add a cloud** 选择界面中点击 Google Drive。按用途命名，例如 `Drive Old`。
3. 在应用内打开的 Google 页面上登录，并允许访问。
4. 从 **Home** 标签页再次添加 Google Drive，命名为 `Drive New`。允许访问之前，请看清 Google 页面上的邮箱地址，它必须是第二个账户。

现在你应该能在"My clouds"下看到 `Drive Old` 和 `Drive New`。分别打开它们，找一个你确定属于该账户的文件夹。

**如果你使用 RcloneView Desktop**，对 Google Drive 来说有更好的办法。在手机上添加的远程使用所有 rclone 用户共享的客户端 ID，而 rclone 的作者于 2026 年 11 月[在 rclone 论坛上说明](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)，该 ID 从 2027 年 4 月 1 日起会受到严格的速率限制。请在桌面端用[你自己的 Google Drive 客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 设置两个账户。然后在桌面端打开 **Send to Mobile**，在手机上点击"Import from Desktop"，扫描二维码并输入 6 位 PIN。

### 第 2 步 — 选择源文件夹

1. 打开 **Sync** 标签页，开始 **New Sync job**（PLUS）。
2. 在 **Choose a source** 下点击 `Drive Old`。
3. 在 **Source folder** 下点击 **Change**，打开要复制的文件夹。其中的所有内容都会一起复制。
4. 点击 **Continue**。

<img src="/support/images/en/captures/ios/sync-new-job-source-ios-dark-01.png" alt="RcloneView Mobile 的 New Sync job 第 1 步（共 5 步）Choose a source：列表中有 My Device 和三个演示云端，已选中其中一个，源文件夹 /Photos 旁有 Change 按钮" class="img-phone img-center" />

现在你应该在第 2 步（共 5 步）。这里的截图显示的是演示服务器；你的列表会显示两个 Drive 的名称。

### 第 3 步 — 选择目标文件夹

1. 在 **Choose a destination** 下点击 `Drive New`。源账户会变灰并显示"Same as source — not selectable"，所以不会误选。
2. 在 **Destination folder** 下点击 **Change** 并新建一个文件夹，例如 `From old account`。使用单独的文件夹，可以让副本与已有内容分开。
3. 检查 **Full path** 一行，然后点击 **Continue**。

<img src="/support/images/en/captures/ios/sync-new-job-destination-ios-dark-01.png" alt="RcloneView Mobile 的 New Sync job 第 2 步（共 5 步）Choose a destination：源云端变灰且不可选，已选中另一个云端，并显示目标文件夹的完整路径" class="img-phone img-center" />

现在你应该看到第 3 步 **Choose the operation**。

### 第 4 步 — 选择 Backup，而不是 Sync

1. 点击标有 SAFE 和"Same as rclone copy"的 **Backup**。
2. 点击 **Continue**。

<img src="/support/images/en/captures/ios/sync-new-job-operation-ios-dark-01.png" alt="RcloneView Mobile 第 3 步（共 5 步）Choose the operation：已选中标有 SAFE 的 Backup，标有 CAUTION 的 Sync 提示源中不存在的文件会从目标中删除" class="img-phone img-center" />

| | Backup | Sync |
|---|---|---|
| 源中的新文件 | 复制 | 复制 |
| 已更改的文件 | 覆盖目标 | 覆盖目标 |
| 仅存在于目标中的文件 | 保留 | **删除** |

**Sync** 会让目标文件夹与源保持一致。如果指向一个含有其他文件的文件夹，它会把那些文件删除。账户之间只复制一次的话，用不到它。

### 第 5 步 — 设置运行时间

1. 在 **When to run?** 下选择"Manual only"。
2. 在最后一个界面中为任务命名，并让 **Wi-Fi only** 保持开启。
3. 阅读摘要，然后点击 **Create job**。

现在你应该能在 **Sync** 标签页看到这个任务。

## 先预览，再运行

### 第 6 步 — 复制之前先检查列表

1. 打开任务并使用 **Preview changes**。这是一次试运行，不会复制任何内容。
2. 查看 ADD、UPDATE 和 DELETE。如果是向新文件夹执行 **Backup**，所有内容都应在 ADD 下，DELETE 应为空。
3. 如果列表没有问题，就运行任务。也可以稍后用 **Run now** 启动。
4. 复制时间较长时，请保持应用打开，并让手机连接充电器。

现在你应该看到带有文件数量的进度，以及 **Stop** 按钮。

"云到云"的意思是，你不必自己先把文件保存到手机再重新上传。这并不表示手机闲着：数据会经过手机的网络连接，从一个账户下载，再上传到另一个账户。所以 **Wi-Fi only** 值得保持开启。

## 确认是否成功

1. 运行结束后查看结果：Transferred 数量应与预览一致，Failed 应为 0。
2. 在 **Home** 中打开 `Drive New`，进入 `From old account` 并打开几个文件。
3. 再使用一次 **Preview changes**。如果源中没有任何更改，ADD 应为空，或只列出仍需复制的内容。
4. 完成这些检查之前，请保留 `Drive Old` 中的原件。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Google 文档、表格和幻灯片会怎样

它们不是普通文件，所以到达后不会保持原样。截至 2026 年 12 月，[rclone 的 Google Drive 页面](https://rclone.org/drive/)说明，默认会把它们导出为 `.docx`、`.xlsx` 和 `.pptx`，上传时不会再转换回来。在新账户中你得到的是 Office 文件。对于必须保留为 Google 文档的文件，请把它共享给另一个账户，然后[在那里创建副本](https://support.google.com/docs/answer/49114)。

## 不用 PLUS 转移少量文件

**Copy** 和 **Move** 在文件浏览器中只能在同一个云端内使用，因此无法跨账户。如果只有几个文件：

1. 在 `Drive Old` 中打开文件的"⋯"菜单，点击 **Download**。
2. 在 `Drive New` 中开始上传，选择 **Files**，然后选取刚下载的文件。

这会占用手机空间，但是免费的。

## iPhone 和 Android

| | iPhone | Android |
|---|---|---|
| 在你启动的运行过程中离开应用 | 在 iOS 26 或更高版本上会继续，并以 Live Activity 显示；iOS 仍可能将其终止。低于 iOS 26 时约 30 秒 | 在后台继续 |
| 需要重复运行时的"Run automatically"（PLUS） | 由 iOS 决定时间，没有确切时刻。如果一小时内无法运行，你会收到一条点击即可运行的通知 | 允许"Alarms & reminders"后，在设定的时间运行 |
| **Download** 的保存位置 | Files 应用 > RcloneView | Download/RcloneView |
| 获取 PLUS | 应用内购买 | 许可证密钥，或从 RcloneView Desktop 通过二维码导入 |

"Notify me"在两个平台上都只是提醒：你点击它才会启动任务。

## 出现问题时

| 现象 | 原因 | 解决方法 |
|---|---|---|
| 两个条目显示相同的文件 | Google 页面再次用第一个账户登录了 | 从"⋯"菜单删除第二个条目（你的文件仍在云端），然后重做第 1 步 |
| "Sync is a PLUS feature" | 应用处于免费状态 | 激活 PLUS，或使用先下载再上传的方法 |
| 复制很慢，或 Google 提示速率限制 | 共享客户端 ID 繁忙，或小文件很多 | 稍后再次运行任务，或导入使用你自己客户端 ID 的远程（[为什么慢](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)） |
| 非常大的复制中途停止 | Google Workspace 的限制是每位用户 [24 小时内上传和复制共 750 GB](https://support.google.com/a/answer/172541)（截至 2026 年 12 月），或者新账户已满 | 检查可用空间，第二天再次运行任务。已复制的文件会被跳过 |
| 出现"Re-authenticate" | 该账户的登录已过期 | 点击它并用同一账户登录 |

## 哪些免费，哪些需要 PLUS

- 手动或通过二维码添加两个 Google 账户：免费
- 浏览、下载和上传：免费
- 包含 **Backup**、**Sync** 和 **Preview changes** 的 Sync 任务：PLUS

iPhone：通过应用内购买获取 PLUS。Android：使用许可证密钥，或从 RcloneView Desktop 通过二维码导入。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果你要彻底离开旧账户，请按照[将学校 Google Drive 迁移到个人账户](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)逐步操作；其中的检查适用于任何即将失去的账户。如果你也使用 RcloneView Desktop，一个二维码就能把它的所有远程导入手机，一份 PLUS 许可证可同时用于两个应用。

**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源：** [rclone Google Drive 后端](https://rclone.org/drive/) · [Google：存储空间和上传限制](https://support.google.com/a/answer/172541) · [rclone 论坛：Google Drive 客户端 ID 公告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**相关指南：**

- [使用你自己的 Google Drive 客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [要毕业了？把学校 Google Drive 迁移到个人账户](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)
- [在电脑上同步两个 Google Drive 账户](https://rcloneview.com/support/blog/sync-two-google-drive-accounts-rcloneview)
- [Copy、Sync 与 Move：哪一个会删除文件？](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
