---
slug: synology-auto-block-ip-rclone-sign-in-failures-rcloneview
title: "Synology 封锁了你的 IP?停止反复的 rclone 登录失败 — 解除封锁、修正、重新连接"
authors:
  - kai
description: "rclone 反复登录失败后,Synology 封锁了你的 IP?在 DSM 中解除封锁,在 RcloneView 中更正已保存的密码,并防止再次发生。"
keywords:
  - Synology 封锁了你的 IP?停止反复的 rclone 登录失败
  - Synology 自动封锁 IP 地址
  - Synology 解除封锁 IP 地址
  - rclone Synology 登录失败
  - rclone SFTP unable to authenticate Synology
  - Synology 允许列表 IP
  - NAS 封锁备份电脑
  - rclone 密码错误 IP 被封
  - RcloneView Synology NAS
tags:
  - RcloneView
  - synology
  - nas
  - sftp
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Synology 封锁了你的 IP?停止反复的 rclone 登录失败 — 解除封锁、修正、重新连接

:::tip[快速解答]

- 暂停所有仍在使用旧密码的程序,在 DSM 的封锁列表中移除你电脑的 IP 地址,然后在 RcloneView 中通过 **Edit Remote** 更正密码。
- 共五步,无需终端。你需要 DSM 管理员账户和另一台设备,因为被封锁的电脑可能无法打开 DSM。
- 对于 SFTP、FTP、WebDAV 和 SMB 远程,RcloneView 1.6 或更高版本在密码被拒绝一次后就会停止,不会继续累积失败次数。此保护功能免费。

:::

周五有人更改了办公室 Synology 的密码。到了周一,夜间备份失败,备份电脑打不开共享文件夹,而其他人都能正常使用,唯独从这台电脑看 NAS 像是死机了。NAS 没有问题。它收到旧密码的次数太多,于是封锁了发送密码的电脑。

<!-- truncate -->

## 为什么一个旧密码会让电脑被封锁

DSM 的自动封锁功能会封锁在设定分钟数内登录失败超过设定次数的 IP 地址。它涵盖 SSH、FTP、SMB、WebDAV 以及 DSM 本身等([Synology 知识中心](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection),截至 2026 年 12 月)。

即使没有人碰键盘,备份工具也可能达到这个次数。rclone 默认会对失败的同步尝试 3 次([rclone 文档](https://rclone.org/docs/)),之后脚本或计划作业又会从头再来。

从 1.6 版开始,RcloneView 的处理方式不同:它只检查一次密码登录,如果 NAS 拒绝,就停止连接并告诉你。从 1.7 版开始,从 Mount Manager 或作业窗口启动的挂载和作业也会提供同样的 **Edit Remote** 和 **Retry** 按钮。

## 开始之前

- **一个 DSM 管理员账户**,或拥有该账户的人。
- **另一台设备**,IP 地址要不同,例如办公室的另一台电脑,用来打开 DSM。
- 备份所用的**当前 NAS 用户名和密码**。
- **被封锁电脑的 IP 地址**,可在其网络设置中查看。如果通过互联网连接,NAS 看到的则是你办公室或家里的公网地址。
- **RcloneView 1.7 或更高版本**,安装在 Windows、macOS 或 Linux 电脑上。它是通过网络访问 NAS 的桌面应用,不需要安装在 Synology 上。

## 第 1 步 — 停止所有仍在使用旧密码的程序

如果先解除封锁,下一次尝试可能会让你立刻回到列表中。

1. 在 RcloneView 的 **Transfer** 选项卡中,取消与这台 NAS 相关的正在运行的作业。
2. 在 **Remote** 选项卡中打开 **Mount Manager**,卸载指向这台 NAS 的驱动器。
3. 暂停同一台电脑上会登录 NAS 的 rclone 脚本、计划任务和其他同步工具。
4. 如果被封锁的是公网地址,请对该网络连接下的每台设备都这样做。它们共用一个地址,任何一台都可能触发封锁。

现在这台电脑上应该没有任何程序在尝试连接 NAS。

## 第 2 步 — 从 DSM 封锁列表中移除你的 IP 地址

以下步骤依据 Synology 官方的 DSM 7 帮助页面:

1. 在另一台设备上,以管理员身份登录 DSM。
2. 前往 **Control Panel** > **Security** > **Protection**。
3. 点击 **Allow/Block List**,打开 **Block List** 选项卡。
4. 选择你电脑的 IP 地址,然后点击 **Remove**。

现在列表中应该没有你的地址了。另外看一下 **Enable block expiration**:在 **Unblock after (days)** 中填入数值后,以后的封锁会在相应天数后自行解除。

如果你的地址不在列表中,则原因不是自动封锁。请改看[修复 SFTP 连接被拒绝和超时错误](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)。

## 第 3 步 — 找到密码被拒绝的远程

1. 在 RcloneView 的 **Remote** 选项卡中,点击 **Remote Manager**。
2. 寻找在本应显示存储图表的位置显示 **Sign-in failed** 的卡片。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView 的 Remote Manager,三个正常的远程显示存储图表,SFTP 远程 Office NAS 显示锁形图标和 Sign-in failed" class="img-large img-center" />

3. 点击该卡片上的 **Open** 查看原因。Explorer 窗格会显示 rclone 的消息,下方有 **Edit Remote** 和 **Retry**。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="RcloneView 的 Explorer 窗格,Office NAS 显示 Sign-in failed、消息 ssh: unable to authenticate, attempted methods none password,以及 Edit Remote 和 Retry 按钮" class="img-large img-center" />

这是 SFTP 的示例,具体措辞因协议和服务器而异。"Unable to authenticate" 表示 NAS 有响应,但拒绝了密码。超时表示它完全没有响应,地址被封锁时可能就是这种表现:rclone 论坛的一位用户在主机商封锁其 IP 后,[反映只看到超时错误](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905)。

先不要点击 **Retry**。密码仍然错误时,这只会多一次登录失败。

## 第 4 步 — 更正密码

1. 点击 **Edit Remote**(或 **Remote Manager** 中卡片上的 **Edit**)。
2. 检查 **user**。它必须是 NAS 账户名,而不是你电脑的用户名。
3. 在 **pass** 中输入新密码。
4. 对照下表检查 **host** 和 **port**,然后点击 **Save**。

| 连接 | 填写内容 | 常用端口 |
|---|---|---|
| SFTP | **host**:NAS 地址,例如 `192.168.1.20` | 22 |
| SMB / CIFS | **host**:NAS 地址;**domain**:`WORKGROUP`,除非你的办公室使用其他值 | 445 |
| WebDAV | **url**:包含端口的完整地址,例如 `https://abc.synology.me:5006` | 在 URL 中 |

如果 DSM 使用其他端口,请填写该端口。**Add SFTP** 表单中也有相同的字段:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="RcloneView 的 Add SFTP 表单,Remote name 为 Synology SFTP,host 为 192.168.1.20,port 为 22,user 为 demo,pass 字段为空" class="img-large img-center" />

重新打开该远程,如果消息仍在显示,则点击 **Retry**。现在你应该能看到 NAS 文件夹。对每个带有 **Sign-in failed** 标记的远程重复此操作:一台 NAS 往往同时有 SFTP 远程和 SMB 远程,各自保存着密码。字段详情:[SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)、[WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)。

## 第 5 步 — 防止备份电脑再次被封锁

选择适合你办公室的做法:

- **将电脑加入允许列表。** 在同一个 DSM 窗口中打开 **Allow List** 选项卡,点击 **Create** > **Add IP address** 并输入其地址。仅对使用固定地址的可信电脑这样做。
- **在办公室内部使用 SMB。** Synology 表示,SMB 客户端会自行尝试登录,因此自动封锁会忽略每个地址最初几次的 SMB 失败,并且只封锁公网地址([同一页面](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection))。要添加它,请点击 **New Remote**,选择 **SMB / CIFS**,填写表单并点击 **Add Remote**:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="RcloneView 的 Add SMB / CIFS 表单,Remote name 为 Office NAS SMB,host 为 192.168.1.20,port 为 445,user 为 demo,pass 字段为空,domain 为 WORKGROUP" class="img-large img-center" />

- **为备份设置专用的 NAS 账户,** 这样同事更改密码就不会影响备份。

请保持自动封锁开启:它可以阻止陌生人猜测密码。

## 检查是否成功

1. 在 Explorer 中打开该远程并进入一个共享文件夹。应该能列出文件。
2. 在 **Remote Manager** 中,卡片应不再显示 **Sign-in failed**。
3. 点击 **Job Manager**,选择备份作业并点击 **Run**。然后点击其 **History** 图标:最近一次运行应显示为 **Completed**。
4. 为脚本和其他同步工具换上新密码,逐个重新启用。第二天再检查一次 DSM 封锁列表。

<RvCta title="别让一个旧密码把你拒之门外" subtitle="RcloneView 只检查一次 NAS 密码,被拒绝时就停止,并显示需要更正的远程。" bullets={["适用于 SFTP、FTP、WebDAV 和 SMB", "Remote Manager 中的 Sign-in failed 标记", "夜间 NAS 备份:Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

夜间备份失败可能好几天都没人注意到。想更早发现:

- 用 Job Scheduling (PLUS — 包含在 14 天免费试用中)运行 NAS 备份,这样每次运行都会记录在 Job History 中。届时 RcloneView 必须处于运行状态;请参阅 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- 将作业结果发送到手机或收件箱。通过自己的 SMTP 服务器发送邮件是免费的;Remote Control (PLUS) 可在 Slack、Discord 或 Telegram 中报告作业状态。

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 输入新密码后再次出现 **Sign-in failed** | 用户名错误,或该账户无权访问此服务 | 检查 **user**,然后询问管理员该账户是否可以使用 SFTP、SMB 或 WebDAV |
| 几分钟内再次被封锁 | 另一个程序或设备仍在发送旧密码 | 重复第 1 步,包括共用公网地址的设备 |
| 出现超时,但你的地址不在封锁列表中 | 服务已关闭,或受到防火墙或错误端口的阻碍 | 请参阅[修复 Synology NAS 检测和连接错误](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| 地址已被允许,但账户被拒绝 | DSM 另有账户保护功能,会在登录失败后封锁不受信任的客户端([Synology](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account)) | 管理员可以在 **Account** 选项卡的 **Manage Protected Accounts** 中解除 |
| 密码正确,但 NAS 以外的服务器封锁了你 | 原因是请求过多,而不是登录失败 | 在 Settings → **Embedded Rclone** 的 **Global Rclone Flags** 中添加 `--tpslimit 1`。[上文的论坛用户](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905)表示这样设置后没有再被封锁,但它也会拖慢其他远程 |

## FAQ

**这项保护是否涵盖我在脚本中运行的 rclone 命令?** 不涵盖。它是 RcloneView 的功能,因此请先更新脚本中的密码,再重新启用脚本。

**使用 SSH 密钥能避免这个问题吗?** 对于 SFTP,密钥会取代密码,因此更改密码不会再导致远程失效。密钥选项位于 **Show advanced options** 下;常见错误请参阅[修复 SFTP 公钥认证错误](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)。

## 哪些免费,哪些需要 PLUS

- SFTP、SMB 和 WebDAV 远程:免费。
- 带有 **Edit Remote** 和 **Retry** 的登录失败保护:免费。
- 手动运行作业、Job History 以及通过自己的 SMTP 服务器发送邮件:免费。
- Job Scheduling:PLUS。
- Remote Control(Slack、Discord、Telegram):PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

接下来检查备份本身:[Synology NAS 集成](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)介绍了从连接 NAS 到将其文件夹复制到云端的过程。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Synology:保护(自动封锁)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [Synology:账户](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account) · [Synology:安全性与登录保护规格](https://www.synology.com/en-us/dsm/7.4/software_spec/signin_protection) · [rclone:全局标志与重试](https://rclone.org/docs/)

---

**相关指南:**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [将 NAS 备份到多个云](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [电子邮件 SMTP 作业通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
