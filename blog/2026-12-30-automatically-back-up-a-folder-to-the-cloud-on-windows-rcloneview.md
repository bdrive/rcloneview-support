---
slug: automatically-back-up-a-folder-to-the-cloud-on-windows-rcloneview
title: "Automatically Back Up a Windows Folder to the Cloud (No Task Scheduler Scripts) — OneDrive, Google Drive or Backblaze B2"
authors:
  - tayson
description: "Back up a Windows folder to OneDrive, Google Drive or Backblaze B2 every day with RcloneView: one Copy job, one schedule, no batch file or Task Scheduler."
keywords:
  - automatically back up a Windows folder to the cloud
  - back up a folder to the cloud without Task Scheduler
  - rclone Windows scheduled backup GUI
  - automatic folder backup Windows 11
  - back up office files to OneDrive daily
  - schedule folder backup to Google Drive on Windows
  - Windows folder to Backblaze B2 backup
  - small business cloud backup without IT
  - RcloneView Job Scheduling
tags:
  - RcloneView
  - windows
  - backup
  - automation
  - onedrive
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Automatically Back Up a Windows Folder to the Cloud (No Task Scheduler Scripts) — OneDrive, Google Drive or Backblaze B2

:::tip[Quick answer]

- Save one **Copy** job from your folder to OneDrive, Google Drive or Backblaze B2, then set it to **Every day** in the job's **Scheduling** step. No batch file, no Task Scheduler entry, no terminal.
- Five steps. You need the folder, a cloud account, and a PC that is awake with RcloneView running at the scheduled time.
- The Copy job, Dry Run and Job History are Free. The daily schedule is Job Scheduling (PLUS).

:::

Your office keeps its invoices, contracts and spreadsheets in one folder on a Windows PC, and nobody on staff looks after IT. The usual advice is a batch file that calls rclone, plus a Task Scheduler entry to start it. That works until the script needs changing, or until someone asks whether last night's backup ran.

<!-- truncate -->

## Before you start

- **RcloneView 1.7 or later** on the PC that holds the folder.
- **The folder to protect**, for example `D:\Office`.
- **One cloud destination:**

| Destination | What to have ready |
|---|---|
| OneDrive | The Microsoft account sign-in. A work account may need an administrator to approve the app |
| Google Drive | The Google account sign-in. For a job that runs every day, [your own client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) avoids the slowdowns and 403 errors of rclone's shared one |
| Backblaze B2 | A bucket, an **Application Key ID** and an **Application Key** |

- **A time when the PC is on.** RcloneView is a desktop app, not a Windows service, so it has to be running when a backup is due. Lunchtime is a better choice than 2 a.m. if everyone shuts down at six.

## Step 1 — Connect the cloud

1. On the **Remote** tab, click **+ New Remote**.
2. Pick the provider:
   - **OneDrive or Google Drive:** enter a **Remote name**, such as `OfficeCloud`, and click **Add Remote**. Sign in on the browser page that opens.
   - **Backblaze B2:** type `b2` in **Search Provider**, select **Backblaze B2**, then paste the Key ID into **account** and the Application Key into **key**. Click **Add Remote**.

You should now see the new remote open in an Explorer pane. The guides have screens for both routes: [browser login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) and [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

## Step 2 — Create the Copy job

Choose **Copy** rather than **Sync**. Sync makes the destination identical to the source, so a file deleted by mistake at the office also disappears from the cloud folder on the next run. [rclone's copy](https://rclone.org/commands/rclone_copy/) doesn't delete files from the destination.

1. In the left pane, open the folder to back up. In the right pane, open the cloud and the folder that will hold the backup, for example `OfficeCloud:Backup/Office`. In a B2 remote, the first folder level is the bucket.
2. On the **Home** tab, click **Copy**.
3. At **Configure Storage**, check that the Windows folder is the source and the cloud folder is the destination.
4. Enter a **Job Name**, such as `office-daily`. Only letters, numbers, `-` and `_` are allowed.
5. Click **Next**. Leave **Advanced Settings** at the defaults.
6. At **Filtering Settings**, add anything you don't want uploaded. The custom rule `.tmp`, for example, skips temporary files.
7. Click **Save to Jobs**.

You should now see `office-daily` in **Job Manager** on the **Home** tab, with **Unscheduled** under **Upcoming Schedule**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-01.png" alt="RcloneView Jobs window on Windows listing a Sync job and a Copy job with the columns Job Type, Details, Upcoming Schedule (both Unscheduled), Last execution, Created At and History, and the buttons Add Job, Edit Job, Dry run and Run" class="img-large img-center" />

The jobs in the screenshot start from Google Drive; yours shows your Windows folder on the left of the arrow.

## Step 3 — Preview it, then run it once by hand

A schedule repeats whatever the job does, including a mistake. Run it once while you are watching.

1. In **Job Manager**, select `office-daily` and click **Dry run**.
2. Read the list of files that would be copied. If it is empty or shows the wrong files, click **Edit Job** and correct the folders.
3. Click **Run** in the preview to start that same job.

You should now see the files moving in the **Transfer** tab at the bottom of the window. This first run uploads the whole folder, so give it an afternoon if the folder is large. Later runs skip files that are already identical in the cloud.

## Step 4 — Schedule it for every day

This is Job Scheduling (PLUS — included in the 14-day free trial), and it replaces the Task Scheduler entry.

1. In **Job Manager**, select the job, click **Edit Job** and go to **Scheduling**.
2. Tick **Enable schedule** and keep **Simple** selected.
3. Set **Repeat** to **Every day** and choose the time next to **At**, for example `12:30`.
4. Click **Simulate**. A calendar and the next 10 run times appear.
5. Click **Save**.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="RcloneView Edit Job window on Windows at the Scheduling step: Enable schedule ticked, Simple selected, Repeat Every day at 02:00, the Simulate button, a three-month calendar and the first 10 run times" class="img-large img-center" />

You should now see the next run time under **Upcoming Schedule**. For office days only, switch to **Advanced** and enter Minute `30`, Hour `12` and Day of Week `1-5` (0 is Sunday). The [Job scheduling guide](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) explains every field.

## Step 5 — Keep RcloneView running

This is the part a script user gets from Windows and you have to set yourself, once.

1. Open the **Settings** tab, click **General settings** and turn on **Launch at login**. RcloneView then starts when someone signs in to Windows.
2. Turn on **Start minimized**, so it sits in the system tray instead of opening on the desktop.
3. In Windows 11, go to **Start** > **Settings** > **System** > **Power & battery** > **Screen, sleep, & hibernate timeouts** and raise **Make my device sleep after** so the PC is still awake at backup time ([Microsoft's power settings page](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734), as of December 2026).

You should now see the RcloneView icon in the tray after the next sign-in. Scheduled jobs run only from RcloneView's main window, so check **Quit on close** on the same settings page: if it is on, closing that window ends the app, and the schedule with it.

## Check that it worked

After the first scheduled time has passed:

1. Open **Job Manager** and click the **History** icon on the job's row.
2. Look at the newest line. **Execution Type** should say **Scheduled**, and **Status** should be completed.
3. Compare **Files** and **Total Size** with what changed that day. Zero files is normal when nobody edited anything.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="RcloneView job history window on Windows with one Manual run marked completed, 0 B and 0 files, and the Today, Yesterday, Last week and Last month filters" class="img-large img-center" />

The screenshot shows a manual run; a scheduled one appears in the same table. This list also replaces the log file a script would write: **Yesterday** and **Last week** narrow it down when someone asks.

Then test a restore. Open the cloud folder, right-click one document, choose **Download**, and open the copy.

<RvCta title="One daily backup, no script to maintain" subtitle="RcloneView keeps the folder, the destination, the schedule and the run history of your office backup in one job." bullets={["Dry Run shows files before they upload", "Daily runs with Job Scheduling (PLUS)", "Job History records every run"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

- **Keep yesterday's version.** A Copy job overwrites a changed file in the cloud. Turn on **Keep old versions** (PLUS) in **Advanced Settings** and the replaced file moves to a time-stamped backup folder instead. Choose a backup folder outside the destination.
- **Get an email after each run.** Email through your own SMTP server is free; the RcloneView Email Relay (PLUS) needs no SMTP details. See [email job notifications](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).
- **Add a second cloud.** **Add Destination** at **Configure Storage** sends the same folder to two places, for free.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| No **Scheduled** line in the history | The PC was off or asleep, nobody had signed in, or RcloneView was closed | Repeat Step 5, or move the run to working hours. More checks in [Fix scheduled sync not running](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| "can't copy - source file is being updated" | The file changed while it was uploading; rclone stops that file on purpose ([rclone docs](https://rclone.org/local/)) | Close the program that writes to it, or schedule the run for a quieter time |
| "Need admin approval" when adding OneDrive | The company's Microsoft 365 settings block new apps | Ask the administrator; see [the two ways to fix it](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| "Google Drive daily upload limit reached" | The first upload hit Google's limit of about 750 GB a day ([rclone docs](https://rclone.org/drive/), as of December 2026) | Run the job again the next day; files already copied are skipped |

## FAQ

**Can it run every 5 minutes?** Yes, **Simple** also offers **Every X minutes**. A script needs a guard against a second copy starting while the first is still running. Here, check **Time Spent** in the history and choose an interval well above it. For office documents, every hour is usually enough.

**Will it run while nobody is signed in to Windows?** No. RcloneView is a desktop app and needs a signed-in session. If the PC restarts overnight, the schedule resumes when someone signs in and **Launch at login** starts the app.

**I already have an rclone script. Do I have to start over?** No. RcloneView is built on rclone. Recreate the script's source and destination as a job, compare the result with **Dry run**, then disable the old Task Scheduler entry so the two don't overlap.

## What's free and what needs PLUS

- Cloud connections, the Copy job and Dry Run: Free
- Job History and email through your own SMTP server: Free
- Job Scheduling: PLUS
- Keep old versions and the RcloneView Email Relay: PLUS

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Look at the history once a week for the first month. When it is steadily green, add an on-site copy as well: [3-2-1 backup with a NAS plus one cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) shows how the pieces fit.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone: local filesystem](https://rclone.org/local/) · [rclone: Google Drive](https://rclone.org/drive/) · [Microsoft: Power settings in Windows 11](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)

---

**Related Guides:**

- [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Email job notifications with your own SMTP server](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [3-2-1 backup at home: a NAS plus one cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
