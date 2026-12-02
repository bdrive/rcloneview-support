---
slug: run-rcloneview-unraid-server-cloud-sync
title: "将 RcloneView 与 Unraid 搭配使用 — 为您的服务器提供云备份和多云同步"
authors:
  - tayson
description: "Unraid 让家庭和小型企业服务器变得简单。将 RcloneView 连接到您的 Unraid 共享，把它们同步到云存储，实现异地备份和多云管理。"
keywords:
  - unraid cloud backup
  - unraid rclone
  - unraid cloud sync
  - unraid rcloneview
  - unraid s3 backup
  - unraid google drive
  - unraid offsite backup
  - unraid docker cloud sync
  - unraid backup solution
  - unraid multi cloud
tags:
  - RcloneView
  - nas
  - docker
  - platform
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 将 RcloneView 与 Unraid 搭配使用 — 为您的服务器提供云备份和多云同步

> Unraid 在本地存储方面表现出色。但奇偶校验硬盘无法保护您免受火灾、盗窃或勒索软件的侵害。添加 RcloneView，通过可视化文件管理器将您的共享备份到云端。

Unraid 是最受欢迎的家庭和小型企业服务器平台之一。其基于奇偶校验的存储可防止硬盘故障，但仅靠本地保护是不够的。要实现真正的数据安全，您需要异地备份。RcloneView 是一款连接到 Unraid 服务器的桌面应用，可为您的服务器添加可视化云管理和计划备份功能。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 为什么选择 Unraid + RcloneView？

Unraid 的 Community Apps 包含基础的 rclone 插件，但它们通常仅支持命令行操作或功能有限。RcloneView 提供：

- **可视化文件浏览器** — 在同一界面中查看您的 Unraid 共享和云存储
- **90+ 云服务提供商** — 从您的 Unraid 服务器连接到任意云
- **计划备份** — 自动化异地保护
- **文件夹对比** — 验证备份完整性
- **加密备份** — 加密远程保持数据私密

## RcloneView 如何连接 Unraid

RcloneView 是一款适用于 Windows、macOS 和 Linux 的桌面应用。它不以 Docker 镜像或 Unraid 应用的形式分发，也无法在服务器上无头运行，因此请通过以下两种方式之一将其连接到 Unraid：

- **将共享添加为远程（最简单）** — 在您的电脑上运行 RcloneView，并将 Unraid 共享添加为 SMB 或 SFTP 远程。服务器上无需安装任何东西。
- **在 Unraid 上运行 rclone** — 在 Unraid 的 Docker 容器中运行普通的 rclone（例如 rclone 官方镜像 `rclone/rclone`），将共享映射为卷，并以 `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572` 启动。在 RcloneView 中打开 **Settings > Rclone Connections > New Connection**，输入 `http://<unraid-ip>:5572` 以及相同的用户名和密码，点击 **Test Connection** 并保存。之后传输将在服务器上运行。请确保 5572 端口只能从本地网络访问。

计划任务由 RcloneView 自身启动，因此请让它在一台保持开机的电脑上运行（可以驻留在系统托盘中）。

## 关键工作流程

### 将共享备份到云端

在一个窗格中打开 Unraid 共享，在另一个窗格中打开云存储。为关键数据创建备份任务：

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Unraid to cloud backup" class="img-large img-center" />

### 计划夜间异地备份

设置自动备份，在服务器空闲的夜间运行：

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule Unraid backups" class="img-large img-center" />

### 验证备份完整性

奇偶校验可保护本地数据。使用文件夹对比验证云端备份：

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify Unraid backup" class="img-large img-center" />

### 加密敏感数据

使用加密远程在备份上传到云端之前进行加密。您的云服务提供商永远无法看到未加密的数据。

### 多云备份策略

备份到两个提供商以获得最大程度的保护：

| 共享 | 主要备份 | 次要备份 |
|-------|---------------|-----------------|
| Documents | Google Drive | Backblaze B2 |
| Media | Backblaze B2 | Wasabi |
| Photos | Google Drive | S3 |
| Appdata | B2 | S3 Glacier |

## 监控您的备份

检查任务历史记录，确保备份成功完成：

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Monitor backup jobs" class="img-large img-center" />

## 快速上手

1. 在 Windows、macOS 或 Linux 电脑上**安装 RcloneView**。
2. 将共享作为 SMB 或 SFTP 远程**连接**，或通过 Rclone Connections 连接到 Unraid 上的 `rclone rcd`。
3. **添加云账户**到远程管理器。
4. **为关键共享创建备份任务**。
5. **计划并使用文件夹对比进行验证**。

奇偶校验可防止硬盘故障。云备份则能防范其他所有风险。

---

**相关指南：**

- [用 RcloneView 配置，在 Docker 中运行 Rclone](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [将 RcloneView 与 TrueNAS 搭配使用](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [将 NAS 备份到多个云](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)

<CloudSupportGrid />
