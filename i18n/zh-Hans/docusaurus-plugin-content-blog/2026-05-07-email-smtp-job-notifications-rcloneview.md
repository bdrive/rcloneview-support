---
slug: email-smtp-job-notifications-rcloneview
title: "邮件 SMTP 任务通知 — 在 RcloneView 中实时掌握同步状态"
authors:
  - tayson
description: "使用自己的 SMTP 服务器免费设置 RcloneView 邮件通知，接收同步任务完成提醒、通知多个收件人，并通过邮件监控无人值守的备份任务。"
keywords:
  - RcloneView 邮件通知
  - SMTP 同步通知
  - 云同步邮件提醒
  - 任务通知 SMTP
  - 备份监控邮件
  - RcloneView 免费邮件通知
  - 同步完成提醒
  - rclone 邮件通知
tags:
  - RcloneView
  - feature
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 邮件 SMTP 任务通知 — 在 RcloneView 中实时掌握同步状态

> RcloneView 可以通过您自己的 SMTP 服务器，将每个同步任务的结果发送到邮箱——所有许可证均可免费使用——让您的团队无需手动检查即可随时知晓备份何时完成——或何时失败。

按计划运行云同步和备份任务只是自动化的一半。另一半是无需打开应用程序、手动检查任务历史记录即可知道结果。RcloneView 免费支持通过您自己的 SMTP 服务器发送邮件通知，在任务完成的瞬间将同步状态消息直接发送到您的收件箱；PLUS 用户也可以改用无需 SMTP 设置的 RcloneView Email Relay 服务。这使得个人和团队都能够切实可行地监控无人值守的备份。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 在 RcloneView 中配置 SMTP

要设置邮件通知，请打开 **Settings**，切换到 **Interfaces & Notifications** 选项卡，找到 **Email notifications** 部分。开启 **Send email when job completes**，然后选择 **Email Service Type**：**Own SMTP Server**（默认选项，所有用户免费）或 **RcloneView Email Relay Service**（仅限 PLUS，无需 SMTP 设置）。使用自己的服务器时，请在 **SMTP Settings** 中填写以下信息：

- **SMTP host**：您邮件服务商的外发邮件服务器（例如，Gmail 的 `smtp.gmail.com`，或您所在组织的 Exchange/SMTP 服务器）。
- **端口**：通常 STARTTLS（推荐）使用端口 **587**，SSL 使用端口 465。在大多数消费者和云环境中应避免使用端口 25，因为它通常会被封锁。
- **Username** 和 **Password / App key**：您的邮箱登录名及其密码或应用专用密码。对于 Gmail，如果账户启用了双重验证（2FA），请使用应用专用密码。
- **From email address**：将出现在通知邮件上的发件人地址。

输入详细信息后，点击 **Send test email** 发送一封测试邮件，在正式依赖它进行生产通知之前确认 SMTP 连接是否正常工作。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email notifications in RcloneView Settings with Send email when job completes turned on and Own SMTP Server selected" class="img-large img-center" />

## 添加收件人和大小阈值

在 SMTP 设置下方的 **Notification recipients** 中添加需要接收通知的人。输入一个地址后按 Enter 或点击 Add，即可添加多个地址。收件人列表是全局设置，而不是按任务设置：任何任务结束时，列表中的每个地址都会收到结果邮件，主题类似“[RcloneView] SUCCESS — …”（或 FAILED、PARTIAL、CANCELLED）。

您还可以在 **Only send email for jobs larger than** 中以 MB 或 GB 为单位设置大小；小于该大小的任务不会触发邮件。与收件人列表一样，该阈值适用于所有任务。这对于经常运行、且往往没有变化就完成的任务非常有用：只有在真正发生了有意义的事情时您才会收到通知，从而减少通知疲劳。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP settings, notification recipients, and the Only send email for jobs larger than threshold in RcloneView Settings" class="img-large img-center" />

## 邮件通知的使用场景

**无人值守的备份监控**是主要使用场景。如果您安排了每晚将本地文件备份到 Backblaze B2 的任务，可以将邮件通知配置到您的个人邮箱。如果任务因网络中断、凭据问题或磁盘已满而失败，您会在早上收到失败邮件，而不是数周后在尝试恢复数据时才发现问题。

**团队知情**同样有价值。当共享的云同步任务完成时——例如，每周将共享项目文件夹同步到 Amazon S3——通知整个团队可以确认同步已是最新，而无需每个人都登录 RcloneView。将每位成员的地址或团队共享邮箱添加到收件人列表中，所有人都能看到相同的任务结果。

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Job history in RcloneView listing completed sync jobs" class="img-large img-center" />

## 快速上手

1. 从 [rcloneview.com](https://rcloneview.com/src/download.html) **下载 RcloneView**。通过您自己的 SMTP 服务器发送邮件通知在 Free 许可证下即可使用；Email Relay 服务和任务计划需要 PLUS（包含在 14 天免费试用中）。
2. 打开 **Settings** → **Interfaces & Notifications**，开启 **Send email when job completes**，并保持选中 **Own SMTP Server**。
3. 输入您的 SMTP 主机、端口 587、用户名、发件地址以及密码或应用密钥，然后点击 **Send test email** 验证连接。
4. 在 **Notification recipients** 中添加需要通知的邮箱地址。
5. 可选：设置 **Only send email for jobs larger than**，使通知仅在移动了大量数据时触发。

RcloneView 的邮件通知使用您自己的 SMTP 服务器即可免费使用，补全了自动化备份监控的闭环——让您安心确认云同步任务运行成功，或在出现问题时立即收到提醒。

---

**相关指南：**

- [使用 RcloneView 为同步完成设置通知提醒](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [使用 RcloneView 自动化每日云备份](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)
- [RcloneView Telegram 远程控制](https://rcloneview.com/support/blog/rcloneview-telegram-remote-control)

<CloudSupportGrid />
