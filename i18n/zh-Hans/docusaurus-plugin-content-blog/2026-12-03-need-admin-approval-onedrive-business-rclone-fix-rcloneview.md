---
slug: need-admin-approval-onedrive-business-rclone-fix-rcloneview
title: "连接 OneDrive for Business 时出现 \"Need admin approval\" — 通过管理员同意或自有应用解决"
authors:
  - morgan
description: "解决将 OneDrive for Business 连接到 rclone 或 RcloneView 时出现的 \"Need admin approval\"：租户管理员同意，或注册自己的 Entra 应用。"
keywords:
  - '连接 OneDrive for Business 时出现 "Need admin approval"'
  - rclone OneDrive Need admin approval
  - OneDrive for Business rclone 管理员同意
  - Microsoft Entra 授予管理员同意 rclone
  - rclone OneDrive 自有客户端 ID 租户
  - rclone onedrive auth_url token_url 租户 ID
  - OneDrive Business 应用注册 单租户
  - 管理员同意工作流 Approval required
  - RcloneView OneDrive for Business
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - enterprise
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 连接 OneDrive for Business 时出现 "Need admin approval" — 通过管理员同意或自有应用解决

:::tip[快速解答]

- 这条消息来自你的 Microsoft 365 租户，而不是 rclone：用户不能自行同意该应用。租户管理员必须为应用授予同意，或者注册组织自己的应用并把它的 ID 交给你。
- 方法 A 只需管理员操作一次、你重试一次。方法 B 是在 Microsoft Entra 中做一次简短的应用注册，然后在 RcloneView 的 **Show advanced options** 中填写四个字段，无需终端。
- 添加远程、浏览以及手动运行 Copy 或 Sync 作业都是免费的。之后定时运行备份属于作业计划（PLUS）。

:::

假设你是 IT 管理员，或者需要去找管理员的人。同事添加 OneDrive for Business 远程时，浏览器打开 Microsoft 登录页，出现的却不是同意页面，而是 "Need admin approval"。同一账户下的其他应用都能用，看起来像是 rclone 坏了。其实不是：租户的同意策略正在发挥作用，解决办法在 Microsoft Entra 管理中心。

<!-- truncate -->

## "Need admin approval" 是什么意思

为 OneDrive 远程点击 **Add Remote** 时，rclone 会打开 Microsoft 的 OAuth 登录并请求委派的 Microsoft Graph 权限。根据 rclone 的 [OneDrive 文档](https://rclone.org/onedrive/)，默认请求为 `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access`。如果未设置 `client_id`，rclone 会使用所有 rclone 用户共享的客户端 ID。

截至 2026 年 12 月，Microsoft 的[同意概述](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)介绍了这样的租户设置：只允许用户同意已验证发布者的应用或在租户中注册的应用，并且只限管理员归类为低影响的权限，或者完全不允许用户同意。如果应用或权限超出该策略，用户就会看到 "Need admin approval"。如果启用了管理员同意工作流，页面则会显示带 **Request approval** 按钮的 "Approval required"。

rclone 论坛上的一位用户[报告](https://forum.rclone.org/t/need-admin-approval-when-setting-up-onedrive-business/53092)，其大学的管理员表示，Microsoft 方面的一项变更使新的设置需要审批，而之前已批准的远程仍然可以使用。这与许多管理员看到的情况一致：现有远程正常，新远程失败。

RcloneView 无法绕过租户策略，也不附带自己的 Microsoft 应用注册。解决办法始终取决于管理员。

## 原因与解决方法

| 原因 | 如何检查 | 解决方法 |
|---|---|---|
| 租户关闭了用户同意 | 管理员：**Entra ID** > **Enterprise apps** > **Consent and permissions** 显示用户不能同意 | 方法 A：管理员授予租户范围的同意，或方法 B |
| 用户只能同意已验证发布者或在租户中注册的应用 | 同一页面显示 "verified publishers, for selected permissions" 选项 | 方法 B：在你自己的租户中注册的应用 |
| 请求的权限未被归类为低影响 | 同意策略允许用户同意，但仅限所选权限 | 方法 A（管理员同意这些权限）或已授予管理员同意的方法 B |
| 自有应用缺少 `Sites.Read.All` | 应用的 **API permissions** 中没有它 | 添加该权限，或在 **Show advanced options** 中将 rclone 的 `disable_site_permission` 设为 `true`（[rclone 文档](https://rclone.org/onedrive/)） |

## 逐步解决

### 第 1 步 — 复现错误并记下页面内容

1. 在 RcloneView 中打开 **Remote** 选项卡，点击 **+ New Remote**，然后选择 **Microsoft OneDrive**。
2. 输入 **Remote name**，例如 `Work OneDrive`。
3. 点击 **Add Remote**。浏览器会打开 Microsoft 登录页面。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Add Microsoft OneDrive 表单，远程名称为 Work OneDrive，含 Show advanced options 以及 Cancel 和 Add Remote 按钮" class="img-large img-center" />

4. 使用工作账户登录。此时你会看到 "Need admin approval"；如果租户启用了管理员同意工作流，则会看到 "Approval required"。后一种情况下，输入理由并点击 **Request approval**，审阅者会收到电子邮件。

把页面截图发给管理员。管理员需要页面上显示的应用名称。

### 第 2 步 — 方法 A：管理员授予租户范围的同意

以下步骤遵循截至 2026 年 12 月的 Microsoft [授予管理员同意](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent)指南。管理员至少需要 Cloud Application Administrator 角色。

1. 登录 Microsoft Entra 管理中心。
2. 转到 **Entra ID** > **Enterprise apps** > **All applications**，搜索第 1 步中的应用名称。只有当应用已在租户中预配（例如有用户同意过）时才会列出。
3. 打开应用，选择 **Security** 下的 **Permissions**，审阅列表，然后点击 **Grant admin consent**。
4. 如果请求是通过工作流提交的，管理员也可以在待处理请求中批准（[审阅管理员同意请求](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)）。

许多组织不会同意一个与所有 rclone 用户共享客户端 ID 的应用。如果被拒绝，请使用方法 B。

### 第 3 步 — 方法 B：注册组织自己的应用

管理员按照 rclone 的 [Creating Client ID for OneDrive Business](https://rclone.org/onedrive/) 步骤在自己的租户中创建应用：

1. 在 Azure 门户中打开 **App registration** 并创建应用。账户类型选择 **Accounts in this organizational directory only**（Single tenant）。
2. 在 **Redirect URI** 下选择 **Web** 并输入 `http://localhost:53682/`。点击 **Register**，复制 **Application (client) ID**。
3. 在 **Certificates & secrets** 下点击 **New client secret**，设置过期时间，并立即复制密钥的 **Value**。之后将无法再次查看。
4. 在 **API permissions** 下点击 **Add a permission** > **Microsoft Graph** > 委派权限，添加 `Files.Read`、`Files.ReadWrite`、`Files.Read.All`、`Files.ReadWrite.All`、`offline_access`、`User.Read` 和 `Sites.Read.All`。
5. 仍在 **API permissions** 下，点击 **Grant admin consent**，这样用户就不会再被询问。
6. 记下租户 ID（组织的目录 ID）。

现在你应当有四项内容：客户端 ID、客户端密钥、租户 ID，以及已在应用上授予的同意。

### 第 4 步 — 方法 B：在 RcloneView 中填写应用信息

1. 新远程：**Remote** 选项卡 > **+ New Remote** > **Microsoft OneDrive**，输入 **Remote name**，然后点击 **Show advanced options**。已有远程：**Remote** 选项卡 > **Remote Manager**，点击其卡片上的 **Edit**，再点击 **Show advanced options**（参见 [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)）。
2. 填写字段：

```
client_id     = <Application (client) ID>
client_secret = <client secret Value>
auth_url      = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize
token_url     = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token
```

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="显示高级选项的 Add Microsoft OneDrive：client_id、client_secret、token、auth_url、token_url、client_credentials 和 region 字段" class="img-large img-center" />

3. 点击 **Add Remote**（已有远程则保存 **Edit Remote** 对话框），并在浏览器中使用工作账户登录。

现在你应当看到自有应用的同意页面；如果管理员在第 3 步已授予同意，则不会出现任何提示，新远程会在 Explorer 窗格中打开。

该表单与 `rclone config` 填写的是同一组内容，因此写入的是同一个 `rclone.conf`。区别在于你是在带标签的字段中输入值，而不是按顺序回答提示。

## 确认已经解决

1. 在 Explorer 窗格中打开 OneDrive 远程并浏览几个文件夹。面包屑路径栏会显示该驱动器的可用空间。
2. 做一个小测试：在 **Home** 选项卡点击 **Copy**，选择一个本地文件夹作为源、OneDrive 上的一个测试文件夹作为目标，然后点击 **Dry run**。预览会列出将要传输的内容。点击 **Run** 进行真正的复制。
3. 查看窗口底部的 **Transferring** 选项卡。复制完成后会显示 **Completed at** 时间。

<RvCta title="一次解决同意问题，然后实现自动化" subtitle="RcloneView 把租户 ID、客户端 ID 和密钥变成四个表单字段，并在同一窗口中运行你的 OneDrive 备份作业。" bullets={["client_id、auth_url、token_url 高级字段", "每次复制前的 Dry run 预览", "使用作业计划（PLUS）每晚运行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 防止再次发生

- **跟踪客户端密钥的过期时间。** 密钥过期后，登录会再次失败。把过期日期写进团队日历，并在 **Edit** > **Show advanced options** 中更换密钥。
- **镜像之前先预览。** Dry run 是免费的；每次更改作业的源或目标时都使用它。
- **为备份设置计划。** 作业计划（PLUS — 包含在 14 天免费试用中）可从作业对话框的 **Scheduling** 步骤每天运行作业。参见 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **失败时收到通知。** 通过你自己的 SMTP 服务器发送电子邮件通知是免费的。RcloneView Email Relay（PLUS）无需设置 SMTP 即可发送通知。

## 常见问题

**不找管理员能绕过这个提示吗？** 正常登录不行。由租户决定谁可以同意，RcloneView 无法改变这一点。

**为什么我账户上的其他应用仍能使用？** 它们之前已由你或管理员同意过，或者请求的权限更少。同意是按应用进行的。

**管理员能否在无需每个用户登录的情况下备份所有用户的 OneDrive？** rclone 支持使用 Graph 应用程序权限的 OAuth 客户端凭据流程：在高级选项中将 `client_credentials` 设为 `true` 并输入 `tenant`，然后提供每个用户的 `drive_id`。rclone 文档介绍了设置方法，并警告任何拥有客户端 ID 和密钥的人都能访问这些文件。

## 仍未解决？

收集日志：**Settings** > **Embedded Rclone** > 打开 **Enable rclone Logging**，将 **Log level** 设为 `DEBUG`，重启内置 rclone，再次添加远程，然后用 **Open log folder** 找到日志文件。删除密钥后发布到 [RcloneView 论坛](https://forum.rcloneview.com)。

## 哪些免费，哪些需要 PLUS

- New Remote、Edit Remote 及高级选项：免费。
- 手动运行的 Copy 和 Sync 作业，以及 Dry run：免费。
- 使用自己的 SMTP 发送电子邮件通知：免费。
- 作业计划：PLUS。
- RcloneView Email Relay：PLUS。

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

远程连接好之后，开始设置备份本身：[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) 会逐步讲解作业对话框。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone: OneDrive](https://rclone.org/onedrive/) · [Microsoft：用户和管理员同意概述](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Microsoft：授予租户范围的管理员同意](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) · [Microsoft：配置管理员同意工作流](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)

---

**相关指南：**

- [自动登录 (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [在 RcloneView 中添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [面向 Microsoft 365 企业用户的 SharePoint](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-sharepoint-for-business)
- [使用 RcloneView 管理 OneDrive 文件和云同步](https://rcloneview.com/support/blog/manage-onedrive-cloud-sync-backup-rcloneview)
- [将 OneDrive 同步到 AWS S3 — 使用 RcloneView 进行企业云到云备份](https://rcloneview.com/support/blog/sync-onedrive-to-s3-enterprise-backup-rcloneview)
- [修复 OneDrive 共享文件夹同步错误 — 使用 RcloneView 解决](https://rcloneview.com/support/blog/fix-onedrive-shared-folder-sync-errors-rcloneview)

<CloudSupportGrid />
