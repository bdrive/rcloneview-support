---
slug: move-rclone-remotes-to-a-new-pc-import-export-rcloneview
title: "把 rclone 远程迁移到新电脑：导入 / 导出远程 — 分步指南"
authors:
  - robin
description: "用 RcloneView 的导入 / 导出远程功能把 rclone 远程迁移到新电脑：读取 rclone.conf，处理重名，只在需要的地方重新登录。"
keywords:
  - 把 rclone 远程迁移到新电脑
  - rclone 导入导出远程
  - 将 rclone 配置迁移到另一台机器
  - 把 rclone.conf 复制到新电脑
  - RcloneView Import remotes from a file
  - 新笔记本 rclone 远程 Google Drive OneDrive S3
  - 不含密码和令牌导出 rclone 远程
  - rclone 配置文件位置
  - empty token found rclone config reconnect
  - RcloneView Remote Manager 导入
tags:
  - RcloneView
  - rclone
  - migration
  - feature
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 把 rclone 远程迁移到新电脑：导入 / 导出远程 — 分步指南

:::tip[快速答案]

- 从旧机器取得 `rclone.conf`（从 RcloneView 导出，或复制 rclone CLI 使用的文件），然后在新电脑上打开 **Remote Manager** 并选择 **Import remotes from a file…**。
- 共四步，新电脑上无需终端。需要 RcloneView 1.7 或更高版本，并能访问旧机器上的文件。
- 导入和导出属于 Remote Import & Export（PLUS，带有自己的 7 天试用）。**Undo a recent import** 和 **Where are my remotes saved?** 免费。

:::

你多年来一直在命令行使用 rclone：一个使用自建客户端 ID 的 Google Drive 远程、一个工作用的 OneDrive 远程、一个存放归档的 Amazon S3 存储桶。现在桌上多了一台新电脑，你不想把 `rclone config` 再走三遍，也不想之后才发现复制过来的文件导致 "empty token found"。本指南一次性迁移所有远程，并准确指出哪里仍需要登录。

<!-- truncate -->

## 新功能

Windows、macOS 和 Linux 上的 RcloneView 1.7 或更高版本新增了 Remote Import & Export（PLUS — 包含在 14 天免费试用中，FREE 版也有自己的 7 天试用）：在 **Remote Manager** 中新增一个工具提示为 "Back up or restore remotes" 的菜单。它可以读取任何 rclone 配置文件，与你已有的远程进行比较，并让你逐个决定如何处理。它也能把远程写出到文件，并可选择不包含密码和令牌。由于 RcloneView 使用与 rclone CLI 相同的 `rclone.conf` 格式，只用 CLI 的机器上的文件也能像从 RcloneView 导出的文件一样导入。

## 开始之前

- 新电脑上已安装 RcloneView 1.7 或更高版本（[下载页面](https://rcloneview.com/src/download.html)）。
- 能访问旧机器，或在 U 盘或可访问的文件夹中有其 `rclone.conf` 的副本。
- 新电脑连接的是 **Embedded Rclone**（默认）。RcloneView 连接到外部 rclone 时无法使用导入。
- 如果旧配置使用配置密码加密，需要先去掉该密码（见第 1 步）。
- 大约十分钟，另外每个你选择重新授权的 OAuth 远程需要一次浏览器登录。

## 第 1 步 — 从旧机器取得 rclone.conf

选择与旧机器相符的路径。

**路径 A — 旧机器运行 RcloneView 1.7 或更高版本**

1. 打开 **Remote** 选项卡并点击 **Remote Manager**。
2. 点击工具提示为 "Back up or restore remotes" 的菜单按钮，选择 **Export remotes to a file…**。
3. 决定是否开启 **Leave out passwords and tokens**。开启后对话框会把文件标为 "Safe to share"，但在新电脑上每个 OAuth 远程都需要重新登录。关闭时文件包含可用的令牌，因此请像对待密码一样对待它，迁移完成后删除。
4. 把文件保存到新电脑可以读取的位置。

现在你应该能在所选文件夹中看到导出的文件。

<img src="/support/images/en/captures/windows/remote-import-export-win-dark-01.png" alt="Windows 上的 RcloneView：Remote Manager 上方的 Export remotes 窗口，Leave out passwords and tokens 已开启并标为 Safe to share" class="img-large img-center" />

**路径 B — 旧机器只有 rclone CLI**

1. 在旧机器上运行 `rclone config file`。如 [rclone 文档](https://rclone.org/docs/#config-string)所述，它会输出配置文件的位置。
2. 把该 `rclone.conf` 复制到 U 盘或共享文件夹。
3. 如果配置设有配置密码（rclone 每次执行命令前都会询问），先在 `rclone config` 中通过 `s) Set configuration password` 去掉它，然后重新复制。RcloneView 不会导入加密的配置文件。

现在你应该有一个纯文本 `rclone.conf`，以 `[gdrive]` 和 `type = drive` 这样的行开头。

## 第 2 步 — 在新电脑上打开导入

1. 在新电脑的 RcloneView 中打开 **Remote** 选项卡并点击 **Remote Manager**。
2. 点击工具提示为 "Back up or restore remotes" 的菜单按钮。
3. 选择 **Import remotes from a file…**，并选中第 1 步中的 `rclone.conf`。

现在你应该看到一个列表，把文件中的每个远程分为新建、相同或 "Same name, different settings"。

## 第 3 步 — 处理重名

全新的电脑上所有远程都显示为新建，无需做决定。如果你已经手动添加过一两个远程，有些名称会冲突。

1. 对每个标为 "Same name, different settings" 的远程，点击 **See what's different**。差异视图会隐藏机密信息，因此在共享屏幕上查看也很安全。
2. 从三个选项中选择一个：
   - **Keep mine** — 保留这台电脑上的远程不变。
   - **Use imported** — 用文件中的版本替换它。
   - **Keep both** — 保留你的远程，并在旁边添加导入的远程。
3. 确认导入。

现在你应该在 **Remote Manager** 中看到导入的远程以卡片形式显示，可以在资源管理器窗格中打开。

## 第 4 步 — 在令牌被排除的地方重新登录

凭据随文件一起导入的远程可以直接打开。其余的：

1. 在 **Remote Manager** 中，点击 Google Drive 或 OneDrive 卡片上的 **Edit**。
2. 重新验证远程，并完成该帐户的浏览器登录。对于 Google Drive，请保留文件带来的 `client_id` 和 `client_secret`，以便继续使用自建客户端 ID。如果远程没有客户端 ID，RcloneView 会显示带有 **How to create your own client ID** 链接的提示。
3. 对于 Amazon S3，检查 **Access Key ID** 和 **Secret Access Key** 字段，填入为空的值。

现在你应该能打开每个远程并列出其文件夹。

## 检查是否成功

- 在资源管理器窗格中打开每个远程。能看到文件夹列表就说明凭据有效。
- 不确定 RcloneView 使用的是哪个文件？同一菜单中的 **Where are my remotes saved?**（免费）会显示并复制 `rclone.conf` 的路径。
- 导入了错误的文件？**Undo a recent import**（免费）会恢复 RcloneView 在导入前保存在安全存储中的快照。

<RvCta title="一次导入迁移所有远程" subtitle="RcloneView 读取你已有的 rclone.conf，显示差异，并让你无需回答 rclone config 提示即可逐个保留、替换或复制远程。" bullets={["Import remotes from a file (PLUS)", "Undo a recent import 免费", "与 rclone CLI 相同的 rclone.conf"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

远程只是设置的一半。已保存的作业单独存储，接下来迁移它们。在 **Job Manager** 中，旧机器上的 **Export** 会把作业保存为 `rclone_jobs_~.json` 文件，新电脑上的 **Import** 会加载它们。这属于 Job Import & Export（PLUS，同样有 7 天试用；1.7 之前免费）。如果远程名称保持不变，导入的作业会指向正确的远程。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 导入拒绝该文件 | 配置使用配置密码加密 | 在旧机器上去掉密码，重新复制。参见[解决 rclone 配置密码错误](https://rcloneview.com/support/blog/fix-rclone-config-password-errors-rcloneview) |
| 菜单中无法使用导入 | RcloneView 连接到了外部 rclone | 在 **Settings** > **Rclone Connections** 中切换回 Embedded Rclone |
| `empty token found - please run "rclone config reconnect gdrive:"` | 令牌被排除在文件之外，或从未写入 | 点击远程上的 **Edit** 并重新登录（第 4 步） |
| 旧远程的 Google 登录失败 | 远程使用了旧的或已删除的客户端 ID | 创建新的客户端 ID：[分步指南](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| 导入的远程替换了你想保留的远程 | 冲突时选择了 **Use imported** | 执行 **Undo a recent import**，再次导入并选择 **Keep both** |

## 常见问题

**能不能直接把 rclone.conf 复制到位？** 可以。rclone 论坛的回答正是如此：安装 rclone，运行 `rclone config file`，把旧文件放到该路径（[帖子](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)）。导入补上了直接复制所缺少的：与现有远程的差异对比、逐个远程的选择以及撤销。

**复制过来的令牌会一直有效吗？** 不一定。rclone 论坛上有用户[反映](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472)复制的 Google Drive 远程在新机器上无法使用，建议的解决方法是 `rclone config reconnect`。如果迁移后某个远程失败，请从 **Edit** 重新登录。

## 哪些免费，哪些需要 PLUS

- Import remotes from a file / Export remotes to a file：PLUS（Remote Import & Export，7 天试用）。
- Undo a recent import 和 Where are my remotes saved?：免费。
- Remote Manager、Edit Remote 和浏览远程：免费。
- Job Import & Export：PLUS（7 天试用）。
- Send to Mobile：免费。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

远程就位后，请备份新的设置本身：[备份、恢复和迁移 RcloneView 配置](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)介绍了如何为下一次迁移保留副本。

你的手机也可以使用相同的远程：**Remote** 选项卡中的 **Send to Mobile** 通过二维码把它们传给 RcloneView Mobile，免费应用可让你浏览并在 68 个云之间传输，PLUS 增加流媒体、同步、照片备份和释放空间。可在 [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) 或 [App Store](https://apps.apple.com/app/id6773249753) 获取，并查看 [RcloneView Mobile 能做什么](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone：配置文件位置](https://rclone.org/docs/#config-string) · [rclone 论坛：Move rclone config to another machine](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) · [rclone 论坛：How to move rclone to a new PC](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)

---

**相关指南：**

- [在 RcloneView 中添加和管理远程存储](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [使用加密的 Rclone 配置文件](https://rcloneview.com/support/tutorials/use-encrypted-rclone-config)
- [备份、恢复和迁移 RcloneView 配置 — 完整指南](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)
- [为 rclone 创建自己的 Google Drive 客户端 ID — 分步指南（2026）](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
