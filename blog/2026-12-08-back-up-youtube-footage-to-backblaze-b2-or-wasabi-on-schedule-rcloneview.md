---
slug: back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview
title: "Back Up Your YouTube Channel's Raw Footage to Backblaze B2 or Wasabi Every Night"
authors:
  - alex
description: "Back up your YouTube raw footage to Backblaze B2 or Wasabi every night with RcloneView: one Copy job from your editing drive or NAS, a schedule, and an email when it ends."
keywords:
  - Back up your YouTube channel's raw footage to Backblaze B2 or Wasabi every night
  - back up raw video footage to Backblaze B2
  - back up video footage to Wasabi
  - nightly footage backup for YouTubers
  - video editor cloud backup schedule
  - Synology NAS footage to B2
  - rclone copy footage to object storage GUI
  - upload concurrency large video files
  - backup job email notification SMTP
  - free up editing drive after backup
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Back Up Your YouTube Channel's Raw Footage to Backblaze B2 or Wasabi Every Night

:::tip[Quick answer]

- Create one Copy job from your footage folder (editing drive or NAS share) to a Backblaze B2 or Wasabi bucket, schedule it for every night, and get an email when it finishes.
- 6 steps, no terminal: connect the bucket, (optionally) the NAS, build the Copy job, preview and run it once, schedule it, set up the email.
- The Copy job, Upload concurrency, Dry Run, Job History and email through your own SMTP server are Free. The nightly schedule is Job Scheduling (PLUS); the no-setup RcloneView Email Relay is also PLUS.

:::

Every shoot adds another few hundred gigabytes of camera files to your editing drive or NAS, and the only copy of last month's footage is the one you are about to overwrite to make room. You want every new card offload in the cloud by morning, without remembering to start anything.

<!-- truncate -->

## Before you start

- **RcloneView 1.7 or later** on the computer that can reach the footage: your editing workstation, or any desktop on the same network as the NAS.
- **A bucket** in Backblaze B2 or Wasabi, and its keys:
  - B2: an **Application Key ID** and **Application Key** ([Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
  - Wasabi: an **Access Key**, **Secret Key** and the endpoint of your bucket's region ([Wasabi: Creating a New Access Key](https://docs.wasabi.com/docs/creating-a-new-access-key), [service URLs by region](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)).
- **Your footage folder**, for example `D:\Footage\Raw` or the NAS share `/video/raw`.
- **A computer that stays on at night.** RcloneView is a desktop app, not a Windows service. A scheduled job starts only while RcloneView is running, from its main window; it can sit minimized in the system tray.

## Step 1 — Connect Backblaze B2 or Wasabi

**Backblaze B2:**

1. On the **Remote** tab, click **+ New Remote**. Type `b2` in the **Search Provider** bar and select **Backblaze B2**.
2. Enter a **Remote name**, such as `B2Footage`.
3. Paste the Key ID into **account** and the Application Key into **key**. Click **Add Remote**.

**Wasabi:**

1. Click **+ New Remote**, search for `Wasabi`, and select the **Wasabi** tile.
2. Enter a **Remote name** (`WasabiFootage`), the **Access Key ID**, the **Secret Access Key**, and the **Endpoint** for your bucket's region (for example `s3.ap-northeast-2.wasabisys.com`). Click **Add Remote**.

You should now see the remote in **Remote Manager**, and your bucket appears as a folder when you open it in an Explorer pane. Step-by-step screens: [Backblaze B2 guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) and [Use Wasabi with RcloneView](https://rcloneview.com/support/tutorials/how-do-i-use-rcloneview-with-wasabi).

## Step 2 — Connect the NAS (skip if footage is on a local drive)

1. If your Synology NAS is on the same network, RcloneView lists it automatically. Pick it and choose a connection method: **WebDAV**, **SMB**, **FTP** or **SFTP**.
2. Enter the host and port (for WebDAV, the full URL) and the NAS **Username** and **Password**. Rename the remote, for example `StudioNAS`. Click **Add Remote**.

You should now see your NAS shares in an Explorer pane. A local drive needs no remote: it is listed under your local disks. See [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) for each method.

## Step 3 — Build the Copy job

Use **Copy**, not **Sync**. After a project wraps you will delete raw clips locally to free space. A Sync would then delete them from the bucket on the next night's run. Copy only adds and updates, so the cloud keeps every clip you ever backed up.

1. Open the footage folder in the left pane and the bucket in the right pane, for example `B2Footage:channel-raw/footage`.
2. On the **Home** tab, click **Copy**. At **Configure Storage**, check the source and destination, and enter a **Job Name** such as `yt-raw-nightly` (letters, numbers, `-` and `_` only).
3. Click **Next** to **Advanced Settings**. Find **Upload concurrency (backend)**. It sets rclone's `upload_concurrency` for this job only: the number of chunks of the same file that are uploaded at once. Leave it empty to use rclone's default (4 for B2, according to the [rclone B2 docs](https://rclone.org/b2/), as of December 2026). Chunks are held in memory, up to **Number of file transfers** × upload concurrency at a time, so raise it carefully on a workstation you also edit on.
4. Click **Next** to **Filtering Settings**. If your project folders hold render previews or cache folders that your editor rebuilds anyway, add a custom rule such as `Cache/` to skip them.
5. Click **Save to Jobs**.

You should now see `yt-raw-nightly` in **Job Manager**. Every field is explained in [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

## Step 4 — Preview and run the first copy

1. In **Job Manager**, select the job and click **Dry run**. The preview lists the files that would be copied; a Copy job lists nothing to delete.
2. Click **Run** in the preview to start exactly that job.

You should now see the transfer in the **Transfer** tab, with progress, file count and size. The first run uploads your whole archive and takes the longest. From then on, each run sends only new and changed files.

## Step 5 — Schedule it for every night

Job Scheduling (PLUS — included in the 14-day free trial):

1. In **Job Manager**, select `yt-raw-nightly` and click **Edit Job**. Go to the **Scheduling** step.
2. Turn on **Enable schedule**, choose **Simple**, then **Every day**, and set the time, for example `02:00`, when you are not editing.
3. Click **Simulate**. A calendar and the next run times appear. Check them, then save.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="RcloneView Edit Job Scheduling step on Windows with Enable schedule on, Simple mode, Every day at 02:00, and the Simulate result showing a calendar and the next 10 run times" class="img-large img-center" />

You should now see the next run under **Upcoming Schedule** in **Job Manager**. Need weekdays only? Choose **Advanced** and use the crontab fields, as the [Job scheduling guide](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) shows.

## Step 6 — Get an email when the job ends

Email through your own SMTP server is Free.

1. Open **Settings** › **Interfaces & Notifications** › **Email notifications** and turn on **Send email when job completes**.
2. Keep **Own SMTP Server** selected. Fill in **SMTP host**, **Port** (587), **Username**, **From email address** and **Password / App key**.
3. Add your address under **Notification recipients**.
4. Optional: set **Only send email for jobs larger than** so quiet nights with no new footage don't email you.

You should now get one email per run. If you'd rather not run your own SMTP settings, the RcloneView Email Relay (PLUS) sends the same emails with no setup. More detail: [Email job notifications](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

<RvCta title="Your raw footage in the cloud by morning" subtitle="RcloneView copies new clips from your editing drive or NAS to Backblaze B2 or Wasabi every night and emails you the result." bullets={["Copy never deletes clips from the bucket", "Nightly runs with Job Scheduling (PLUS)", "Email via your own SMTP, free"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Check that it worked

1. The morning after, open **Job Manager** and click the **History** icon next to `yt-raw-nightly`.
2. The newest row should show **Execution Type** **Scheduled** and **Status** **Completed**. **Files** and **Total Size** show what was sent; a night with no new footage shows 0 files.
3. Open the run's details: **Changed Items** lists each clip as **Transferred**, or **Failed**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="RcloneView job history window on Windows with one Manual run marked completed and the date filter buttons" class="img-large img-center" />

The screenshot shows a manual run; scheduled runs appear in the same list with **Scheduled** as the execution type.

## Go further

Before you delete a finished project's raw clips from the editing drive, prove they are in the bucket. Open the project folder on the left and the same folder in the bucket on the right, click **Compare** on the **Home** tab, and wait for the summary. **Left Only 0** means every clip is in the cloud. Folder Compare is free; see [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| No scheduled run in the history | Computer asleep or RcloneView closed at that time | Keep the app running in the tray and stop sleep at that hour. See [Fix scheduled sync not running](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| B2 run ends **Errored** | Key without access to the bucket, or a bucket cap | Check the key's bucket access. See [Fix Backblaze B2 upload errors](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Wasabi remote won't open the bucket | Endpoint does not match the bucket's region | Edit the remote and use the service URL for that region from Wasabi's list |
| The workstation slows down during a run | Many large chunks in memory at once | Lower **Upload concurrency (backend)** or **Number of file transfers** for this job |
| No email arrives | Wrong SMTP host, port, username or password, or the size threshold skipped a small run | Re-check the SMTP fields and **Only send email for jobs larger than** |

## FAQ

**Is B2 the same as Backblaze's computer backup?** No. B2 is object storage you control: you choose the bucket, the folder layout and what gets copied.

**Can the NAS run the job by itself?** Not with RcloneView: it is a GUI desktop app and cannot run as a service. Keep it running on a desktop that can reach the NAS.

**Can I send footage to B2 and a second drive?** Yes. **Add Destination** on the **Configure Storage** page gives one Copy job several destinations (free).

## What's free and what needs PLUS

- B2, Wasabi and NAS remotes: Free.
- Copy job, Upload concurrency, Dry Run, Job History and Folder Compare: Free.
- Email notifications through your own SMTP server: Free.
- Job Scheduling (the nightly run): PLUS.
- RcloneView Email Relay: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Once the nightly job is green for a week, try a restore: copy one clip back from the bucket to a test folder and play it. For a second copy at home, see [3-2-1 backup with a NAS plus one cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview).

Shooting on your phone too? RcloneView Mobile works with the same buckets: Free lets you browse & transfer across 68 clouds, and PLUS adds streaming, sync, photo backup & free up space. See [RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) or get it on [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone: Backblaze B2](https://rclone.org/b2/) · [Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: service URLs by region](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Related Guides:**

- [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Email job notifications with your own SMTP server](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Fix scheduled sync not running](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)
- [3-2-1 backup at home: a NAS plus one cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
