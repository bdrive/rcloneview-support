---
slug: google-drive-daily-upload-limit-reached-750gb-rcloneview
title: "Google Drive \"User rate limit exceeded\" After 750 GB: The Daily Upload Limit Explained — and How to Finish the Upload"
authors:
  - tayson
description: "Google Drive \"User rate limit exceeded\" after 750 GB is the daily upload limit. Learn how RcloneView stops, resumes and schedules large RAW uploads."
keywords:
  - 'Google Drive "User rate limit exceeded" after 750 GB: the daily upload limit explained'
  - Google Drive 750 GB daily upload limit
  - '"User rate limit exceeded" rclone Google Drive'
  - userRateLimitExceeded 403 Google Drive upload
  - Google Drive daily upload limit reached
  - rclone 750GB per day limit
  - upload large photo library to Google Drive
  - resume Google Drive upload next day rclone
  - schedule Google Drive backup RcloneView
  - back up RAW files to Google Drive
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - photography
  - backup
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Google Drive "User rate limit exceeded" After 750 GB: The Daily Upload Limit Explained — and How to Finish the Upload

:::tip[Quick answer]

- If the error starts after roughly 750 GB in one day, you hit Google Drive's daily upload limit. Nothing raises it: wait for it to refresh (within 24 hours) and run the same job again. Files already copied are skipped.
- RcloneView 1.7 or later stops the job with "Google Drive daily upload limit reached" instead of retrying for days. Re-running takes one click; spreading a big library over several days takes a schedule. No terminal needed.
- Limit handling, job retries, Dry Run and Job History are Free. Running the job every night needs Job Scheduling (PLUS), included in the 14-day free trial.

:::

You shot a wedding season in RAW, your NAS holds the originals, and you want a second copy in Google Drive. The first upload of 2 TB runs well for hours, then every file fails with `User rate limit exceeded` and the progress bar barely moves. You did not change anything, and the files are not the problem: Google has a daily cap, and you just reached it.

<!-- truncate -->

## What "User rate limit exceeded" means

Google returns `Error 403: User rate limit exceeded` (reason `userRateLimitExceeded`) in two different situations, and the fix depends on which one you are in:

1. **The daily upload limit.** Google's admin help says each user "can upload and copy 750 GB to Drive within 24 hours", that users who reach it "can't upload or copy more files until the limit refreshes", and that "only the first file that breaks the limit completes uploading" ([Google Workspace Admin Help: Storage and upload limits](https://support.google.com/a/answer/172541), as of December 2026). rclone's Drive documentation describes the same 750 GiB per day limit ([rclone: Google Drive](https://rclone.org/drive/)).
2. **Too many API requests.** A remote that uses rclone's shared client ID shares its request quota with many other rclone users, so it can hit rate limits at any volume.

In the [rclone forum thread](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956) behind this search, a user's copy stopped with this exact message and the transfer speed stayed at zero even after slowing rclone down. An experienced forum member pointed to the 750 GB daily upload quota and added that Google will not raise it on request: you wait for it to refresh.

Before 1.7, a job that hit the limit could keep retrying long after the cap was reached. Since version 1.7, RcloneView recognises Google's daily limit, stops the job and shows the dialog **Google Drive daily upload limit reached**, which explains that running the job again later skips the files already copied.

## Causes and fixes

| Cause | How to check | Fix |
|---|---|---|
| Daily 750 GB upload limit reached | The error started after a large upload; the files transferred in the last 24 hours add up to roughly 750 GB; RcloneView shows **Google Drive daily upload limit reached** | Wait up to 24 hours, then run the same job again (Steps 1–3). For a big library, run it once a day (Step 4) |
| API rate limit on rclone's shared client ID | The error appears early, at small volumes; **Edit Remote** shows the notice about rclone's shared client ID | Create your own client ID ([guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)), then run the job again |
| The same Google account is uploading from somewhere else | Another PC, Drive for desktop or a phone backup uploads to the same account on the same day | The 750 GB is per user, so pause the other uploads or count them in your daily plan |
| A single file larger than what is left of today's limit | One huge video or archive file in the queue | Only the first file that breaks the limit completes; let the job stop, and the next run continues with the remaining files |

## Fix it step by step

The steps follow a photographer's job that copies a NAS folder of RAW files to Google Drive. Labels come from our [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) guide.

### Step 1 — Read the stop message and note the time

1. When the job stops, read the dialog. **Google Drive daily upload limit reached** confirms cause 1 from the table.
2. Note the time. The limit refreshes within 24 hours, so plan the next run for the same time tomorrow or later.
3. Do not start the job again right away. More attempts against a closed limit move no data.

You should now see the job stopped, with the files uploaded so far already in Google Drive.

### Step 2 — Check the job's retry setting

Since 1.7, the retry setting really re-runs a failed Sync or Copy job. That helps with short network errors, not with the daily limit, so keep the default.

1. Open **Job Manager** on the **Home** tab, select the job and click **Edit Job**.
2. Click **Next** to reach **Advanced Settings** and scroll to **Error control**.
3. Leave **Retry the entire operation if it fails this many times** empty to use rclone's default of 3, or type a number.
4. Click **Save**.

You should now see the retry field as in the screenshot: empty with the rclone default 3 shown in grey.

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="RcloneView Sync dialog Advanced Settings step on macOS showing Detect renamed files and Keep old versions switched off, and the Error control field Retry the entire operation if it fails this many times left empty with rclone's default 3" class="img-large img-center" />

### Step 3 — Run the job again after the limit refreshes

1. The next day, open **Job Manager**, select the same job and click **Dry run**.
2. Check the preview: files that already reached Google Drive are not listed for copying, only the rest.
3. Click **Run** in the preview to start exactly the job you previewed.

You should now see the transfer pick up where the last run stopped in the **Transfer** tab. On a 2 TB library this means three or four runs, one per day.

### Step 4 — Spread a large library over several days with a schedule

For a multi-terabyte archive, let RcloneView start the job every night.

1. In **Job Manager**, select the job and click **Edit Job**, then go to the **Scheduling** step. Job Scheduling (PLUS — included in the 14-day free trial) runs saved jobs on a timetable.
2. Turn on **Enable schedule** and choose **Simple**.
3. Choose **Every day** and a time when nobody needs the upload bandwidth, for example 02:00.
4. Click **Simulate** to see the next run times, then click **Save**.

You should now see a calendar with the next runs, as in the screenshot (taken on a different job, Summer Photos Backup).

<img src="/support/images/en/captures/macos/schedule-simple-mac-dark-01.png" alt="RcloneView Edit Job Scheduling step on macOS with Enable schedule on, Simple mode set to Every day at 02:00, and the Simulate result showing a three-month calendar and the next ten run times" class="img-large img-center" />

Each nightly run uploads until it reaches the limit or finishes, then the next night continues. RcloneView must be running for scheduled jobs, and they run from the main window. See [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

No PLUS? Split the library instead: one saved job per year folder (2023, 2024, 2025), each under 750 GB, and run one a day by hand.

<RvCta title="Finish a multi-day Google Drive upload" subtitle="RcloneView stops at Google's daily upload limit instead of retrying for days, and the next run skips files already copied." bullets={["Stops with a daily-limit dialog", "Dry Run shows what is left", "Nightly runs with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Confirm it's fixed

1. Open **Job Manager** and click the history icon next to the job.
2. Look at the newest run in Job History. Its details list the **Changed Items** with the Action **Transferred**.
3. When a run has nothing left to copy, a **Dry run** of the job lists no files to transfer. Your RAW archive now exists twice: on the NAS and in Google Drive.

## Prevent it next time

- **Budget the first upload.** Divide the library size by roughly 700 GB to estimate the number of days, and tell clients or your team when the second copy will be complete.
- **Use your own client ID.** It removes cause 2 from the table; follow [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).
- **Get told when a run ends.** Email Notifications through your own SMTP server are free. Without an SMTP server, the RcloneView Email Relay (PLUS) sends them; emails for scheduled runs need Job Scheduling.
- **Keep daily changes small.** After the first upload, nightly runs copy only new shoots.

## Still stuck?

If the error appears at small volumes or the job never stops with the daily-limit dialog, collect a log:

1. Open Settings → **Embedded Rclone** and turn on **Enable rclone Logging**.
2. Set **Log level** to DEBUG.
3. Click **Restart Embedded Rclone**.
4. Run the job again until the error appears.
5. Click **Open log folder**, and send the file to rcloneview@bdrive.com or post it, with secrets removed, on the [RcloneView forum](https://forum.rcloneview.com).

## FAQ

**Can I ask Google to raise the 750 GB limit?** No. In the forum thread, the answer was that Google will not change it on request; the limit simply refreshes.

**Does downloading from Google Drive count?** The 750 GB limit is for uploading and copying into Drive. Downloading to your NAS is a different direction and is not part of it.

## What's free and what needs PLUS

- Stopping at the Google Drive daily upload limit and skipping copied files on the next run: Free.
- **Retry the entire operation if it fails this many times**, Dry Run and Job History: Free.
- Email Notifications with your own SMTP server: Free. RcloneView Email Relay: PLUS.
- Job Scheduling (nightly runs): PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Set the job to run every night and let it work through the archive; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) covers the scheduling options and how to check scheduled runs.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

If you also shoot on your phone, RcloneView Mobile browses and transfers across 68 clouds for free, and adds streaming, sync, photo backup and free up space with PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Read [how RcloneView Mobile backs up your phone to your own cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Sources:** [Google Workspace Admin Help: Storage and upload limits](https://support.google.com/a/answer/172541) · [rclone: Google Drive](https://rclone.org/drive/) · [rclone forum: Error 403 User rate limit exceeded](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)

---

**Related Guides:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Google Drive Slow or 403 with rclone? Your Client ID Is Probably Why](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Email SMTP Job Notifications — Stay Informed of Sync Status](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
