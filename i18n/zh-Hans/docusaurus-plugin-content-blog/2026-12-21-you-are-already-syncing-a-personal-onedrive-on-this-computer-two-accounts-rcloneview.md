---
slug: you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview
title: "\"You are already syncing a personal OneDrive on this computer\" — 仍然打开第二个个人 OneDrive"
authors:
  - jay
description: "解决 \"You are already syncing a personal OneDrive on this computer\":把第二个个人 OneDrive 作为独立远程添加到 RcloneView,并挂载为驱动器。"
keywords:
  - '"You are already syncing a personal OneDrive on this computer" - 仍然打开第二个个人 OneDrive'
  - 一台电脑上两个个人 OneDrive 账户
  - Windows 第二个个人 OneDrive 账户
  - OneDrive 只能一个个人账户
  - 将第二个 OneDrive 挂载为驱动器号
  - 同时打开两个 OneDrive 账户
  - rclone OneDrive 挂载 Windows
  - RcloneView OneDrive 挂载
  - OneDrive 桌面版 多个 Microsoft 账户
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - mount
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "You are already syncing a personal OneDrive on this computer" — 仍然打开第二个个人 OneDrive

:::tip[快速回答]

- OneDrive 应用每个用户只接受一个个人 Microsoft 账户。保持它不变,把第二个个人账户作为独立的 OneDrive 远程添加到 RcloneView,然后挂载到另一个驱动器号。
- 两个部分,大约十次点击:第二个账户的浏览器登录,然后挂载。你需要第二个账户的密码和一个空闲的驱动器号。无需终端。
- 添加远程和手动挂载是 Free。每次应用启动时自动重新挂载是 Auto mount(PLUS)。

:::

你有两个个人 Microsoft 账户:也许是一个存有多年家庭照片的旧 Hotmail 地址,和一个现在使用的 Outlook.com 账户。OneDrive 应用已经在用其中一个。当你尝试添加第二个时,OneDrive 会显示 "You are already syncing a personal OneDrive on this computer" 并阻止你,而切换账户就意味着取消第一个账户的链接。

<!-- truncate -->

## "You are already syncing a personal OneDrive on this computer" 是什么意思

当你在 OneDrive 桌面应用中打开 **Settings** > **Account** > **Add an account** 并用第二个个人 Microsoft 账户登录时,就会出现这条消息。并没有任何东西坏了。截至 2026 年 12 月,Microsoft 的[添加账户](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23)页面说明,你可以拥有多个工作或学校账户,"但只能有一个个人 OneDrive 账户",Windows 和 Mac 上都一样。

RcloneView 不会改变 OneDrive 应用或这个限制。它通过 rclone 自己的 OneDrive 后端与 OneDrive 通信,因此你添加的每个账户都会成为一个拥有独立登录的远程。两个个人账户就是并排的两个远程,每个都可以挂载为自己的驱动器。

## 原因与解决

| 原因 | 如何检查 | 解决 |
|---|---|---|
| OneDrive 应用已有一个个人账户 | OneDrive **Settings** > **Account** 中列出了个人账户 | 保留它。把第二个账户添加到 RcloneView 并挂载(见下方步骤) |
| 你需要在文件资源管理器中同时使用两个账户 | 整天在 Windows 用户或浏览器标签之间切换 | 把第二个账户挂载到自己的驱动器号,例如 `O:` |
| 你需要离线使用第二个账户的文件 | 你在没有网络的地方用笔记本工作 | 挂载会按需获取文件。改用 Sync 作业把需要的文件夹复制到本地文件夹(见 FAQ) |
| 你只是偶尔打开第二个账户 | 每月下载几次 | 在隐私浏览器窗口中打开 onedrive.com 就够了,无需设置 |

## 分步解决

这些步骤参照我们的指南 [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) 和 [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。你需要在 Windows、macOS 或 Linux 上使用 RcloneView 1.7 或更高版本;截图来自 Windows。

### 第 1 步 — 在浏览器中退出第一个账户

1. 打开默认浏览器,访问 onedrive.com。
2. 如果显示的是 OneDrive 应用已在使用的账户,请退出登录。

现在你应该看到没有预填账户的 Microsoft 登录页面。这很重要,因为 RcloneView 会在默认浏览器中打开登录,而仍处于登录状态的浏览器可能会直接沿用第一个账户。

### 第 2 步 — 将第二个个人账户添加为新远程

1. 在 RcloneView 中打开 **Remote** 选项卡,点击 **New Remote**。
2. 从提供商列表中选择 **Microsoft OneDrive**。**personal** 选项卡可以缩小列表范围。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Windows 上的 RcloneView New Remote 提供商列表,带有 all、personal、s3_compatible、servers、virtual 和 business 分类选项卡" class="img-large img-center" />

3. 在 **Remote name** 中输入能区分账户的名称,例如 `OneDrive-Family`。保持 **Show advanced options** 关闭。
4. 点击 **Add Remote**。浏览器会打开 Microsoft 登录页面。
5. 使用**第二个**个人账户登录并接受权限。

现在你应该看到 `OneDrive-Family` 在 RcloneView 的资源管理器窗格中打开,显示第二个账户的文件夹。OneDrive 应用中的第一个账户不受影响。

### 第 3 步 — 将第二个账户挂载到空闲驱动器号

1. 在 `OneDrive-Family` 窗格中,打开你想作为驱动器顶层的文件夹;若要整个账户,则停留在根目录。
2. 点击窗格工具栏中的 **Mount folder** 图标。挂载窗口打开,远程路径已填好。
3. 选择 **Standard** 卡片("For opening and saving files, such as documents and photos")。
4. 打开 **Mount location**,选择一个未被使用的盘符,例如 `O:`。已被本地磁盘和其他挂载占用的盘符会在列表中标出。

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Windows 上的 Mount location 下拉列表显示驱动器号,C: 和 D: 为本地驱动器,M: 已被 Google Drive 挂载占用" class="img-large img-center" />

5. 在 **Volume name** 中输入 `OneDrive Family`,让文件资源管理器显示易读的标签。
6. 点击 **Save and mount**。

现在你应该在文件资源管理器中看到 `O:`,就在常规 OneDrive 文件夹旁边。在 macOS 和 Linux 上,**Mount location** 是文件夹路径而不是盘符;请用 **Browse** 选择一个空文件夹。

**Cache mode** 保持默认值 `writes`。你打开的文件会按需从云端获取,你保存的文件会先写入本地缓存,然后再上传。

## 确认已解决

1. 打开 **Remote** 选项卡,点击 **Mount Manager**。
2. 找到 `OneDrive-Family` 这一行。**Status** 应为 **Mounted**,**Mount point** 应显示 `O:`。

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Windows 上的 Mount Manager 有两行 Mounted:带 Media streaming 标签、位于 M: 的 Google Drive:/Music,以及位于 P: 的 Home NAS:/Family Photos" class="img-large img-center" />

截图显示的是另外两个远程;你的列表会显示位于 `O:` 的 `OneDrive-Family`。

3. 在文件资源管理器中打开 `O:`,打开一张照片或一份文档。短暂下载后应能打开。
4. 把一个小测试文件保存到 `O:`,然后用第二个账户登录 onedrive.com 查看。文件应出现在那里。

现在两个个人账户都在同一台电脑上打开:第一个在 OneDrive 应用中,第二个是 `O:`。

<RvCta title="一台电脑上两个个人 OneDrive" subtitle="把每个 Microsoft 账户作为独立远程添加到 RcloneView,并在不改动 OneDrive 应用的情况下把第二个账户挂载到驱动器号。" bullets={["在浏览器中登录 OneDrive", "手动挂载到任意空闲盘符", "启动时 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 下次如何避免

手动挂载在重启后会消失,需要从 **Mount Manager** 或托盘图标重新挂载。要让 `O:` 自动回来,请为此挂载打开 **Auto mount**(PLUS — 包含在 14 天免费试用中):

1. 在 **Mount Manager** 中,打开 `OneDrive-Family` 行的 ⋯ 菜单并选择 **Edit**。
2. 打开 **Auto mount** 并点击 **Save**。

现在你应该看到该行在 **Auto** 列中被标记。如果 RcloneView 启动后挂载缺失,Mount Manager 会将其标为 **Disconnected**("Auto mount is on, but this is not mounted"),方便你发现。在常规设置中打开 **Launch at login**,这样登录 Windows 时应用和挂载会一起启动。

## FAQ

**这会像 OneDrive 应用那样把第二个账户的文件同步到电脑吗?** 不会。挂载不是离线同步:文件留在云端,打开时才下载。如果需要几个文件夹的离线副本,请创建一个从 `OneDrive-Family` 到本地文件夹的单向 Sync 作业(Free)。按计划运行该作业属于 Job Scheduling(PLUS)。

**可以添加第三个或第四个个人账户吗?** 可以。每个账户就是多一个拥有自己名称和驱动器号的远程。

**可以在两个账户之间复制文件吗?** 可以。在两个窗格中打开两个远程并拖动文件,或创建一个 Copy 作业。

## 仍然不行?

如果登录或挂载失败,请收集日志:

1. 打开 **Settings** > **Embedded Rclone**,勾选 **Enable rclone Logging**。
2. 将 **Log level** 设为 **DEBUG**,然后点击 **Restart Embedded Rclone**。
3. 重复失败的步骤。
4. 点击 **Open log folder**,把最新的日志文件发送到 rcloneview@bdrive.com,或把错误行发布到 [RcloneView 论坛](https://forum.rcloneview.com)。

## 哪些免费,哪些需要 PLUS

- 通过 OneDrive 浏览器登录的 New Remote:Free。
- 手动挂载、Mount Manager 和托盘挂载菜单:Free。
- 手动运行的单向 Sync 和 Copy 作业:Free。
- 启动时 Auto mount:PLUS。
- Job Scheduling:PLUS。

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

两个账户都打开后,你可以按文件夹把文件从一个账户移到另一个。[Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) 介绍了以后如何重命名或编辑远程。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Microsoft 支持:如何在 Microsoft OneDrive 中添加账户](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) · [rclone OneDrive 后端](https://rclone.org/onedrive/)

---

**相关指南:**

- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [自动登录(OneDrive、Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [将 OneDrive 工作账户文件移到个人 OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [修复启动时 Auto mount 不工作](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [让挂载的 Google Drive 像 Drive for Desktop 一样:缓存设置](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)

<CloudSupportGrid />
