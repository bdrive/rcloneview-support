---
slug: cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview
title: "Move Last Season's Weddings Off Your NAS to Cold Storage with the Cold Archive Template — Preview First, Then Move"
authors:
  - tayson
description: "Move last season's weddings off your Synology NAS to Backblaze B2 or Wasabi with RcloneView's Cold archive batch template, a Dry Run preview and a free check."
keywords:
  - Move last season's weddings off your NAS to cold storage with the Cold archive template
  - archive old wedding photos from NAS to cloud
  - Cold archive batch template RcloneView
  - move old RAW files from Synology to Backblaze B2
  - move old wedding folders to Wasabi
  - free up NAS space wedding photographer
  - rclone move older than N days GUI
  - batch job template move old files
  - verify archive before deleting from NAS
tags:
  - RcloneView
  - photography
  - synology
  - backblaze-b2
  - wasabi
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Move Last Season's Weddings Off Your NAS to Cold Storage with the Cold Archive Template — Preview First, Then Move

:::tip[Quick answer]

- Load the **Cold archive (move old files only)** template in a Batch Job (PLUS), point its step at last season's folder on the NAS and at a Backblaze B2 or Wasabi bucket, preview it with **Dry Run**, then **Run**.
- Six steps, no terminal. Have the NAS login, the bucket keys and the season folder path ready.
- Batch Jobs and their templates are PLUS (7-day trial on FREE). Connecting the NAS and bucket, Dry Run on a Copy job, Folder Compare and Job History are Free, so the same archive can also be done by hand.

:::

The season is delivered, the galleries are online, and the NAS is full of RAW keepers from couples you may not hear from until an anniversary album request. You want last season out of the NAS and in a bucket you control, without losing a file that hasn't arrived there.

<!-- truncate -->

## What's new

RcloneView 1.7 added templates to Batch Jobs (PLUS — 7-day trial on the FREE license) on Windows, macOS and Linux. One of them, **Cold archive (move old files only)**, is described on its card as "Automatically move files older than N days to cheaper storage" and loads as one step. Batch Jobs left Beta in 1.7; if the trial ends, your saved batch jobs are kept but locked.

## Before you start

- **RcloneView 1.7 or later** on a desktop computer on the NAS's network. RcloneView is a GUI app that reaches the NAS over the network; it is not installed on the NAS.
- **The season folder** on the NAS, for example `photo/Weddings/2025`. Keep each season in its own folder so the archive has a clean boundary.
- **A bucket** in Backblaze B2 or Wasabi and its keys: a B2 **Application Key ID** and **Application Key** ([Backblaze: create app keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)), or a Wasabi access key and secret key ([Wasabi: create an access key](https://docs.wasabi.com/docs/creating-a-new-access-key)).
- **A look at the dates.** Check the season folder's **Modified** column in RcloneView. An age rule judges files by that date; if your import tool stamped files with the copy day, they look new.
- **Your retention terms.** How long you keep RAW files is set by your client contract. This post moves files; it does not decide what to delete.

## Step 1 — Connect the NAS

1. Make sure **Auto-detect Synology NAS** is on in **General** settings. Your NAS appears in the detected list with its name and IP.
2. Pick it and choose a connection method: **WebDAV** (the default), **SMB**, **FTP** or **SFTP**.
3. Enter the URL and port (WebDAV) or the host and port, plus your DSM **Username** and **Password**. Rename the remote, for example `StudioNAS`, and save.

You should now see your NAS shares when you open `StudioNAS` in an Explorer pane. Every method is shown in [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer).

## Step 2 — Connect Backblaze B2 or Wasabi

1. On the **Remote** tab, click **+ New Remote**.
2. **B2:** type `b2` in **Search Provider**, select **Backblaze B2**, enter a **Remote name** such as `B2Archive`, paste the Key ID into **account** and the Application Key into **key**, then click **Add Remote**.
3. **Wasabi:** search for `wasabi`, select **S3**, set **provider** to Wasabi, enter the **Access Key ID**, **Secret Access Key** and the **endpoint** for your bucket's region, name the remote `WasabiArchive` and save.

You should now see the remote in **Remote Manager**, and the bucket opens as a folder. Screens for each field: [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) and [AWS S3 and S3-Compatible](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Step 3 — Load the Cold archive template

1. On the **Home** tab, open the **Job Manager** menu (▾) and choose **Add Batch Job**.
2. In the **Templates** panel on the left, type `cold` in **Search templates...**, or filter by category.
3. Click **Cold archive (move old files only)**. The card shows "1 steps".

You should now see the Batch Job editor with one step in the step row, followed by **Add step** and **Schedule**.

<img src="/support/images/en/captures/windows/batch-jobs-win-dark-01.png" alt="RcloneView Batch Job editor on Windows with the Templates panel listing Drop folder to Upload and cleanup, Safe Sync, Cleanup history, Cold archive (move old files only), Multi-cloud dual backup and Media server automation, and a Copy Folder step with Source and Destination fields" class="img-large img-center" />

The screenshot shows another job loaded (a Copy Folder step); the **Cold archive** card is fourth in the list.

## Step 4 — Point the step at last season

1. Enter a **Job name**, for example `weddings-2025-archive`.
2. In the step's **Basic** tab, click **Select** under **Source** and choose `StudioNAS` with the path `photo/Weddings/2025`.
3. Click **Select** under **Destination** and choose `B2Archive` (or `WasabiArchive`) with a path such as `wedding-archive/2025`.
4. Scroll to **Expected rclone CLI Preview** at the bottom and read the command. It is the rclone command this step will run, including the age rule the template applies. rclone's option for "only files older than this" is `--min-age` ([rclone filtering](https://rclone.org/filtering/)); if the age shown is not what you want, adjust it in the step before going on.

You should now see the source, the destination and the age rule together in the preview line.

## Step 5 — Preview with Dry Run

1. Click **Dry Run** in the editor toolbar.
2. Read the list. It should contain only last season's files, and none of this season's work.

Nothing has moved yet. If the list is wrong, fix the step (see When it fails) and run **Dry Run** again.

## Step 6 — Run the move

1. Click **Save**, then **Run**. To keep working while it uploads, choose **Run in background** and follow it in the **Transfer** tab.
2. Watch the step progress until the step completes.

rclone's move copies each file and deletes the original only if the copy had no errors ([rclone move](https://rclone.org/commands/rclone_move/)). A file that fails stays on the NAS; use **Retry Failed Steps** to send it again.

<RvCta title="Archive a finished season in one batch" subtitle="RcloneView loads the Cold archive template, shows the exact rclone command, and lets you preview every file before it leaves the NAS." bullets={["Cold archive template (PLUS)", "Dry Run before any file moves", "Backblaze B2, Wasabi and Synology NAS"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Check that it worked

1. Open `B2Archive:wedding-archive/2025`. The couples' folders should be there.
2. If you also offload cards to an external drive on the shoot day, open that drive's 2025 folder on the left and the archive on the right, then click **Compare** on the **Home** tab. **Show left-only files** lists anything on the drive that never reached the bucket; none means the archive is complete. Folder Compare is free; see [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).
3. Back on the NAS, `photo/Weddings/2025` holds only what the age rule left behind. Empty folders can remain: rclone's move leaves them unless `--delete-empty-src-dirs` is set ([rclone move](https://rclone.org/commands/rclone_move/)).

## Go further

Click **Save as Template** to reuse this batch next season from **My Templates** with the year changed. To have the batch prove the archive itself, click **Add step**, set **Operation** to **Check**, and compare your external drive's season folder with the archive folder. Since 1.7, a Check step fails when files differ ([rclone check](https://rclone.org/commands/rclone_check/) compares sizes and hashes and never changes either side).

## No PLUS? Do it with free jobs

1. On the **Home** tab, click **Copy**. Source `StudioNAS:photo/Weddings/2025`, destination `B2Archive:wedding-archive/2025`, a **Job Name**, then **Save to Jobs**.
2. In **Job Manager**, click **Dry run**, check the list, then **Run** from the preview.
3. Run **Compare** between the NAS folder and the archive. Once nothing is left-only, delete the season folder on the NAS yourself.

Copy jobs, Dry Run, Folder Compare and Job History are Free. [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explains each field.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| **Dry Run** lists no files | The files' Modified dates are newer than the age rule | Check the **Modified** column; adjust the age in the step, or use the free Copy-then-Compare route |
| **Dry Run** lists this season's folders | The source **Path** is too high (for example `photo/Weddings`) | Set the path to the season folder itself |
| **Sign-in failed** on the NAS remote | The DSM password was changed or mistyped | Click **Edit Remote**, fix the password, then **Retry** |
| The B2 step fails at the start | The application key has no access to that bucket | Create a key with access to the bucket and edit the remote. See [Fix Backblaze B2 upload errors](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| The batch opens the license dialog | The 7-day Batch Jobs trial ended | Activate PLUS to unlock the saved batch, or use the free route above |

## FAQ

**Will the template delete my files if the upload fails?** No. A file that fails to copy stays at the source; only successfully copied files are removed from the NAS.

## What's free and what needs PLUS

- Adding the NAS (auto-detect) and the B2 or Wasabi bucket: Free
- Copy job, Dry Run, Folder Compare and Job History: Free
- Batch Jobs, including the **Cold archive** template, **Save as Template** and the Check step: PLUS (7-day trial on FREE; PLUS is also included in the 14-day free trial on first install)

See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With last season archived, give the current season an off-site copy from day one: [3-2-1 backup at home: a NAS plus one cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) sets up the nightly job. Shooting phone clips behind the scenes? RcloneView Mobile browses and transfers across 68 clouds for free, and adds streaming, sync, photo backup and free up space with PLUS ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753); [what it does](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone move](https://rclone.org/commands/rclone_move/) · [rclone filtering](https://rclone.org/filtering/) · [rclone check](https://rclone.org/commands/rclone_check/) · [Backblaze: create app keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: create an access key](https://docs.wasabi.com/docs/creating-a-new-access-key)

---

**Related Guides:**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Verify Cloud File Integrity with RcloneView's Check and Compare Features](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Cloud Storage for Wedding Photographers — Backup and Deliver with RcloneView](https://rcloneview.com/support/blog/cloud-storage-wedding-photography-rcloneview)

<CloudSupportGrid />
