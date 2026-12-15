---
slug: graduating-move-school-google-drive-to-personal-account-rcloneview
title: "Graduating? Move Your School Google Drive to a Personal Account Before It's Deleted — Step by Step"
authors:
  - morgan
description: "Graduating? Copy your school Google Drive to a personal Google account with RcloneView before the school deletes it: two remotes, a Dry run, one Copy job."
keywords:
  - Graduating? Move your school Google Drive to a personal account before it's deleted
  - move school Google Drive to personal account
  - copy university Google Drive to personal Gmail
  - save school Google Drive files before graduation
  - transfer Google Drive from school account to personal account
  - student Google Drive account deleted after graduation
  - copy Google Drive between two accounts without downloading
  - rclone copy school Google Drive to personal Drive
  - RcloneView Google Drive two accounts
tags:
  - RcloneView
  - google-drive
  - education
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Graduating? Move Your School Google Drive to a Personal Account Before It's Deleted — Step by Step

:::tip[Quick answer]

- Connect your school Google Drive and your personal Google Drive as two remotes in RcloneView, preview the transfer with **Dry run**, then run one **Copy** into a folder of your personal Drive.
- Six steps; setup takes about 15 minutes, then the copy runs on its own. You need both Google sign-ins, a school account that is still active, and enough free space in the personal account. No terminal, no downloads to your laptop.
- Remotes, the Copy job, Dry run and Folder Compare are Free. Re-running the copy every week until the account closes uses Job Scheduling (PLUS).

:::

Your school account is about to close, and its Google Drive holds four years of essays, a capstone project and your portfolio. Most schools close student accounts on a fixed timeline after you leave, and the files go with them. The work is yours; the account is not.

<!-- truncate -->

## Which route fits you

Google has its own tool for this. If your school turned it on, **Transfer your content** copies the Drive files you own (and Gmail) into a personal Google Account; Google says it can take up to a week ([Google Account Help](https://support.google.com/accounts/answer/6386856), as of December 2026). If your school has not turned it on, it is not available.

Use RcloneView when that tool is off, when you want to pick folders, or when you also want a copy on a USB drive.

## Before you start

- **Check your deadline** on your school's IT page and start at least two weeks earlier: big Drives take time, and Google caps daily uploads per account.
- **Check your school's rules.** Research data or files owned by a lab may not be yours to take. Ask if unsure.
- **Know your space.** A personal Google Account includes up to 15 GB, shared across Gmail, Google Drive and Google Photos ([Google One Help](https://support.google.com/googleone/answer/9312312), as of December 2026). If your school Drive is bigger, copy only what you need, or copy the rest to an external drive (Step 4 shows how).
- **RcloneView 1.7 or later** on Windows, macOS or Linux, on a computer that can stay on while the copy runs.
- **How the data travels.** RcloneView reads each file from the school Drive and uploads it to the personal one through your connection. Nothing is saved to your disk.

## Step 1 — Connect your school Google Drive

1. On the **Remote** tab, click **New Remote** and choose **Google Drive**.
2. Enter a **Remote name**, for example `SchoolDrive`.
3. Click **Add Remote**. Your browser opens Google's sign-in page.
4. Sign in with your school account (often through the school's own login page) and allow access.

You should now see your school **My Drive** open in an Explorer pane. If Google shows a page saying the app is blocked, your school's Google Workspace admin restricts which third-party apps may open Drive data ([Google Workspace Admin Help](https://support.google.com/a/answer/7281227)). Only the school can lift that; ask IT, or fall back to Google's transfer tool or a download.

If the dialog warns that rclone's shared client ID can be slow or return 403, you can continue; if the copy later hits 403 errors, see [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Step 2 — Connect your personal Google Drive

1. Click **New Remote** again, choose **Google Drive** and name it `PersonalDrive`.
2. Click **Add Remote**. On Google's account chooser, pick your personal Gmail account. If the browser jumps straight into the school account, choose to use another account, or paste the sign-in link into a private window.

You should now have both remotes. Open `SchoolDrive` in the left pane and `PersonalDrive` in the right pane. The screenshot shows the same two-pane layout with Google Drive on the left and a MEGA alias remote on the right:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView on Windows in dark mode with two Explorer panes: a Google Drive root folder list on the left and a MEGA root folder list on the right" class="img-large img-center" />

The right pane's path bar shows the personal account's free space (`{free} free`). In the left pane, right-click the folders you plan to copy and choose **Get Size**. If they don't fit, leave some out.

## Step 3 — Make a landing folder in your personal Drive

1. In the right pane, right-click and choose **New Folder**.
2. Name it after its origin, for example `School-Drive-2026`.

You should now see the empty folder. A separate folder keeps school files apart and makes the check in Step 6 simple.

## Step 4 — Set up the Copy and run a Dry run

1. On the **Home** tab, click **Copy**.
2. In **Configure Storage**, choose `SchoolDrive:` (or a single folder in it) as the source and `PersonalDrive:School-Drive-2026` as the destination. Use a job name such as `school-to-personal`.
3. Optional: click **Add Destination** and add a folder on an external drive. The same files go to both places in one run (1:N, Free).
4. Click **Next** twice to reach **Filtering Settings**. If **Google Docs** is ticked under the predefined filters, untick it, or your Docs, Sheets and Slides are skipped.
5. Click **Dry run**.

The **Configure Storage** step looks like this. The screenshot comes from the **Sync** dialog with Google Drive as the source and MEGA as the destination; the **Copy** dialog has the same step.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView Configure Storage step on Windows with Google Drive as Source and MEGA as Destination, with the direction options and warning text below" class="img-large img-center" />

You should now see the preview listing every file that would be copied, and zero files to delete. Choose **Copy**, not **Sync**: Sync makes the destination match the source and can delete files there.

One thing to know before you run it: Google Docs, Sheets and Slides cannot travel between accounts as Google files in a plain copy. rclone exports them, by default as `docx`, `xlsx` and `pptx` ([rclone Google Drive docs](https://rclone.org/drive/)). They arrive as Office files that you can still open and edit in Google Docs from your personal Drive, but comments and version history stay behind.

## Step 5 — Run the copy

1. In the Dry run preview, click **Run**. It runs exactly the job you previewed.
2. Follow the progress in the **Transfer** tab at the bottom: percentage, speed and file count.
3. Click **Save to Jobs** if you want to run the same copy again later from **Job Manager**. A second run only copies new or changed files.

You should now see the job finish in the **Transfer** tab with a **Completed at** time.

<RvCta title="Keep your school work after graduation" subtitle="Copy your school Google Drive straight into your personal Google account with a Dry run preview first, no download and re-upload by hand." bullets={["Two Google accounts in one window", "Dry run lists every file first", "Weekly re-runs with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Step 6 — Check that it worked

1. Select the school source folder in the left pane and `PersonalDrive:School-Drive-2026` in the right pane.
2. On the **Home** tab, click **Compare**.
3. When the summary appears, turn on **Show left-only files**. Anything listed did not arrive; select it and click **Copy right**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView Comparison Completed summary on Windows showing Left Only 10, Right Only 0, Different 0 and Identical 27" class="img-large img-center" />

A result like this one (10 left-only files) means those files still need copying. Docs, Sheets and Slides may be flagged because exported files differ from the originals; open one in your personal Drive to confirm it arrived. **Job History** in **Job Manager** also shows the run as **Completed** with its total size and file count.

## Files that others shared with you

Files in **Shared with me** belong to someone else, so the copy above skips them. To keep the ones you may keep, add a third Google Drive remote: in **New Remote**, click **Show advanced options**, set `shared_with_me` to **true**, sign in with the school account, and copy the files you need. [Manage Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview) walks through it.

## Go further

Copying in April but graduating in June? Schedule the saved job with Job Scheduling (PLUS — included in the 14-day free trial) to pick up new coursework weekly: **Simple** mode, **Every week** in step 4 of the job dialog. See [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). Email alerts with your own SMTP server are Free; the RcloneView Email Relay (PLUS) sends them without one.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Google says the app is blocked when you sign in with the school account | Your school restricts third-party access to Drive | Ask IT to allow it, or use Google's **Transfer your content** if it is on |
| The second remote opens your school Drive again | The browser reused the school sign-in | Choose another account on Google's page, or sign in from a private window |
| Uploads fail with a storage quota error | The personal account's storage is full | Copy fewer folders, or send large folders to an external drive with **Add Destination** |
| "Google Drive daily upload limit reached" | Google's daily upload limit for one account | Run the job again the next day; files already copied are skipped ([daily limit explained](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Many 403 errors during the copy | Rate limits on rclone's shared client ID | [Create your own client ID](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) and re-run |

## FAQ

**What about my photos in the school's Google Photos?** RcloneView cannot read an existing Google Photos library: Google only lets third-party apps see photos they uploaded themselves. Export them with Google Takeout instead; [this Takeout guide](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview) shows the steps.

**Will my sharing settings come along?** No. The copies are new files owned by your personal account; share them again where needed.

## What's free and what needs PLUS

- Google Drive remotes, the Explorer and **Get Size**: Free.
- Copy job with Dry run, filters and 1:N destinations: Free.
- Folder Compare and Job History: Free.
- Email notifications with your own SMTP server: Free. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Learn the rest of the job dialog, including re-running a saved job, in [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Google Account Help: Copy content from your school account to another account](https://support.google.com/accounts/answer/6386856) · [Google One Help: How your Google storage works](https://support.google.com/googleone/answer/9312312) · [Google Workspace Admin Help: Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Related Guides:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Manage Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Google Drive Daily Upload Limit Reached](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)
- [Create a Google Drive Client ID for rclone](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
