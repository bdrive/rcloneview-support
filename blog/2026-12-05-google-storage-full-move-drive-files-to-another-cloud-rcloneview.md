---
slug: google-storage-full-move-drive-files-to-another-cloud-rcloneview
title: "Google Storage Full? Move Drive Files to Another Cloud and Stop Paying for More — Copy, Verify, Then Delete"
authors:
  - jay
description: "Google storage full? Move Google Drive files to OneDrive or pCloud with RcloneView: copy cloud to cloud, check with Folder Compare, then free the space safely."
keywords:
  - "Google storage full? Move Drive files to another cloud and stop paying for more"
  - move Google Drive files to OneDrive
  - move Google Drive to pCloud
  - free up Google storage without upgrading
  - Google Drive storage full what to do
  - copy Google Drive to another cloud without downloading
  - verify cloud transfer before deleting
  - Google Drive 15 GB shared with Gmail and Photos
  - RcloneView Google Drive migration
tags:
  - RcloneView
  - google-drive
  - migration
  - onedrive
  - pcloud
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Google Storage Full? Move Drive Files to Another Cloud and Stop Paying for More — Copy, Verify, Then Delete

:::tip[Quick answer]

- Copy your big Google Drive folders straight to a cloud you already have (OneDrive, pCloud, …), confirm with Folder Compare that nothing is missing, then delete them from Drive and empty the Drive Trash.
- Seven steps in RcloneView, no terminal and no downloading to your own disk first. You need the account for the new cloud and enough free space on it.
- Explorer, Copy jobs, Dry Run, Folder Compare and Job History are Free. Scheduling a top-up copy is Job Scheduling (PLUS).

:::

The "Your storage is almost full" banner has started following you from Gmail to Drive. You already pay for space elsewhere, a OneDrive that came with Microsoft 365 or a pCloud account, and you would rather fill that than add another Google plan. The safe way out is to move Drive files across and prove every one of them arrived before anything is deleted.

<!-- truncate -->

## Before you start

- **Know what counts.** As of December 2026, Google says each account's storage (up to 15 GB on the free tier) is shared by Gmail, Google Drive and Google Photos ([Google One Help](https://support.google.com/googleone/answer/9312312)). This post moves **Drive files**. Photos and Gmail need their own cleanup.
- **Google Photos is not part of this.** RcloneView cannot read the existing Photos library (Google's API shows a third-party app just the items it uploaded itself, and a Google Photos remote needs your own OAuth client ID). To export photos, use Google Takeout; see [How to Back Up Google Photos to an External Drive or NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).
- **The destination account**: OneDrive or pCloud, with more free space than the folders you plan to move.
- **RcloneView 1.7 or later** on Windows, macOS or Linux.
- **Time**: about 15 minutes of setup. The copy itself runs between the two clouds and takes as long as your data needs.

A realistic case: a freelance designer at 14.6 GB of 15 GB, with 9 GB of finished client projects in `Drive/Clients/Archive`. Those projects go to pCloud; the active work stays on Drive.

## Step 1 — Find the folders that use the space

1. Open the Storage page in Google Drive (in your browser) to see how much is Drive and how much is Gmail or Photos.
2. In RcloneView, open your Google Drive remote in an Explorer pane (Step 2 connects it if you haven't yet).
3. Right-click a large-looking folder and choose **Get Size**.

You should now see the total size of that folder. Repeat for the top-level folders and write down the two or three largest. Those are what you move.

## Step 2 — Connect Google Drive and the new cloud

1. On the **Remote** tab, click **New Remote**, choose **Google Drive**, enter a **Remote name** such as `gdrive`, and click **Add Remote**. Your browser opens Google's sign-in; allow access.
2. Repeat for the destination: choose **Microsoft OneDrive** or **pCloud**. Both also sign in through the browser.

The step-by-step version with screens is in [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login). If the Google Drive form shows a shared client ID notice, the remote still works; for large moves, [your own client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) avoids slow listings and 403 errors.

You should now see both remotes as cards in an empty Explorer pane.

## Step 3 — Open both clouds side by side

1. In the left pane, click **+** in the pane header and pick your Google Drive remote.
2. In the right pane, click **+** and pick the destination remote.
3. In the right pane, right-click and choose **New Folder**, name it `From-Google-Drive`, and open it.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Two Explorer panes: Google Drive root folders on the left and a second cloud remote's root folders on the right" class="img-large img-center" />

The screenshot uses a different destination remote; OneDrive or pCloud look the same. The right pane's path bar shows the destination's free space ("`{free} free`"); check it against Step 1.

You should now see Google Drive on the left and the empty `From-Google-Drive` folder on the right.

## Step 4 — Set up a Copy job, not a Sync

Why Copy: a one-way **Sync** makes the destination match the source, so after Step 7 a re-run would delete the moved files from the new cloud too. **Copy** never deletes at the destination.

1. In the left pane, select the folder to move (for example `Clients/Archive`). In the right pane, stay in `From-Google-Drive`.
2. On the **Home** tab, click **Copy**. The **Configure Storage** step opens with both paths filled in.
3. Enter a **Job name** using letters, numbers, `-` or `_`, for example `gdrive-archive-to-pcloud`.
4. Click **Next** through **Advanced Settings** and **Filtering Settings**; the defaults are fine for this move.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Configure Storage step of the job dialog with Google Drive as the source and a second cloud remote as the destination, with direction and warning text" class="img-large img-center" />

The screenshot shows the same **Configure Storage** step opened from **Sync**; the Copy dialog uses the same layout. Google Docs, Sheets and Slides are not ordinary files: rclone exports them as `.docx`, `.xlsx` and `.pptx` by default ([rclone Google Drive docs](https://rclone.org/drive/#import-export-of-google-documents)).

You should now see the job's settings, ready to run.

## Step 5 — Preview with Dry Run, then run it

1. Click **Dry run**. Nothing is copied yet; RcloneView lists what would be transferred and deleted.
2. Check the summary: the transferred size should be close to the size from Step 1, and **0 files deleted**.
3. Click **Run** in the preview. It runs exactly the job you previewed.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry run result showing the size to be transferred, 0 files deleted, a 10 of 10 file count, and the Run and Cancel buttons" class="img-large img-center" />

You should now see the job in the **Transfer** tab at the bottom, with progress, speed and file count. The copy goes cloud to cloud; your own disk stays out of it. To keep the job for later, click **Save to Jobs** in the dialog and run it again from **Job Manager**. More detail: [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

## Step 6 — Check that it worked

Do this before you delete a single file.

1. Leave Google Drive's folder open on the left and the copied folder open on the right.
2. On the **Home** tab, click **Compare**.
3. Read the **Comparison Completed** summary.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Comparison Completed summary with Left Only 10, Right Only 0, Different 0 and Identical 27" class="img-large img-center" />

The goal is **Left Only 0**. In the screenshot, 10 files exist on the left but not on the right: they did not arrive. Click **Show left-only files** to list them, select them, and click **Copy →**. Copied files turn **equal**. Then run Compare again.

Also open **Job History** for the job: the status should be **Completed**, not **Errored**, and **Changed Items** lists every transferred file. The full Compare walkthrough is in [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

<RvCta title="Copy Drive to your other cloud, then verify" subtitle="RcloneView copies Google Drive folders straight to OneDrive or pCloud and shows in Folder Compare which files did not arrive." bullets={["Dry Run before anything moves", "Left-only files listed in Compare", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Step 7 — Delete from Drive and empty the Trash

1. In the left pane, right-click the folder you moved and choose **Delete**, then confirm. Or delete it on the Google Drive website.
2. Open Google Drive in your browser and empty the Trash. rclone sends deleted Drive files to the Trash by default ([rclone docs](https://rclone.org/drive/#deleting-files)), and Google lists emptying the Trash as the short-term fix for a full account ([Google Drive Help](https://support.google.com/drive/answer/6374270)).

You should now see the freed space on Google's storage page; Google says the figure updates after a short period.

## Go further

- **Keep it topped up while you switch.** If you keep saving into the Drive folder for a few more weeks, Job Scheduling (PLUS — included in the 14-day free trial) runs the same Copy job every day from the **Scheduling** step. See [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Leave a folder out of the check.** If you deliberately keep one subfolder on Drive, Folder Compare with Filter (PLUS) excludes it so the summary counts the files you moved.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Listing Google Drive is slow, or the job stops with **403** errors | The remote uses rclone's shared client ID | Create your own client ID: [step-by-step post](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Google Docs files appear under **Show different files** | rclone can't know a Google doc's size before exporting it ([rclone docs](https://rclone.org/drive/#limitations-of-google-docs)) | Open a few of the copied `.docx` / `.xlsx` files on the destination to confirm they are complete |
| Storage is still full after deleting | The files sit in Drive's Trash, or Gmail and Photos use the rest | Empty Trash; check the breakdown on Google's storage page |
| Files that others shared with you were not copied | They live in "Shared with me", not My Drive, and count toward the owner's storage, not yours | Nothing to free; copy them if you want your own copy |
| The job stops partway with errors on the destination | The destination ran out of space | Compare the "`{free} free`" figure with Step 1; move one folder at a time |

## FAQ

**Can I move Google Photos the same way?** No. Use Google Takeout for the existing library, then copy the export: [Back up Google Photos to an external drive or NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

**What if I just leave the account over its limit?** As of December 2026, Google says that when you are over quota you can't upload to Drive or send and receive Gmail, and content may be deleted after two years over quota ([Google One Help](https://support.google.com/googleone/answer/9312312)).

## What's free and what needs PLUS

- Explorer, New Remote and Get Size: Free.
- Copy jobs run by hand, Dry Run and Job History: Free.
- Folder Compare: Free. Folder Compare with Filter: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

With the space back, decide what stays on Drive and what lives on the new cloud. If the new cloud is OneDrive, [How to Migrate from Google Drive to OneDrive](https://rcloneview.com/support/blog/migrate-google-drive-to-onedrive-rcloneview) covers moving the rest of the account.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Google One Help: How your Google storage works](https://support.google.com/googleone/answer/9312312) · [Google Drive Help: Manage your storage](https://support.google.com/drive/answer/6374270) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Related Guides:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Create your own Google Drive client ID for rclone — step by step (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Migrate Google Drive to pCloud — Transfer Files with RcloneView](https://rcloneview.com/support/blog/migrate-google-drive-to-pcloud-rcloneview)
- [Dry Run Preview — Test Cloud Sync Before Committing Changes in RcloneView](https://rcloneview.com/support/blog/dry-run-preview-cloud-sync-rcloneview)

<CloudSupportGrid />
