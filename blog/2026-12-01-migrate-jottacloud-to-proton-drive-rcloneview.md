---
slug: migrate-jottacloud-to-proton-drive-rcloneview
title: "Migrate Jottacloud to Proton Drive — Transfer Files with RcloneView"
authors:
  - jay
description: "Migrate Jottacloud to Proton Drive with RcloneView: connect both remotes, preview with Dry Run, copy cloud to cloud, and verify every folder with Folder Compare."
keywords:
  - migrate Jottacloud to Proton Drive
  - Jottacloud to Proton Drive transfer
  - Jottacloud Proton Drive migration
  - RcloneView Proton Drive
  - RcloneView Jottacloud
  - cloud to cloud migration
  - move files from Jottacloud
  - privacy cloud storage migration
  - rclone GUI Proton Drive
tags:
  - RcloneView
  - jottacloud
  - proton-drive
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Migrate Jottacloud to Proton Drive — Transfer Files with RcloneView

> Move a Jottacloud archive into Proton Drive cloud to cloud, with a preview before anything is copied and a folder-by-folder check afterward.

Many Jottacloud users who decide to consolidate into Proton Drive end up downloading everything to a laptop and uploading it again — a slow process that breaks on the first network hiccup. RcloneView connects Jottacloud and Proton Drive side by side and runs the transfer between them directly, so you can plan, preview, and verify the move from one window. RcloneView mounts AND syncs 90+ providers from one window, on Windows, macOS, and Linux.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Connect Jottacloud and Proton Drive as Remotes

Open the **Remote** tab and click **New Remote** to add Jottacloud first, following the prompts for your account. Then add Proton Drive: it uses your Proton email and password, with an optional 2FA code if your account has two-factor authentication enabled. Proton Drive support requires rclone v1.69 or later — the embedded rclone that ships with RcloneView meets this, and you can check the version in the footer.

> **Proton Drive caution:** The rclone backend for Proton Drive is experimental. It may break or change when Proton updates its service, so keep a separate copy of important files and check the results (for example with Compare) before you rely on a transfer.

<img src="/support/images/en/blog/new-remote.png" alt="Adding Jottacloud and Proton Drive remotes in RcloneView" class="img-large img-center" />

Once both remotes are saved, open them in two Explorer panels. Use **Get Size** on your top-level Jottacloud folders to see how much data you are moving, and create a destination folder such as `Jottacloud-Import` in Proton Drive so the migrated content stays separate from anything already there.

## Preview the Move with Dry Run

Click **Sync** on the Home tab. In Step 1, pick a Jottacloud folder as the source and the Proton Drive folder as the destination, and give the job a clear name like `jotta-to-proton-photos`. Keep the direction one-way ("Modifying destination only"), so Jottacloud stays untouched as your fallback copy.

Before running for real, use **Dry Run**. It lists the files that would be copied and any that would be deleted on the destination, without changing anything. For a family archive with 300 GB of photos and scanned documents, this is where you spot an unexpected folder or a filter that excludes too much.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud transfer from Jottacloud to Proton Drive in RcloneView" class="img-large img-center" />

## Tune and Run the Transfer

In Step 2 (Advanced Settings), consider lowering the number of file transfers and equality checkers if you see errors or slowdowns; RcloneView suggests 4 or fewer equality checkers for slow backends. Leave **Retry the entire operation if it fails this many times** at its default of 3 so a temporary error does not end the job. Step 3 lets you skip clutter such as `.tmp` files or limit files by size.

Run the job and watch progress in the **Transferring** tab. Large libraries are easier to manage when split into several jobs — one per top-level folder — so each finishes and can be checked on its own.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring Jottacloud to Proton Drive transfer progress in RcloneView" class="img-large img-center" />

## Verify with Folder Compare and Job History

After each job, open **Compare** with the Jottacloud folder on the left and the Proton Drive folder on the right. Filter for left-only and different files to find anything that did not arrive, then use **Copy right** to fill the gaps. **Job History** records the status, size, and file count of every run, giving you a record of the migration.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Jottacloud and Proton Drive folders after migration in RcloneView" class="img-large img-center" />

## Getting Started

1. **Download RcloneView** from [rcloneview.com](https://rcloneview.com/src/download.html).
2. Add Jottacloud and Proton Drive as remotes through **New Remote**.
3. Create a one-way Sync job per top-level folder and preview it with **Dry Run**.
4. Run the jobs, then confirm the results with **Folder Compare** and **Job History**.

Take the move one folder at a time and keep Jottacloud intact until every comparison comes back clean.

---

**Related Guides:**

- [Manage Proton Drive Files and Cloud Sync with RcloneView](https://rcloneview.com/support/blog/manage-proton-drive-cloud-sync-rcloneview)
- [Migrate pCloud to Proton Drive — Transfer Files with RcloneView](https://rcloneview.com/support/blog/migrate-pcloud-to-proton-drive-rcloneview)
- [Fix Jottacloud Sync Errors — Troubleshoot and Resolve with RcloneView](https://rcloneview.com/support/blog/fix-jottacloud-sync-errors-rcloneview)

<CloudSupportGrid />
