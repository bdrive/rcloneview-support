---
slug: icloud-missing-pcs-cookies-error-fix-rcloneview
title: "iCloud \"Missing PCS cookies from the request\" (HTTP 423) — rclone 和 RcloneView 的修复方法"
authors:
  - casey
description: "修复 rclone 和 RcloneView 中的 iCloud \"Missing PCS cookies from the request\" (HTTP 423)：网页访问、高级数据保护批准以及干净的重新连接。"
keywords:
  - 'iCloud "Missing PCS cookies from the request" (HTTP 423) 修复'
  - '"Missing PCS cookies from the request" rclone'
  - rclone iCloud HTTP 错误 423 Locked
  - rclone iclouddrive requestPCS 错误
  - iCloud 高级数据保护 rclone
  - Access iCloud Data on the Web rclone
  - rclone config reconnect iCloud
  - RcloneView 中 iCloud Drive 远程无法使用
  - rclone iCloud trust_token cookies 重置
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud "Missing PCS cookies from the request" (HTTP 423) — rclone 和 RcloneView 的修复方法

:::tip[快速解答]

- Apple 拒绝向 rclone 提供读取 iCloud Drive 所需的额外密钥。打开 **Access iCloud Data on the Web**，在 iPhone 上批准提示，然后对该远程运行 `rclone config reconnect`。如果仍然失败，删除并重新创建远程。
- 在 RcloneView 的 **Terminal** 标签页中最多五步，需要把 iPhone 放在手边。Apple 的设置更改可能需要几个小时才能生效。
- 这里的每一步都是免费的。计划运行（PLUS）和 RcloneView Email Relay（PLUS）包含在 14 天免费试用中。

:::

你已经为 iCloud Drive 完成了 `rclone config`，2FA 验证码也被接受，远程出现在 RcloneView 中。可是第一次列出文件就失败了，显示 `HTTP error 423 (423 Locked)` 和 `"errorReason":"Missing PCS cookies from the request"`。有些人即使确信高级数据保护已关闭也会遇到它。下面说明这条消息的含义以及如何消除它。

<!-- truncate -->

## "Missing PCS cookies from the request" 是什么意思

2FA 登录会给 rclone 一个会话。读取 iCloud Drive 文件还需要来自 Apple 的 PCS Cookie。如果你开启了高级数据保护（ADP），rclone 会在 2FA 之后请求这些 Cookie，而 Apple 可能要求你先在受信任的设备上批准。如果 Cookie 一直没有到达，每个请求都会得到 HTTP 423 "Locked" 的响应。rclone 的文档这样描述：这个错误或 `requestPCS:` 错误意味着 "the ADP approval flow did not complete successfully"（[rclone: iCloud Drive 故障排除](https://rclone.org/iclouddrive/#troubleshooting)，截至 2026 年 12 月）。

Apple 方面的说明：开启 ADP 后，通过 iCloud.com 访问数据默认是关闭的，需要你自己打开（[Apple: iCloud 数据安全概览](https://support.apple.com/en-us/102651)，截至 2026 年 12 月）。

在 RcloneView 中，当你在 Explorer 窗格中打开 iCloud Drive 远程时，或者从它读取数据的作业在 Job History 中以 **Errored** 结束时，就会出现这个错误。在 **Terminal** 标签页中运行 `rclone lsd icloud:` 可以看到完整消息。

请记住，iCloud Drive 在 rclone 中是实验性后端（Tier 4，[rclone support tiers](https://rclone.org/tiers/)）。当 Apple 更改其服务时，它可能失效或发生变化；而且 RcloneView 没有为它提供表单：远程需要用 `rclone config` 创建。

## 原因与解决方法

| 原因 | 如何检查 | 解决方法 |
|---|---|---|
| **Access iCloud Data on the Web** 已关闭 | iPhone：设置 > [你的姓名]（Apple 账户）> iCloud | 打开它（第 2 步） |
| ADP 已开启，错过了受信任设备上的批准 | 设置完成后立即出错；没有在 iPhone 或 Mac 上接受批准提示 | 重新连接并批准提示（第 3 步） |
| 远程保留了过期的 Cookie 或信任令牌 | 已完成第 2 步和第 3 步，但错误依旧 | 删除并重新创建远程（第 4 步） |
| Apple 尚未应用已更改的设置 | 你在最近一天内更改了网页访问或 ADP | 等待，然后重复第 3 步或第 4 步（第 5 步） |
| 你使用的是旧版 rclone | 在 Terminal 中运行 `rclone version`；**Rclone Connections** 中的旧外部 rclone | 使用内置 rclone，或更新外部 rclone |

关于 ADP 的建议随时间有所变化。2025 年 1 月，rclone 的作者在论坛上回答说 ADP 不受支持，必须关闭（[rclone 论坛](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)）。rclone 当前的文档表示，通过批准步骤即可支持 ADP。请先尝试批准路径；关闭 ADP 作为后备方案。

## 逐步修复

### 第 1 步 — 确认是 PCS 错误

1. 在 RcloneView 中，点击底部的 **Terminal** 标签页。
2. 运行 `rclone listremotes` 查看远程的准确名称。
3. 运行 `rclone lsd icloud:`（使用你的远程名称）。

现在你应该看到 iCloud Drive 文件夹（无需修复），或者 `423 Locked` / `Missing PCS cookies from the request` 消息。其他错误（例如密码错误）请参阅[修复 iCloud Drive 同步错误](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview)。该标签页本身的用法见 [Terminal 指南](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)。

### 第 2 步 — 打开 iCloud 数据的网页访问

1. 在 iPhone 上打开 **设置**，轻点你的姓名。
2. 轻点 **iCloud**。
3. 打开 **Access iCloud Data on the Web**。

现在你应该看到开关已打开。开启 ADP 时它默认是关闭的，所以即使你从未动过它，也请检查一下。

### 第 3 步 — 路径 A：重新连接并在设备上批准

1. 让 iPhone（或其他受信任的 Apple 设备）保持解锁并放在身边。
2. 在 Terminal 中运行：

```
rclone config reconnect icloud:
```

3. 当 rclone 询问 `config_2fa` 时输入 2FA 验证码。如果想通过短信获取验证码，可以输入 `sms`。
4. 如果 iPhone 或 Mac 上出现批准提示，请批准。
5. 再次运行 `rclone lsd icloud:`。

现在你应该能看到 iCloud Drive 的顶层文件夹。如果 423 依旧，请转到第 4 步。

### 第 4 步 — 路径 B：用干净的登录重新创建远程

rclone 的文档指出，过期的认证状态可能在重新连接后仍然保留。清除 `cookies` 和 `trust_token` 字段，或者删除并重新创建远程。重新创建更简单：

1. 在 **Remote** 标签页上打开 **Remote Manager**，删除 iCloud 远程。iCloud 中的文件不受影响。
2. 在 Terminal 中运行 `rclone config`，选择 `n` 新建远程。
3. 使用与之前**相同的名称**（例如 `icloud`），这样已保存的作业仍能找到它。
4. 在 `Storage>` 处输入 `iclouddrive`。`service` 保留默认值 `drive`。输入你的 Apple ID 和常规密码（rclone 不接受 App 专用密码）。
5. 输入 2FA 验证码，批准设备上的任何提示，然后用 `y` 确认。

现在你应该能在 **Remote Manager** 中再次看到该远程，`rclone lsd icloud:` 也能列出文件夹。[iCloud Drive 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)展示了 `rclone config` 的每个提示。

如果你尝试用 **New Remote** 来完成，macOS 版 RcloneView（1.7.7）会显示下面的对话框。iCloud Drive 需要改在 Terminal 中设置。

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="macOS 版 RcloneView 在 New Remote 提供商列表上方显示的 Add iCloud Drive 对话框，提示 iclouddrive 只能通过命令行界面添加，并有 Use CLI instead 和 Cancel 按钮" class="img-large img-center" />

### 第 5 步 — 路径 C：给 Apple 一些时间，或关闭 ADP

1. 如果你刚更改了 **Access iCloud Data on the Web** 或 ADP，请等待。rclone 的作者表示，这一更改 "may not take effect immediately"，有时需要几个小时或一天，并建议清除配置后反复重新连接，直到正常工作（[论坛回答](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)）。
2. 如果在 ADP 开启的情况下路径 A 和路径 B 一直失败，可以在 iPhone 上关闭 ADP（设置 > [你的姓名] > iCloud > **Advanced Data Protection**），然后重复第 4 步。ADP 会为更多 iCloud 数据提供端到端加密（[Apple](https://support.apple.com/en-us/102651)），所以更改之前请先决定是否接受这种取舍。

rclone 论坛上有用户报告，在 ADP 已关闭且网页访问已打开的情况下仍出现同样的 423（[帖子](https://forum.rclone.org/t/missing-pcs-cookies-from-the-request-even-with-adp-disabled-prior-to-ever-using-rclone/52868)）。这种情况下，剩下可尝试的就是第 4 步和第 5 步（干净的远程，然后等待）。

## 确认已修复

1. 在 Terminal 中，`rclone lsd icloud:` 列出文件夹且没有 423。
2. 在 Explorer 窗格中打开 iCloud 远程，打开两三个文件夹。
3. 运行之前失败的作业。打开 **Job Manager**，点击它旁边的 **History** 图标，确认新的运行显示 **Completed**。

<RvCta title="无需离开应用即可重新连接 iCloud Drive" subtitle="RcloneView 在自带的 Terminal 中运行 rclone config reconnect，并通过 Explorer 和 Job History 立即显示 iCloud Drive 是否重新响应。" bullets={["运行内置 rclone 的 Terminal", "Job History 将失败的运行标记为 Errored", "带邮件提醒的计划作业（PLUS）"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何避免

- **保持网页访问开启。** 之后关闭 **Access iCloud Data on the Web** 可能会让错误再次出现。
- **预计每月重新登录一次。** 根据 [rclone 文档](https://rclone.org/iclouddrive/)，iCloud 信任令牌有效期为 30 天（截至 2026 年 12 月）；之后请再次运行 `rclone config reconnect icloud:`。
- **先预览。** 作业的免费 **Dry run** 会在复制前列出 iCloud 中的文件，因此登录失效会在正式运行前暴露出来。
- **当天就发现问题。** 通过你自己的 SMTP 服务器发送的邮件通知是免费的。RcloneView Email Relay（PLUS — 包含在 14 天免费试用中）无需 SMTP 服务器即可发送通知。如果作业通过 Job Scheduling（PLUS）在夜间运行，邮件会在下次运行之前告诉你 iCloud 远程需要处理。

## 仍未解决？

1. 打开 Settings → **Embedded Rclone**，打开 **Enable rclone Logging**。
2. 将 **Log level** 设为 DEBUG，点击 **Restart Embedded Rclone**。
3. 再次运行 `rclone lsd icloud:` 或失败的作业。
4. 点击 **Open log folder**，然后把日志（去掉你的 Apple ID）发送到 rcloneview@bdrive.com，或发布到 [RcloneView 论坛](https://forum.rcloneview.com)。

## 常见问题

**删除远程时我的 iCloud 数据会有风险吗？** 不会。在 Remote Manager 中删除远程只会移除连接设置。

**这也适用于 iCloud Photos 吗？** 在 RcloneView 中，iCloud Photos 是一个单独的只读 Beta 远程。本文介绍的是用于 iCloud Drive 的 `iclouddrive` 远程。

**可以用 App 专用密码来避免这个问题吗？** 不可以。rclone 的文档指出，只有常规 Apple ID 密码加 2FA 才有效。

## 免费功能与需要 PLUS 的功能

- Terminal 标签页、Remote Manager 和远程重新连接：免费。
- Dry Run、Job History 和 rclone 日志记录：免费。
- 使用你自己的 SMTP 服务器的邮件通知：免费。RcloneView Email Relay：PLUS。
- Job Scheduling：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

iCloud Drive 恢复响应后，继续你之前开始的任务，例如使用[将 iCloud Drive 迁移到 Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)把文件复制出来。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [Apple: iCloud 数据安全概览](https://support.apple.com/en-us/102651) · [rclone 论坛: HTTP error 423 "Missing PCS cookies from the request"](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)

---

**相关指南：**

- [iCloud Drive（使用 CLI 连接）](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [在 RcloneView 中使用 Terminal](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [将 iCloud Drive 迁移到 Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)
- [邮件 SMTP 作业通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [传输前用 Dry Run 预览同步](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)

<CloudSupportGrid />
