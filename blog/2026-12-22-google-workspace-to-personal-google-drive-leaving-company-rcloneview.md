---
slug: google-workspace-to-personal-google-drive-leaving-company-rcloneview
title: "Workspace to Personal Google Drive: Copy Your Files Before Your Account Is Closed — Step by Step"
authors:
  - tayson
description: "Workspace to personal Google Drive with RcloneView: copy the files you may keep to your own Drive and an external disk in one run before your account closes."
keywords:
  - "Workspace to personal Google Drive: copy your files before your account is closed"
  - Google Workspace to personal Google Drive
  - transfer Google Drive work account to personal Gmail
  - leaving company Google Drive files
  - copy Google Workspace files to personal account
  - can't transfer ownership outside organization Google Drive
  - move files between two Google Drive accounts
  - Google Drive copy to two destinations
  - RcloneView Google Workspace
tags:
  - RcloneView
  - google-drive
  - workspace
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Workspace to Personal Google Drive: Copy Your Files Before Your Account Is Closed — Step by Step

:::tip[Quick answer]

- Google does not let you hand ownership of a work file to a personal account, so make copies: add both Google accounts to RcloneView, then **Copy** the folders you may keep into your personal Drive, and to an external disk in the same run if you want a second copy.
- Six steps, no terminal. You need your employer's OK, a work account that still signs in, and a Workspace admin who has not blocked third-party apps.
- The remotes, the copy to several destinations, Dry run and Folder Compare are Free. Repeating the copy on a schedule until your last day needs Job Scheduling (PLUS).

:::

You have handed in your notice, and somewhere in your work Drive are things that belong to you: payslips, certificates, reference letters, the portfolio pieces your manager agreed you could keep. When IT closes the account, your way in closes with it.

<!-- truncate -->

## Why you can't just change the owner

| Route | What Google says | Fits this task? |
|---|---|---|
| **Transfer ownership** in Drive's share dialog | With a work or school account, you can transfer ownership only to someone in your organization ([Google Drive Help](https://support.google.com/drive/answer/2494892)) | No, a Gmail address is outside it |
| Your admin moves the files | Admins can reassign a leaver's files to another user in the organization, but not to an external account ([Google Workspace Help](https://support.google.com/a/answer/1247799)) | No, but it is how your team keeps its files |
| Google Takeout | Exports your data as an archive ([Google Account Help](https://support.google.com/accounts/answer/3024190)) | Yes, if you are happy to unpack the archive and upload it again |
| Copy from account to account | You end up with new files that your personal account owns | Yes, the steps below |

All as of December 2026.

## Before you start

- **Get permission.** Follow company policy, and ask HR in writing if a folder is borderline. Client data, source code and internal documents normally stay.
- **List the folders you may take**, for example `Personal/Payslips` and `Portfolio-approved`.
- **Check your space.** A Google Account includes up to 15 GB, shared across Gmail, Drive and Photos ([Google One Help](https://support.google.com/googleone/answer/9312312), as of December 2026).
- **Have RcloneView 1.7 or later** on Windows, macOS or Linux, on a computer you are allowed to use for this.

Finish a few days early, so there is time to check the copy or ask IT for help. The files pass through your computer's internet connection: RcloneView reads from one account and uploads to the other.

## Step 1 — Connect the work account, read-only

1. On the **Remote** tab, click **New Remote** and choose **Google Drive**.
2. Enter a **Remote name** such as `WorkDrive`.
3. Click **Show advanced options** and set rclone's `scope` option to `drive.readonly`. rclone describes it as read-only access to file metadata and contents ([rclone docs](https://rclone.org/drive/)), so nothing you do in RcloneView can change or delete a company file.
4. Click **Add Remote**, sign in with your work account in the browser and allow access.

You should now see your work Drive in an Explorer pane.

**If Google refuses the sign-in,** your admin has probably restricted third-party apps. Workspace admins can block apps from Drive data, and can customize the message you see ([Google Workspace Help](https://support.google.com/a/answer/7281227)). Ask IT to approve the app, or to give you the files.

The dialog may also say that the remote uses rclone's shared client ID. You can leave `client_id` empty for a small copy; for a large one, [create your own client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Step 2 — Connect your personal account

1. Click **New Remote** again, choose **Google Drive** and name it `MyDrive`.
2. Leave the advanced options alone; this remote needs to write files.
3. Click **Add Remote** and pick your personal Gmail address in the browser. If the browser goes straight to the work account, switch accounts on Google's page before you allow access.

You should now have two remotes. See the [Auto Login guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) for the sign-in in detail.

## Step 3 — Open both side by side and check the size

1. Open `WorkDrive` in the left pane and `MyDrive` in the right pane.
2. In the left pane, right-click each folder on your list and choose **Get Size**.
3. Compare the total with the free space shown in the right pane's path bar.
4. In the right pane, right-click, choose **New Folder** and name it, for example, `From-Work-2026`.

The layout looks like this, here with Google Drive on the left and MEGA on the right:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView on Windows with Google Drive folders in the left pane and MEGA folders in the right pane, each path bar showing the free space" class="img-large img-center" />

Google Docs, Sheets and Slides have no size that rclone can read in advance ([rclone docs](https://rclone.org/drive/)), so leave some headroom.

## Step 4 — Set up one copy with two destinations

1. On the **Home** tab, click **Copy**.
2. In **Configure Storage**, click the folder icon next to **Source** and pick a folder from your list, for example `WorkDrive:Personal`.
3. Set **Destination** to `MyDrive:From-Work-2026/Personal`.
4. Optional: click **Add Destination** and choose a folder on an external disk. One run then fills both places.
5. Click **Next**.

This is the **Configure Storage** step in the **Sync** dialog, with **Add Destination** under the destination. Choose **Copy** for this task: the orange warning is about Sync, which makes the destination match the source and can delete files there.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView Sync dialog at Configure Storage with Google Drive as Source, MEGA as Destination, the Add Destination button and a warning that a sync may delete data in the destination" class="img-large img-center" />

## Step 5 — Check the filters, then do a Dry run

1. In **Advanced Settings**, keep the defaults and click **Next**.
2. In **Filtering Settings**, look at the predefined **Google Docs** filter. If it is ticked, those files are left out; untick it to include them.
3. To leave out a subfolder that belongs to the company, add a custom rule such as `Clients/`, which excludes every folder with that name.
4. Click **Dry run**, then **See details**, and check the list for anything that should stay.

You should now see a summary like this one: how much will be transferred, and 0 files to delete.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView Dry run result reading 7 MB will be transferred, 0 files and 0 dirs will be deleted, 10 of 10 files, with See details, Cancel and Run" class="img-large img-center" />

Google Docs, Sheets and Slides are exported on the way, by default as `docx`, `xlsx` and `pptx` ([rclone docs](https://rclone.org/drive/)). You get editable files, but not the comment threads or version history of the originals.

## Step 6 — Run it

1. In the Dry run result, click **Run**. It runs the job you just previewed.
2. Watch the **Transfer** tab until the entry has a **Completed at** time.
3. Repeat Steps 4 and 5 for the next folder on your list, or click **Save to Jobs** in the dialog to keep a setup for a second run.

You should now see the folders in your personal Drive.

## Check that it worked

1. Open the work folder on the left and its copy on the right, then click **Compare** on the **Home** tab.
2. Turn on **Show left-only files**. Anything listed has not arrived: select it and click **Copy right**.
3. Exported Google files can show up as differences because their format changed. Open two or three to be sure they read correctly.
4. Do the same for the external disk.

<RvCta title="Take your own files with you" subtitle="Open your work and personal Google Drive in one window, preview the list, and copy to your Drive and an external disk in one run." bullets={["Two Google accounts side by side", "Several destinations in one copy", "Repeat until you leave: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

If you have weeks to go and approved files still change, save the copy as a job and let Job Scheduling (PLUS — included in the 14-day free trial) run it: in the job's scheduling step, choose **Simple** and **Every week**. RcloneView has to be running then ([scheduling guide](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)).

A repeated copy replaces older versions in your personal Drive. To hold on to them, turn on **Keep old versions** (PLUS) in **Advanced Settings**; replaced files move to a dated backup folder.

On your last day, open **Remote Manager** and click **Delete** on `WorkDrive`. That removes the connection, not any files.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Google blocks the sign-in for the work account | Your admin restricts third-party apps | Ask IT to approve it or to hand over the files |
| Docs and Sheets are missing from the copy | The predefined **Google Docs** filter was ticked | Untick it and run again |
| Uploads stop because the personal Drive is full | The free allowance is used up | Send large folders to the external disk, or see [Google Storage Full](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview) |
| "Google Drive daily upload limit reached" | Google allows 750 GB of uploads per user in 24 hours ([Google Workspace Help](https://support.google.com/a/answer/172541), as of December 2026) | Run the job again a day later; files already copied are skipped |

## FAQ

**Can my employer see that I did this?** Assume so. Google's admin console lists the third-party apps that have accessed the organization's data ([Google Workspace Help](https://support.google.com/a/answer/7281227)).

**What about shared drives?** Files there belong to the organization, so this guide leaves them alone.

## What's free and what needs PLUS

- Google Drive remotes, the two-pane Explorer and **Get Size**: Free.
- Copy with several destinations, filters and Dry run: Free.
- Folder Compare and Job History: Free.
- Job Scheduling: PLUS.
- Keep old versions: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

To keep your personal Drive backed up somewhere else, set up a repeatable job with [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Google Drive Help: Make someone else the owner of your file](https://support.google.com/drive/answer/2494892) · [Google Workspace Help: Transfer Drive files to a new owner as an admin](https://support.google.com/a/answer/1247799) · [Google Workspace Help: Control which apps access data](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Related Guides:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Google Storage Full? Move Drive Files to Another Cloud](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)
- [Leaving a Job? Copy Your OneDrive Work Files](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)

<CloudSupportGrid />
