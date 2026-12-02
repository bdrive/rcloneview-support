---
slug: fix-email-smtp-notifications-not-sending-rcloneview
title: "修复邮件 SMTP 通知无法发送的问题 — RcloneView 故障排查指南"
authors:
  - morgan
description: "修复无法发送的 RcloneView 邮件 SMTP 通知。解决作业提醒的端口阻塞、身份验证错误和阈值配置问题。"
keywords:
  - 修复 RcloneView 邮件通知
  - SMTP 通知无法发送
  - RcloneView 邮件提醒错误
  - SMTP 身份验证失败
  - 同步作业通知故障排查
  - 端口 587 被阻止 SMTP
  - 未收到备份提醒
  - RcloneView 邮件通知设置
tags:
  - RcloneView
  - troubleshooting
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 修复邮件 SMTP 通知无法发送的问题 — RcloneView 故障排查指南

> 当 RcloneView 的邮件通知不再送达时,原因几乎总是 SMTP 配置、端口阻塞,或转账阈值设置过高 —— 本文介绍如何诊断并修复每一种情况。

邮件提醒只有真正送达才有用。当计划中的备份悄无声息地失败,而通知从未到达收件箱时,无人值守监控的意义也就荡然无存。RcloneView 的 SMTP 通知系统依赖若干容易配置错误的设置,本指南将逐一介绍最常见的故障点,帮助你的作业提醒重新可靠地工作。

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## 身份验证与主机错误

静默通知失败最常见的原因是 SMTP 身份验证不正确。如果你的邮件提供商要求使用应用专用密码(在启用了双重身份验证的 Gmail 和 Microsoft 365 账户中很常见),输入常规账户密码即使字段没有明显报错也会导致连接失败。请从提供商的安全设置中生成一个应用专用密码并改用它。

同时请仔细检查 **SMTP host** 字段 —— 类似 `smtp.gmial.com` 的拼写错误,或使用提供商的 IMAP 主机而非 SMTP 主机,都会导致连接失败。更正凭据后,在正式作业中依赖该配置之前,请始终点击 **Send test email** —— 它可以将身份验证问题与收件人和阈值问题区分开来。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP host, port, username, from email address, and Password / App key fields in RcloneView email notification settings" class="img-large img-center" />

## 端口阻塞与网络问题

RcloneView 建议在 SMTP 投递中使用带 STARTTLS 的**端口 587**。如果你在出站防火墙规则较严格的网络上运行 RcloneView(企业网络、部分 VPS 提供商和某些家庭 ISP 中很常见),端口 587(尤其是端口 25)可能被完全阻止,导致测试邮件超时而不是返回明确的错误。

如果测试始终超时而不是返回身份验证错误,问题几乎可以肯定出在网络层面,而非凭据层面。如果你的提供商支持,可尝试切换到端口 465(SSL),或与网络管理员确认出站 SMTP 流量是否被允许。如果你连接的是远程服务器或 Docker 容器上的外部 rclone 实例,由于连接实际上是从 rclone 运行的位置发起的,请同时确认该服务器的出站规则也允许 SMTP 流量。

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email Service Type with Own SMTP Server selected and SMTP host and port fields in RcloneView Settings" class="img-large img-center" />

## 阈值与收件人配置错误

如果 SMTP 连接和测试都成功,但实际作业的通知却从未送达,请检查 **Only send email for jobs larger than** 设置。该阈值(以 MB 或 GB 为单位)适用于所有作业 —— 这对于频繁运行且数据变动很少的作业能有效减少提醒疲劳,但也意味着只传输少量文件的作业可能低于阈值而完全不产生邮件。可先临时降低或移除阈值,以确认这是否是原因。

还需确认同一部分中 **Notification recipients** 的地址是否正确。收件人是一个全局列表 —— 没有按作业设置收件人的选项 —— 因此如果列表为空或地址有拼写错误,任何作业的提醒都不会送达该邮箱。接着检查 **Email Service Type**:**RcloneView Email Relay Service** 需要 PLUS,如果在 Free 许可证下选择了它,将不会发送任何邮件;请切换到 **Own SMTP Server**(免费)或激活 PLUS。最后,如果手动运行能收到邮件而计划运行始终收不到,请确认你的 PLUS 许可证处于有效状态,因为作业计划本身就是 PLUS 功能。

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Checking job history for a completed sync job in RcloneView" class="img-large img-center" />

## 快速上手

1. 如果尚未下载,请从 [rcloneview.com](https://rcloneview.com/src/download.html) **下载 RcloneView** 并打开 **Settings** → **Interfaces & Notifications** → **Email notifications**。
2. 如果你的提供商要求使用应用专用密码,请用它重新输入 SMTP 凭据,然后点击 **Send test email**。
3. 如果测试超时,请将端口从 587 切换到 465,或检查是否有防火墙规则阻止出站 SMTP。
4. 检查 **Notification recipients** 列表和 **Only send email for jobs larger than** 阈值,如果没有 PLUS,请确保选中的是 **Own SMTP Server**。

在确认 SMTP 凭据、网络访问和通知设置均正确无误后,邮件通知将成为后台运行的每个计划同步任务的可靠安全网。

---

**相关指南:**

- [邮件 SMTP 任务通知 — 在 RcloneView 中实时掌握同步状态](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [在 RcloneView 中设置云同步通知与提醒](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [修复计划同步未运行问题 — 在 RcloneView 中排查自动化云任务](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
