---
slug: icloud-drive-on-windows-or-linux-copy-files-out-rcloneview
title: "在 Windows 或 Linux 上 iCloud 存储空间已满？把 iCloud Drive 文件复制到另一个云 — OneDrive 或 Google Drive"
authors:
  - morgan
description: "iCloud 存储空间已满，而你用的是 Windows 或 Linux？用 RcloneView 把 iCloud Drive 文件复制到 OneDrive 或 Google Drive，核对后再释放 iCloud 空间。"
keywords:
  - 在 Windows 或 Linux 上 iCloud 存储空间已满 把 iCloud Drive 文件复制到另一个云
  - 把 iCloud Drive 复制到 OneDrive
  - 把 iCloud Drive 复制到 Google Drive
  - 在 Linux 上使用 iCloud Drive
  - 不装 Windows 版 iCloud 在 Windows 上使用 iCloud Drive
  - rclone iclouddrive 远程
  - 不额外购买也能释放 iCloud 空间
  - 把文件移出 iCloud Drive
  - iCloud Drive rclone 2FA 设置
tags:
  - RcloneView
  - cloud-migration
  - onedrive
  - google-drive
  - windows
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 在 Windows 或 Linux 上 iCloud 存储空间已满？把 iCloud Drive 文件复制到另一个云 — OneDrive 或 Google Drive

:::tip[快速解答]

- 在 RcloneView 的 **Terminal** 标签页中连接一次 iCloud Drive（Apple ID 密码 + 2FA 验证码），通过浏览器登录添加 OneDrive 或 Google Drive，然后运行一个从 iCloud Drive 到新云的 **Copy** 作业。
- 共七步，设置约 15 分钟，另加复制本身的时间。需要把 iPhone 放在身边接收 2FA 验证码；rclone 的 iCloud Drive 后端属于实验性。
- 连接云、Copy、Dry Run、Folder Compare 和 Job History 都是免费的。每周自动重新运行复制需要 Job Scheduling（PLUS），包含在 14 天免费试用中。

:::

你的 iPhone 提示 iCloud 存储空间已满。你在 OneDrive 或 Google Drive 中已经有空间，不想购买更大的 iCloud 套餐。但你的电脑运行的是 Windows 或 Linux，无法在 iCloud Drive 和其他云之间拖放。本指南介绍如何从这台电脑移动文件，并在删除 iCloud 中的任何内容之前进行核对。

<!-- truncate -->

## 开始之前

- **你的 Apple ID 密码，以及一台已登录该 ID 的 iPhone、iPad 或 Mac。** rclone 使用常规 Apple ID 密码加 2FA 验证码登录，不接受 App 专用密码（[rclone iCloud Drive 文档](https://rclone.org/iclouddrive/)，截至 2026 年 12 月）。
- **打开 "Access iCloud Data on the Web"。** 在 iPhone 上打开 设置 > [你的姓名]（Apple 账户）> iCloud，勾选 **Access iCloud Data on the Web**。如果你使用了高级数据保护，请阅读第 2 步中的说明。
- **一个有足够可用空间的 OneDrive 或 Google Drive 账户**，用来存放要移动的内容。
- Windows（x64）或 Linux（x86_64 或 ARM64）上的 **RcloneView 1.7 或更高版本**。在 Linux 上，RcloneView 需要桌面会话（X11 或 Wayland）和 GTK+ 3。
- **清楚要移动什么。** 在我们的示例中，一个家庭的 `Scans` 和 `Kids School` 文件夹占用了 200 GB 套餐中的 140 GB，它们将被移到 OneDrive。

:::caution iCloud Drive 是实验性的 rclone 后端
rclone 将 iCloud Drive 列为 Tier 4 "experimental"（[rclone support tiers](https://rclone.org/tiers/)，截至 2026 年 12 月）：当 Apple 更改其服务时，它可能失效或发生变化。删除任何内容之前请先核对副本（第 7 步）。该后端需要 rclone v1.69 或更高版本；RcloneView 内置的版本更新。
:::

## 第 1 步 — 打开 Terminal 标签页

Apple 登录在设置过程中会要求输入 2FA 验证码，所以 iCloud Drive 远程是用 `rclone config` 创建的，而不是通过表单（[iCloud Drive 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)）。RcloneView 的内置 Terminal 可以运行它，无需另外安装 rclone。

1. 启动 RcloneView。
2. 点击窗口底部的 **Terminal** 标签页。

现在你应该能在 RcloneView 中看到命令提示符。输入 `rclone` 和一个空格，会列出可用的命令。

<img src="/support/images/en/howto/rcloneview-basic/terminal/terminal-bottom.png" alt="底部面板中选中 Terminal 标签页的 RcloneView 窗口" class="img-large img-center" />

## 第 2 步 — 创建 iCloud Drive 远程

1. 在 Terminal 中输入 `rclone config` 并按 Enter。
2. 输入 `n` 选择 **New remote**，并起一个简短的名称，例如 `icloud`。
3. 在 `Storage>` 处输入 `iclouddrive`。
4. 如果 rclone 询问 `service`，按 Enter 保留默认值 `drive`（iCloud Drive）。
5. 在 `apple_id>` 处输入你的 Apple ID 邮箱。选择 `y` 自行输入密码，并输入两次。
6. 在 `Edit advanced config?` 处回答 `n`。
7. 在 `config_2fa>` 处输入 iPhone 上显示的六位验证码。也可以输入 `sms` 通过短信获取验证码。
8. 用 `y` 确认，然后用 `q` 退出菜单。

```
rclone config
n                 # New remote
name> icloud
Storage> iclouddrive
apple_id> you@icloud.com
config_2fa> 123456
```

立即检查：

```
rclone lsd icloud:
```

现在你应该能看到 iCloud Drive 顶层文件夹的列表。

**开启了高级数据保护（ADP）？** rclone 的文档表示支持 ADP，但在 2FA 步骤之后，Apple 可能会要求你在受信任的设备上批准登录。请批准。如果 `rclone lsd` 报错 "Missing PCS cookies from the request"，说明批准未完成：打开 **Access iCloud Data on the Web**，批准提示，然后运行 `rclone config reconnect icloud:`。

## 第 3 步 — 在 RcloneView 中检查远程

1. 在 **Remote** 标签页上，点击 **Remote Manager**。
2. 在列表中找到 `icloud` 远程。

现在你应该能看到它和其他远程排在一起。像其他云一样在 Explorer 窗格中打开它，浏览一两个文件夹。

<img src="/support/images/en/howto/Remote Storage Connection Settings/Connect using CLI/add-icloud-verify-step2.png" alt="RcloneView Remote Manager 中列出了用 rclone config 创建的 iCloud Drive 远程" class="img-large img-center" />

## 第 4 步 — 添加 OneDrive 或 Google Drive

1. 点击 **+ New Remote**。
2. 在 **Provider** 标签页中，选择 **Microsoft OneDrive** 或 **Google Drive**。
3. 输入名称（例如 `onedrive`），跳过 **Options**，点击 **Save**。
4. 在打开的浏览器窗口中登录账户并允许访问。

现在你应该能在 Explorer 窗格中看到新远程的文件夹。完整流程请参阅[自动登录（OneDrive、Box …）](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Windows 上的 RcloneView New Remote 对话框，列出云存储提供商以及 all、personal、s3_compatible、servers、virtual 和 business 分类标签" class="img-large img-center" />

对于 Google Drive，当远程使用 rclone 的共享客户端 ID 时，RcloneView 会显示提示。如果要大量迁移，请先按照[使用你自己的 Google Drive 客户端 ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)操作。

## 第 5 步 — 设置 Copy 作业，而不是 Sync

这次迁移请使用 **Copy**。Copy 只会向目标添加文件。单向 Sync 会让目标与源保持一致，因此会删除 iCloud 中不存在的目标文件。

**Sync** 对话框在第一步就会对此发出警告：

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Windows 上 RcloneView 的 Sync 对话框处于 Configure Storage 步骤，源为 Google Drive，目标为 MEGA 别名，并显示同步可能删除目标文件夹中现有数据的警告" class="img-large img-center" />

1. 在左侧 Explorer 窗格中打开 `icloud:`，在右侧窗格中打开目标文件夹（例如 `onedrive:iCloud-Archive`）。
2. 在 **Home** 标签页上点击 **Copy**。
3. 在 **Configure Storage** 中检查源和目标文件夹，并输入 **Job Name**，例如 `icloud-to-onedrive`（仅限字母、数字、`-` 和 `_`）。
4. 还想在 Google Drive 中保留第二份副本？点击 **Add Destination** 并选择一个 Google Drive 文件夹。这种 1:N 复制是免费的。
5. **Advanced Settings** 保持默认。在 **Filtering Settings** 中，如果大视频文件要放到别处，可以用 **Max file size** 跳过它们。

现在你应该能在 **Configure Storage** 步骤中看到两个文件夹都已填好。

## 第 6 步 — 先用 Dry Run 预览，再运行

1. 点击 **Dry run**。RcloneView 会列出将要复制的内容，但不移动任何文件。
2. 点击 **See details** 查看列表：文件夹是否正确，有没有意外的内容。
3. 在预览中点击 **Run**。它会完全按照你预览的作业运行。
4. 如果以后想在 **Job Manager** 中再次运行，请点击 **Save to Jobs**。

现在你应该能在底部的 **Transfer** 标签页中看到复制进度。每个文件都会经过你的电脑，所以在作业结束前请保持电脑唤醒并联网。

<RvCta title="从 Windows 电脑移出 iCloud Drive 文件" subtitle="RcloneView 在自带的 Terminal 中完成 iCloud Drive 登录，然后在窗口中复制、预览和核对文件，无需 rclone 命令。" bullets={["用于 rclone config 的内置 Terminal", "复制前的 Dry Run 预览", "用 Job Scheduling（PLUS）每周重新运行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 第 7 步 — 检查是否成功

在三项检查全部通过之前，不要删除 iCloud 中的任何内容。

1. **Job History**：打开 **Job Manager**，点击 `icloud-to-onedrive` 旁边的 **History** 图标，确认该次运行的 **Status** 为 **Completed**，且 **Files** 数量看起来正确。
2. **Folder Compare**：在左侧打开 `icloud:Scans`，在右侧打开 `onedrive:iCloud-Archive/Scans`，然后在 **Home** 标签页上点击 **Compare**。打开 **Show left-only files** 和 **Show different files**。列表为空表示全部已到达。如果出现文件，选中它们并点击 **Copy →**。
3. **抽查**：在 OneDrive 网页版中打开几个文件，尤其是大的 PDF 和最新的文件。

然后释放空间：在 iPhone（"文件" App）或 iCloud.com 上从 iCloud Drive 删除已移走的文件夹。

## 更进一步

新文件会不断从 iPhone 进入 iCloud Drive。在已保存作业的 **Scheduling** 步骤中打开 Job Scheduling（PLUS — 包含在 14 天免费试用中）：使用 **Simple** 模式并选择 **Every week**，会重新运行 Copy，只复制新增或更改的文件。届时 RcloneView 必须处于打开状态。如果想在没有 SMTP 服务器的情况下每次运行后收到邮件，请添加 RcloneView Email Relay（PLUS）；使用你自己的 SMTP 服务器时，邮件通知是免费的。

## 失败时

| 现象 | 原因 | 解决方法 |
|---|---|---|
| `Missing PCS cookies from the request` (HTTP 423) | 高级数据保护的批准未完成，或网页访问已关闭 | 打开 **Access iCloud Data on the Web**，在 iPhone 上批准提示，运行 `rclone config reconnect icloud:` |
| `rclone config` 中没有 `iclouddrive` | RcloneView 连接的是低于 v1.69 的外部 rclone | 更新该 rclone，或在 Settings 标签页 → **Rclone Connections** 中切回内置 rclone |
| 密码正确但登录失败 | 使用了 App 专用密码 | 使用常规 Apple ID 密码加 2FA 验证码 |
| 几周后远程停止工作 | 根据 [rclone 文档](https://rclone.org/iclouddrive/)，信任令牌有效期为 30 天（截至 2026 年 12 月） | 在 Terminal 中运行 `rclone config reconnect icloud:` 并输入新的 2FA 验证码 |
| "Google Drive daily upload limit reached" | Google 每天 750 GB 的上传限制（[Google](https://support.google.com/a/answer/172541)，截至 2026 年 12 月） | 第二天再次运行作业，已复制的文件会被跳过 |

更多 iCloud Drive 错误，请参阅[修复 iCloud Drive 同步错误](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview)。

## 常见问题

**在 Mac 上也能这样做吗？** 可以，在 macOS 版 RcloneView 中步骤相同。

**我的 iPhone 照片也会一起过来吗？** 通过这个远程不会。iCloud Drive 和 iCloud Photos 是不同的服务，在 RcloneView 中 iCloud Photos 是一个单独的只读 Beta 远程。新照片请参阅"下一步"。

## 免费功能与需要 PLUS 的功能

- New Remote、Terminal 标签页和 Remote Manager：免费。
- Copy 作业、1:N 目标、Dry Run 和 Job History：免费。
- Folder Compare（基础）：免费。
- Job Scheduling：PLUS。
- 使用你自己的 SMTP 服务器的邮件通知：免费。RcloneView Email Relay：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

iCloud Drive 文件移出后，接下来填满 iCloud 的将是 iPhone 上的新照片。RcloneView Mobile 可以把它们直接备份到你自己的云：在 68 个云之间浏览和传输是免费的；流媒体、同步、照片备份和释放空间属于 PLUS。**获取 RcloneView Mobile**（"RcloneView: Photo Backup"）：[Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)。另请参阅 [RcloneView Mobile：备份、流式播放和同步你的手机](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone: Support tiers](https://rclone.org/tiers/)

---

**相关指南：**

- [iCloud Drive（使用 CLI 连接）](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [创建 Sync 作业](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [iCloud 存储空间已满？把新的 iPhone 照片备份到你自己的云](https://rcloneview.com/support/blog/icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview)
- [检查并验证云文件完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [邮件 SMTP 作业通知](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
