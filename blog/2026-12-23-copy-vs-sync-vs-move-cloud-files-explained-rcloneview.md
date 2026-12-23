---
slug: copy-vs-sync-vs-move-cloud-files-explained-rcloneview
title: "Copy vs Sync vs Move: Which One Deletes Files? (Cloud Backup Basics)"
authors:
  - morgan
description: "Copy vs sync vs move: Copy deletes nothing, Sync deletes at the destination, Move deletes at the source. Preview it with a Dry run in RcloneView first."
keywords:
  - "Copy vs sync vs move: which one deletes files? (cloud backup basics)"
  - copy vs sync cloud backup
  - does sync delete files
  - rclone copy vs sync
  - sync deleted my files
  - cloud backup basics
  - Google Drive to OneDrive backup
  - rclone move vs copy
  - dry run cloud sync
  - RcloneView copy job
tags:
  - RcloneView
  - sync
  - copy
  - backup
  - guide
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Copy vs Sync vs Move: Which One Deletes Files? (Cloud Backup Basics)

:::tip[Quick answer]

- **Copy** deletes nothing. **Sync** deletes files at the destination that are not in the source. **Move** deletes the files from the source once they have arrived.
- For a backup, use **Copy**. The walkthrough below takes five steps with Google Drive and OneDrive, no terminal, and shows what Sync would delete before anything happens.
- Copy, one-way Sync and Dry run are Free. Keeping the old version of every changed or deleted file is Keep old versions (PLUS).

:::

You want a second copy of your Google Drive photos in OneDrive, and you are offered three operations that all sound like "put my files over there". Pick the wrong one and a cleanup on one side can empty the backup on the other. This page shows which operation deletes what, then lets you try each one on a small folder.

<!-- truncate -->

## Which one deletes files?

| | Copy | Sync (one-way) | Move |
|---|---|---|---|
| New files in the source | Added to the destination | Added to the destination | Added to the destination |
| Files changed in the source | Overwritten at the destination | Overwritten at the destination | Overwritten at the destination |
| Files that exist at the destination and not in the source | Kept | **Deleted** | Kept |
| Files in the source afterwards | Kept | Kept | **Deleted** |
| Use it for | Backups | An exact mirror | Relocating files for good |

This is how rclone, the engine inside RcloneView, defines them: [copy](https://rclone.org/commands/rclone_copy/) "doesn't delete files from the destination", [sync](https://rclone.org/commands/rclone_sync/) makes the destination match the source "including deleting files if necessary", and [move](https://rclone.org/commands/rclone_move/) removes the original after transferring it.

Here is what that means a month later. You backed up `Photos/2025 Summer` from Google Drive to OneDrive, and then deleted 40 photos from Google Drive by mistake:

- Run **Copy** again: the 40 photos are still in OneDrive.
- Run **Sync** again: the 40 photos are deleted from OneDrive too.

Copy has one gap. It still overwrites. If a photo was damaged or badly edited in Google Drive, the next Copy replaces the good version in OneDrive. The Go further section covers that.

## Before you start

- RcloneView 1.7 or later on Windows, macOS or Linux.
- Google Drive and OneDrive added as remotes. Each is a browser sign-in: [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).
- A small test folder in Google Drive, for example `Photos/2025 Summer` with a dozen photos.
- An empty folder in OneDrive with the same name, for example `Backup/2025 Summer`. rclone transfers the contents of the source folder, not the folder itself, so give each backup a folder of its own.

## Step 1 — Open both folders side by side

1. In the left Explorer pane, click the **+** tab, open Google Drive and go to `Photos/2025 Summer`.
2. In the right pane, open OneDrive and go to `Backup/2025 Summer`.

You should now see your photos on the left and an empty folder on the right. The left tab becomes the source and the right tab the destination, so check the sides before you go on.

## Step 2 — Back up with Copy

1. On the **Home** tab, click **Copy**.
2. In **Configure Storage**, confirm that **Source** is Google Drive and **Destination** is OneDrive.
3. Click **Next**, then **Dry run**. Nothing is transferred yet.
4. Read the summary. For a Copy, the number of files to be deleted should be 0.
5. Click **Run**. It runs exactly the job you previewed.

You should now see the job in the **Transfer** tab at the bottom of the window, and the photos in the right pane when it finishes.

## Step 3 — Set up a Sync, but don't run it

To see the difference, give Sync something to delete.

1. In OneDrive, add any extra file to `Backup/2025 Summer`, for example `only-in-backup.jpg`.
2. On the **Home** tab, click **Sync**. Check **Source** and **Destination** again.
3. Leave **Sync direction** on **Modifying destination only**. This is one-way sync.
4. Read the orange notice: "Performing a sync operation may delete existing data in the destination folder."

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Sync dialog at Configure Storage with Google Drive as Source, MEGA as Destination, Modifying destination only selected and an orange notice that a sync may delete existing data in the destination folder" class="img-large img-center" />

You should now see your two folders in the dialog. The screenshot uses MEGA as the destination; yours says OneDrive. **Synchronize Remote Storages Instantly** explains [every field in this dialog](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages).

## Step 4 — Read the delete line in the Dry run

1. Click **Next**, then **Dry run**.
2. Find the line that ends in "will be deleted".
3. Click **See details** to list the files by name.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run result reading 7 MB will be transferred, 0 files, 0 dirs will be deleted and 10/10 files will be transferred, with See details, Cancel and Run" class="img-large img-center" />

The run in the screenshot has nothing to delete, so it reads "0 files, 0 dirs will be deleted". You should now see 1 file in yours: `only-in-backup.jpg`. That is the whole difference between Copy and Sync.

4. Click **Cancel** to keep the file. Click **Run** only when you want OneDrive to be an exact mirror and every name on that list can go.

## Step 5 — Move files, the careful way

Move is for relocating files, not for backing them up: afterwards there is one copy, in the new place.

- **Directly:** right-click the files and choose **Cut**, then right-click in the other pane and choose **Paste**.
- **With a check in between:** run a **Copy** as in Step 2, compare the two folders with **Compare** on the **Home** tab, and delete the originals yourself when nothing is missing.

You should now see the files in the destination and no longer in the source. For anything you can't replace, take the second route.

Dragging follows its own rule. Between two different remotes, a drag **copies**. Inside the same remote, a drag **moves**.

## Check that it worked

1. Open the **Transfer** tab. The Copy should read **Success** at 100%, with a row for each file.
2. Compare the footers of the two panes. The file count and total size should match after your Copy; the extra test file from Step 3 adds one on the OneDrive side.
3. To look back later, save the job with **Save to Jobs**, run it from **Job Manager**, and open its **History** there. The **Job Type** field tells you whether a run was a Copy or a Sync.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="Google Drive folder on the left and Home NAS folder on the right, both with 12 files and 13.7 MB, and a Copy job marked Success at 100% in the Transfer tab" class="img-large img-center" />

The screenshot shows a finished Copy to a NAS. A Copy to OneDrive is listed the same way.

<RvCta title="See deletions before they happen" subtitle="Preview a Copy or Sync between two clouds in RcloneView, read the list of files it would delete, then run exactly that job." bullets={["Dry run lists copies and deletions", "Run starts the job you previewed", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

**Keep old versions** (PLUS — included in the 14-day free trial) closes the overwrite gap. Files that a run would overwrite or delete are moved into a time-stamped folder instead.

1. Open **Copy** or **Sync** again and go to **Advanced Settings**.
2. Turn on **Keep old versions**.
3. Check the **Backup folder**. It must not overlap the destination folder.
4. Optional: turn on **Auto-clean old versions** and set **Versions to keep**, for example `10`.

<img src="/support/images/en/captures/windows/backup-versioning-win-dark-01.png" alt="Advanced Settings in the Sync dialog with Keep old versions on, a Backup folder on Home NAS, Auto-clean old versions on and Versions to keep set to 10" class="img-large img-center" />

You should now see an example path with the date and time under the folder field. After the next run that changes something, the replaced files are in that folder.

Once the backup does what you want, Job Scheduling (PLUS) can run the saved job every day or week, so it no longer depends on your memory.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| "My copy job deleted files" | The job was probably a Sync. In [one rclone forum thread](https://forum.rclone.org/t/rclone-copy-deleting-data-in-destination/35702), rclone's developer pointed out that the log a user posted for a "copy" came from a sync | Check **Job Type** in the job's **History**, then recreate it with **Copy** |
| The Dry run wants to delete far more than you expected | The source is one level too deep, or the destination holds other folders as well | Click **Cancel**, and give the source its own destination folder |
| Sync leaves old files in place: `not deleting files as there were IO errors` | rclone [skips deletions](https://rclone.org/commands/rclone_sync/) when any error occurred during the run. A [forum user](https://forum.rclone.org/t/sync-not-removing-deleted-files/30865) reported this error with what looked like one unreadable file | Find the failed file in the **Log** tab, fix or exclude it, and run the Sync again |
| The backup keeps files you deleted long ago | That is Copy working as designed | Delete them at the destination by hand, or use Sync after a Dry run |

## FAQ

**Can I get files back after a Sync deleted them?** Often, if you act soon. rclone sends deleted files to the trash on [Google Drive](https://rclone.org/drive/#deleting-files) and [OneDrive](https://rclone.org/onedrive/#deleting-files) by default. As of December 2026, [Google Drive](https://support.google.com/drive/answer/2375102) empties its trash after 30 days, and a personal [OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) keeps deleted files for 30 days. Other storage may have no trash at all, so treat a Sync deletion as final.

**What does Bidirection do?** It merges changes from both sides, deletions included. Bidirectional sync is Beta, so don't use it for your one backup.

**Is Sync ever right for a backup?** For a mirror that must match the source exactly, yes. Pair it with Keep old versions, or keep a separate Copy.

## What's free and what needs PLUS

- Copy, one-way Sync and Cut/Paste between clouds: Free.
- Dry run, and Run from its preview: Free.
- Compare and Job History: Free.
- Keep old versions: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Your test folder is backed up, so repeat Step 2 for the folders that matter and save each one as a job: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) shows how. If photos on your phone need a backup too, RcloneView Mobile ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)) can [back them up to your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) with Media Backup (PLUS).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone sync](https://rclone.org/commands/rclone_sync/) · [rclone move](https://rclone.org/commands/rclone_move/) · [Google Drive Help: Delete files in Google Drive](https://support.google.com/drive/answer/2375102)

---

**Related Guides:**

- [Synchronize Remote Storages Instantly](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Google Storage Full? Move Drive Files to Another Cloud — Copy, Verify, Then Delete](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)

<CloudSupportGrid />
