---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "为 rclone 创建你自己的 Google Drive 客户端 ID — 分步指南 (2026)"
authors:
  - tayson
description: "分步为 rclone 创建你自己的 Google Drive 客户端 ID,然后将其粘贴到 RcloneView 的 New Remote 或 Edit Remote 中,避免列表缓慢和 403 错误。"
keywords:
  - 为 rclone 创建 Google Drive 客户端 ID
  - rclone Google Drive 客户端 ID
  - rclone client_id client_secret
  - Google Drive OAuth 客户端 rclone
  - rclone Google Drive 403
  - rclone 共享客户端 ID 缓慢
  - Google Drive API 凭据 rclone
  - RcloneView Google Drive 设置
  - rclone GUI Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 为 rclone 创建你自己的 Google Drive 客户端 ID — 分步指南 (2026)

> 个人 OAuth 客户端 ID 让你的 Google Drive 远程拥有自己的 API 配额,而不必与其他所有 rclone 用户共用。

如果你已经在命令行中使用 rclone,很可能遇到过 Google Drive 列表加载极慢或因 403 错误而失败的情况。常见原因是 rclone 的共享客户端 ID,其 API 配额由所有尚未设置自己客户端 ID 的用户共同使用。RcloneView 使用相同的 rclone 引擎和相同的 `rclone.conf`,因此解决方法完全一样:创建一次你自己的客户端 ID,然后填入远程即可。RcloneView 在 Windows、macOS 和 Linux 上通过一个窗口挂载并同步 90+ 个提供商,并会在 Drive 远程仍在使用共享 ID 时提醒你。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 为什么 RcloneView 会对空的 client_id 发出提醒

在当前的 RcloneView 版本(1.7 或更高版本 — 如果看不到提醒,请更新)中,当 Google Drive 远程的 `client_id` 字段为空时,**New Remote** 和 **Edit Remote** 会显示一条提示:rclone 的共享客户端 ID 可能很慢或返回 403。旁边有 **How to create your own client ID** 链接,会打开位于 `rclone.org/drive/#making-your-own-client-id` 的 rclone 官方指南。RcloneView 不附带自己的已验证客户端 ID — 你创建的凭据属于你自己的 Google 账号。

使用 **Media streaming** 类型创建的 Google Drive 挂载也会显示该提示,在这种情况下,列表缓慢最先表现为播放卡顿。

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView 中用于添加 Google Drive 远程的 New Remote 对话框" class="img-large img-center" />

## 在 Google Cloud Console 中逐步操作

rclone 指南是权威参考,大致流程如下:

1. 登录 Google Cloud Console 并创建一个新项目(或选择现有项目)。
2. 为该项目启用 **Google Drive API**。
3. 配置 OAuth 同意屏幕,将你自己的 Google 账号添加为用户,并添加 rclone 所需的 Drive 范围。
4. 创建类型为 **Desktop app** 的 **OAuth client ID**。
5. 复制 **client ID** 和 **client secret**。

Google 经常调整这些界面,请以 rclone 指南中的最新措辞为准,而不是旧截图。

## 将凭据粘贴到 RcloneView

打开 **Remote Manager**,选择你的 Google Drive 远程并点击 **Edit**,或使用 **New Remote** 新建一个。在 `client_id` 和 `client_secret` 中填入相应值,保存后在浏览器窗口中重新授权。填写 `client_id` 后,提示即会消失。

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="在 RcloneView 资源管理器面板中并排打开 Google Drive 和另一个云" class="img-large img-center" />

不确定 RcloneView 编辑的是哪个配置文件?Remote Manager 中的 **Where are my remotes saved?** 可免费显示 `rclone.conf` 的路径。要从 CLI 机器迁移远程,**Import remotes from a file**(PLUS — 包含在 14 天免费试用中;Remote Import & Export 还有单独的 7 天试用)会逐一比较每个远程,并让你选择 Keep mine、Use imported 或 Keep both。

## 安全运行大型 Drive 任务

个人客户端 ID 消除了共享配额的瓶颈,但 Google 每天约 750 GB 的上传限制仍然适用。RcloneView 会以 "Google Drive daily upload limit reached" 停止任务,而不是连续多天重试;稍后重新运行时会跳过已复制的文件。**Job Scheduling**(PLUS)可以每天重新运行复制,直到完成,而手动运行和 **Dry Run** 依然免费。

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="RcloneView 中为定期 Google Drive 复制任务设置计划的步骤" class="img-large img-center" />

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="从 RcloneView 远程资源管理器挂载 Google Drive 文件夹" class="img-large img-center" />

## 快速开始

1. 从 [rcloneview.com](https://rcloneview.com/src/download.html) **下载 RcloneView**。
2. 按照 rclone 指南在 Google Cloud Console 中创建 Desktop app OAuth 客户端。
3. 将 `client_id` 和 `client_secret` 粘贴到 New Remote 或 Edit Remote,然后重新授权。
4. 浏览云盘,运行 Dry Run,然后开始你的复制或同步任务。

只需在 Google Cloud Console 中完成简短设置,就能获得一个使用自己配额响应的 Drive 远程。

---

**相关指南:**

- [修复 Google Drive 403 错误和速率限制:RcloneView 实用指南](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [如何使用 RcloneView 备份、迁移和管理 Rclone 配置](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [使用 RcloneView 在 Windows 和 macOS 上将 Google Drive 挂载为本地驱动器](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)

<CloudSupportGrid />
