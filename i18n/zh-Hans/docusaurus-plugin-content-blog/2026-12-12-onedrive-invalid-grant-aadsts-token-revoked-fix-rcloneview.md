---
slug: onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview
title: "OneDrive \"invalid_grant\"(AADSTS50173 / 令牌已吊销)— 重新连接并防止再次发生"
authors:
  - alex
description: "在 rclone 和 RcloneView 中修复 OneDrive \"invalid_grant\" AADSTS50173:Microsoft 为何吊销令牌、如何让远程重新登录,以及如何防止再次发生。"
keywords:
  - 'OneDrive "invalid_grant"(AADSTS50173 / 令牌已吊销)- 重新连接并防止再次发生'
  - AADSTS50173 rclone OneDrive
  - 'rclone OneDrive "invalid_grant: maybe token expired"'
  - OneDrive the provided grant has expired due to it being revoked
  - rclone config reconnect OneDrive
  - OneDrive 修改密码后刷新令牌被吊销 rclone
  - OneDrive 令牌 90 天后过期 rclone
  - OneDrive for Business 令牌反复被吊销
  - 在 RcloneView 中重新连接 OneDrive 远程
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - rclone
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "invalid_grant"(AADSTS50173 / 令牌已吊销)— 重新连接并防止再次发生

:::tip[快速解答]

- Microsoft 吊销了远程的刷新令牌,最常见的原因是你修改了密码,或管理员吊销了你的会话。请让 OneDrive 远程重新登录;rclone 无法自行续订已吊销的令牌。
- 共四步:确认错误、找出原因、在 **Edit Remote** 中重新登录、再次运行作业。无需终端。
- 重新登录、Job History 以及通过自有 SMTP 服务器发送的电子邮件提醒都是免费的。计划运行(PLUS)和 RcloneView Email Relay(PLUS)包含在 14 天免费试用中。

:::

你的 OneDrive for Business 夜间备份已正常运行了几个月。某天早上作业失败了,远程打不开,日志里显示 `invalid_grant` 和 `AADSTS50173`。你修好了,两周后又出现了。下面说明 Microsoft 在提示什么,以及如何让修复长期有效。

<!-- truncate -->

## "invalid_grant"(AADSTS50173)是什么意思

rclone 使用 OAuth 登录 OneDrive。Microsoft 签发一个短期有效的访问令牌和一个有效期更长的刷新令牌,rclone 在后台用刷新令牌换取新的访问令牌。当该刷新令牌不再被接受时,Microsoft 就会返回 `invalid_grant`。完整消息如下:

```
AADSTS50173: The provided grant has expired due to it being revoked, a fresh auth token is needed. The user might have changed or reset their password.
```

Microsoft 的错误参考文档列出了 AADSTS50173 的这段文字([Microsoft Entra error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes),截至 2026 年 12 月)。其刷新令牌页面说明了令牌被吊销的情况:用户修改密码、自助密码重置、管理员重置密码,或管理员或用户吊销所有刷新令牌([Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens),截至 2026 年 12 月)。rclone 无法绕过这一点:远程必须在浏览器中重新登录。

在 RcloneView 中,它表现为 Job History 中状态为 **Errored** 的作业、**Log** 选项卡中的 Microsoft 消息,以及在 Explorer 中不再列出文件夹的远程。在 rclone 自身的输出中,它通常显示为 `couldn't fetch token: invalid_grant: maybe token expired? - try refreshing with "rclone config reconnect remote:"`。

## 原因与解决方法

| 原因 | 如何检查 | 解决方法 |
|---|---|---|
| 你修改或重置了 Microsoft 密码 | 修改后立即开始失败;消息中提到 "changed or reset their password" | 每次修改密码后重新登录(第 3 步) |
| 管理员吊销了你的会话或重置了你的密码 | 询问 IT;在 Microsoft Entra 管理中心,这对应你用户上的 **Revoke sessions** | 重新登录(第 3 步);询问 IT 是否为一次性操作 |
| 远程 90 天未被使用 | Job History 中约三个月没有成功的运行 | 重新登录(第 3 步);至少每月使用一次远程 |
| 组织新近要求 MFA | 消息中显示 `AADSTS50076` 并提到多重身份验证 | 重新登录(第 3 步)并在浏览器中完成 MFA |
| 你自己的应用注册缺少 `offline_access` | 你设置了 **client_id**;每次登录后约一小时远程失败 | 在应用的 API 权限中添加 `offline_access`,然后重新登录 |

90 天规则来自 [rclone 的 OneDrive 文档](https://rclone.org/onedrive/)("If you don't use rclone for 90 days the refresh token will expire"),该文档也描述了 `AADSTS50076` 的 MFA 情况。自有应用的权限列表(包括 `offline_access`)也在同一页面上。Microsoft 说明了其重要性:应用必须请求 `offline_access` 范围才能获得刷新令牌,仅有访问令牌时有效期约为一小时([Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc),截至 2026 年 12 月)。在 rclone 论坛上,一位使用大学 OneDrive 的用户几乎每天都遇到令牌被吊销;rclone 作者指出了 AADSTS50173 的文字,并建议向大学询问其令牌政策([论坛帖子](https://forum.rclone.org/t/onedrive-token-keeps-getting-revoked/15479))。另一位用户报告了使用自行注册应用时每小时失败的情况([论坛帖子](https://forum.rclone.org/t/onedrive-token-expires-in-an-hour-and-cannot-sync/52582))。

## 分步修复

### 第 1 步 — 确认是令牌问题,而不是网络问题

1. 在 **Job Manager** 中点击失败作业旁边的 **History** 图标([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job))。
2. 确认该次运行显示 **Errored**。
3. 打开底部的 **Log** 选项卡,查找 `invalid_grant` 和 `AADSTS` 代码。

现在你应该知道代码:`AADSTS50173`(已吊销)或 `AADSTS50076`(MFA)。两者都可以通过重新登录解决。如果看到的是超时或 DNS 错误,则是网络问题,不是这个问题。

### 第 2 步 — 修复前先找出原因

1. 回想一下:第一次失败前不久,你是否修改过 Microsoft 密码,或 IT 是否重置过?
2. 如果你设置了自己的 **client_id**,检查失败是否在每次登录后约一小时开始。如果是,请在 Microsoft Entra 中打开你的应用注册,进入 **API permissions**,添加 `offline_access`(Microsoft Graph,委托)。
3. 如果以上都不适用且问题反复出现,请询问 IT 是否有吊销你账户会话的策略。

现在你应该知道是重新登录就够了,还是需要先修改应用注册或由 IT 做出调整。

### 第 3 步 — 让远程重新登录

1. 在 **Remote** 选项卡中点击 **Remote Manager**,然后点击 OneDrive 远程卡片上的 **Edit**。也可以点击显示该远程的 Explorer 窗格的 **gear icon**([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings))。
2. 如果使用自己的应用,点击 **Show advanced options**,检查 **client_id** 和 **client_secret** 中仍是你的值。
3. 点击 **Save**。浏览器会打开 Microsoft 的登录页面。
4. 用拥有此 OneDrive 的账户和新密码登录,如有要求请完成 MFA。
5. 浏览器显示 rclone 的成功页面后,关闭该标签页并返回 RcloneView。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="macOS 版 RcloneView 的 Add Microsoft OneDrive 对话框,已展开高级选项:带 Leave blank normally 提示的 client_id 字段、client_secret、token、auth_url、token_url、设为 false 的 client_credentials、region global,以及 Hide advanced options" class="img-large img-center" />

上图是添加远程时的 OneDrive 表单,**Edit Remote** 中也有相同的高级字段。使用 rclone 的默认应用时,请将 **client_id** 留空。

现在你应该能在 Explorer 中再次看到远程的文件夹。如果远程仍然失败,请在 **Remote Manager** 中将其删除,再用相同名称重新添加(**+ New Remote** → **Microsoft OneDrive** → **Add Remote**),这样使用该远程名称的已保存作业可以继续工作。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="macOS 版 RcloneView 的 Add Microsoft OneDrive 表单,Remote name 字段为 Work OneDrive,另有 Launch CLI Terminal、Show advanced options 以及 Cancel 和 Add Remote 按钮" class="img-large img-center" />

更喜欢命令行?**Terminal** 选项卡可直接运行 rclone,因此 `rclone config reconnect WorkOneDrive:`(换成你的远程名称)效果相同([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/))。

### 第 4 步 — 再次运行失败的作业

1. 在 **Job Manager** 中选择该作业并点击 **Run**。
2. 在 **Transfer** 选项卡中观察,直到完成。

现在你应该在作业历史中看到一次状态为 **Completed** 的新运行。失败前已复制的文件会被跳过,因此重新运行只传输缺少的部分。

## 确认已修复

1. 在 Explorer 中浏览远程的两三个文件夹。
2. 确认 Job History 中最新的运行显示 **Completed**。
3. 如果你在第 2 步中添加了 `offline_access`,请等待一小时以上再浏览远程。它应在无需重新登录的情况下正常加载。

<RvCta title="通过表单重新连接 OneDrive" subtitle="RcloneView 可从 Edit Remote 重新执行 Microsoft 登录,并在 Job History 中显示失败的运行,因此无需 rclone config 提示即可发现并修复已吊销的令牌。" bullets={["从 Edit Remote 重新登录", "Job History 中列出 Errored 运行", "通过自有 SMTP 发送电子邮件提醒"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 防止下次再发生

- **把修改密码当作提醒。** 每次修改或重置密码都会吊销令牌。请在同一天让远程重新登录。
- **至少每月使用一次远程。** 闲置 90 天的远程会失去刷新令牌。Job Scheduling(PLUS — 包含在 14 天免费试用中)每晚运行备份,也让令牌保持使用。计划作业从 RcloneView 主窗口运行,因此请保持应用运行(可以放在系统托盘中)。
- **运行失败时收到通知。** 在 Settings → **Interfaces & Notifications** → **Email notifications** 中打开 **Send email when job completes**,将 **Email Service Type** 保持为 **Own SMTP Server**(免费),并在 **Notification recipients** 下添加你的地址。没有 SMTP 服务器?RcloneView Email Relay(PLUS)无需 SMTP 服务器即可发送邮件。计划运行的邮件需要 Job Scheduling。
- **使用自有应用?保留 `offline_access`。** 没有它就没有刷新令牌,远程每小时都会失败。

## 仍然无法解决?

收集日志并寻求帮助:

1. 打开 Settings → **Embedded Rclone**,开启 **Enable rclone Logging**。
2. 将 **Log level** 设为 DEBUG。
3. 点击 **Restart Embedded Rclone**。
4. 再次运行失败的作业。
5. 点击 **Open log folder** 找到文件,删除其中的令牌和密码后发送到 rcloneview@bdrive.com,或发布到 [RcloneView 论坛](https://forum.rcloneview.com)。

## FAQ

**把 rclone.conf 复制到第二台电脑会导致这个问题吗?** 仅此一点不会。Microsoft 表示,刷新令牌每次使用时都会替换为新令牌,旧令牌在使用时不会被吊销([Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens))。吊销来自上面列出的密码和管理员事件。

**我会丢失文件或作业设置吗?** 不会。重新登录只会替换令牌。文件仍在 OneDrive 中,作业仍指向同一个远程名称。

## 哪些免费,哪些需要 PLUS

- Edit Remote、Remote Manager 和重新登录:免费。
- Job History、Log 选项卡和 Terminal 选项卡:免费。
- 使用自有 SMTP 服务器的电子邮件通知:免费。RcloneView Email Relay:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

现在就设置电子邮件提醒,这样下次令牌被吊销时,当天早上就能在收件箱中看到:[电子邮件 SMTP 作业通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Microsoft Entra 身份验证和授权错误代码](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Microsoft 标识平台中的刷新令牌](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [Microsoft 标识平台中的范围和权限](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc) · [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)

---

**相关指南:**

- [在 RcloneView 中添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [电子邮件 SMTP 作业通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [修复 OneDrive 429 限流错误](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)

<CloudSupportGrid />
