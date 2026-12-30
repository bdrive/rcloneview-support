---
slug: back-up-fieldwork-photos-and-videos-from-your-phone-to-university-onedrive-rcloneview
title: "自动将田野调查的照片和视频从手机备份到大学 OneDrive — 并加以验证"
authors:
  - kai
description: "用 RcloneView Mobile 把田野调查的照片和视频从手机备份到大学 OneDrive:按日期分文件夹、Wi-Fi 规则和完整性检查。"
keywords:
  - 自动将田野调查的照片和视频从手机备份到大学 OneDrive
  - 田野调查照片备份
  - 将手机照片备份到大学 OneDrive
  - 手机研究数据备份
  - OneDrive 工作或学校账户照片备份
  - 野外照片按日期文件夹云备份
  - 验证手机照片备份 OneDrive
  - Need admin approval OneDrive 大学
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 自动将田野调查的照片和视频从手机备份到大学 OneDrive — 并加以验证

:::tip[快速解答]

- 在 RcloneView Mobile 中,把 **Media Backup** (PLUS) 指向大学 OneDrive 里的一个文件夹。它会把新的照片和视频上传到按日期划分的文件夹,而 **Check backup integrity** (PLUS) 会将手机与云端进行比对。
- 在手机上共四步,请在出发前完成:大学账户可能需要 IT 部门批准该应用。在 iPhone 上,大部分上传在应用打开时进行。
- 添加和浏览 OneDrive 免费。iPhone:应用内购买。Android:许可证密钥,或从 RcloneView Desktop 进行 QR 导入。[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

你用手机拍摄样方、探沟、访谈地点或仪器读数,接连几天,手机上的就是唯一一份。你希望把这些文件存到大学提供的存储中,按日期归档以便与野外笔记对应,并且在手机重新塞回湿漉漉的口袋之前,确证没有遗漏。

<!-- truncate -->

## 出发去野外之前

- **查看你的数据管理计划。** 野外照片能否存到云端,取决于所在机构如何对其分类,所以请先查看数据管理计划,或咨询研究数据团队。对可辨认身份的人物和敏感地点要格外小心:文件以原始格式上传,在 Android 上还包括内嵌的位置信息。
- **在校园里测试 OneDrive 登录。** 许多大学会限制哪些应用可以连接工作或学校账户。如果需要 IT 部门批准,你会希望这周就知道,而不是到了野外站才发现。
- **了解会备份哪些内容。** Media Backup (PLUS) 覆盖手机的整个照片图库,而不是单个相册。如果必须排除个人照片,请参阅下文的"排除个人照片"。
- **为录音另做安排。** 录音不是照片或视频,所以 Media Backup 会跳过它们。FAQ 中有一个免费的手动办法。
- **一部手机**,运行 iOS 15 或更高版本,或 Android 7.0 或更高版本,以及一份 PLUS 许可证。

## 设置

### 第 1 步 — 安装应用并激活 PLUS

1. 从 Google Play 或 App Store 安装 **RcloneView: Photo Backup**。
2. 在 iPhone 上,在应用内购买 PLUS。在 Android 上,打开 **Settings**,在 **Register license** 中输入邮箱和许可证密钥,或通过从 RcloneView Desktop 进行 QR 导入把许可证带过来。

现在你应该在 **Settings** 中看到许可证状态,而不是 "Using RcloneView for free"。

### 第 2 步 — 连接大学 OneDrive

1. 点按 **Add manually**,在 **Add a cloud** 选择器中搜索 `OneDrive`。
2. 起一个不会与私人账户混淆的名称,例如 `Uni OneDrive`。
3. 在应用中打开的 Microsoft 页面上用大学邮箱登录,并完成所在机构的常规验证。

现在你应该在 **Home** 选项卡的 "My clouds" 下看到 `Uni OneDrive`。打开它,确认里面是你认识的文件夹。

如果 Microsoft 显示的是 "Need admin approval" 或 "Approval required",请就此停下。正如 Microsoft 的[同意概述](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)所说明的(截至 2026 年 12 月),用户可以允许哪些应用由你的大学决定,应用中的任何设置都无法改变这一点。请把截图连同[这条消息的说明](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)一起发给 IT 部门。如果他们拒绝,就问问他们支持哪种存储:该应用可直接连接 68 个云,包括 Google Drive 和 SFTP 服务器(例如实验室的机器)。

### 第 3 步 — 选择文件夹和日期布局

1. 打开 **Media Backup** 选项卡,完成介绍步骤,并允许访问你的照片和视频。
2. 在 "Where do we back up?" 下,选择 `Uni OneDrive`。
3. 在 **Backup folder path** 中输入项目文件夹,例如 `Fieldwork/phone-photos`,或点按 **Browse folders** 选择一个。点按 **Continue**。

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile 的 Where do we back up? 界面,选中了一个演示用 WebDAV 远程,另有三个演示远程、设为 media-backup 的 Backup folder path 字段、Browse folders、路径预览和 Continue 按钮" class="img-phone img-center" />

路径字段下方的预览显示文件将存放的位置,截图中的演示远程会换成你自己的远程。该应用只有一个备份目标,所以请选择应当保存项目记录的那个账户。

4. 在 "Folder layout" 下,选择 **Year / Month / Day folders** 并点按 **Continue**。

现在你应该看到 "Backup rules" 界面。每天一个文件夹,可以很快将照片与标有日期的笔记页对应起来。

### 第 4 步 — 设置规则并开始

1. 如果移动数据稀缺或昂贵,请在 "Backup rules" 下让 **Only on Wi-Fi** 保持开启(默认)。
2. 设置 **Minimum battery**。默认值为 30%;如果手机还要当 GPS 用,请调高它。
3. 保持 **Photos** 和 **Videos** 开启。只有当你用截屏记录应用读数或地图时,才开启 **Screenshots**。
4. 点按 **Start backup**。

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile 的 Backup rules 界面,Only on Wi-Fi 开启,Minimum battery 为 30%,Photos 和 Videos 开启,Screenshots 关闭,并有 Start backup 按钮" class="img-phone img-center" />

现在你应该看到 "Looking through your media",随后是上传进度。已有的照片也包含在内,所以请让首次运行在家里完成,只把新文件留到行程中。

## 在野外

要有备份会等待的心理准备。网络时断时续时,它会暂停,并在满足规则后继续;可能要等你回到城里才能完成。在下面的检查通过之前,请把手机上的视为唯一一份。

- **每天晚上:** 连接野外站或旅舍的 Wi-Fi,插上电源,并打开应用。
- **在 iPhone 上:** 上传时让应用保持打开。应用何时可以在后台工作由 iOS 决定。
- **在 Android 上:** 将应用的电池用量设为 **Unrestricted**,以免手机的电池管理功能中止备份。
- **离线数天之后:** 你可能会看到 "Backup hasn't progressed for a day"。这是提醒,不是数据丢失。

## 检查是否成功

1. 在 **Media Backup** 选项卡上,确认 **Pending** 和 **Errors** 均为 0。
2. 在同一选项卡上,点按 **Check backup integrity** (PLUS)。应用会将手机上的媒体与云端进行比对。同一项检查在 "Backup settings" 中名为 **Run check now**。
3. 在 **Home** 选项卡上,打开 `Uni OneDrive`,查看你记得的某一天的文件夹。

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="完整性检查后的 RcloneView Mobile Media backup 界面:48 项中 48 项已完成,Pending 0,Errors 0,并显示消息 All items verified (48)" class="img-phone img-center" />

现在你应该看到 "All items verified" 及项目数量。如果显示 "Missing files detected",应用会重新上传这些项目;请保持 Wi-Fi 连接,之后再检查一次。对于长期项目,请在 "Backup settings" 中开启 **Monthly auto check**。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## 排除个人照片

- **iPhone:** 当 iOS 请求照片访问权限时,只允许所选照片。随后应用会显示 "Only the photos you selected will be backed up",你可以用 **Change selection** 添加更多。每天的野外照片需要你自己添加。
- **两种手机均可:** 对不想上传的单个项目使用 **Exclude from backup**。
- **专用设备:** 使用一部没有任何私人内容的项目手机,就不存在这个问题。

## iPhone 和 Android

| | iPhone | Android |
|---|---|---|
| 后台备份 | 在 iOS 允许时;大部分上传在应用打开时进行 | 持续运行;在某些手机上需要将电池用量设为 **Unrestricted** |
| Live Photos | 只备份静态图像 | — |
| 获取 PLUS | 应用内购买 | 许可证密钥,或从 RcloneView Desktop 进行 QR 导入 |

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 登录时出现 "Need admin approval" | 大学限制了可以连接的应用 | 请 IT 部门批准,或使用他们支持的存储 |
| 在营地什么都没有上传 | 没有 Wi-Fi,或电量低于你设的最低值 | 充电并连接 Wi-Fi。只有在流量套餐够用时才关闭 **Only on Wi-Fi** |
| 上传停止并显示登录消息 | 大学账户的登录已过期 | 点按 **Re-authenticate** 并重新登录 |
| **Errors** 下列出了项目 | 连接中断,或云端拒绝了该文件 | 阅读显示的原因,然后点按 **Retry** |

## FAQ

**访谈录音怎么备份?** 将录音保存或导出到手机的文件中,在 **Home** 选项卡上打开 `Uni OneDrive` 里的项目文件夹,然后用 **Files** 上传。这是免费的,但需要手动操作。

**如果我从手机上删除照片,OneDrive 中的也会消失吗?** 不会。应用明确写着 "We never delete cloud files"。

**在 OneDrive 中存一份就够了吗?** 对于无法重新采集的数据,不够。请在不依赖同一账户的地方保留第二份,例如实验室服务器或另一个云;"下一步"中的链接介绍了一种做法。

## 哪些免费,哪些需要 PLUS

- 添加 OneDrive、浏览以及手动上传文件:免费
- Media Backup:PLUS
- Check backup integrity:PLUS

iPhone:PLUS 是应用内购买。Android:许可证密钥,或从 RcloneView Desktop 进行 QR 导入。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

回到办公桌前,制作第二份副本:[将研究数据异地备份并用校验和验证](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)。如果你在那里使用 RcloneView Desktop,一个 QR 码就能把它的所有远程带到手机上,而且一份 PLUS 许可证可用于两个应用。

**获取 RcloneView Mobile** ("RcloneView: Photo Backup"):[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**来源:** [Microsoft:用户同意和管理员同意](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)

---

**相关指南:**

- [自动登录(OneDrive、Box 等)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [连接 OneDrive for Business 时出现 "Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [将研究数据异地备份并用校验和验证](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [不用命令行从大学 HPC 或实验室服务器复制文件](https://rcloneview.com/support/blog/copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview)

<CloudSupportGrid />
