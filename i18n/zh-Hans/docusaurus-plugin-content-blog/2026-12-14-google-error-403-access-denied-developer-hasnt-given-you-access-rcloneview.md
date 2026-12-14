---
slug: google-error-403-access-denied-developer-hasnt-given-you-access-rcloneview
title: "使用自己的 client ID 时出现 Google \"Error 403: access_denied\"(应用未验证 / 无开发者访问权限)— Google Drive 修复方法"
authors:
  - tayson
description: "修复 RcloneView 使用自己的 client ID 登录 Google Drive 时出现的 Google \"Error 403: access_denied\":将账号添加为测试用户,或发布应用。"
keywords:
  - 'Google "Error 403: access_denied" 应用未验证 无开发者访问权限 自己的 client ID'
  - The developer hasn't given you access to this app rclone
  - Error 403 access_denied rclone Google Drive
  - rclone Google Drive 测试用户 OAuth 同意屏幕
  - Google Drive 自己的 client ID access denied 修复
  - app is currently being tested and hasn't been verified by Google
  - RcloneView Google Drive client_id 登录错误
  - 为 rclone 发布 Google OAuth 应用
  - Google Cloud 控制台 Audience 测试用户
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 使用自己的 client ID 时出现 Google "Error 403: access_denied"(应用未验证 / 无开发者访问权限)— Google Drive 修复方法

:::tip[快速解答]

- Google 阻止登录,是因为你选择的 Google 账号不在你所创建 OAuth 应用的 **Test users** 列表中,而该应用仍处于 **Testing** 状态。
- 修复:在 Google Cloud 控制台中打开 **Audience**,点击 **+ Add users**,准确添加拥有该 Drive 的 Gmail 或 Workspace 地址,然后在 RcloneView 中重新登录该远程。共 4 步,无需终端。
- 编辑远程和登录是免费的。按时间表运行 Drive 备份需要使用 Job Scheduling(PLUS)。

:::

你刚开始接触云备份,听从建议不再使用 rclone 的共享 client ID,并在 Google Cloud 控制台中创建了自己的 client ID。然后 RcloneView 打开了浏览器,你选择了 Google 账号,Google 却返回了一个红色页面,而不是同意屏幕。好消息是:你的 Drive 和远程都没问题。Google 只是在检查一个你还没有填写的列表。

<!-- truncate -->

## "Error 403: access_denied" 是什么意思

完整消息如下:

```
Error 403: access_denied
The developer hasn't given you access to this app. It's currently being tested and it hasn't been verified by Google. If you think you should have access, contact the developer.
```

这里的"开发者"就是你自己。创建 client ID 时,你也在同意屏幕上创建了一个小型 OAuth 应用,它的发布状态从 **Testing** 开始。截至 2026 年 12 月,Google 帮助页面 [Manage App Audience](https://support.google.com/cloud/answer/15549945) 指出,处于 Testing 状态的 External 应用只能由其列出的测试用户使用,最多 100 个。其他账号都会被这个 403 拒绝。

rclone 论坛上一位使用个人 Google One 账号登录的用户就遇到了这种情况:回答者解释说,个人账号始终是 External,Testing 应用需要将该账号添加为测试用户([论坛帖子](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814))。

该错误出现在你在 RcloneView 中点击 **Save** 或 **Add Remote** 之后的 Google 登录步骤。RcloneView 本身没有经过验证的 Google 应用;登录始终使用远程中填写的 client ID,该字段为空时则使用 rclone 的共享 client ID。

## 原因与修复

| 原因 | 检查方法 | 修复 |
|---|---|---|
| 从未将账号添加为测试用户 | **Audience** 显示 **Publishing status** 为 **Testing**,且 **Test users** 下没有你的地址 | 添加它(第 2 步) |
| 在浏览器中选择了另一个 Google 账号 | 账号选择器显示了多个账号,你点击的不是 Drive 所有者 | 重新登录并选择测试用户(第 3 步) |
| 测试用户被添加到了另一个项目 | 控制台顶部所选的项目不是 **Clients** 列表中包含你 client ID 的项目 | 切换项目,然后在那里添加用户(第 1–2 步) |
| client ID 属于别人的项目 | 你从朋友或教程中复制了 ID | 创建你自己的客户端(参见第 1 步中的指南) |

## 分步修复

### 第 1 步 — 找到 client ID 所属的项目

1. 在 RcloneView 中打开 **Remote** 选项卡,点击 **Remote Manager**,然后点击 Google Drive 远程上的 **Edit**。
2. 点击 **Show advanced options**,复制 **client_id** 中的值(以 `.apps.googleusercontent.com` 结尾)。
3. 登录 [Google Cloud 控制台](https://console.cloud.google.com/),在顶部选择你的项目,然后在左侧面板中打开 **Clients**。

现在你应该能看到具有相同 ID 的客户端。如果没有匹配项,请切换项目直到找到为止。如果你从未创建过客户端,请先按照 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 操作;它会逐一介绍控制台的每个界面。

### 第 2 步 — 方案 A:将 Drive 所有者添加为测试用户

1. 在同一项目中,点击左侧面板中的 **Audience**。
2. 在 **Test users** 下,点击 **+ Add users**。
3. 输入拥有该 Drive 的 Google 账号的电子邮件地址(与 Gmail 中显示的完全一致),然后点击 **Save**。

现在你应该能在 **Test users** 下看到该地址,而 **Publishing status** 仍显示 **Testing**。我们的 [client ID 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)第 4 步展示了这个页面。

### 第 3 步 — 在 RcloneView 中重新登录远程

1. 回到 RcloneView,再次打开 Google Drive 远程的 **Edit Remote** 并点击 **Save**。浏览器会打开 Google 的登录页面。
2. 选择刚刚添加的账号。如果浏览器登录了多个 Google 账号,请在点击前确认地址。
3. 现在 Google 显示的是"unverified app"警告,而不是 403。对于你自己的 Testing 应用,这是正常的:点击 **Advanced**,然后点击 **Go to rclone (unsafe)**(Google 会显示你设置的应用名称),并允许访问。
4. 出现 rclone 的成功页面后,关闭该标签页。

不是编辑而是新增远程?在 **Remote** 选项卡上使用 **New Remote**,选择 **Google Drive**,输入 **Remote name**,打开 **Show advanced options**,粘贴 **client_id** 和 **client_secret**,然后点击 **Add Remote**。当 **client_id** 仍为空时,表单会提示 rclone 的共享 client ID 可能较慢或返回 403:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="深色模式下的 RcloneView Add Google Drive 表单,远程名称为 Team Drive,显示 rclone 共享 client ID 提示和 How to create your own client ID 链接" class="img-large img-center" />

### 第 4 步 — 方案 B:改为发布应用(可选)

一个人使用的话,方案 A 就足够了。如果你厌倦了每周重新登录,发布应用就很值得,因为截至 2026 年 12 月,Google 的 [Manage App Audience](https://support.google.com/cloud/answer/15549945) 页面指出,测试用户的授权在同意后七天过期。

1. 打开 **Branding**,填写 **Publish app** 按钮所要求的内容:应用主页、隐私政策链接和已授权的域名。
2. 打开 **Audience** 并点击 **Publish app**。
3. 按第 3 步重新登录远程。

现在你应该能在 **Audience** 上看到正式发布状态。登录时 Google 仍会显示"unverified app"警告,对于你自己的应用可以接受;rclone 的指南 [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) 介绍了详细信息。

## 确认已修复

1. 远程在资源管理器窗格中打开,并列出 Drive 的顶层文件夹。
2. 再次打开 **Edit Remote**:**client_id** 已填写,共享 client ID 提示消失。
3. 将一个小文件夹复制到电脑,并在窗口底部的 **Transfer** 选项卡中观察:它应在 **Completed at** 列中显示时间并完成。

<RvCta title="无需提示,粘贴你自己的 Google client ID" subtitle="RcloneView 会标记仍在使用共享 client ID 的 Google Drive 远程,并让你在表单中输入 client_id 和 client_secret,而不是使用 rclone config 提示。" bullets={["client_id 为空的远程会显示提示", "Edit Remote 会重新打开 Google 登录", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何避免

- **提前添加所有账号。** 如果伴侣的 Drive 或第二个 Gmail 的 Drive 也会使用同一个 client ID,请在首次登录前将每个地址都添加到 **Test users** 下。[rclone 论坛](https://forum.rclone.org/t/clientid-automation-winter-is-coming-deadline-closing-in/54145)上引用的 rclone 公告指出,你只需要一个 client ID 和 secret,可以将其添加到所有 Google Drive 远程。
- **为 7 天过期做好准备。** 在 Testing 状态下,登录一周后失效,远程将停止刷新。后续文章 [Google Drive "Token has been expired or revoked"](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview) 介绍了两种解决方法。
- **及时获知备份失败。** 一旦使用 Job Scheduling(PLUS — 包含在 14 天免费试用中)每晚运行 Drive 复制,过期的登录会让作业悄无声息地失败。通过你自己的 SMTP 服务器发送的 Email Notifications 是免费的;RcloneView Email Relay(PLUS)无需设置 SMTP 即可发送。
- **先预览。** 在大规模首次复制之前,运行 **Dry Run**(免费)并查看文件列表。

## 常见问题

**我必须让 Google 验证我的应用吗?** 自己使用则不需要。在[关于此错误的 rclone 论坛帖子](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)中,回答者解释说,只要你的账号是测试用户,Testing 应用就能正常工作,而漫长的应用验证流程是在将应用切换到正式发布时才需要的。我们的 [client ID 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)补充说,个人使用(少于 100 个用户)通常不需要验证:登录时接受"unverified app"警告即可。

**我使用 Google Workspace。可以跳过测试用户吗?** 如果所有登录的人都属于你的组织,你可以在配置同意屏幕时将受众设置为 **Internal**;Internal 应用不需要测试用户,也没有 Testing 状态。

**警告页面会显示"rclone"吗?** 它显示你在同意屏幕上输入的 **App name**,所以如果你将应用命名为 `rclone`,链接会显示为 **Go to rclone (unsafe)**。

## 仍然无法解决?

开启日志:**Settings** > **Embedded Rclone** > **Enable rclone Logging**,将 **Log level** 设置为 DEBUG,点击 **Restart Embedded Rclone**,重新登录,然后点击 **Open log folder**。从文件中删除 client secret 和令牌后,将其发布到 [RcloneView 论坛](https://forum.rcloneview.com)。

## 哪些免费,哪些需要 PLUS

- New Remote、Edit Remote、**Show advanced options** 和共享 client ID 提示:免费
- 手动 Copy 作业、Dry Run 和 Job History:免费
- 通过你自己的 SMTP 服务器发送的 Email Notifications:免费
- Job Scheduling:PLUS
- RcloneView Email Relay:PLUS

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

登录正常后,为你的 Drive 设置第一个真正的备份:[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 展示了从源到计划的四个作业步骤。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [rclone 论坛:Error 403 access_denied 帖子](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)

---

**相关指南:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Google Drive "Token has been expired or revoked" — 令牌为何 7 天后失效及修复方法](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)
- [用 rclone 访问 Google Drive 很慢或出现 403?原因很可能是你的 client ID](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [750 GB 后 Google Drive 出现 "User rate limit exceeded":每日上传限额详解](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
