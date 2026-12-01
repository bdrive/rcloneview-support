---
slug: migrate-seafile-to-koofr-rcloneview
title: "Migrate Seafile to Koofr — Transfer Files with RcloneView"
authors:
  - robin
description: "Move libraries from a Seafile server to Koofr with RcloneView. Connect both remotes, preview with Dry Run, copy cloud-to-cloud, and verify with Folder Compare."
keywords:
  - migrate seafile to koofr
  - seafile to koofr transfer
  - move files from seafile
  - seafile migration tool
  - koofr migration
  - self-hosted to cloud migration
  - cloud to cloud transfer
  - rcloneview seafile
  - rcloneview koofr
  - rclone gui seafile
tags:
  - RcloneView
  - seafile
  - koofr
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Migrate Seafile to Koofr — Transfer Files with RcloneView

> Retire a self-hosted Seafile server by copying its libraries into Koofr with a job you can preview, monitor, and verify from one window.

Running Seafile yourself gives you control, but it also means patching the server, watching disks, and testing backups. Many small teams reach a point where a hosted service like Koofr makes more sense. Seafile has no built-in export to another cloud, so the usual route is to download everything to a workstation and upload it again. RcloneView connects to both services at the same time and copies files between them through rclone, so the migration runs as a single cloud-to-cloud job.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Connect Seafile and Koofr as Remotes

Open the Remote tab and click **New Remote**. Choose Seafile and enter your server address and account credentials. Then add Koofr with your Koofr account details. RcloneView ships with an embedded rclone binary, so you don't need a separate rclone install.

Open two Explorer panels side by side, with Seafile on the left and Koofr on the right. Each Seafile library shows up as a top-level folder. Right-click a library and choose **Get Size** to check its total size against the free space in your Koofr account before you start.

<img src="/support/images/en/blog/new-remote.png" alt="Adding Seafile and Koofr remotes in RcloneView" class="img-large img-center" />

## Plan the Copy Job and Preview It with Dry Run

For a migration, use a **Copy** job. It adds files to Koofr and never deletes anything there. Choose **Sync** only if Koofr needs to mirror Seafile exactly, deletions included.

In Job Manager, set a Seafile library as the source and a Koofr folder as the destination. Turn on **Create empty directories** if your team relies on an empty folder structure as a template. In Step 3, filters keep clutter out of the new account. A custom rule like `.git/` skips repository folders, and **Max file age** leaves stale archives behind.

Run a **Dry Run** before the real transfer. Consider an engineering consultancy with 400 GB spread across a dozen Seafile libraries. The dry run lists every file the job would copy, so the team can confirm the folder layout before committing hours of transfer time.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud copy from Seafile to Koofr in RcloneView" class="img-large img-center" />

## Run the Transfer and Track Progress

Start the job and follow it in the Transferring tab, which shows progress, speed, and file counts. Create one job per library. If one run hits an error, you rerun only that library and leave the others alone. Job History records the status, total size, and file count of each run, which gives you a migration log to share with the team.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring a Seafile to Koofr transfer in RcloneView" class="img-large img-center" />

## Verify with Folder Compare Before Shutting Down Seafile

Before you decommission the server, open **Compare** with the Seafile library on one side and the Koofr folder on the other. Filter for left-only and different files to find anything that didn't arrive, then use **Copy right** to fill the gaps. If people kept working in Seafile during the move, rerun the Copy job. Only new or changed files transfer.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Seafile and Koofr folders after migration in RcloneView" class="img-large img-center" />

## Getting Started

1. **Download RcloneView** from [rcloneview.com](https://rcloneview.com/src/download.html).
2. Add your Seafile server and your Koofr account as remotes.
3. Create one Copy job per Seafile library and check each with Dry Run.
4. Run the jobs, then confirm the results with Folder Compare before shutting Seafile down.

Copy, compare, and sync are all included on the FREE license, so you can run and verify the whole migration before you take the server offline.

---

**Related Guides:**

- [Manage Seafile Storage — Sync and Backup Files with RcloneView](https://rcloneview.com/support/blog/manage-seafile-cloud-sync-backup-rcloneview)
- [Manage Koofr Storage — Sync and Backup Files with RcloneView](https://rcloneview.com/support/blog/manage-koofr-cloud-sync-backup-rcloneview)
- [Migrate Box to Koofr — Transfer Files with RcloneView](https://rcloneview.com/support/blog/migrate-box-to-koofr-rcloneview)

<CloudSupportGrid />
