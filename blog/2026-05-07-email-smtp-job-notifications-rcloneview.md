---
slug: email-smtp-job-notifications-rcloneview
title: "Email SMTP Job Notifications — Stay Informed of Sync Status in RcloneView"
authors:
  - tayson
description: "Set up free email notifications in RcloneView with your own SMTP server to receive sync job completion alerts, notify multiple recipients, and monitor unattended backup jobs by email."
keywords:
  - RcloneView email notifications
  - SMTP sync notification
  - cloud sync email alert
  - job notification SMTP
  - backup monitoring email
  - RcloneView free email notifications
  - sync completion alert
  - rclone email notification
tags:
  - RcloneView
  - feature
  - automation
  - cloud-sync
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Email SMTP Job Notifications — Stay Informed of Sync Status in RcloneView

> RcloneView can email you the result of every sync job through your own SMTP server — free on every license — so your team always knows when a backup finishes, or fails, without checking manually.

Running cloud sync and backup jobs on a schedule is only half of the automation equation. The other half is knowing the outcome without having to open the application and check Job History manually. RcloneView sends email notifications through your own SMTP server at no cost, delivering sync status messages straight to your inbox the moment a job completes; PLUS users can instead use the RcloneView Email Relay Service, which needs no SMTP setup. This makes unattended backup monitoring practical for individuals and teams alike.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Configuring SMTP in RcloneView

To set up email notifications, open **Settings**, select the **Interfaces & Notifications** tab, and scroll to **Email notifications**. Turn on **Send email when job completes**, then choose an **Email Service Type**: **Own SMTP Server** (the default, free for all users) or **RcloneView Email Relay Service** (PLUS only, no SMTP settings required). For your own server, fill in the **SMTP Settings**:

- **SMTP host**: Your email provider's outgoing mail server (for example, `smtp.gmail.com` for Gmail or your organization's Exchange/SMTP server).
- **Port**: Typically port **587** for STARTTLS (recommended) or port 465 for SSL. Avoid port 25 in most consumer and cloud environments, as it is commonly blocked.
- **Username** and **Password / App key**: Your email login and its password or app-specific password. For Gmail, use an App Password if 2FA is enabled on your account.
- **From email address**: The sender address that will appear on notification emails.

After entering the details, click **Send test email** to confirm the SMTP connection works before relying on it for production notifications.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email notifications in RcloneView Settings with Send email when job completes turned on and Own SMTP Server selected" class="img-large img-center" />

## Adding Recipients and a Size Threshold

Below the SMTP settings, add the people to notify under **Notification recipients**. You can add multiple addresses: type one, then press Enter or click Add. The recipient list is global, not per job: whenever a job finishes, every address on the list receives the result email, with a subject such as "[RcloneView] SUCCESS — …" (or FAILED, PARTIAL, or CANCELLED).

You can also set **Only send email for jobs larger than** to a size in MB or GB; jobs smaller than this size won't trigger an email. Like the recipient list, this threshold applies to every job. It is useful for jobs that run frequently and often complete with no changes: you only receive a notification when something meaningful actually happened, reducing alert fatigue.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP settings, notification recipients, and the Only send email for jobs larger than threshold in RcloneView Settings" class="img-large img-center" />

## Use Cases for Email Notifications

**Unattended backup monitoring** is the primary use case. If you schedule a nightly backup of your local files to Backblaze B2, configure an email notification to your personal address. If the job fails — due to a network outage, a credential issue, or a full disk — you receive a failure email in the morning rather than discovering the problem weeks later during a recovery attempt.

**Team awareness** is equally valuable. When a shared cloud sync job completes — for example, a weekly sync of a shared project folder to Amazon S3 — notifying the entire team confirms the sync is current without requiring anyone to log into RcloneView. Add each team member's address, or a shared team mailbox, to the recipient list so everyone sees the same job results.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Job history in RcloneView listing completed sync jobs" class="img-large img-center" />

## Getting Started

1. **Download RcloneView** from [rcloneview.com](https://rcloneview.com/src/download.html). Email notifications through your own SMTP server work on the Free license; the Email Relay Service and job scheduling require PLUS (included in the 14-day free trial).
2. Open **Settings** → **Interfaces & Notifications**, turn on **Send email when job completes**, and keep **Own SMTP Server** selected.
3. Enter your SMTP host, port 587, username, from address, and password or app key, then click **Send test email** to verify the connection.
4. Add the addresses to notify under **Notification recipients**.
5. Optionally set **Only send email for jobs larger than** so notifications only fire when significant data is moved.

Email notifications in RcloneView close the loop on automated backup monitoring — free with your own SMTP server — giving you peace of mind that your cloud sync jobs are running successfully, or alerting you immediately when they are not.

---

**Related Guides:**

- [Notification Alerts for Sync Completion with RcloneView](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [Automate Daily Cloud Backups with RcloneView](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)
- [RcloneView Telegram Remote Control](https://rcloneview.com/support/blog/rcloneview-telegram-remote-control)

<CloudSupportGrid />
