---
slug: google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview
title: "\"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) 使用自己的 client ID 时 — Google Drive 解决方法"
authors:
  - steve
description: "解决 RcloneView 使用你自己的 client ID 登录 Google Drive 时出现的 \"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) 错误。"
keywords:
  - '"Access blocked: This app''s request is invalid" (Error 400: redirect_uri_mismatch) 使用自己的 client ID'
  - rclone redirect_uri_mismatch Google Drive
  - Error 400 redirect_uri_mismatch rclone
  - rclone http://127.0.0.1:53682/ 重定向 URI
  - Google Drive 自己的 client ID 桌面应用
  - Access blocked This app's request is invalid rclone
  - RcloneView Google Drive client_id client_secret
  - Google Cloud 控制台 OAuth 客户端类型 rclone
  - 解决 RcloneView Google Drive 登录错误
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Access blocked: This app's request is invalid" (Error 400: redirect_uri_mismatch) 使用自己的 client ID 时 — Google Drive 解决方法

:::tip[快速回答]

- Google 拒绝登录,是因为你创建的 OAuth 客户端不接受 rclone 用来接收结果的地址 `http://127.0.0.1:53682/`。通常是因为客户端被创建为 "Web application" 而不是 **Desktop app**。
- 解决:创建一个新的 **Desktop app** 客户端(或把 `http://127.0.0.1:53682/` 添加到 Web 客户端的已获授权的重定向 URI),把新的 **client_id** 和 **client_secret** 粘贴到 RcloneView,然后重新登录。大约 6 步,无需终端。
- 添加和编辑远程是免费的。在此基础上做定时备份需要 Job Scheduling(PLUS)。

:::

你做得没错:RcloneView 提示你的 Google Drive 远程正在使用 rclone 的共享 client ID,于是你在 Google Cloud 控制台中创建了自己的 client ID。你粘贴了 ID 和密钥,单击 **Save**,浏览器却没有显示 Google 的同意屏幕,而是显示 "Access blocked: This app's request is invalid" 和 "Error 400: redirect_uri_mismatch"。你的 Drive 和 RcloneView 都没有问题;只需更改 Google 端的一项设置。

<!-- truncate -->

## "Access blocked: This app's request is invalid" 是什么意思

保存 Google Drive 远程时,RcloneView 内置的 rclone 会开始登录。它在浏览器中打开 Google 的页面,并请求 Google 把结果发回你电脑上的一个小型监听程序。rclone 会在日志中打印这个地址:`Make sure your Redirect URL is set to "http://127.0.0.1:53682/" in your custom config`([rclone 论坛](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852))。

Google 会将该地址与你输入的 ID 所对应的 OAuth 客户端进行核对。截至 2026 年 12 月,Google 的[桌面应用 OAuth 指南](https://developers.google.com/identity/protocols/oauth2/native-app)指出,重定向 URI 必须与客户端的某个已获授权的重定向 URI 完全一致;当重定向 URI 对该客户端类型无效时,也会出现 `redirect_uri_mismatch`。像 `http://127.0.0.1:port` 这样的环回地址,正是 Google 为桌面客户端描述的方式。

因此,这个错误与你创建的客户端有关,与你的 Drive 文件无关。`client_id` 为空时,rclone 使用 rclone 的共享 client ID,所以在你更改之前远程能够登录。RcloneView 本身不附带 Google client ID。

## 原因与解决方法

| 原因 | 如何检查 | 解决方法 |
|---|---|---|
| 客户端的应用类型为 "Web application",且没有重定向 URI | Google Cloud 控制台 > **Clients**:客户端类型是 Web application | 创建 **Desktop app** 客户端(第 3 步),或添加重定向 URI(第 4 步) |
| Web 客户端上的重定向 URI 不精确:`https`、`localhost`、缺少端口或末尾斜杠 | 列出的 URI 与 `http://127.0.0.1:53682/` 不同 | 改为完全一致的 `http://127.0.0.1:53682/`(第 4 步) |
| RcloneView 中的 client ID 属于另一个客户端或项目 | **Show advanced options** 中的 `client_id` 与你编辑的客户端不一致 | 从同一个客户端重新复制 **Client ID** 和 **Client secret**(第 5 步) |
| 登录在另一台机器上运行(服务器上的 rclone) | 你使用的是外部 rclone,而不是内置 rclone | 见下方 FAQ;重定向需要在运行 rclone 的机器上有浏览器 |

## 逐步解决

### 第 1 步 — 找到远程使用的 client ID

1. 在 **Remote** 选项卡上单击 **Remote Manager**,然后单击 Google Drive 远程卡片上的 **Edit**。
2. 单击 **Show advanced options**。
3. 记下 **client_id** 中的值。它以 `.apps.googleusercontent.com` 结尾。

现在你知道要在 Google Cloud 控制台中查找哪个 ID 了。

### 第 2 步 — 在 Google Cloud 控制台中检查客户端类型

1. 登录 [Google Cloud 控制台](https://console.cloud.google.com/),选择你创建客户端的项目。
2. 在左侧面板中打开 **Clients**,也就是你创建客户端的页面。
3. 找到具有该 ID 的客户端并打开。

现在你能看到它是 Desktop 客户端还是 Web application 客户端。Web 客户端是常见原因;[原始论坛帖子](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)中的用户也被建议把重定向 URI 设置为 `http://127.0.0.1:53682/`。

### 第 3 步 — 方法 A:创建 Desktop app 客户端(推荐)

这是 [rclone 指南](https://rclone.org/drive/#making-your-own-client-id)和我们的 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 指南所使用的方法。

1. 在 **Clients** 中创建新客户端。在 **Create OAuth client ID** 页面上,将 **Application type** 设为 **Desktop app**。默认的 **Name** 即可。
2. 单击 **Create**。
3. 在 **OAuth client created** 对话框中复制 **Client ID** 和 **Client secret**,或单击 **Download JSON**,然后单击 **OK**。关闭对话框后将无法再查看密钥。

现在你会在列表中看到新的 Desktop 客户端。远程正常工作后,再删除旧的 Web 客户端。

### 第 4 步 — 方法 B:向 Web 客户端添加重定向 URI

如果你想保留现有的 Web application 客户端,请使用此方法。

1. 打开客户端,找到其已获授权的重定向 URI。
2. 准确添加以下值,包括 `http`、IP 地址、端口和末尾斜杠:

```
http://127.0.0.1:53682/
```

3. 保存客户端。

现在你会看到客户端上列出了该 URI。它的 ID 和密钥保持不变,因此直接跳到第 6 步。

### 第 5 步 — 将新的 ID 和密钥粘贴到 RcloneView

1. 再次打开远程的 **Edit Remote** 对话框(第 1 步),单击 **Show advanced options**。
2. 用第 3 步中的值替换 **client_id** 和 **client_secret**。两者都要从同一个客户端复制。
3. 单击 **Save**。

要设置新远程?在 **Remote** 选项卡上单击 **New Remote**,选择 **Google Drive**,输入 **Remote name**,然后在单击 **Add Remote** 之前,填写 **Show advanced options** 下的同样两个字段。`client_id` 为空时,表单会显示共享 client ID 提示:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Add Google Drive 表单,远程名称为 Team Drive,显示关于 rclone 共享 client ID 的提示和 How to create your own client ID 链接" class="img-large img-center" />

现在你会看到浏览器打开 Google 的登录页面。

### 第 6 步 — 重新登录

1. 使用拥有该 Drive 的 Google 账号登录。如果同意屏幕的受众是 External 且应用处于 Testing 状态,该账号必须在应用的测试用户列表中。
2. 如果 Google 显示"未经验证的应用"警告,请单击 **Advanced**,然后单击 **Go to rclone (unsafe)**;Google 会显示你自己设定的应用名称。
3. 允许访问。

现在你会在浏览器中看到 rclone 的成功页面。关闭该标签页,返回 RcloneView。

## 确认已解决

- 远程可以在 Explorer 窗格中打开,并列出你的 Drive 文件夹。
- 再次打开 **Edit Remote**:`client_id` 已填写时,共享 client ID 提示不再出现。
- 做一个小测试,例如先用 **Dry run** 对一个文件夹执行 **Copy**,然后在 **Job History** 中查看结果。

<RvCta title="使用你自己的 Google client ID 登录" subtitle="RcloneView 会提示 Google Drive 远程是否仍在使用共享 client ID,并通过表单而不是 rclone config 提示来填写 client_id 和 client_secret。" bullets={["client_id 为空的远程会显示提示", "高级选项中的 client_id 和 client_secret", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何预防

- **为 rclone 客户端选择 Desktop app。** Google 的桌面应用指南将环回地址描述为该客户端类型的重定向方式,因此不存在会输错的重定向 URI。
- **注意 Testing 过期。** rclone 文档指出,应用处于 Testing 状态时,Google 的授权大约一周后会过期。上周还能用、现在却刷新失败的远程,需要的是重新登录,而不是新客户端;参见 [修复过期的 OAuth 令牌](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)。
- **知道备份何时停止。** 如果有 Job Scheduling(PLUS — 包含在 14 天免费试用中)任务每晚备份这个 Drive,登录过期会导致任务失败。通过你自己的 SMTP 服务器发送的 Email Notifications 是免费的;RcloneView Email Relay(PLUS)无需设置 SMTP 即可发送通知。

## FAQ

**我可以暂时改回共享 client ID 吗?** 可以:清空 **client_id** 和 **client_secret**,然后重新登录。2026 年 11 月 26 日,rclone 作者[宣布](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) Google 将保留共享 client ID,但从 2027 年 4 月 1 日起对其严格限速,所以请把它当作临时办法。

**我的浏览器提示无法连接到 127.0.0.1:53682。** 这是另一个问题:浏览器运行在与 rclone 不同的机器上。rclone 论坛上的一位用户被建议在运行 rclone 的机器上打开浏览器,或使用 [rclone 的远程设置](https://rclone.org/remote_setup/)。使用 RcloneView 内置的 rclone 时,浏览器会在你自己的电脑上打开。

**控制台中的 Google 账号必须拥有该 Drive 吗?** 不必。rclone 的指南说明任何 Google 账号都可以创建客户端;Drive 的所有者在第 6 步登录。

## 仍未解决?

收集日志:**Settings** > **Embedded Rclone** > 打开 **Enable rclone Logging**,将 **Log level** 设为 `DEBUG`,单击 **Restart Embedded Rclone**,再次尝试登录,然后使用 **Open log folder** 找到日志文件。删除其中的 client ID 和密钥后,发布到 [RcloneView 论坛](https://forum.rcloneview.com)。

## 哪些免费,哪些需要 PLUS

- New Remote、Edit Remote、**Show advanced options** 和共享 client ID 提示:免费。
- 手动运行的 Copy 任务、Dry Run 和 Job History:免费。
- 使用自己 SMTP 的 Email Notifications:免费。
- Job Scheduling:PLUS。
- RcloneView Email Relay:PLUS。

PLUS 功能包含在 14 天免费试用中。参见 [价格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果你还没有完成同意屏幕和范围的设置,请从第 2 步开始按照 [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) 操作;它按顺序介绍了每个界面。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google:适用于 iOS 和桌面应用的 OAuth 2.0](https://developers.google.com/identity/protocols/oauth2/native-app) · [rclone 论坛:重定向 URL 提示](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852) · [rclone 论坛:Access blocked 帖子](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)

---

**相关指南:**

- [使用你自己的 Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [在 RcloneView 中添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [解决 Google Drive 403 错误和速率限制:RcloneView 实用指南](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [用 RcloneView 管理 Google Drive 文件和云同步](https://rcloneview.com/support/blog/manage-google-drive-cloud-sync-backup-rcloneview)
- [修复云存储过期的 OAuth 令牌 — 用 RcloneView 重新连接](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)

<CloudSupportGrid />
