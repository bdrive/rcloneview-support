---
slug: rcloneview-truenas-cloud-backup-sync
title: "将 RcloneView 与 TrueNAS 搭配使用，实现云备份和多云同步"
authors:
  - tayson
description: "TrueNAS 专为本地存储而设计。将它与 RcloneView 搭配使用即可扩展到云端 — 将数据集备份到 S3、将存储池与 Google Drive 同步，并在一个桌面应用中管理多云存储。"
keywords:
  - truenas cloud backup
  - truenas rclone
  - truenas cloud sync
  - truenas s3 backup
  - truenas google drive
  - truenas offsite backup
  - truenas rcloneview
  - truenas cloud storage
  - freenas cloud sync
  - truenas multi cloud
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-storage
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 将 RcloneView 与 TrueNAS 搭配使用，实现云备份和多云同步

> TrueNAS 借助 ZFS 提供坚如磐石的本地存储。但仅有本地存储并不能构成完整的备份策略。搭配 RcloneView，即可通过可视化文件管理器将您的 NAS 数据集同步到云端。

TrueNAS(原 FreeNAS)是最受欢迎的 NAS 操作系统之一，凭借 ZFS 驱动的数据完整性广受信赖。但 ZFS 只能防范硬盘故障，无法应对火灾、盗窃、勒索软件或整站级灾难。要实现真正的数据保护，您需要异地备份。RcloneView 为您的 TrueNAS 环境增加了可视化云管理能力，让数据集轻松同步到 90 多个云存储提供商。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 为什么选择 TrueNAS + RcloneView？

TrueNAS 内置了基础的 Cloud Sync Tasks 功能，但其覆盖范围有限且难以排查问题。RcloneView 则提供：

- **可视化文件浏览** —— 在同一界面并排查看 TrueNAS 文件与云存储文件
- **90+ 云存储提供商** —— 远超 TrueNAS Cloud Sync 原生支持的范围
- **文件夹对比** —— 验证备份是否完整、准确
- **任务调度** —— 灵活的调度与监控功能
- **加密备份** —— 使用 crypt 远程实现零知识加密

## 部署方式

RcloneView 是一款适用于 Windows、macOS 和 Linux 的桌面 GUI 应用。它不以 Docker 镜像或 TrueNAS 应用的形式分发，也无法在 NAS 上无头运行，因此可以通过以下两种方式之一与 TrueNAS 搭配使用。

### 桌面上的 RcloneView + 作为远程的 TrueNAS（最简单）

在 Windows、macOS 或 Linux 电脑上安装 RcloneView，并将 TrueNAS 数据集添加为 SFTP 或 SMB 远程。NAS 上无需安装任何东西，即可在云存储旁边浏览其数据集。

### TrueNAS 上的 rclone + 作为控制面板的 RcloneView

如果希望传输在 NAS 本身上运行，请在 NAS 上运行普通的 rclone — 例如在 TrueNAS SCALE 上使用 rclone 官方 Docker 镜像 `rclone/rclone` — 并通过 `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572` 启动其远程控制守护进程。然后在 RcloneView 中打开 **Settings > Rclone Connections > New Connection**，输入 `http://<truenas-ip>:5572` 以及相同的用户名和密码，点击 **Test Connection** 并保存。这样数据会从 TrueNAS 直接流向云端，而不经过您的桌面电脑。请确保 5572 端口只能从本地网络访问。

无论采用哪种方式，计划任务都由 RcloneView 应用自身启动，因此请让应用在一台保持开机的电脑上运行（可以驻留在系统托盘中）。

## 关键工作流程

### 将数据集备份到 S3 或 B2

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="TrueNAS to cloud backup" class="img-large img-center" />

在一侧窗格浏览 TrueNAS 数据集，另一侧浏览云存储。创建同步任务，将关键数据集备份到 Backblaze B2、AWS S3 或 Wasabi。

### 安排夜间备份

设置自动化的夜间备份，让云端副本始终保持最新：

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule TrueNAS backup" class="img-large img-center" />

### 验证备份完整性

ZFS 校验和能保护本地数据。使用文件夹对比功能，验证云端备份是否与 NAS 一致：

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify TrueNAS backup" class="img-large img-center" />

### 上传前加密

使用 crypt 远程保护敏感的 NAS 数据。您的备份服务商无法读取这些文件——只有您掌握加密密钥。

### 多云冗余

同时备份到两个或更多提供商。若其中一个提供商发生故障，您的数据在另一个提供商处依然安全。

## 推荐备份策略

| 数据类型 | 云存储层级 | 调度周期 |
|-----------|-----------|----------|
| 关键文档 | S3 Standard | 每 6 小时 |
| 媒体库 | Backblaze B2 | 每晚 |
| 归档数据 | S3 Glacier | 每周 |

## 快速上手

1. 在桌面电脑上**安装 RcloneView**，然后将 TrueNAS 添加为 SFTP 或 SMB 远程，或通过 Rclone Connections 连接到 NAS 上的 `rclone rcd`。
2. **添加云账户**：在远程管理器中添加。
3. **创建备份任务**：针对关键数据集创建任务。
4. **调度并验证**：使用文件夹对比进行验证。

ZFS 在本地保护您的数据，RcloneView 则在其他所有地方保护它。

---

**相关指南：**

- [用 RcloneView 配置，在 Docker 中运行 Rclone](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [将 NAS 备份到多个云存储](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [加密云备份](https://rcloneview.com/support/blog/encrypt-cloud-backups-crypt-remote-guide-rcloneview)

<CloudSupportGrid />
