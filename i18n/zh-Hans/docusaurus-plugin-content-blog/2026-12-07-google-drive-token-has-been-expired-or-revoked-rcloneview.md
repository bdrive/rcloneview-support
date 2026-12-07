---
slug: google-drive-token-has-been-expired-or-revoked-rcloneview
title: "Google Drive \"Token has been expired or revoked\" — 令牌为何 7 天后失效及解决方法"
authors:
  - morgan
description: "在 rclone 和 RcloneView 中修复 Google Drive \"Token has been expired or revoked\"：为什么处于 Testing 状态的 OAuth 应用会在 7 天后失效，以及如何发布应用并重新登录。"
keywords:
  - 'Google Drive "Token has been expired or revoked" - 令牌为何 7 天后失效及解决方法'
  - '"Token has been expired or revoked" rclone'
  - rclone Google Drive 令牌每 7 天失效
  - rclone invalid_grant Google Drive
  - Google OAuth 应用 Testing 发布状态
  - 为 rclone 发布 Google Cloud OAuth 应用
  - rclone config reconnect Google Drive
  - rclone 自有 client ID 令牌过期
  - RcloneView Google Drive 远程 重新登录
  - rclone Google Drive refresh token 被撤销
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - rclone
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "Token has been expired or revoked" — 令牌为何 7 天后失效及解决方法

:::tip[快速解答]

- 如果你创建了自己的 Google Drive client ID，并让 OAuth 应用停留在 **Testing** 状态，Google 会在 7 天后使其登录失效。在 Google Cloud 控制台中发布应用，然后让远程重新登录。
- 五个步骤：检查远程、检查发布状态、发布（或接受每周重新登录），然后从 **Edit Remote** 重新登录。无需终端。
- 重新登录、client ID 提示以及通过自有 SMTP 服务器发送的邮件通知均免费。计划任务（PLUS）和 RcloneView Email Relay（PLUS）包含在 14 天免费试用中。

:::

你按照建议为 rclone 创建了自己的 Google Drive client ID，一切运行正常。一周后，夜间复制失败，`rclone lsd` 报错，日志显示 `Token has been expired or revoked`。你什么都没改，令牌为什么失效了？又该如何避免每周一都重复发生？

<!-- truncate -->

## "Token has been expired or revoked" 是什么意思

rclone 通过 OAuth 登录 Google Drive。Google 发放一个短期的 access token 和一个长期的 refresh token，rclone 会在后台用 refresh token 换取新的 access token。当这个 refresh token 不再有效时，Google 就会返回这个错误。rclone 自身无法修复，远程必须在浏览器中重新登录。

7 天的规律有一个文档明确的原因。Google 的 OAuth 文档写道，"OAuth 同意屏幕配置为外部用户类型且发布状态为 'Testing'"的项目"会获得 7 天后过期的 refresh token"（[Google Identity: refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration)，截至 2026 年 12 月）。rclone 的 Drive 文档说得更直白：在 Testing 状态下，"所有授权都会在一周后过期"（[rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)）。

在 RcloneView 中，它表现为 Job History 中状态为 **Errored** 的任务，以及 **Log** 标签页中的 Google 消息。同一个远程在资源管理器中也无法加载。

## 原因与解决方法

| 原因 | 如何检查 | 解决方法 |
|---|---|---|
| 自有 client ID 的 OAuth 应用为 **External** 且仍处于 **Testing** | Google Cloud 控制台 → **Audience** 显示 **Publishing status** 为 Testing；失败发生在上次登录后约一周 | 发布应用（第 3 步），然后重新登录（第 5 步） |
| 你在 Google 账号中移除了应用的访问权限 | 该应用已不在 Google 账号的有权访问的第三方应用列表中 | 重新登录（第 5 步） |
| 远程六个月未使用 | Job History 中数月没有成功运行 | 重新登录（第 5 步） |
| 同一 client ID 下同一 Google 账号登录超过 100 次 | 你在多台电脑或多个远程上登录了同一账号；Google 会在不提示的情况下丢弃最旧的令牌 | 在失败的机器上重新登录，并重复使用一个远程而不是新建 |
| Google Workspace 管理员限制了访问 | 浏览器登录停在 `admin_policy_enforced` | 请管理员允许该应用；你这边无法绕过 |

六个月和 100 个令牌的规则来自同一个 [Google 页面](https://developers.google.com/identity/protocols/oauth2#expiration)；管理员的情况在 rclone 论坛帖子 [GDrive: Token has been expired or revoked](https://forum.rclone.org/t/gdrive-token-has-been-expired-or-revoked/26080) 中有报告。

## 分步修复

### 第 1 步 — 检查远程使用的 client ID

1. 在 **Remote** 标签页中，点击 **Remote Manager**。
2. 点击 Google Drive 远程卡片上的 **Edit**（或点击显示该远程的资源管理器窗格的 **gear icon**）。参见 [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)。
3. 点击 **Show advanced options**，查看 **client_id**。

现在你会看到两种情况之一。如果看到提示说 rclone 的共享 client ID 可能很慢或返回 403，并附有 **How to create your own client ID** 链接，说明 `client_id` 为空。这种情况下 7 天 Testing 规则不是原因：请检查表格中的其他行，然后转到第 5 步。如果 `client_id` 中有以 `.apps.googleusercontent.com` 结尾的值，请继续第 2 步。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Windows 深色模式下的 RcloneView Add Google Drive 对话框，显示关于 rclone 共享 client ID 的提示、How to create your own client ID 链接以及远程名称 Team Drive" class="img-large img-center" />

只要 `client_id` 为空，同样的提示就会出现在 **Add Google Drive**（上图）和 **Edit Remote** 中。

### 第 2 步 — 在 Google Cloud 中检查发布状态

1. 打开 [Google Cloud 控制台](https://console.cloud.google.com/)，选择包含你的 client ID 的项目。
2. 点击左侧面板中的 **Audience**。

现在你会看到 **Publishing status**。如果为 **Testing**，且你的账号在 **Test users** 下，就证实了 7 天过期。如果用户类型为 **Internal**（Google Workspace），则没有发布状态，此原因不适用。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Google Cloud Audience 页面，Publishing status 为 Testing，Publish app 按钮呈灰色，Add users 面板中有一名测试用户" class="img-large img-center" />

### 第 3 步 — 方案 A：发布应用

1. 在 **Audience** 页面上，点击 **Publish app** 并确认。
2. 如果 **Publish app** 呈灰色（"To publish your app, you must complete your configuration on the Branding page"），打开 **Branding**，填写应用主页、隐私政策链接和已授权域名，保存后返回 **Audience**。

现在 **Publishing status** 显示为 In production。对于不足 100 名用户的个人使用，通常无需 Google 应用验证；登录时会看到 "unverified app" 警告，接受即可（[rclone 的 Drive 文档](https://rclone.org/drive/#making-your-own-client-id)）。你现有的令牌是在 Testing 状态下发放的，所以请在第 5 步重新登录，获取没有 7 天限制的令牌。

### 第 4 步 — 方案 B：保持 Testing 并每周登录

如果无法填写 Branding 页面，就让应用保持 **Testing**，大约每周重复一次第 5 步。在 rclone 论坛上，当 Branding 检查阻止发布时，有用户建议保持 Testing，并把自己的账号加入 **Test users**（[论坛帖子](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)）。

现在你知道自己的安排了：方案 A 只需一次，方案 B 每周一次。

### 第 5 步 — 让远程重新登录

1. 再次打开 Google Drive 远程的 **Edit Remote**（第 1 步）。
2. 点击 **Save**。浏览器会打开 Google 的登录页面。
3. 使用拥有该 Drive 的 Google 账号登录。如果你选择了 **External**，该账号必须在 **Test users** 中。
4. 如果 Google 显示 "unverified app" 警告，点击 **Advanced**，然后点击 **Go to rclone (unsafe)**（Google 在此处显示你自己的应用名称）。
5. 当浏览器显示 rclone 的成功页面时，关闭该标签页并返回 RcloneView。

现在远程的文件夹应会在资源管理器中重新加载。如果远程仍然失败，请使用相同的 client ID 和 secret 添加一个新的 Google Drive 远程，然后在 **Remote Manager** 中删除旧远程，正如[自有 client ID 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)所述。

更喜欢命令行？**Terminal** 标签页可直接运行 rclone，因此 `rclone config reconnect gdrive:`（换成你的远程名称）也能完成同样的重新登录（[rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)）。

## 确认已修复

1. 在资源管理器窗格中打开远程，浏览两三个文件夹。
2. 运行之前失败的任务。在 Job History 中，新的运行应显示 **Completed**。
3. 如果你在第 3 步发布了应用，真正的检验在下周：任务在第 7 天之后无需重新登录仍持续运行。

<RvCta title="通过表单让 Google Drive 重新登录" subtitle="RcloneView 会标记没有自有 client ID 的 Google Drive 远程，并从 Edit Remote 重新执行 Google 登录，无需 rclone config 提示。" bullets={["client_id 为空的远程会显示提示", "Job History 将失败的运行标记为 Errored", "带邮件提醒的计划运行 (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何预防

- **发布应用**（第 3 步）。从根源上消除每周过期。
- **当天就收到通知。** 使用自有 SMTP 服务器的邮件通知是免费的，任务结束时会发送邮件，这样失败的运行会出现在收件箱中，而不是一周后才发现。没有 SMTP 服务器？RcloneView Email Relay（PLUS — 包含在 14 天免费试用中）无需 SMTP 即可发送邮件。
- **按计划运行。** Job Scheduling（PLUS）每晚运行备份；计划运行的邮件需要它。Remote Control（PLUS）也可以把任务状态发布到 Slack、Discord 或 Telegram。

在用共享 client ID？rclone 作者于 2026 年 11 月 26 日表示，Google 将保留 rclone 的内置 client ID，但从 2027 年 4 月 1 日起会严格限速（[rclone 论坛](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)）。创建并发布自己的 client ID 可以同时解决这两个问题。

## 仍未解决？

收集日志并寻求帮助：

1. 打开 Settings → **Embedded Rclone**，开启 **Enable rclone Logging**。
2. 将 **Log level** 设为 DEBUG。
3. 点击 **Restart Embedded Rclone**。
4. 再次运行失败的任务。
5. 点击 **Open log folder** 找到文件，发送到 rcloneview@bdrive.com，或（去除敏感信息后）发布到 [RcloneView 论坛](https://forum.rcloneview.com)。

## 常见问题

**如果令牌在 Crypt 远程下失效，加密数据会丢失吗？** 不会。Crypt 远程包裹着 Google Drive 远程；Drive 远程重新登录后，Crypt 视图使用相同的密码即可正常工作。

**这个方法对 Google 高级保护（Advanced Protection）账号有效吗？** 可能无效。rclone 论坛上有用户报告，高级保护在 Testing 和正式发布状态下都以 `Error 400: policy_enforced` 阻止了未经验证的 client ID（[报告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)）。

## 免费功能与需要 PLUS 的功能

- Edit Remote、重新登录以及共享 client ID 提示：免费。
- Job History、Log 标签页和 Terminal 标签页：免费。
- 使用自有 SMTP 服务器的邮件通知：免费。RcloneView Email Relay：PLUS。
- Job Scheduling 和 Remote Control（Slack、Discord、Telegram）：PLUS。

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果你还没有创建自己的 client ID，或想以已发布应用的方式重新创建，请按步骤参阅[使用你自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [Google Identity: Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2#expiration) · [rclone: Google Drive](https://rclone.org/drive/#making-your-own-client-id) · [rclone 论坛：Google Drive and Google Photos users — action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**相关指南：**

- [使用你自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [在 RcloneView 中添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [为 rclone 创建 Google Drive client ID — 分步指南](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [邮件 SMTP 任务通知 — 随时掌握同步状态](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
