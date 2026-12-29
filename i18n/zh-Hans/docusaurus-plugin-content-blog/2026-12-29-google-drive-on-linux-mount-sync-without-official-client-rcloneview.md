---
slug: google-drive-on-linux-mount-sync-without-official-client-rcloneview
title: "2026 年在 Linux 上使用 Google Drive:无需官方客户端即可挂载和同步"
authors:
  - jay
description: "无需官方客户端,在 Linux 上使用 Google Drive:在 RcloneView 中连接,挂载到文件管理器,并同步一个文件夹供离线使用,分步说明。"
keywords:
  - "2026 年在 Linux 上使用 Google Drive:无需官方客户端即可挂载和同步"
  - "Linux 上的 Google Drive"
  - "Google Drive Linux 客户端"
  - "Linux 挂载 Google Drive"
  - "Linux 同步 Google Drive"
  - "Google Drive Linux GUI"
  - "rclone GUI Linux Google Drive"
  - "Linux Google Drive 离线文件夹"
  - "rclone Google Drive 自己的 client ID"
  - "Linux 自动挂载 Google Drive"
tags:
  - RcloneView
  - linux
  - google-drive
  - mount
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 2026 年在 Linux 上使用 Google Drive:无需官方客户端即可挂载和同步

:::tip[快速解答]

- Google 没有为 Linux 桌面提供 Drive 应用。在 RcloneView 中连接 Drive,把它挂载为文件夹来处理日常文件,再用同步作业获取需要离线使用的文件夹。
- 共五步。你需要一个 Google 账号、X11 或 Wayland 桌面会话、GTK+ 3 和 FUSE。只有安装软件包时才用到终端。
- 挂载、单向同步和 Dry Run 免费。开机时挂载属于 Auto mount (PLUS),定时同步属于 Job Scheduling (PLUS)。

:::

你把桌面换成了 Linux,文档却还在 Google Drive 里。打开单个文件用浏览器就够了,但你希望在文件管理器和每个保存对话框里都能用 Drive,还想要一个在没有信号的火车上也能打开的项目文件夹。

<!-- truncate -->

## 开始之前

- **没有官方应用可等。** Google 的系统要求列出桌面版 Drive 支持 Windows 和 macOS,对 Linux 则写着:"The desktop version isn't available"(桌面版不可用)([Google Drive 帮助](https://support.google.com/drive/answer/2375082),截至 2026 年 12 月)。
- **64 位 Linux 桌面**,x86_64 或 aarch64,运行 X11 或 Wayland,并装有 GTK+ 3。RcloneView 是图形应用,无法在没有显示器的服务器上运行。
- **用于挂载的 FUSE。** 推荐 `fuse3` 软件包。
- **RcloneView 1.7 或更高版本。** 它自带 rclone,无需另外下载。
- **一个用来挂载的空文件夹**,例如 `~/GoogleDrive`。

挂载和同步解决的是不同的问题,请按文件夹分别决定:

| 你想要… | 使用 | 文件所在位置 |
|---|---|---|
| 打开、编辑和保存整个 Drive 中的文件 | 挂载 | 在 Google Drive 中,打开时获取 |
| 在没有网络时处理某个文件夹 | 同步作业,Drive → 电脑 | 磁盘上的完整副本 |
| 在 Drive 中保留本地文件夹的副本 | 同步或复制作业,电脑 → Drive | 磁盘和 Drive 中都有 |

## 第 1 步 — 安装 RcloneView

1. 从[下载页面](https://rcloneview.com/src/download.html)获取适合你系统的软件包:Debian 和 Ubuntu 用 `.deb`,Fedora 和 RHEL 用 `.rpm`,其他发行版用 `.AppImage`。
2. 在下载文件夹中打开终端,运行对应的那一行:

```bash
# Debian, Ubuntu and relatives
sudo dpkg -i rclone_view-*-linux-*.deb

# Fedora, RHEL and relatives
sudo rpm -i rclone_view-*-linux-*.rpm

# AppImage
chmod +x RcloneView-*.AppImage && ./RcloneView-*.AppImage
```

3. 如果缺少 `fuse3`,请从发行版自己的软件包中安装。

现在你应该能看到 RcloneView 窗口。没有 AUR、Snap、Flathub 或 apt 仓库的软件包。Linux 版本也不会自行更新,所以新版本请回到下载页面获取。

## 第 2 步 — 用自己的 client ID 连接 Google Drive

1. 在 **Remote** 选项卡中点击 **New Remote**,搜索 `google`,然后选择 **Google Drive**。
2. 输入 **Remote name**,例如 `GDrive`。
3. 阅读顶部的提示。没有 `client_id` 时,远程会使用 rclone 的共享 client ID,可能很慢,或因 403 错误而失败。
4. 点击 **Show advanced options**,把你自己的值粘贴到 **client_id** 和 **client_secret**。还没有这些值?**How to create your own client ID** 会打开 rclone 的说明,[我们的指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)展示了 Google Cloud 的每个界面。
5. 点击 **Add Remote**,在打开的浏览器中登录 Google,并允许访问。

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView 中的添加 Google Drive 对话框,显示关于 rclone 共享 client ID 的提示、How to create your own client ID 链接、Remote name 字段和 Show advanced options" class="img-large img-center" />

现在你应该能在 Explorer 窗格中看到 Drive 文件夹。(这里的截图来自 Windows;Linux 上的对话框字段相同。)

这两个字段留空也能连接,但不要把日常使用建立在此之上。截至 2026 年 12 月,[rclone 的文档](https://rclone.org/drive/#making-your-own-client-id)称共享 client ID 正在停用,并要求用户创建自己的。而 [rclone 作者 2026 年 11 月的帖子](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)则说,Google 不会停用它,而是从 2027 年 4 月 1 日起对其严格限速。

## 第 3 步 — 把 Google Drive 挂载为文件夹

1. 在 **Remote** 选项卡中点击 **Mount Manager**,然后点击 **New mount**。
2. 选择 `GDrive`。路径留空表示整个“我的云端硬盘”,或点击 **Browse** 选择一个文件夹。
3. 选择 **Standard** 卡片,这一类型用于打开和保存文件。
4. 把 **Mount location** 设为你的空文件夹,例如 `/home/you/GoogleDrive`。
5. 让 **Cache mode** 保持默认值 `writes`,然后点击 **Save and mount**。

现在你应该能看到 Mount Manager 中该行变为 **Mounted**。点击 **⋯** › **Open folder** 即可在文件管理器中打开它。其他选项见[挂载指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)。

## 第 4 步 — 同步一个文件夹供离线工作

挂载需要网络连接。要在火车上处理的项目,请在磁盘上保留一份真实的副本。

1. 为它新建一个空文件夹,例如 `~/Offline/Thesis`。同步会让目标与源一致,并删除目标中多余的文件,所以绝不要指向一个装有其他文件的文件夹。
2. 在 **Home** 选项卡中点击 **Sync**。
3. 在 **Configure Storage** 中,用文件夹图标把 **Source** 设为 Drive 文件夹,把 **Destination** 设为新的本地文件夹。
4. 让 **Sync direction** 保持为 **Modifying destination only**。

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView 的 Sync 对话框处于 Configure Storage,源为 Google Drive,目标为第二个远程,已选择 Modifying destination only,并显示同步可能删除目标中数据的警告" class="img-large img-center" />

5. 点击 **Next**,然后点击 **Dry run**。检查将传输和删除多少文件。首次运行到空文件夹时,不应有任何文件被删除。
6. 在预览中点击 **Run**。
7. 要重复使用这一设置,点击 **Save to Jobs** 并命名,例如 `thesis-offline`。

现在你应该能在 **Transfer** 选项卡中看到文件陆续到达。截图中的目标是另一个云;制作离线副本时,你的目标是本地文件夹。

你在离线副本中所做的编辑不会传回去。下一次同步会用 Drive 的版本覆盖它们,所以请通过挂载保存更改,或另外运行一个从电脑到 Drive 的复制作业。**Bidirection** 会合并两边,但它仍是 Beta,不要把唯一的副本交给它。[Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview) 比较了各种作业类型。

## 第 5 步 — 重启后恢复挂载

手动启动的挂载在重启后就会消失。**Auto mount** (PLUS — 包含在 14 天免费试用中)会重新启动它:

1. 在 **Mount Manager** 中,打开 `GDrive` 行的 **⋯** › **Edit**,并开启 **Auto mount**。
2. 在 **Settings** › **General** 中开启 **Launch at login**。如果只想要托盘图标,再加上 **Start minimized**。

现在你应该能看到 `GDrive` 在 **Auto** 列中已标记。下次登录后,RcloneView 启动完成,文件夹里就会出现内容。使用免费许可证时,请从托盘图标的 **Mount** 菜单自行启动挂载。

## 检查是否成功

1. 从任意应用把一个小文本文件保存到 `~/GoogleDrive`。等几秒钟,然后打开 drive.google.com:文件就在那里。
2. 打开 **Job Manager**,点击已保存作业旁的 **History** 图标。从 Job Manager 运行后,**Status** 显示为 **Completed**,并附有文件数和总大小。
3. 关闭 Wi-Fi,打开 `~/Offline/Thesis` 中的一个文件。它会从你的磁盘打开。

<RvCta title="把 Google Drive 放进你的 Linux 文件管理器" subtitle="RcloneView 在 Linux 桌面的一个窗口中,把 Google Drive 挂载为文件夹,并同步你需要离线使用的文件夹。" bullets={["原生 .deb、.rpm 和 AppImage 版本", "手动挂载和单向同步免费", "开机时 Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

- **定时刷新离线副本。** 编辑已保存的作业,在 **Scheduling** 步骤中选择 **Simple** 和 **Every day**。这属于 Job Scheduling (PLUS),在 RcloneView 打开时运行。请参阅[作业计划与自动执行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)。
- **保留会被同步替换的内容。** 在 **Advanced Settings** 中开启 **Keep old versions** (PLUS)。被覆盖和删除的文件会移动到带日期的备份文件夹。

## 出现问题时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 文件夹加载缓慢或返回 403 | 远程仍在使用 rclone 的共享 client ID | 添加你自己的(第 2 步)。请参阅[使用 rclone 时 Google Drive 缓慢或 403](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| 正常使用一周后出现 `invalid_grant` | 你的 Google Cloud 应用处于 **Testing** 状态,登录有效期为 7 天([Google](https://support.google.com/cloud/answer/15549945),截至 2026 年 12 月) | 重新登录,或发布应用 |
| `"fusermount3": executable file not found in $PATH` | 缺少 `fuse3` | 安装它并点击 **Remount**。请参阅 [fusermount3 解决方法](https://rcloneview.com/support/blog/fusermount3-not-found-in-path-linux-mount-fix-rcloneview) |
| 挂载中的 Google 文档或表格为 0 字节 | rclone 在下载前无法得知其大小([rclone 文档](https://rclone.org/drive/#limitations-of-google-docs)) | 在浏览器中打开 |
| 没有托盘图标 | 缺少 AppIndicator 库 | 安装 `libayatana-appindicator3-1`。请参阅[修复缺失的托盘图标](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview) |

## FAQ

**离线文件夹包含 Google 文档吗?** 默认不包含。RcloneView 的预定义过滤器会把 Google 文档文件排除在同步作业之外。如果在 **Filtering Settings** 中取消该过滤器,rclone 会把它们导出为 `.docx`、`.xlsx` 等 Office 文件,详见[其文档](https://rclone.org/drive/#import-export-of-google-documents)。

**我已经在用 rclone,需要从头开始吗?** 不需要。RcloneView 使用标准的 `rclone.conf`。读取哪个文件由 **Settings** › **Embedded Rclone** › **Local Rclone config location** 设定。

## 哪些免费,哪些需要 PLUS

- Google Drive 远程和 client ID 提示:免费。
- 手动挂载和 Mount Manager:免费。
- 单向同步、复制作业、Dry Run 和 Job History:免费。
- Auto mount、Job Scheduling 和 **Keep old versions**:PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

如果经常打开的文件感觉缓慢,下一步可以调整挂载的缓存。[重要的缓存设置](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)是以 Windows 为例写的,但字段相同。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源:** [Google Drive 帮助:系统要求](https://support.google.com/drive/answer/2375082) · [rclone:Google Drive](https://rclone.org/drive/) · [rclone 论坛:Google Drive 用户需要采取行动](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005) · [Google:管理应用受众](https://support.google.com/cloud/answer/15549945)

---

**相关指南:**

- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [使用你自己的 Google Drive client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [让挂载的 Google Drive 用起来像桌面版 Drive](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Copy、Sync 与 Move 的区别](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [开机自动挂载](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
