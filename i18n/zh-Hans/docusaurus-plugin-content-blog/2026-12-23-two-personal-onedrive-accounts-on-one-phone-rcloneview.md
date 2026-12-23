---
slug: two-personal-onedrive-accounts-on-one-phone-rcloneview
title: "无需退出登录,在一部手机上打开两个个人 OneDrive 账户 — 使用 RcloneView Mobile"
authors:
  - casey
description: "无需退出登录,在一部手机上打开两个个人 OneDrive 账户:在 RcloneView Mobile 中把每个账户添加为独立的云,iPhone 和 Android 均免费。"
keywords:
  - "无需退出登录,在一部手机上打开两个个人 OneDrive 账户"
  - "一部手机上的两个个人 OneDrive 账户"
  - "Android 第二个个人 OneDrive 账户"
  - "iPhone 多个 OneDrive 账户"
  - "OneDrive 应用只能有一个个人账户"
  - "不退出登录切换 OneDrive 账户"
  - "一部手机上的两个 Microsoft 账户"
  - "一个应用中的两个 Google Drive 账户"
  - "RcloneView Mobile OneDrive"
tags:
  - RcloneView
  - mobile
  - onedrive
  - multi-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 无需退出登录,在一部手机上打开两个个人 OneDrive 账户 — 使用 RcloneView Mobile

:::tip[快速解答]

- OneDrive 应用一次只接受一个个人账户。在 RcloneView Mobile 中,把每个 Microsoft 账户添加为独立的云,两个账户就会都留在 **Home** 标签页上并保持登录。
- 四个步骤。请准备好两个账户的邮箱地址和密码,以及用来接收 Microsoft 安全代码的手机或应用。
- 添加两个账户、浏览、上传和下载都是 Free。直接从一个账户复制到另一个账户属于 Sync 任务(PLUS)。
- 获取应用:[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

一个 OneDrive 用旧的 Hotmail 地址保存着家庭照片。另一个随你现在使用的 Outlook.com 账户而来。每次需要"另一个"里的文件,你都要退出登录、重新登录、等待安全代码,然后为了切回来再全部重复一遍。

<!-- truncate -->

## 为什么 OneDrive 应用要求你退出登录

这是应用的限制,不是你的账户有问题。截至 2026 年 12 月,Microsoft 的 [Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) 和 [iPhone](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) 页面都说明,OneDrive 应用"只能添加一个个人账户"。要打开另一个个人账户,需要先退出当前账户。

如果你的两个账户是一个个人账户和一个工作或学校账户,就不需要本指南。OneDrive 应用可以同时保存这两个账户并在它们之间切换。

RcloneView Mobile 不会改动 OneDrive 应用或你的账户。它直接连接 OneDrive,并把每次登录保存为独立的云,所以两个个人账户就是列表中的两个条目。OneDrive 应用也可以继续保留。

## 开始之前

- 一部 iOS 15.0 或更高版本的 iPhone,或一部 Android 7.0 或更高版本的 Android 手机。
- 两个 Microsoft 账户的邮箱地址和密码。
- 区分两个账户的办法,例如只存在于其中一个账户的文件夹。

## 进行设置

### 第 1 步 — 安装应用

1. 从 Google Play 或 App Store 安装 **RcloneView: Photo Backup**。这是 RcloneView Mobile 在商店中的名称。
2. 打开它并点按 **Add manually**。不需要创建 RcloneView 账户。

现在你应该能看到 **Add a cloud** 选择器。

### 第 2 步 — 添加第一个 OneDrive 账户

1. 在搜索框中输入 `OneDrive`,或横向滑动"Frequently used"。
2. 点按 OneDrive。起一个能辨认账户的名称,例如 `OneDrive Family`。
3. 继续前往 Microsoft 登录页面,它会在应用内的浏览器中打开。用第一个账户登录并接受权限。

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile 的 Add a cloud 选择器:搜索框、Import from Desktop、Google Drive、Amazon S3、WebDAV 和 SFTP 的 Frequently used 卡片,以及 Object Storage 列表" class="img-phone img-center" />

现在你应该能在 **Home** 标签页的"My clouds"下看到 `OneDrive Family`。

### 第 3 步 — 添加第二个账户

1. 在 **Home** 上点按 **+** 按钮,再次打开 **Add a cloud**。
2. 再次选择 OneDrive,并起一个不同的名称,例如 `OneDrive Personal`。
3. 在登录页面上接受任何内容之前,先看清显示的是哪个账户。如果出现的是第一个账户,请选择使用其他账户并输入第二个邮箱地址。

现在"My clouds"下应显示两个 OneDrive 条目。添加第二个账户并没有让第一个退出登录。

### 第 4 步 — 打开两个账户

1. 点按 `OneDrive Family`,找到只存在于其中的文件夹。
2. 返回 **Home**,点按 `OneDrive Personal`,查看它自己的文件夹。

<img src="/support/images/en/captures/ios/home-cloud-list-ios-dark-01.png" alt="RcloneView Mobile 的 Home 标签页:顶部为 My device,My clouds 下有四个演示条目(Home NAS WebDAV、SFTP Server、S3 Archive 和 Encrypted NAS),以及一个加号按钮" class="img-phone img-center" />

截图显示的是演示用的云。你的屏幕会在同一位置列出两个 OneDrive 名称,切换账户只需点按另一个名称。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 确认是否成功

1. 完全关闭应用后重新打开。两个条目都应无需密码即可打开。
2. 向其中一个账户上传一个小的测试文件:打开文件夹,点按上传按钮,然后选择 **Photos & videos**、**Take photo** 或 **Files**。
3. 打开 **Transfers** 标签页。文件应出现在"Recently completed"下。
4. 确认文件在该账户中,而不在另一个账户中。

## 把文件从一个账户转到另一个账户

文件浏览器中的 **Move** 和 **Copy** 只在一个云内有效。你的两个账户算作两个云,所以请从下面选择一种:

- **几个文件,Free:** 在第一个账户中打开文件的"⋯"菜单并点按 **Download**。然后打开第二个账户,点按上传按钮,选择 **Files**,再选中刚刚保存的文件。文件会经过你的手机,所以需要存储空间,并消耗两次流量。
- **整个文件夹,用 Sync 任务(PLUS):** 在 **Sync** 标签页上创建一个 **New Sync job**,以一个 OneDrive 为源端,另一个为目标端。选择从不在目标端删除的 **Backup**,并在运行前使用 **Preview changes**。文件不必先保存到手机上。

## iPhone 与 Android

| | iPhone | Android |
|---|---|---|
| **Download** 保存位置 | Files 应用 > RcloneView | Download/RcloneView |
| 应用中的"My device" | 仅应用自己的文件夹 | 授予"All files access"后可访问整个共享存储 |
| 登录信息保存位置 | iOS Keychain | Android Keystore |
| 获取 PLUS | 应用内购买 | 许可证密钥,或从 RcloneView Desktop 进行 QR 导入 |

## 出错时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 两个条目显示相同的文件 | 登录页面沿用了第一个账户 | 在 **Home** 上打开"⋯"菜单,**Delete** 第二个条目,然后重复第 3 步。这只会移除连接,云中的文件保持不变 |
| 某个账户出现"Re-authenticate" | 该登录已过期 | 点按它并用同一账户登录。另一个账户不受影响 |
| 无法按名称查找文件 | 应用没有云内搜索功能 | 打开文件夹,按 **Name** 或 **Date** 排序 |
| "Sync is a PLUS feature" | 你在 Free 下打开了 **Sync** 标签页 | 只有几个文件时,用 **Download** 再上传 |

## FAQ

**可以添加第三个账户吗?** 可以。换一个名称,重复第 3 步。

**两个 Google Drive 或 Dropbox 账户也可以吗?** 可以。在 **Add a cloud** 中为每个账户各选择一次 Google Drive 或 Dropbox。该应用支持 68 个云,不同的服务都列在同一个列表中。

**我的文件会经过你们的服务器吗?** 不会。应用直接与 OneDrive 通信,没有中间服务器。

## 哪些免费,哪些需要 PLUS

- 添加两个 OneDrive 账户,并在列表中并排打开它们:Free。
- 上传、**Download**、重命名、删除,以及在同一账户内移动或复制:Free。
- **Transfers** 标签页:Free。
- 两个账户之间的 Sync 任务:PLUS。

iPhone:通过应用内购买获得 PLUS。Android:用许可证密钥激活,或从 RcloneView Desktop 进行 QR 导入。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

两个账户都在手机上之后,在电脑上也照做:[在 PC 上打开第二个个人 OneDrive](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)。如果两者都已在 RcloneView Desktop 中,你可以用一个 QR 把所有远程导入手机,而无需重新登录,而且一个 PLUS 许可证可用于两个应用。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源:** [Microsoft 支持:在 Android 上使用 OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) · [Microsoft 支持:在 iOS 上使用 OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios)

---

**相关指南:**

- [自动登录(OneDrive、Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["You are already syncing a personal OneDrive on this computer" — 仍然打开第二个个人 OneDrive](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)
- [将手机上的照片和文件上传到 NAS 或 S3 存储桶(免费)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile:用你自己的云备份、串流和同步手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
