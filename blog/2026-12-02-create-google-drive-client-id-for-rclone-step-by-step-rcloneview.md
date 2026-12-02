---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Create your own Google Drive client ID for rclone — step by step (2026)"
authors:
  - tayson
description: "Create your own Google Drive client ID for rclone step by step, then paste it into RcloneView's New Remote or Edit Remote to avoid slow listings and 403 errors."
keywords:
  - create your own Google Drive client ID for rclone
  - rclone Google Drive client ID
  - rclone client_id client_secret
  - Google Drive OAuth client rclone
  - rclone Google Drive 403
  - rclone shared client ID slow
  - Google Drive API credentials rclone
  - RcloneView Google Drive setup
  - rclone GUI Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Create your own Google Drive client ID for rclone — step by step (2026)

> A personal OAuth client ID gives your Google Drive remote its own API quota instead of sharing one with every other rclone user.

If you already run rclone from the command line, you have probably seen Google Drive listings crawl or fail with 403 errors. The usual cause is rclone's shared client ID, whose API quota is shared by every user who has not set up their own. RcloneView uses the same rclone engine and the same `rclone.conf`, so the fix is identical: create your own client ID once, then enter it in the remote. RcloneView mounts AND syncs 90+ providers from one window, on Windows, macOS, and Linux — and it reminds you when a Drive remote is still on the shared ID.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Why RcloneView Warns About an Empty client_id

In current RcloneView builds (version 1.7 or later — update if you do not see it), when the `client_id` field of a Google Drive remote is empty, **New Remote** and **Edit Remote** show a notice: rclone's shared client ID can be slow or return 403. Next to it is the link **How to create your own client ID**, which opens rclone's official guide at `rclone.org/drive/#making-your-own-client-id`. RcloneView does not ship a verified client ID of its own — the credentials you create belong to your Google account.

The notice also appears on Google Drive mounts created with the **Media streaming** kind, where slow listings show up first as stuttering playback.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView New Remote dialog for adding a Google Drive remote" class="img-large img-center" />

## Step by Step in Google Cloud Console

The rclone guide is the authoritative reference; the outline is:

1. Sign in to Google Cloud Console and create a new project (or pick an existing one).
2. Enable the **Google Drive API** for that project.
3. Configure the OAuth consent screen, add your own Google account as a user, and add the Drive scopes rclone needs.
4. Create an **OAuth client ID** of type **Desktop app**.
5. Copy the **client ID** and **client secret**.

Google changes these screens often, so follow the current wording in the rclone guide rather than an old screenshot.

## Paste the Credentials into RcloneView

Open **Remote Manager**, choose your Google Drive remote and click **Edit**, or create a fresh one with **New Remote**. Enter the values in `client_id` and `client_secret`, save, and re-authenticate in the browser window. The notice disappears once `client_id` is filled in.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Google Drive and another cloud open side by side in RcloneView explorer panels" class="img-large img-center" />

Not sure which config file RcloneView edits? **Where are my remotes saved?** in Remote Manager shows the `rclone.conf` path for free. To bring remotes over from a CLI machine, **Import remotes from a file** (PLUS — included in the 14-day free trial; Remote Import & Export also has its own 7-day trial) compares each remote and lets you choose Keep mine, Use imported or Keep both.

## Run Large Drive Jobs Safely

A personal client ID removes the shared-quota bottleneck, but Google's ~750 GB/day upload limit still applies. RcloneView stops the job with "Google Drive daily upload limit reached" instead of retrying for days; re-running later skips files already copied. **Job Scheduling** (PLUS) can rerun the copy every day until it completes, while manual runs and **Dry Run** stay free.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="RcloneView job scheduling step for a recurring Google Drive copy job" class="img-large img-center" />

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a Google Drive folder from the RcloneView remote explorer" class="img-large img-center" />

## Getting Started

1. **Download RcloneView** from [rcloneview.com](https://rcloneview.com/src/download.html).
2. Create a Desktop-app OAuth client in Google Cloud Console using the rclone guide.
3. Paste `client_id` and `client_secret` into New Remote or Edit Remote, then re-authenticate.
4. Browse the drive, run a Dry Run, then start your copy or sync job.

A short setup in Google Cloud Console buys a Drive remote that answers on its own quota.

---

**Related Guides:**

- [Fix Google Drive 403 Errors and Rate Limits: A Practical Guide with RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [How to Backup, Migrate, and Manage Your Rclone Config with RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [Mount Google Drive as a Local Drive on Windows & macOS with RcloneView](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)

<CloudSupportGrid />
