---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "为 rclone 创建你自己的 Google Drive 客户端 ID — 分步指南 (2026)"
authors:
  - tayson
description: "分步为 rclone 创建你自己的 Google Drive 客户端 ID:Google Cloud 设置、测试用户、Testing 状态的 7 天限制,以及如何在 RcloneView 中填入。"
keywords:
  - 为 rclone 创建自己的 Google Drive 客户端 ID
  - rclone Google Drive 客户端 ID
  - rclone client_id client_secret
  - rclone 共享客户端 ID 停用
  - Google Drive OAuth 客户端 桌面应用
  - Google OAuth Testing 7 天 令牌过期
  - rclone access_denied 测试用户
  - rclone redirect_uri_mismatch Google Drive
  - rclone Google Drive 403 userRateLimitExceeded
  - RcloneView Google Drive 客户端 ID
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 为 rclone 创建你自己的 Google Drive 客户端 ID — 分步指南 (2026)

:::tip[快速解答]

- 在 Google Cloud 控制台中创建一个 **Desktop app** 类型的 OAuth 客户端,把它的 `client_id` 和 `client_secret` 粘贴到你的 Google Drive 远端中,然后重新登录 Google。
- 共 8 步:5 步在 Google Cloud 控制台,3 步在 RcloneView,无需使用终端。请准备好一个 Google 账号和 RcloneView 1.7 或更高版本。
- RcloneView 这部分(共享客户端 ID 提示、New Remote、Edit Remote)是免费的。如果之后要复制超过 Google 每日上传上限的数据,作业计划(PLUS)会有帮助。

:::

你在终端中运行 rclone,而你的 Google Drive 远端的 `client_id` 仍然为空,那么它使用的是 rclone 的共享客户端 ID。很多用户共用这个 ID 的请求配额,因此列表可能很慢,或因 403 错误而失败,rclone 现在要求每个人创建自己的客户端 ID。下文先在 Google Cloud 控制台中操作,再在 RcloneView 中配置同一个远端,无需 `rclone config` 的交互提示。

<!-- truncate -->

## 开始之前

- 一个用于创建 Google Cloud 项目的 Google 账号(不必是该 Drive 的所有者),以及每个要连接 Drive 的账号的电子邮箱。
- Windows、macOS 或 Linux 上的 RcloneView 1.7 或更高版本。如果步骤 1 中没有看到提示,请从[下载页面](https://rcloneview.com/src/download.html)更新。
- 位于其他机器上的远端:Remote Manager 中的 **Import remotes from a file…**(PLUS — 包含在 14 天免费试用中;Remote Import & Export 另有 7 天试用)可读取复制过来的 `rclone.conf`。

为什么现在要做:截至 2026 年 12 月,rclone 的[文档](https://rclone.org/drive/#making-your-own-client-id)称共享客户端 ID "is being retired"(正在被淘汰);2026 年 11 月 26 日,rclone 作者[发帖](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)表示,Google 将改为从 2027 年 4 月 1 日起对它实施严格的速率限制。

想看视频?这段 3 分钟的视频演示了同样的步骤。

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

## 步骤 1 — 找出使用共享客户端 ID 的远端

1. 打开 **Remote** 选项卡,点击 **Remote Manager**,然后在某个 Google Drive 远端卡片上点击 **Edit**。
2. 查找提示:该远端没有 `client_id`,使用的是 rclone 的共享客户端 ID,并带有链接 **How to create your own client ID**。新建远端时,**Add Google Drive** 会显示同样的提示。
3. 对每个 Google Drive 远端重复上述操作。在终端中,如果 `rclone config show gdrive:` 的输出没有 `client_id` 这一行,含义相同。

现在你应该有了待处理的清单。一个客户端 ID 可以供所有远端使用,但每个远端都必须重新登录([rclone 公告](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005))。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView 的 Add Google Drive 对话框,显示该远端使用 rclone 共享客户端 ID 的提示、How to create your own client ID 链接,以及远端名称 Team Drive" class="img-large img-center" />

## 步骤 2 — 创建项目并启用 Google Drive API

步骤 2–6 参照我们的指南[使用你自己的 Google Drive 客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)。

1. 在 [Google Cloud 控制台](https://console.cloud.google.com/)中打开项目选择器并创建项目:在 **Project name** 中输入 `rcloneview-client-id` 之类的名称,然后点击 **Create**。
2. 选中该项目后,搜索 **Google Drive API**,打开它并点击 **Enable**。

现在你应该能看到该项目已启用此 API。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="带有 Enable 按钮的 Google Drive API 产品详情页" class="img-large img-center" />

## 步骤 3 — 配置 OAuth 同意屏幕

1. 转到 **APIs & Services** › **Credentials**(不是 **Create credentials**)。点击 **Configure consent screen**,然后点击 **Get started**。
2. 在 **App Information** 下,在 **App name** 中输入 `rclone` 之类的名称,选择一个 **User support email**,然后点击 **Next**。
3. 在 **Audience** 下选择 **External**,然后点击 **Next**。仅在组织内部使用的 Google Workspace 账号可以选择 **Internal** 并跳过步骤 5。
4. 在 **Contact Information** 下输入你的电子邮箱,然后点击 **Next**。在 **Finish** 下勾选 **I agree to the Google API Services User Data Policy**,点击 **Continue**,再点击 **Create**。

现在你应该能在控制台左上角看到你的应用名称。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="项目配置向导的 Audience 步骤,有 Internal 和 External 两个选项,已选中 External" class="img-large img-center" />

## 步骤 4 — 添加三个 Google Drive 范围

1. 点击 **Data Access**,然后点击 **Add or remove scopes**。
2. 在 **Manually add scopes** 下粘贴下面三个范围,依次点击 **Add to table** 和 **Update**。
3. 点击 **Data Access** 底部的 **Save**。不点击的话,这些范围不会被保存。

```
https://www.googleapis.com/auth/docs
https://www.googleapis.com/auth/drive
https://www.googleapis.com/auth/drive.metadata.readonly
```

现在你应该能在 **Your sensitive scopes** 和 **Your restricted scopes** 下看到它们。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Update selected scopes 面板,三个 Google Drive 范围已粘贴到 Manually add scopes 中" class="img-large img-center" />

## 步骤 5 — 将自己添加为测试用户并选择发布状态

1. 点击 **Audience**。在 **Test users** 下点击 **+ Add users**。
2. 输入每个要连接 Drive 的账号的电子邮箱,然后点击 **Save**。

现在你应该能看到 **Publishing status** 为 **Testing**,并且列出了你的邮箱地址。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Audience 页面,Publishing status 为 Testing,Publish app 按钮呈灰色不可用,Add users 面板中有一位测试用户和 Save 按钮" class="img-large img-center" />

截至 2026 年 12 月,Google 的 [Manage App Audience](https://support.google.com/cloud/answer/15549945) 页面对这两种状态的说明如下:

| | Testing | In production |
|---|---|---|
| 谁可以登录 | 仅限列出的测试用户(最多 100 人) | 任何 Google 账号 |
| 登录有效期 | 自同意起 7 天,包括刷新令牌 | 没有 7 天过期限制 |
| 登录时的警告 | 有 | 有,直到 Google 验证该应用 |
| 需要 | 一个测试用户 | 完成 **Branding** 页面后点击 **Publish app** |

**Publish app** 会一直是灰色,直到 **Branding** 中填写了应用首页、隐私权政策链接和授权网域。先从立即可用的 **Testing** 开始,如果每周重新登录太麻烦,之后再发布。

## 步骤 6 — 创建 Desktop app 客户端并保存密钥

1. 点击 **Clients** 并创建客户端。在 **Create OAuth client ID** 中,将 **Application type** 设为 **Desktop app**,保留默认的 **Name**,然后点击 **Create**。
2. 在 **OAuth client created** 中复制 **Client ID** 和 **Client secret**,或点击 **Download JSON**。然后点击 **OK**。

现在你应该已把这两个值保存在浏览器之外。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="OAuth client created 对话框,显示 Client ID、被遮盖的 Client secret、密钥之后无法再次查看的警告,以及 Download JSON 和 OK 按钮" class="img-large img-center" />

请在点击 **OK** 之前复制:截至 2026 年 12 月,Google 的 [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) 页面说明,密钥 "will not be visible or accessible again"(之后无法再查看或访问)。如果丢失,可以为该客户端添加新密钥,或创建新的客户端。同一页面还提到,Google 会删除闲置六个月的客户端。

## 步骤 7 — 在 RcloneView 中填入客户端 ID

对于已有的远端([编辑远端设置](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)):

1. 在 **Remote Manager** 中,点击该远端卡片上的 **Edit**。
2. 点击 **Show advanced options**。
3. 将值粘贴到 **client_id** 和 **client_secret** 中,然后点击 **Save**。

对于新远端:点击 **+ New Remote** › **Google Drive**,输入 **Remote name**,点击 **Show advanced options**,粘贴两个值,然后点击 **Add Remote**。

现在,一旦 **client_id** 有了值,你应该会看到提示消失。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="已填写 client_id 和 client_secret 的 Edit Google Drive 对话框,共享客户端 ID 的提示已消失" class="img-large img-center" />

## 步骤 8 — 重新登录 Google

使用共享客户端 ID 获得的令牌不会沿用。

1. 点击 **Save**(或 **Add Remote**)后,浏览器会打开 Google 的登录页面。
2. 选择步骤 5 中的测试用户账号。
3. Google 会警告它尚未验证该应用。这指的就是你在步骤 3 中创建的应用([Unverified apps](https://support.google.com/cloud/answer/7454865),截至 2026 年 12 月)。点击 **Advanced**,然后点击 **Go to rclone (unsafe)**(这里显示的是你的 **App name**),并允许访问。
4. 出现 rclone 的成功页面后,关闭该标签页。

现在你应该能看到该远端在 RcloneView 中正常工作。在终端中,`rclone config reconnect gdrive:` 可以达到同样的效果([rclone 文档](https://rclone.org/commands/rclone_config_reconnect/))。仍然失败?用相同的值新建一个 Google Drive 远端(步骤 7),然后删除旧的。如果登录页面在某个浏览器中出错,一位论坛用户[反馈](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)换另一个浏览器后成功了。

## 确认已生效

1. 再次打开该远端的 **Edit**:提示已消失。
2. 在 Explorer 窗格中打开该远端:会列出你的 Drive 文件夹。
3. 终端中的 rclone 使用另一个配置文件?Remote Manager 中的 **Where are my remotes saved?** 会显示 RcloneView 的 `rclone.conf` 路径。将 `--config` 设为该路径后,`rclone config show gdrive:` 会列出你的 `client_id`。

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="保存后重新打开的 Edit Google Drive 对话框,没有共享客户端 ID 的提示" class="img-large img-center" />

<RvCta title="在表单中填入你的客户端 ID" subtitle="RcloneView 会标出仍在使用 rclone 共享客户端 ID 的 Google Drive 远端,并直接接收你的 client_id 和 client_secret,无需 rclone config 的交互提示。" bullets={["没有 client_id 的远端会显示提示", "保存在标准的 rclone.conf 文件中", "Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 进一步了解

第一次大规模复制可能会在 Google 每天 750 GB 的上传上限处中断。该上限按用户计算,所以使用自己的客户端 ID 并不能提高它(截至 2026 年 12 月,Google 的[使用限制](https://developers.google.com/workspace/drive/api/guides/limits)页面针对 Google Workspace 用户做了说明)。RcloneView 会以 "Google Drive daily upload limit reached" 为由停止作业,之后再次运行时会跳过已复制的文件。作业计划(PLUS)可以每天重新运行:在 **Simple** 计划中选择 **Every day**。

要播放媒体,请使用 **Media streaming** 类型挂载该远端(挂载是免费的);其窗口也会标出仍使用共享客户端 ID 的远端。**Auto mount**(PLUS)会在启动时重新挂载。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Windows 上的 RcloneView Mount 窗口,为 Google Drive 的 /Music 选择了 Media streaming 类型,挂载位置为 M:,并有一条横幅提示该远端使用 rclone 的共享客户端 ID" class="img-large img-center" />

*Windows,设置客户端 ID 之前:挂载使用盘符 M:。在 macOS 和 Linux 上,挂载位置是文件夹,而不是盘符。*

## 出现故障时

来源:截至 2026 年 12 月的 Google 文档,以及所链接的论坛反馈。

| 现象 | 原因 | 解决办法 |
|---|---|---|
| 浏览器中出现 `redirect_uri_mismatch` | 该客户端不是 **Desktop app** 客户端,因此不允许 rclone 的本地重定向地址([Google](https://developers.google.com/identity/protocols/oauth2/native-app)) | 创建 **Desktop app** 客户端(步骤 6) |
| `Error 403: access_denied`,"can only be accessed by developer-approved testers"([反馈](https://forum.rclone.org/t/google-api-client-will-not-authorize/33664)) | 应用处于 **Testing** 状态,而该账号不是测试用户 | 将该账号添加到 **Test users**(步骤 5) |
| 用了一周后出现 `invalid_grant` | **Testing** 状态下的登录 7 天后过期 | 重新登录(`rclone config reconnect`,或按步骤 8 重新添加远端),或发布应用(步骤 5)。参见[修复 OAuth 令牌过期错误](https://rcloneview.com/support/blog/fix-oauth-token-expired-cloud-sync-rcloneview) |
| `admin_policy_enforced`,或 "app is not approved by Advanced Protection"([反馈](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)) | Workspace 管理员策略,或高级保护计划(Advanced Protection),后者可能会阻止大多数非 Google 应用([Google](https://support.google.com/cloud/answer/15549945)) | 请管理员允许该应用,或改用其他账号 |
| `403 User Rate Limit Exceeded`,或 "Google Drive daily upload limit reached" | 两个相互独立的限制:每用户请求数([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)),或每天 750 GB 上传量 | 调低 **Number of file transfers**;若是上传上限,24 小时后重新运行。参见[修复 Google Drive 403 错误](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |

## 哪些免费,哪些需要 PLUS

- New Remote、Edit Remote 和共享客户端 ID 提示:免费。
- **Where are my remotes saved?**:免费。
- 挂载,包括 **Media streaming**:免费。
- 作业计划和 Auto mount:PLUS。
- Import remotes from a file:PLUS,提供 7 天试用。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

设置这个远端要用于的复制或同步任务:[创建同步作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)会带你走一遍作业对话框,包括 Dry Run。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [Google: Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits)

---

**相关指南:**

- [使用你自己的 Google Drive 客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [在 RcloneView 中添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [修复 Google Drive 403 错误和速率限制:RcloneView 实用指南](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [使用 RcloneView 在 Windows 和 macOS 上将 Google Drive 挂载为本地磁盘](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)
- [如何使用 RcloneView 备份、迁移和管理 Rclone 配置](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)

<CloudSupportGrid />
