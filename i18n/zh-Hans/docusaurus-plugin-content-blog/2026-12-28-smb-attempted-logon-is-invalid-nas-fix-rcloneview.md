---
slug: smb-attempted-logon-is-invalid-nas-fix-rcloneview
title: "连接 NAS 时 SMB 报错 \"The attempted logon is invalid\" — 修正用户名、密码或域"
authors:
  - robin
description: "NAS 上的 SMB 错误 \"The attempted logon is invalid\" 表示服务器拒绝了用户名、密码或域。在 RcloneView 中找出填错的字段并更正。"
keywords:
  - '连接 NAS 时 SMB "The attempted logon is invalid"'
  - 'couldn''t connect SMB response error'
  - 'rclone SMB 身份验证错误'
  - 'rclone SMB bad username or authentication information'
  - 'STATUS_LOGON_FAILURE NAS'
  - 'rclone SMB 域 WORKGROUP'
  - 'Synology SMB 登录失败'
  - 'SMB 共享在 Windows 中可用但在 rclone 中不可用'
  - 'RcloneView SMB 远程'
tags:
  - RcloneView
  - smb
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 连接 NAS 时 SMB 报错 "The attempted logon is invalid" — 修正用户名、密码或域

:::tip[快速解答]

- NAS 有回应,但拒绝了登录。打开 **Edit Remote**,在 **user** 中填写 NAS 账户,在 **pass** 中重新输入真实密码;除非你的 NAS 已加入 Windows 域,否则把 **domain** 改回 `WORKGROUP`。
- 共四步。请准备好 NAS 的用户名和密码,并备好管理员登录信息,以防需要修改账户本身。
- 本文的修复步骤全部免费,包括防止 RcloneView 反复发送被拒密码的保护功能。

:::

你正在把 NAS 添加到 RcloneView,想在云端再存一份其中的文件夹。地址没错,共享在 Windows 或 Finder 中也能正常打开,可连接还是以登录错误告终。这样范围就缩小了:网络是通的,三个登录字段中有一个与 NAS 的预期不符。

<!-- truncate -->

## "The attempted logon is invalid" 是什么意思

rclone 是 RcloneView 内部的引擎,它给出的完整消息如下:

```
couldn't connect SMB: response error: The attempted logon is invalid. This is either due to a bad username or authentication information.
```

后半句是服务器自己的答复。Microsoft 将这段文字列为状态码 `0xC000006D`,即 `STATUS_LOGON_FAILURE`([Microsoft NTSTATUS 值](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55),截至 2026 年 12 月)。因此不必再检查网线、防火墙和 445 端口:该地址上的机器收到了你的登录请求,并拒绝了它。

这个错误会在你打开远程时出现,也会在挂载或作业尝试使用它时出现。在 RcloneView 1.6 或更高版本中,窗格会显示 **Sign-in failed**、原因,以及 **Edit Remote** 和 **Retry** 按钮。

有两条相似的消息,解决方法不同:

- "The user account has been automatically locked because too many invalid logon attempts…" 表示账户已被锁定。请先在 NAS 上解锁。
- "The specified share name cannot be found on the remote server" 表示登录成功,但路径中的共享名称有误。

## 原因与解决方法

| 原因 | 如何检查 | 解决方法 |
|---|---|---|
| 密码错误或已过期 | 用同一账户登录 NAS 的网页 | 在 **pass** 中重新输入(第 2 步) |
| **user** 为空,或填的是电脑的用户名 | 查看 **user** 字段;留空时 rclone 会使用当前用户名([rclone SMB](https://rclone.org/smb/)) | 填写 NAS 账户名 |
| **domain** 不匹配 | 看看是否填了 `localhost`、电脑名称或以前公司的域 | 设为 rclone 的默认值 `WORKGROUP`,或你真实的 Windows 域 |
| `rclone.conf` 中的密码是手动写入的 | 你或某个脚本编辑过该文件 | 在表单中重新输入密码,而不是在文件中 |
| 该账户无权使用 SMB | 同样的登录在 Windows 或 Finder 中也失败 | 在 NAS 上允许该账户使用 SMB(第 4 步) |
| 尝试在没有登录信息的情况下连接 | **user** 和 **pass** 都为空 | 使用账户;如需访客访问,填写 `guest` 并将密码留空 |

## 分步修复

RcloneView 是一款通过网络访问 NAS 的桌面应用。以下步骤在你的电脑上进行,而不是在 NAS 上。

### 第 1 步 — 打开被拒绝的远程

1. 在 **Remote** 选项卡中点击 **Remote Manager**。
2. 找到标有 **Sign-in failed** 的卡片。如果你有多个 NAS 远程,这里能看出是哪个登录被拒绝。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView 的 Remote Manager,其中 MEGA、Google Drive 和 Home NAS 卡片带有用量环形图,Office NAS 卡片显示锁形图标和 Sign-in failed" class="img-large img-center" />

3. 点击 **Open**,在 Explorer 窗格中查看原因,然后点击 **Edit Remote**。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="RcloneView 的 Explorer 窗格,显示锁形图标、Sign-in failed、登录被拒绝的原因,以及 Edit Remote 和 Retry 按钮" class="img-large img-center" />

截图中是一个 SFTP 远程。SMB 远程的界面相同,只是 SSH 文字的位置会显示上面的登录消息。

现在你应该能看到该远程的设置。其他打开方式请参阅[添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)。

### 第 2 步 — 更正 user、pass 和 domain

以下是 SMB 远程的字段,这里以新建远程的表单为例:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="RcloneView 的 Add SMB / CIFS 表单,Remote name 为 Office NAS SMB,host 为 192.168.1.20,port 为 445,user 为 demo,pass 字段为空,domain 为 WORKGROUP,并有 Add Remote 按钮" class="img-large img-center" />

1. **host**:只填 NAS 的地址或名称,例如 `192.168.1.20`。不要包含 `smb://`、反斜杠和共享名称。
2. **port**:`445`,除非你在 NAS 上改过。
3. **user**:在 NAS 上创建的账户,例如 `backup`。只有当 NAS 上存在名称和密码都相同的账户时,Windows 或 Mac 的用户名才有效。
4. **pass**:清空后输入真实密码。不要粘贴 `rclone.conf` 中经过混淆的值。
5. **domain**:使用本地账户的家用或小型办公室 NAS 填 `WORKGROUP`。如果 NAS 已加入 Windows 域,则填写该域的名称。
6. 点击 **Save**。

现在你应该回到 RcloneView,登录信息已更新。

rclone 论坛上的两份报告,原因分别是密码和域。一位用户发现自己的密码[在配置文件中没有经过 obscure 处理](https://forum.rclone.org/t/authentication-error-if-i-try-to-connect-an-smb-server/43061),而 rclone 需要的正是那种形式。另一位用户最初使用 `domain = localhost`,在 Windows 中能打开共享,在 rclone 中却不行,最后[表示原因是域的问题](https://forum.rclone.org/t/smb-share-working-in-windows-but-not-rclone/47320)。

### 第 3 步 — 在 RcloneView 之外尝试同一登录

如果登录仍被拒绝,请查明问题出在账户还是远程。

- **Windows:** 打开命令提示符,把下面这行换成你自己的地址、共享和账户后运行。`*` 会让 Windows 询问密码([Microsoft: net use](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/gg651155%28v=ws.11%29),截至 2026 年 12 月)。

```
net use \\192.168.1.20\backup * /user:backup
```

- **macOS:** 在 Finder 中选择 **Go** > **Connect to Server**,输入 `smb://192.168.1.20`,并用同一账户登录([Apple: 连接服务器](https://support.apple.com/guide/mac-help/connect-mac-shared-computers-servers-mchlp1140/mac),截至 2026 年 12 月)。

请亲自输入登录信息,不要以已经打开的共享为准:那个窗口可能用的是另一个已保存的账户。

如果这次登录成功,请回到第 2 步,逐字核对 **user** 和 **domain**。如果这里也失败,请继续第 4 步。

### 第 4 步 — 在 NAS 上检查账户

在运行 DSM 7 的 Synology 上(菜单截至 2026 年 12 月),以管理员身份操作:

1. 前往 **Control Panel** > **File Services**,确认已勾选 **Enable SMB service**([Synology: SMB 设置](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings))。
2. 前往 **Control Panel** > **Application Privileges**,选择 SMB 并点击 **Edit**。该账户应为 **Allow**;用户或群组上的 **Deny** 优先级更高([Synology: 应用程序权限](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege))。
3. 如果不确定密码,请为该账户设置新密码,然后重复第 2 步。

在其他品牌的 NAS 上,检查同样的三点:SMB 服务已开启、账户处于启用状态、账户被允许使用 SMB。

## 确认已修复

1. 重新打开该远程,如果消息仍在屏幕上,则点击 **Retry**。
2. 顶层应以文件夹形式列出 NAS 的共享。进入其中一个,确认能看到文件。
3. 在 **Remote Manager** 中,**Sign-in failed** 标记应已消失。
4. 从 NAS 复制一个小文件到本地文件夹。如果登录成功但某个共享打不开,说明该账户没有那个共享的权限。

<RvCta title="查看是哪个 NAS 登录被拒绝" subtitle="RcloneView 会显示 NAS 拒绝密码的原因,并带你到需要更正的字段。" bullets={["只检查一次,随后停止重连", "SMB、SFTP、FTP 和 WebDAV 远程", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何预防

- **创建一个仅用于备份的 NAS 账户。** 这样,更改你自己的密码就不会再让远程失效。
- **更改密码后更新每一个远程。** 一台 NAS 可能同时有 SMB 远程和 SFTP 远程,各自保存着密码。
- **在运行失败时收到通知。** 如果你用 Job Scheduling (PLUS — 包含在 14 天免费试用中)把 NAS 复制到云端,凌晨 2 点不会有人盯着。请开启邮件通知:使用自己的 SMTP 服务器是免费的,而 RcloneView Email Relay (PLUS) 无需设置 SMTP。

如果 NAS 在多次登录失败后不再响应,那是另一个问题:请参阅 [Synology 封锁了你的 IP?](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)

## 仍未解决?

1. 前往 Settings > **Embedded Rclone**,勾选 **Enable rclone Logging**。
2. 将日志级别设为 **DEBUG**,然后点击 **Restart Embedded Rclone**。这会停止正在运行的挂载和传输。
3. 打开一次 SMB 远程以重现错误。
4. 点击 **Open log folder**,查找包含 `couldn't connect SMB` 的那一行。

把那一行、你的 NAS 型号和 **domain** 的值发布到 [RcloneView 论坛](https://forum.rcloneview.com)。请先删除用户名和地址。

## FAQ

**共享在 Windows 中能打开,为什么这里不行?** Windows 可能使用已保存的凭据或另一个域登录。请把它使用的账户与远程中的 **user** 和 **domain** 进行比较。

**可以改用 SFTP 或 WebDAV 吗?** 可以,只要 NAS 提供这些服务。两者在 RcloneView 中都免费,而且没有会填错的 **domain** 字段:[SFTP 设置](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)。

## 哪些免费,哪些需要 PLUS

- SMB、SFTP 和 WebDAV 远程:免费。
- 带有 **Edit Remote** 和 **Retry** 的登录失败保护:免费。
- 通过自己的 SMTP 服务器发送邮件通知:免费。
- Job Scheduling 和 RcloneView Email Relay:PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

共享能打开后,就给它们再存一份副本:[在家实现 3-2-1 备份](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)介绍了从 NAS 远程到云端副本的过程。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Microsoft: NTSTATUS 值](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55) · [rclone: SMB](https://rclone.org/smb/) · [Synology: SMB 设置](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings) · [Synology: 应用程序权限](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)

---

**相关指南:**

- [Synology NAS 集成:自动检测、设置和文件传输](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [在 RcloneView 中添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [在家实现 3-2-1 备份:一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [将 SFTP 和 SMB 挂载为本地磁盘](https://rcloneview.com/support/blog/mount-sftp-smb-local-drive-rcloneview)

<CloudSupportGrid />
