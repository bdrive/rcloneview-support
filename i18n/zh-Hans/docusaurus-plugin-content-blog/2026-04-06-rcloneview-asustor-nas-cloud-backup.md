---
slug: rcloneview-asustor-nas-cloud-backup
title: "将 ASUSTOR NAS 与 RcloneView 搭配使用，实现自动云备份"
authors:
  - tayson
description: "ASUSTOR NAS 设备可以在 Docker 中运行 rclone。将电脑上的 RcloneView 连接到它，即可设置计划云备份，并监控在 NAS 上运行的传输。"
keywords:
  - rcloneview asustor nas
  - asustor nas cloud backup
  - asustor docker rclone
  - asustor cloud sync alternative
  - asustor nas rclone gui
  - asustor automated backup cloud
  - asustor mount cloud storage
  - asustor nas s3 backup
  - asustor cloud file manager
  - rcloneview nas setup
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-backup
  - guide
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 将 ASUSTOR NAS 与 RcloneView 搭配使用，实现自动云备份

> 您的 ASUSTOR NAS 全天候运行——让它承担云备份的繁重工作吧。在 NAS 上运行 rclone，并通过电脑上的 RcloneView 管理计划备份和实时传输监控。

ASUSTOR NAS 设备搭载 Intel 或 ARM 处理器，运行 ADM（ASUSTOR Data Master）操作系统，并通过 Portainer 应用或命令行支持 Docker。RcloneView 本身是适用于 Windows、macOS 和 Linux 的桌面应用，而不是 Docker 镜像，因此不会在 NAS 上运行。在 NAS 上运行的是普通的 rclone：在容器中启动 rclone 的远程控制守护进程，再用 RcloneView 连接它，您到 Backblaze B2、Google Drive 或 S3 的备份就会在 NAS 上运行，而您可以在熟悉的双窗格 GUI 中进行管理。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 为什么要在 NAS 上运行云备份

与在工作站上运行相比，直接在 NAS 上运行云备份有以下几个优势：

- **传输在 NAS 上运行** —— 任务启动后，NAS 上的 rclone 负责读取并上传数据；您的电脑只负责发送命令并显示进度。
- **以局域网速度访问 NAS 数据** —— 上传前无需先通过网络把文件拉到 PC 上。NAS 直接从自己的磁盘读取。
- **远程存储在 NAS 上** —— 连接期间添加的云远程会保存在 NAS 上的 rclone 配置中。
- **不消耗工作站资源** —— 将大型传输的 CPU 和带宽开销转移给 NAS。

留在电脑上的只有 RcloneView 本身。它是管理任务的 GUI，也负责启动计划任务，因此请让它在一台保持开机的电脑上运行。

## ASUSTOR NAS 兼容性

在 Docker 中运行 rclone 需要满足以下条件的 ASUSTOR 型号：

- **基于 Intel 的**（x86_64）处理器：AS31、AS32、AS33、AS52、AS54、AS61、AS62、AS63、AS64、AS65、AS67、Lockerstor、Lockerstor Pro 以及 Flashstor 系列。
- **基于 ARM 的**处理器：Drivestor 和 Drivestor Pro 系列（AS11、AS33 ARM 变体）——请确认您的具体型号是否支持 Docker。
- **ADM 4.0 或更高版本**，并已从 App Central 安装 Docker（Portainer）。
- **建议至少 2 GB 内存**（如需并发处理大文件传输，建议 4 GB 以上）。
- 一台运行 RcloneView、用于管理 NAS 的 **Windows、macOS 或 Linux 电脑**。

## 通过 Docker 在 ASUSTOR 上运行 rclone

RcloneView 是适用于 Windows、macOS 和 Linux 的桌面应用。它不以 Docker 镜像的形式分发，因此在 NAS 上运行的容器是普通的 rclone，由电脑上的 RcloneView 连接它。

### 第 1 步 —— 从 App Central 安装 Docker

1. 在 ADM 网页界面中打开 **App Central**。
2. 搜索 **Portainer**（如可用，也可选择 Docker-CE）。
3. 安装并启动 Portainer 应用。

### 第 2 步 — 部署 rclone 容器

在 Portainer 中创建新容器，或通过 SSH 在命令行中使用 rclone 官方镜像 `rclone/rclone` 部署，并以远程控制模式启动：

```bash
docker run -d \
  --name rclone-rcd \
  -p 5572:5572 \
  -v /volume1/Docker/rclone/config:/config/rclone \
  -v /volume1:/data/volume1 \
  --restart unless-stopped \
  rclone/rclone:latest \
  rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572
```

关键卷映射：

- `/volume1/Docker/rclone/config` —— 持久保存您的 rclone 远程配置。
- `/volume1` —— 将您的 NAS 主卷以 `/data/volume1` 的路径暴露给 rclone，用于备份操作。

请使用强密码，并确保 5572 端口只能从本地网络访问。

### 第 3 步 — 将 RcloneView 连接到 NAS

在电脑上打开 RcloneView，进入 **Settings > Rclone Connections > New Connection**。输入显示名称、远程地址 `http://your-nas-ip:5572`，以及上面命令中的用户名和密码。点击 **Test Connection**，保存并连接。

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView new remote setup while connected to an ASUSTOR NAS" class="img-large img-center" />

## 连接云端远程

在 RcloneView 连接到 NAS 的状态下，添加您的云存储提供商：

### NAS 备份的常见配置

- **Backblaze B2** —— 每 TB 每月 6 美元，非常适合大规模 NAS 备份，性价比高。
- **Wasabi** —— 兼容 S3 的固定费率存储，无出站流量费用。
- **Google Drive** —— 在 NAS 和 Drive 之间同步重要文件夹。
- **Amazon S3** —— 企业级持久性保障，存储类别灵活可选。
- **SFTP** —— 备份到远程服务器或第二台 NAS。

每个远程都保存在 NAS 上的 rclone 配置中。S3 兼容服务只需要 API 密钥。对于 Google Drive、OneDrive 等 OAuth 提供商，NAS 上没有用于登录的浏览器，请按照 [无需浏览器即可将 Google Drive 添加到外部 Rclone](https://rcloneview.com/support/howto/remote-storage-connection-settings/ec2-google-drive-connection) 添加令牌。

## 设置自动化备份计划

在 NAS 上运行 rclone，意味着备份本身就在靠近数据的 NAS 上执行。设置方法如下：

### 创建备份任务

1. 打开 RcloneView 中的双栏文件浏览器。
2. 将左侧窗格设置为 rclone 容器所看到的 NAS 文件夹（例如 `/data/volume1/Photos`）。
3. 将右侧栏设置为您的云端远程（例如 `backblaze-b2:nas-backup/photos/`）。
4. 选择 **同步**（Sync）以将 NAS 文件夹镜像到云端，或选择 **复制**（Copy）以仅添加新文件而不删除已删除的内容。
5. 将该操作保存为一个已命名的任务。

<img src="/support/images/en/howto/rcloneview-basic/job-run-click.png" alt="Run a backup job on ASUSTOR NAS with RcloneView" class="img-large img-center" />

### 为任务设置计划

将任务设置为自动运行（任务计划是 PLUS 功能，计划任务由 RcloneView 自身启动，因此请让应用保持运行，例如驻留在系统托盘中）：

- **每日凌晨 2:00** —— 在使用低峰时段进行备份，避免影响 NAS 性能。
- **每周完整同步** —— 在带宽需求最低的周末执行一次全面同步。
- **按需执行** —— 在进行重大更改前手动触发一次备份。

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule automated cloud backups on ASUSTOR NAS" class="img-large img-center" />

## 挂载云存储

挂载功能在运行 RcloneView 的电脑上生效：使用内置 rclone 时，Mount Manager 会将远程挂载为该电脑上的本地驱动器或文件夹。这适用于：

- 无需手动下载即可**访问归档文件**。
- 使用 Media streaming 挂载类型从云存储**流式播放媒体**。
- 在桌面应用中**直接打开云端文件**。

本指南不涉及为 NAS 应用将云存储挂载到 NAS 文件系统中。

## 监控传输

当备份任务运行时，RcloneView 的传输监控功能会实时显示进度：

- 当前正在传输的文件
- 传输速度与预计完成时间（ETA）
- 错误与重试情况
- 已完成文件数量

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitor NAS cloud backup progress in RcloneView" class="img-large img-center" />

请查看任务历史记录，确认计划的备份已成功完成。如果任务失败（例如网络中断、凭据过期），RcloneView 会记录错误信息以便排查。

## ASUSTOR NAS 备份最佳实践

- **从最重要的数据开始** —— 优先备份照片、文档和数据库，媒体库可以稍后处理。
- **在工作时段使用带宽限制**，避免占满您的网络带宽：在任务选项中设置 `--bwlimit 10M`。
- **在云存储上启用版本控制**，以防范勒索软件或意外覆盖。
- **备份您的 rclone 配置** —— NAS 上的 `/volume1/Docker/rclone/config` 文件夹包含您的云凭据。请将其复制到另一个位置。
- **监控磁盘健康状况** —— 如果 NAS 磁盘在备份运行前就发生故障，云备份也无济于事。请使用 ADM 的存储管理器警报功能。

## 快速开始

1. 从 ASUSTOR App Central **安装 Portainer**。
2. 使用上述卷映射**部署 rclone 容器**（运行 `rclone rcd` 的 `rclone/rclone`）。
3. 在电脑上通过 Settings > Rclone Connections 将 **RcloneView 连接到 NAS**。
4. **添加您的云远程** —— Backblaze B2、S3、Google Drive 或任何受支持的提供商。
5. 为最重要的 NAS 共享**创建并计划备份任务**。
6. **每周检查任务历史**，确认一切运行顺利。

您的 ASUSTOR NAS 已经通过 RAID 在本地保护数据。在 NAS 上运行 rclone，并以 RcloneView 作为控制面板，即可增加真正的异地保护，而传输就在 NAS 本身上运行。

---

**相关指南：**

- [云到 NAS 桥接：备份到 Synology](https://rcloneview.com/support/blog/cloud-to-synology-nas-with-rcloneview)
- [将 RcloneView 与 TrueNAS 结合使用](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup)
- [自动化每日云备份](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)

<CloudSupportGrid />
