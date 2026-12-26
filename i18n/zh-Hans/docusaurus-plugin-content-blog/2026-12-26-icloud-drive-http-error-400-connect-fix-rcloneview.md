---
slug: icloud-drive-http-error-400-connect-fix-rcloneview
title: "连接 rclone 时 iCloud Drive 出现“HTTP error 400” — 可以尝试的方法"
authors:
  - kai
description: "rclone 和 RcloneView 中 iCloud Drive 出现“HTTP error 400”或“Invalid Session Token”：检查 rclone 版本、重新登录，以及用户反馈有效的方法。"
keywords:
  - '连接 rclone 时 iCloud Drive“HTTP error 400”'
  - 'rclone iCloud Invalid Session Token'
  - 'rclone iclouddrive 400 Bad Request'
  - 'rclone config reconnect icloud 错误'
  - 'rclone authSRPInit HTTP error 400'
  - 'iCloud Drive rclone Mac'
  - 'rclone iCloud user-agent 变通方法'
  - 'rclone iCloud 没有 2FA 提示'
  - 'RcloneView iCloud Drive 设置'
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - macos
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 连接 rclone 时 iCloud Drive 出现“HTTP error 400” — 可以尝试的方法

:::tip[快速解答]

- 如果消息中有 `Invalid Session Token`，请检查您的 rclone 版本。rclone 在 v1.74.0 中更换了 iCloud 登录方式，而关于这条消息的报告都来自更旧的版本。请先更新，再重新创建远程。
- 如果您使用的是 v1.74 或更高版本但仍收到 400，请用全新的远程重试。这种情况目前没有已确认的修复方法，因此本文还提供了一种在 Mac 上绕开登录的途径。
- 在 RcloneView 的 Terminal 选项卡中最多五个步骤，请将 iPhone 或其他受信任设备放在手边。每个步骤都是免费的。

:::

您在 Mac 上向 `rclone config` 输入了 Apple ID 和密码，rclone 却没有要求输入 2FA 验证码，而是停在 `HTTP error 400 (400 Bad Request)`。或者远程正常工作了一个月，现在却无法重新连接。您的密码可能没有问题：遇到此错误的一些人仍能登录 iCloud.com。

<!-- truncate -->

:::caution[iCloud Drive 是 rclone 的实验性后端]
rclone 将其列为 Tier 4“Experimental”（[rclone 支持层级](https://rclone.org/tiers/)，截至 2026 年 12 月）。每当 Apple 更改登录方式，它都可能失效或发生变化。以下方法来自更新日志的记载和用户的反馈，并不保证有效。
:::

## “HTTP error 400”是什么意思

Apple 的登录服务器在登录完成之前就拒绝了 rclone 的请求。这就是为什么常常看不到 2FA 提示。使用 `rclone config` 创建远程时，或在旧会话结束后运行 `rclone config reconnect` 时，都会出现这个错误。目前流传的消息有两种：

```
HTTP error 400 (400 Bad Request) returned body: "{\"success\":false,\"error\":\"Invalid Session Token\"}"
```

这一种充斥于 [rclone 论坛上一个有 60 条帖子的主题](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019)，时间从 2025 年 7 月到 2026 年 2 月，涉及 macOS、Linux 和 Windows。其中贴出的版本号为 v1.70 到 v1.72。

```
authSRPInit: HTTP error 400
"serviceErrors": [{"code": "-900007"}]
```

这一种（此处有删减）来自较新的登录代码。一位用户在 Apple 芯片 Mac 上使用 rclone v1.76.0 时遇到，并[于 2026 年 12 月报告](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)。

## 原因与修复方法

| 原因 | 如何检查 | 修复方法 |
|---|---|---|
| rclone 早于 v1.74.0，使用旧的登录方式 | 消息中有 `Invalid Session Token`；`rclone version` 显示 v1.73 或更低 | 更新 rclone（步骤 1 和 2） |
| 保存的会话已结束 | 远程创建约一个月；信任令牌有效期为 30 天 | 重新连接（步骤 3） |
| 远程中残留旧的登录数据 | 重新连接后出现同样的错误 | 重新创建远程（步骤 4） |
| Apple 拒绝了新登录方式的第一个请求 | 在 v1.74 或更高版本上出现 `authSRPInit` 和 `-900007` | 等待后重试，或跳过登录（步骤 4 和 5） |
| App 专用密码 | 该密码是您在 Apple 账户页面上为某个应用生成的 | 使用您常规的 Apple ID 密码。[rclone 文档](https://rclone.org/iclouddrive/)指出不接受 App 专用密码 |

## 分步修复

### 步骤 1 — 检查正在运行的是哪个 rclone

1. 查看 RcloneView 窗口的页脚。它会显示已连接的 rclone，例如 `rclone v1.76.0`。
2. 点击底部的 **Terminal** 选项卡并运行：

```
rclone version
```

现在两处都应显示 v1.74.0 或更高版本。iCloud Drive 自 v1.69 起就已存在，但 [rclone 更新日志](https://rclone.org/changelog/)在 v1.74.0（2026 年 5 月）下列出了“Replace plaintext signin with SRP authentication”。后续版本又修复了更多问题：v1.74.3 修复了启用 Advanced Data Protection 时的批准流程，v1.75.0 修复了有效 2FA 验证码以 409 失败的问题。

如果两处版本号不同，或者您是在其他终端应用中遇到 400，说明 Mac 上还有另一个可能更旧的 rclone。

### 步骤 2 — 如果 rclone 较旧，请更新

1. 更新 RcloneView 本身：**Help** 选项卡 → **Check for Updates**。当前版本捆绑 rclone v1.76.0。
2. 如果只更新 rclone，请打开 **Settings** → **Rclone Connections**，在内置连接上点击 **Self Update**，然后点击 **Install Stable**。[连接指南](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)展示了该界面。在 Linux 上无法用这种方式替换捆绑的 rclone，请改为下载新的 RcloneView 安装包。
3. 再次运行 `rclone version`。

现在您应该看到新的版本号。如果您原本就是 v1.74 或更高版本，请继续步骤 3。

### 步骤 3 — 途径 A：重新连接现有远程

第一次创建远程？请转到步骤 4。

1. 在 iPhone 上打开“设置”>“Apple 账户”>“iCloud”，开启 **Access iCloud Data on the Web**（在网页上访问 iCloud 数据）。rclone 需要此设置。
2. 在 Terminal 中运行 `rclone listremotes`，获取准确的远程名称。
3. 使用您的远程名称并在末尾加上冒号，运行：

```
rclone config reconnect icloud:
```

4. 在 `config_2fa>` 处输入验证码。手边没有 Apple 设备？输入 `sms` 即可通过短信接收。

现在命令应该会正常结束，没有错误。有几位用户提到手机上会弹出第二次 2FA 提示；对他们有效的是第一个验证码。

### 步骤 4 — 途径 B：重新创建远程

rclone 文档建议，当残留过期状态时，清除旧的登录数据，或者删除并重新创建远程。

1. 在 **Remote** 选项卡中打开 **Remote Manager** 并删除 iCloud 远程。这只会移除连接，不会删除您的文件。
2. 如果您在 Mac 上从 **New Remote** → **iCloud Drive** 开始，RcloneView 1.7.7 会提示您使用命令行：

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="macOS 版 RcloneView 的 Add iCloud Drive 对话框，提示 iclouddrive 只能通过命令行界面添加，并提供 Use CLI instead 和 Cancel 按钮" class="img-large img-center" />

3. 在 **Terminal** 选项卡中运行 `rclone config` 并输入 `n`。
4. 输入与之前相同的名称，这样已保存的作业仍能对应。在 `Storage>` 处输入 `iclouddrive`。
5. 在 `service>` 处保留 `drive`。输入您的 Apple ID，回答 `y` 以输入自己的密码，然后输入您的常规密码。
6. 高级配置回答 `n`，输入 2FA 验证码，并用 `y` 确认。输入 `q` 退出设置。

现在您应该在 **Remote Manager** 中看到该远程。[iCloud Drive 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)列出了每个提示。

仍然是 `-900007`？过一段时间再运行一次。12 月报告问题的那位用户在同一台 Mac 上尝试两次，失败的位置各不相同，所以单次失败说明不了太多。

### 步骤 5 — 途径 C：在 Mac 上跳过登录

您的 Mac 已经在 Finder 中提供了 iCloud Drive。如果您的目标是把文件转到另一个云端或 NAS，可以绕过 rclone 后端：

1. 在 Finder 中打开 **iCloud Drive**，将需要的文件夹复制到普通文件夹，例如 `~/icloud-export`。请确保 Mac 有足够的空间。
2. 等待 Finder 完成复制。
3. 在 RcloneView 中，一个窗格打开该本地文件夹，另一个窗格打开目标位置。
4. 在 **Home** 选项卡中点击 **Copy**，执行 **Dry run**，然后点击 **Run**。

现在您应该在 **Transfer** 选项卡中看到文件陆续到达。如果本地文件夹看起来是空的，说明 macOS 阻止了访问：请参阅[在 Mac 上看不到本地文件夹](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)。

## 不再有效的变通方法

- **使用随机字符串的 `--user-agent`。** 用户在 2025 年 9 月确认其有效。2025 年 11 月，发布该方法的人写道 Apple 现在似乎已将其屏蔽，之后的回复也持相同看法。
- **从源代码构建 rclone。** 这对一些人有效，对另一些人无效，而且针对的是新登录方式之前的版本。
- **从浏览器复制 Cookie 的脚本。** 直到 2026 年 2 月都有用户报告成功。它们会把您有效的 iCloud 会话交给第三方脚本，因此在考虑之前请先试用最新的 rclone。

## 确认已修复

1. 在 Terminal 中运行 `rclone lsd icloud:`。它应列出您 iCloud Drive 的顶层文件夹。
2. 在 Explorer 窗格中打开该远程，进入两三个文件夹。
3. 运行之前失败的作业。**Job History** 应显示 **Completed**。

如果列表改为以 `Missing PCS cookies` 失败，说明 400 已解决，您遇到的是另一个问题：[修复 PCS Cookie 错误](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)。

<RvCta title="在一个窗口中测试 iCloud 登录" subtitle="RcloneView 在页脚显示 rclone 版本，并在自带的 Terminal 中运行 rclone config，因此您可以在一处检查、重新连接并浏览 iCloud Drive。" bullets={["可运行 rclone config 的内置 Terminal", "页脚显示 rclone 版本", "通过我们的中继发送邮件提醒 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 避免再次发生

- **做好每月登录一次的准备。** 信任令牌有效期为 30 天（[rclone 文档](https://rclone.org/iclouddrive/)，截至 2026 年 12 月）。请在到期前把 `rclone config reconnect icloud:` 记入日历。
- **运行失败时收到通知。** 如果您使用 Job Scheduling (PLUS — 包含在 14 天免费试用中) 每晚复制 iCloud Drive，会话过期就会使备份停止。通过您自己的 SMTP 服务器发送邮件通知是免费的；RcloneView Email Relay (PLUS) 则无需服务器。

## 仍未解决？

1. 打开 **Settings** → **Embedded Rclone**，开启 **Enable rclone Logging**。
2. 将 **Log level** 设为 DEBUG，然后点击 **Restart Embedded Rclone**。
3. 再次打开 iCloud 远程，以便记录错误。如果是在设置过程中失败，请在 Terminal 中运行 `rclone config -vv` 并复制最后几行。
4. 点击 **Open log folder**。从文本中删除您的 Apple ID、Cookie 和令牌，然后连同 rclone 版本一起发布到 [RcloneView 论坛](https://forum.rcloneview.com)。

## FAQ

**是 Apple 封锁了我的账号吗？** 从报告来看并非如此。做过检查的用户在 rclone 被拒绝时仍能登录 iCloud.com。

**我收到带有 `iCloud.com.cn` 的 HTTP error 302。是同一个问题吗？** 不是。该响应涉及中国大陆的账号。2025 年 10 月，一位论坛志愿者确认 rclone 不支持这些账号。

## 哪些免费，哪些需要 PLUS

- Terminal 选项卡、Remote Manager 和 rclone 更新：免费。
- Copy 作业、Dry Run 和 Job History：免费。
- 使用您自己的 SMTP 服务器发送邮件通知：免费。RcloneView Email Relay：PLUS。
- Job Scheduling：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅 [价格](https://rcloneview.com/src/pricing.html)。

## 下一步

当 `rclone lsd icloud:` 列出您的文件夹后，趁会话仍然有效再做一份副本：[将 iCloud Drive 迁移到 Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone：iCloud Drive](https://rclone.org/iclouddrive/) · [rclone 更新日志](https://rclone.org/changelog/) · [rclone 论坛：iCloud HTTP error 400](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019) · [rclone 论坛：v1.76.0 登录失败](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)

---

**相关指南：**

- [iCloud Drive（使用 CLI 连接）](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [在 RcloneView 中使用 Terminal](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud“Missing PCS cookies from the request”（HTTP 423） — 修复方法](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)
- [将 iCloud Drive 迁移到 Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)

<CloudSupportGrid />
