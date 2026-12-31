---
slug: sftp-no-supported-methods-remain-nas-fix-rcloneview
title: "SFTP \"unable to authenticate ... no supported methods remain\" — NAS 和服务器的解决方法"
authors:
  - morgan
description: "SFTP 提示 unable to authenticate, no supported methods remain？先看错误中的方括号，再在 RcloneView 中修正 NAS 的密码或 SSH 密钥。"
keywords:
  - 'SFTP "unable to authenticate ... no supported methods remain"'
  - 'ssh handshake failed unable to authenticate'
  - 'attempted methods none password'
  - 'attempted methods none publickey'
  - 'rclone SFTP no supported methods remain'
  - 'Synology SFTP 登录失败'
  - 'rclone SFTP key_file'
  - 'NAS SFTP 密码或 SSH 密钥'
  - 'RcloneView SFTP 登录失败'
tags:
  - RcloneView
  - sftp
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SFTP "unable to authenticate ... no supported methods remain" — NAS 和服务器的解决方法

:::tip[快速解答]

- 服务器有响应，但拒绝了您的登录。请看 "attempted methods" 后面方括号中的词：`password` 表示密码被拒绝，`publickey` 表示密钥被拒绝，只有 `none` 则表示服务器不接受您设置的登录方式。
- 在 RcloneView 中打开 **Edit Remote**，更正 **user** 和 **pass**，或改用密钥文件，然后重新打开远程。修正密码不需要终端。
- SFTP 远程和登录失败保护都是免费的。

:::

您正在通过 SFTP 把电脑连接到 NAS，以便将其中的文件夹复制到云端。地址正确，NAS 也开着，却仍然得到一长行以 "no supported methods remain" 结尾的信息。用同样的信息重试没有用，而且在 NAS 上还可能导致您的电脑被封锁。

<!-- truncate -->

## "unable to authenticate ... no supported methods remain" 是什么意思

完整的信息如下：

```text
NewFs: couldn't connect SSH: ssh: handshake failed: ssh: unable to authenticate, attempted methods [none password], no supported methods remain
```

SFTP 运行在 SSH 之上，这一行来自 RcloneView 内部的引擎 rclone。您的电脑已经到达服务器，所以主机和端口确实通向一个 SSH 服务。失败的是登录：远程能提供的每种方式都已用尽。

rclone 可以用密码、密钥文件或 ssh-agent 登录（[rclone SFTP 文档](https://rclone.org/sftp/)，截至 2026 年 12 月）。方括号列出了它尝试过的方式。我们用 rclone 1.76 和测试服务器核实了每种情况：

| 方括号中的内容 | 发生了什么 | 前往 |
|---|---|---|
| `[none password]`，后面有时还有 `keyboard-interactive` | 发送了密码，但被拒绝 | 第 2 步和第 3 步 |
| `[none publickey]` | 提供了密钥，但被拒绝 | 第 4 步 |
| `[none]` | 服务器不接受您设置的方式，例如在只接受密钥的服务器上使用密码 | 第 4 步 |

`none` 总会出现。它是询问服务器接受哪些方式的第一个请求。

## 原因与解决方法

| 原因 | 如何检查 | 解决方法 |
|---|---|---|
| 密码错误或已过时 | 用同一账户登录 NAS 网页 | 在 **pass** 中重新输入（第 2 步） |
| 用户名错误 | **user** 显示的是您电脑的用户名 | 输入 NAS 账户名（第 2 步） |
| 该账户无权使用 SFTP | 其他账户可以连接 | 在 NAS 上允许它（第 3 步） |
| 服务器只接受密钥 | 方括号显示 `[none]` | 添加密钥文件（第 4 步） |
| 服务器不认识您的密钥 | 方括号显示 `[none publickey]` | 为该账户登记公钥（第 4 步） |
| 密码被直接粘贴到 `rclone.conf` 或 Docker 文件中 | 远程不是在表单中创建的 | 在 **Edit Remote** 中输入，或先用 `rclone obscure` 处理 |
| 服务器只允许特定网络 | 在一个网络可用，在另一个网络不可用 | 请管理员允许您的地址 |

最后两种来自真实案例。一位 Synology 用户为 Docker 卷[用 base64 编码了密码](https://forum.rclone.org/t/cannot-mount-sftp-volume-with-docker-compose/53016)，得到的建议是改用 `rclone obscure`。在另一个帖子中，rclone 论坛的一位用户反馈，尽管日志指向密码，但[在 SFTP 服务器一侧允许其网络](https://forum.rclone.org/t/unable-to-connect-to-sftp-no-supported-methods-remain/52976)后错误就消失了。

## 分步修复

您需要 NAS 或服务器的账户名、它的密码或私钥，以及安装在自己电脑上的 RcloneView 1.7 或更高版本。RcloneView 是通过网络连接的桌面应用，请不要安装在 NAS 上。

### 第 1 步 — 阅读信息，先不要点击 Retry

1. 在 Explorer 窗格中打开 SFTP 远程。密码被拒绝时会显示 **Sign-in failed**，下方是 rclone 的信息。
2. 记下方括号中的词。

现在您应该在信息下方看到 **Edit Remote** 和 **Retry**。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="RcloneView 的 Explorer 窗格打开 SFTP 远程 Office NAS，显示 Sign-in failed、信息 ssh: unable to authenticate, attempted methods none password, no supported methods remain，以及 Edit Remote 和 Retry 按钮" class="img-large img-center" />

用同一个密码每重试一次，就多一次登录失败。失败次数过多时，Synology 的自动封锁（Auto Block）功能会封锁该 IP 地址（[Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)，截至 2026 年 12 月）。RcloneView 1.6 及更高版本只检查一次密码，被拒绝后就会停止。同一台电脑上的其他工具可能会继续尝试，请先暂停它们。

### 第 2 步 — 更正用户名和密码

1. 点击 **Edit Remote**。
2. 检查 **user**。rclone 默认填入您电脑的用户名，而它往往不是 NAS 账户。
3. 清空 **pass** 并手动输入密码。复制的密码末尾可能带有空格。
4. 检查 **host** 和 **port**。SFTP 的默认值是 `22`，但 NAS 可能使用自定义端口。
5. 保存更改并重新打开远程。

现在您应该能看到 NAS 的文件夹。这些字段与 **Add SFTP** 表单中的相同：

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="RcloneView 的 Add SFTP 表单，Remote name 为 Synology SFTP，host 为 192.168.1.20，port 为 22，user 为 demo，空白的 pass 字段说明为 SSH password, leave blank to use ssh-agent，并有 Show advanced options 链接" class="img-large img-center" />

如需新建连接，请按照 [SFTP 设置指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)操作。

### 第 3 步 — 在 NAS 上允许该账户使用 SFTP

如果密码在 NAS 网页上有效，在这里却无效，请检查该账户的权限。在 Synology DSM 7 上：

1. 前往 **Control Panel** > **File Services** > **FTP**，找到 SFTP 部分。**Enable SFTP service** 应已勾选，端口应与远程一致。
2. 前往 **Control Panel** > **User & Group**，选择该账户并点击 **Edit**。
3. 确认该账户未被停用，并且其应用程序权限允许 SFTP。如果账户属于多个群组，请查看是否有拒绝（Deny）：[在 Synology 上，拒绝优先于允许](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_user_create)。

现在您应该可以用 **Retry** 打开远程。如果是 Linux 服务器，请向管理员询问 `PasswordAuthentication` 和 `AllowUsers`。前者用于开启或关闭密码登录，后者限制谁可以登录（[sshd_config 手册](https://man.openbsd.org/sshd_config)）。

### 第 4 步 — 另一种方法：改用密钥登录

当方括号显示 `[none]` 或 `[none publickey]` 时使用此方法。

1. 确认 **公钥** （`.pub` 文件）已在服务器上为 **user** 中的账户登记。Synology 的[密钥对教程](https://kb.synology.com/en-us/DSM/tutorial/How_to_log_in_to_DSM_with_key_pairs_as_admin_or_root_permission_via_SSH_on_computers)以管理员账户为例说明了做法。该过程需要使用终端。
2. 在 **Edit Remote** 中清空 **pass**，然后点击 **Show advanced options**。
3. 在 `key_file` 中输入 **私钥** 的完整路径，例如 `C:\Users\you\.ssh\id_rsa` 或 `~/.ssh/id_rsa`。
4. 保存更改并重新打开远程。

现在您应该能看到文件夹。如果信息变为 "no key found"，说明路径指向了 `.pub` 文件或一个不是密钥的文件。

如果您的密钥有密码短语，请在 `key_file_pass` 中输入。[rclone 文档](https://rclone.org/sftp/)（截至 2026 年 12 月）称，较新 OpenSSH 格式的带密码短语密钥无法使用，但在我们用 rclone 1.76 进行的测试中可以打开。如果您的密钥被拒绝，请将它加载到电脑的 ssh-agent 中，并让 **pass** 和 `key_file` 留空。在 Windows 上，rclone 支持的代理只有 PuTTY 的 Pageant。

## 确认已修复

1. 打开远程并进入一个共享文件夹，应能列出文件。
2. 在 **Remote** 选项卡中打开 **Remote Manager**。密码被拒绝的远程会在其他远程显示存储空间的位置带有 **Sign-in failed** 标记。您的远程应该不再有这个标记。

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="RcloneView 的 Remote Manager，MEGA、Google Drive 和 Home NAS 显示存储用量圆环，SFTP 远程 Office NAS 显示锁形图标和需要留意的 Sign-in failed 标记" class="img-large img-center" />

3. 将一个小文件复制到 NAS，再复制回来。这可以证明该账户既能读取也能写入。

<RvCta title="看清 NAS 拒绝登录的原因" subtitle="RcloneView 直接显示 rclone 的信息，旁边就是 Edit Remote 按钮，并且密码被拒绝一次后就会停止。" bullets={["SFTP、FTP、WebDAV 和 SMB 远程", "在同一个表单中使用密钥文件或密码", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何预防

- **为复制单独创建一个 NAS 账户。** 这样更改您自己的密码就不会让远程失效。
- **更改密码后更新每个远程。** 同一台 NAS 的 SFTP 远程和 SMB 远程各自保存一份密码。
- **失败时收到通知。** 如果您用 Job Scheduling (PLUS — 包含在 14 天免费试用中) 在夜间复制 NAS，也请开启邮件通知。使用自己的 SMTP 服务器时免费。Remote Control (PLUS) 会将任务状态发送到 Slack、Discord 或 Telegram。

## 仍未解决？

1. 在设置中打开 **Embedded Rclone**，勾选 **Enable rclone Logging**。
2. 将 **Log level** 设为 **DEBUG**，然后重启内置的 rclone。
3. 打开一次远程，然后点击 **Open log folder**。
4. 删除主机名和用户名，并将 "handshake failed" 前后的几行发布到 [forum.rcloneview.com](https://forum.rcloneview.com)。

还可以索取服务器自身的日志。其中通常记录了拒绝登录的原因，而客户端看不到这些内容。

## FAQ

**同样的登录信息在 WinSCP 中可用，为什么这里不行？** 请比较两个应用发送的内容：用户名、端口，以及 WinSCP 是否使用了已保存的密钥。还要确认两者在同一台电脑上运行，因为只允许特定地址的服务器会区别对待两台机器。

**已经连上了，但 rclone 命令在我的 Synology 上出现奇怪的失败，为什么？** 路径请以斜杠开头，例如 `rclone lsd "Synology SFTP:/"`。[rclone 文档](https://rclone.org/sftp/)将 Synology 列为需要开头 `/` 的服务器。

**"connection refused" 是同一个问题吗？** 不是。那种情况下登录根本没有开始。请参阅[修复 SFTP 连接被拒绝和超时错误](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)。

## 哪些免费，哪些需要 PLUS

- 使用密码或密钥的 SFTP 远程：免费。
- 登录失败保护、**Edit Remote** 和 **Retry**：免费。
- 通过自己的 SMTP 服务器发送邮件通知：免费。
- Job Scheduling：PLUS。
- Remote Control（Slack、Discord、Telegram）：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

NAS 已经连上，就把它用起来：[Synology NAS 集成](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)介绍了如何将其文件夹复制到云端。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源（截至 2026 年 12 月）：** [rclone: SFTP](https://rclone.org/sftp/) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: 保护（自动封锁）](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [OpenSSH: sshd_config](https://man.openbsd.org/sshd_config)

---

**相关指南：**

- [SFTP 远程设置](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Synology 封锁了您的 IP？解除、修复、重新连接](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)
- [在家实现 3-2-1 备份：一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
