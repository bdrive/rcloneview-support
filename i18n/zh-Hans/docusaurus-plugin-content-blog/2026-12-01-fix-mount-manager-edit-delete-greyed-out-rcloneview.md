---
slug: fix-mount-manager-edit-delete-greyed-out-rcloneview
title: "解决 Mount Manager 中 Edit 和 Delete 变灰的问题 — 在 RcloneView 中更改挂载设置"
authors:
  - steve
description: "RcloneView 的 Mount Manager 中 Edit 或 Delete 变灰?了解已挂载的驱动器为何被锁定、如何安全卸载,以及如何更改缓存和驱动器设置。"
keywords:
  - RcloneView Mount Manager
  - 挂载 编辑 变灰
  - RcloneView 无法删除挂载
  - 更改挂载设置
  - 卸载云驱动器
  - rclone 挂载设置 GUI
  - 更改 VFS 缓存模式
  - 云驱动器 故障排除
  - 挂载 Open 按钮 禁用
tags:
  - RcloneView
  - troubleshooting
  - tips
  - mount
  - vfs
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 解决 Mount Manager 中 Edit 和 Delete 变灰的问题 — 在 RcloneView 中更改挂载设置

> 如果 Mount Manager 中的 Edit 或 Delete 按钮没有响应,说明该挂载仍处于活动状态——先卸载,修改设置,然后重新挂载。

你打开 Mount Manager,想切换某个云驱动器的缓存模式或为它分配另一个盘符,却发现 **Edit** 和 **Delete** 按钮被禁用了。这并不是故障:RcloneView 会在挂载处于活动状态时锁定其配置。本指南将说明这条规则、安全应用更改的方法,以及 **Open** 变灰的相关情况。与仅支持挂载的工具不同,RcloneView 在 FREE 许可证下也能同步和比较文件夹。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 按钮为何被禁用

Mount Manager 会根据每个挂载的状态显示不同的操作。**Mounted** 条目提供 **Unmount** 和 **Open**(在文件资源管理器中打开)。**Unmounted** 条目提供 **Mount**、**Edit** 和 **Delete**。因此,驱动器挂载期间 Edit 和 Delete 被禁用,卸载期间 Open 被禁用。

这种锁定可以防止正在运行的驱动器在文件打开时被更改目标、缓存模式或远程路径。想象一位视频剪辑师正在从已挂载的 `S:` 驱动器打开项目:在工作过程中更改缓存设置,可能会让写了一半的文件处于不一致的状态。

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mount Manager in RcloneView showing mounted and unmounted drives" class="img-large img-center" />

## 先安全卸载,再编辑

1. 关闭正在使用该挂载驱动器的文件和应用程序,并等待待处理的上传完成。在默认的 **writes** 缓存模式下,最近保存的文件可能仍在后台上传,因此请在卸载前给它们足够的时间完成。
2. 在 Mount Manager 中选择该驱动器并点击 **Unmount**。你也可以通过系统托盘图标的 Mount 菜单进行切换。
3. 条目现在显示为 Unmounted,**Edit** 和 **Delete** 变为可用。
4. 点击 **Edit**,修改所需内容,然后点击 **Save and mount**,以新设置重新挂载驱动器。

如果因为文件仍处于打开状态而导致 Unmount 失败,请关闭占用该文件的应用程序(停留在挂载文件夹中的终端也算),然后重试。

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a cloud folder from the Remote Explorer in RcloneView" class="img-large img-center" />

## 顺便值得重新检查的设置

编辑对话框是检查那些最常引发挂载问题的选项的好时机:

- **Cache mode** — off、minimal、writes(默认)或 full。需要随机访问大文件的应用程序通常在 full 模式下表现更好。
- **Maximum cache size** — 默认留空(使用 rclone 默认值,即无限制)。如果缓存占满了本地磁盘,请设置 `10G` 这样的上限。
- **Folder listing cache time** — 控制文件夹列表的可信时长;如果新的云文件显示得较晚,请调低此值。
- **Read only** — 适用于不应被修改的归档驱动器。
- **Mount location** — 在 Windows 上为盘符,在 macOS 和 Linux 上为自定义路径。
- **Auto mount** — 启动时重新挂载驱动器(PLUS 许可证)。

<img src="/support/images/en/blog/new-remote.png" alt="Reviewing remote and mount configuration in RcloneView" class="img-large img-center" />

## 何时应该使用 Delete

删除挂载条目只会移除挂载配置——不会删除远程,也不会删除你的云文件。如果不再需要某个驱动器,请先卸载再删除该条目,保持 Mount Manager 整洁。你随时可以从 Remote Explorer 重新创建它。

## 开始使用

1. 从 [rcloneview.com](https://rcloneview.com/src/download.html) **下载 RcloneView**。
2. 从 Remote 选项卡打开 **Mount Manager**,查看要更改的驱动器的状态。
3. 关闭打开的文件,然后 **Unmount** 该驱动器以解锁 Edit 和 Delete。
4. 编辑设置并点击 **Save and mount** 以应用更改。

只要了解了挂载/卸载规则,更改云驱动器设置就会成为一项常规操作,而不再需要靠猜测。

---

**相关指南:**

- [解决挂载盘符冲突 — 使用 RcloneView 排查 Windows 云存储问题](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [只读挂载 — 使用 RcloneView 防止云文件被意外修改](https://rcloneview.com/support/blog/read-only-mount-protect-cloud-files-rcloneview)
- [启动时自动挂载 — 使用 RcloneView 让云驱动器随时就绪](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
