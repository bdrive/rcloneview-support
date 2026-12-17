---
slug: onedrive-config-403-forbidden-failed-to-query-drives-rcloneview
title: "添加账户时 OneDrive 出现 \"403 Forbidden\" / \"Failed to query available drives\" — 补上缺失的驱动器 ID"
authors:
  - jay
description: "解决在 RcloneView 或 rclone 中添加个人 OneDrive 账户时的 \"403 Forbidden\" / \"Failed to query available drives\"：添加 drive_id 和 drive_type。"
keywords:
  - '添加账户时 OneDrive "403 Forbidden" / "Failed to query available drives"'
  - rclone onedrive Failed to query available drives 403
  - rclone config onedrive 403 Forbidden 个人账户
  - OneDrive me/drives accessDenied rclone
  - rclone onedrive drive_id drive_type personal
  - 用 Graph Explorer 查找 OneDrive 驱动器 ID
  - OneDrive Database Is Read Only serviceReadOnly rclone
  - RcloneView 添加 OneDrive 远程出错
  - 更新 RcloneView 内置 rclone
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - rclone
  - microsoft-365
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 添加账户时 OneDrive 出现 "403 Forbidden" / "Failed to query available drives" — 补上缺失的驱动器 ID

:::tip[快速回答]

- 登录已经成功，失败的是登录之后的那一步。rclone 向 Microsoft 请求你的驱动器列表，Microsoft 对部分个人账户返回 403，于是远程里没有保存 `drive_id`。
- 解决：在 Microsoft Graph Explorer 中查一次驱动器 ID，然后给远程添加两行（`drive_id`、`drive_type = personal`）。大约 10 分钟，无需应答 rclone 的提示。更新内置 rclone 是可以尝试的第二个办法。
- 添加和编辑远程、浏览以及手动运行的 Copy 任务都是免费的。之后定时执行备份需要 Job Scheduling（PLUS）。

:::

你用 OneDrive 存放个人文件，其他内容都放在工作账户里，并希望把两者放在同一个窗口中，不用下载就能在它们之间移动文件。你添加个人 OneDrive，Microsoft 登录页显示已完成，但远程设置却停在 `Failed to query available drives: HTTP error 403 (403 Forbidden)`。你的文件没问题，密码也没问题。只是有一个 API 调用被拒绝了，而这是可以绕过的。

<!-- truncate -->

## "Failed to query available drives" 是什么意思

添加 OneDrive 远程时，rclone 会执行两个阶段。首先在浏览器中打开 Microsoft 的 OAuth 登录，并保存拿到的令牌。然后调用 Microsoft Graph 列出你的账户可访问的驱动器（`/me/drives`），以便把正确的 `drive_id` 和 `drive_type` 保存到远程中。403 来自这第二次调用。

2026 年 8 月，rclone 论坛上有多位用户在创建 OneDrive **personal** 远程时[报告了这个错误](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161)，而 OneDrive for Business 远程仍然正常。另一位用户[报告了同样的 403](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170)，响应体为 `"message":"Database Is Read Only"` 和 `"code":"serviceReadOnly"`，并发现在 Graph Explorer 中 `/me/drives` 失败，而 `/me/drive`（你自己的驱动器）正常。rclone 维护者写道，似乎是 Microsoft 改了什么。该帖中合并了对 rclone OneDrive 设置流程的修改。

同一帖子中的一位用户报告，失败的设置仍然留下了一个带有效令牌的远程，手动添加 `drive_id` 和 `drive_type = personal` 后就能正常使用。下面的解决方法就是这个。

完整的消息通常如下：

```
Failed to query available drives: HTTP error 403 (403 Forbidden) returned body: "{"error":{"code":"accessDenied","message":"Access denied", ...}}"
```

## 原因与解决

| 原因 | 如何检查 | 解决 |
|---|---|---|
| Microsoft 拒绝返回你个人账户的驱动器列表（`/me/drives`） | 浏览器登录成功后立即出现错误；在 onedrive.com 上账户可以正常打开 | 给远程添加 `drive_id` 和 `drive_type`（第 2–4 步） |
| 同样的拒绝，报告为 `Database Is Read Only` / `serviceReadOnly` | 403 响应体包含 `serviceReadOnly` | 同样的解决：`/me/drive` 返回的驱动器 ID 可以使用 |
| 设置在保存任何内容之前就停止了 | Remote Manager 中没有你输入的远程名称的卡片 | 更新内置 rclone 并重新添加远程（第 5 步） |
| 你以为使用自己的客户端 ID 会有帮助 | 你在 **Show advanced options** 下输入了 `client_id`，仍然出现 403 | 有论坛用户报告用自己的客户端 ID 也出现同样的 403。请改用驱动器 ID 方法 |

## 逐步解决

### 第 1 步 — 添加远程并确认失败位置

1. 在 RcloneView 中打开 **Remote** 选项卡，点击 **+ New Remote**，然后选择 **Microsoft OneDrive**（参见 [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)）。
2. 输入 **Remote name**，例如 `Personal OneDrive`。高级字段留空。

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Add Microsoft OneDrive 表单，包含远程名称字段、Launch CLI Terminal、Show advanced options 以及 Cancel 和 Add Remote 按钮" class="img-large img-center" />

3. 点击 **Add Remote**，并在浏览器中使用你的 Microsoft 账户登录。

现在，在浏览器显示登录完成之后，你应该会看到 403 消息。如果浏览器本身显示错误，则本文不适用；请参阅 FAQ。

### 第 2 步 — 检查远程是否已保存

1. 打开 **Remote** 选项卡，点击 **Remote Manager**。
2. 查找带有你输入名称的卡片。
3. 可选：在窗口底部的 **Terminal** 选项卡中检查：

```
rclone listremotes
rclone config show "Personal OneDrive"
```

现在你应该看到该远程带有 `type = onedrive` 和 `token` 行，但没有 `drive_id`。如果远程不存在，请转到第 5 步。

### 第 3 步 — 在 Graph Explorer 中查找驱动器 ID

1. 打开 Microsoft [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer)，使用同一个个人 Microsoft 账户登录。
2. 将请求设为 `GET`，URL 设为：

```
https://graph.microsoft.com/v1.0/me/drive
```

3. 点击 **Run query**。如果 Graph Explorer 请求读取文件的权限，请同意后再运行一次。
4. 复制响应中的 `id` 值，并记下 `driveType` 值。截至 2026 年 12 月，Microsoft 的 [Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0) 参考文档将 `/me/drive` 说明为返回已登录用户 OneDrive 的调用。

现在你应该得到类似 `"id": "a1b2c3d4e5f6a7b8"` 和 `"driveType": "personal"` 的值。

### 第 4 步 — 给远程添加 drive_id 和 drive_type

`drive_id` 和 `drive_type` 是 rclone 的 OneDrive 选项（[rclone 文档](https://rclone.org/onedrive/)：`drive_type` 为 `personal`、`business` 或 `documentLibrary`）。论坛用户是直接把它们加到 `rclone.conf` 中的。

1. 在 **Remote Manager** 中，打开工具提示为 "Back up or restore remotes" 的菜单，选择 **Where are my remotes saved?**。它会显示 `rclone.conf` 的路径并允许你复制。
2. 退出 RcloneView，以免编辑期间有程序写入该文件。
3. 用文本编辑器（纯文本模式的 TextEdit、记事本或任意代码编辑器）打开 `rclone.conf`，找到你的远程所在的段落，在其下添加两行：

```
[Personal OneDrive]
type = onedrive
token = {...leave as it is...}
drive_id = a1b2c3d4e5f6a7b8
drive_type = personal
```

4. 保存文件并重新启动 RcloneView。

现在你应该看到该远程在 Explorer 窗格中打开并显示 OneDrive 文件夹，路径栏（breadcrumb）显示驱动器的可用空间。

### 第 5 步 — 方案 B：更新内置 rclone 并重新添加远程

当没有保存任何远程，或者你不想编辑文件时使用此方法。

1. 在窗口底部的页脚中查看 rclone 版本。
2. 在 **Settings** 选项卡中点击 **Rclone Connections**，然后点击 **Embedded Rclone** 旁边的 **Self Update**（参见 [在 RcloneView 中管理 Rclone Connections](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)）。**Update Embedded Rclone** 对话框会显示 **Latest stable version** 和 **Latest beta version**。点击 **Install Stable \{version\}**。
3. 重复第 1 步。

现在设置要么正常完成，要么仍然出现同样的 403。较新的 rclone 不一定会改变你账户的结果，因此请把它当作一个可以尝试的选项，而不是有保证的解决方法。如果仍然出现 403，请使用第 3 步和第 4 步。在 Linux 上，RcloneView 无法更新捆绑的 rclone，只能更新你自己拥有的 rclone 二进制文件。

## 确认已解决

1. 浏览 OneDrive 远程中的几个文件夹，包括一个文件很多的文件夹。
2. 在第二个窗格中打开工作远程。在 **Home** 选项卡中点击 **Copy**，选择工作账户上的一个测试文件夹作为源，选择个人 OneDrive 上的一个文件夹作为目标，然后运行 **Dry run**。预览会列出将要复制的内容；点击 **Run**。
3. 查看 **Transfer** 选项卡。任务完成后，**Completed at** 列会显示结束时间。

<RvCta title="修复一次远程，然后在账户之间复制" subtitle="RcloneView 将个人和工作 OneDrive 并排显示，无需先下载到电脑即可在两者之间复制。" bullets={["与 rclone CLI 使用相同的 rclone.conf", "每次复制前用 Dry run 预览", "用 Job Scheduling（PLUS）每晚运行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 防止再次发生

- **保留一份可用远程的副本。** 使用 **Export remotes to a file…** 导出，它属于 Remote Import & Export（PLUS — 包含在 14 天免费试用中；该功能还有自己的 7 天试用）。只有在计划分享该文件时才打开 **Leave out passwords and tokens**。以后在另一台电脑上添加远程时，导入该文件即可，无需重新设置。
- **复制前先预览。** Dry run 是免费的；每次更改任务的源或目标时都使用它。
- **定时执行。** Job Scheduling（PLUS）可在任务对话框的 **Scheduling** 步骤中设置每天运行复制。参见 [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。

## 仍然无法解决？

收集日志：**Settings** > **Embedded Rclone** > 打开 **Enable rclone Logging**，将 **Log level** 设为 `DEBUG`，点击 **Restart Embedded Rclone**，重新添加远程，然后使用 **Open log folder** 找到日志文件。在 [RcloneView 论坛](https://forum.rcloneview.com)发帖前请删除令牌和 ID。

## FAQ

**OneDrive for Business 也会有这个问题吗？** 论坛测试者在个人远程失败时仍能创建 Business 远程。Business 账户有其自身的错误；请参阅相关指南中的 "Need admin approval" 文章。

**编辑 rclone.conf 会影响我的文件吗？** 不会。该文件只保存连接信息，不会触及你的 OneDrive 内容。

**浏览器显示错误，从未提示登录完成。** 那么失败的是令牌步骤，而不是驱动器查询。请先检查账户，然后参阅 [invalid_grant 指南](https://rcloneview.com/support/blog/onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview)。

## 哪些免费，哪些需要 PLUS

- New Remote、Remote Manager、**Where are my remotes saved?** 和 Terminal：免费。
- 手动运行的 Copy 和 Sync 任务、Dry run、Job History：免费。
- Job Scheduling：PLUS。
- Remote Import & Export：PLUS（FREE 版有 7 天试用）。
- PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

两个账户都连接好之后，就可以在它们之间移动文件：[要离职了？把工作 OneDrive 文件复制到个人 OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview) 会带你完成该任务。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone 论坛：OneDrive config 403 Forbidden](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) · [rclone 论坛：OneDrive wizard fails to fetch me/drives](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) · [rclone OneDrive 文档](https://rclone.org/onedrive/) · [Microsoft Graph：Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0)

---

**相关指南：**

- [在 RcloneView 中添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [要离职了？把工作 OneDrive 文件复制到个人 OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [连接 OneDrive for Business 时出现 "Need admin approval" — 通过管理员同意或自建应用解决](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [将 rclone 远程迁移到新电脑：导入 / 导出远程](https://rcloneview.com/support/blog/move-rclone-remotes-to-a-new-pc-import-export-rcloneview)

<CloudSupportGrid />
