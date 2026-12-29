---
slug: archive-stream-vods-before-twitch-deletes-them-backblaze-b2-wasabi-rcloneview
title: "Keep Your Streams After Twitch Deletes the VODs: Archive Local Recordings to Backblaze B2 or Wasabi"
authors:
  - steve
description: "Twitch deletes VODs after a set time. Archive your local stream recordings to Backblaze B2 or Wasabi with RcloneView, verify them, then clear your game drive."
keywords:
  - "Keep your streams after Twitch deletes the VODs: archive local recordings to Backblaze B2 or Wasabi"
  - archive Twitch VODs
  - how long does Twitch keep VODs
  - back up stream recordings to cloud
  - store stream recordings Backblaze B2
  - stream recordings Wasabi
  - Cloudflare R2 video archive
  - free up game drive recordings
  - upload large MKV files to B2
  - verify cloud backup before deleting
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

# Keep Your Streams After Twitch Deletes the VODs: Archive Local Recordings to Backblaze B2 or Wasabi

:::tip[Quick answer]

- Record locally while you stream, copy the recordings folder to a Backblaze B2 or Wasabi bucket with a Copy job, confirm with Folder Compare, and delete the local files after that.
- Five steps, no terminal. Have your bucket keys and your recordings folder ready. RcloneView uploads files already on your disk; it does not download from Twitch.
- The Copy job, Upload concurrency, Dry Run and Folder Compare are Free. Uploading at a set time is Job Scheduling (PLUS).

:::

You go live four nights a week, and every session leaves another huge recording on the same drive as your games. The drive is full, last month's VODs are vanishing from your channel, and you would like to have the originals when you finally cut that highlight reel.

<!-- truncate -->

## How long Twitch keeps a VOD

When **Store past broadcasts** is on, Twitch saves each stream for a limited time. [Streamlabs' guide](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) gives these periods (as of December 2026):

| Account | VOD kept for |
|---|---|
| Standard user | 7 days |
| Affiliate | 14 days |
| Partner, Turbo or Prime | 60 days |

After that the VOD is deleted, and the same guide says it is gone for good. It recommends recording locally while you stream. Rules can change, so check [Twitch's help page](https://help.twitch.tv/s/article/video-on-demand) for your own account.

## Before you start

- **Your recordings folder**, for example `D:\Recordings`. In Streamlabs Desktop the location is under Settings → Output → Recording. VODs you saved with Twitch's own tools can go in the same folder.
- **A private bucket and its keys** from one provider:

| Provider | What you need | Where to get it |
|---|---|---|
| Backblaze B2 | Application Key ID, Application Key | [Backblaze app keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) |
| Wasabi | Access key, secret key, endpoint of the bucket's region | [Wasabi access keys](https://docs.wasabi.com/docs/creating-a-new-access-key), [region endpoints](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) |
| Cloudflare R2 | Access key, secret key, account endpoint | [R2 credentials guide](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) |

- **RcloneView 1.7 or later** on the streaming PC: Windows, macOS, or Linux with a desktop.
- **Time for the first upload.** A backlog can take many hours, so plan it for days off.

## Step 1 — Connect your bucket

1. On the **Remote** tab, click **New Remote** and search for your provider.
2. Enter a **Remote name**, such as `StreamArchive`.
3. Fill in the keys:
   - **Backblaze B2:** the Key ID goes in **account**, the Application Key in **key**. Don't use your account ID: rclone's docs say B2 then answers with a 401 error ([rclone B2](https://rclone.org/b2/)).
   - **Wasabi or Cloudflare R2:** the access key, the secret key and the endpoint.
4. Click **Add Remote**.

You should now see your bucket as a folder when you open the remote in an Explorer pane. The [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) and [S3-compatible](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3) guides show the forms.

## Step 2 — Name and sort recordings before they go up

Do this before the first upload. A Copy job recognises files by path and name: rename a recording later, and the whole file goes up again under the new name while the old one stays in the bucket.

1. Make one folder per month and move the recordings in.
2. Give each file a name you can search for a year from now:

```text
Recordings/
  2026-12/
    2026-12-20_elden-ring_part-04.mkv
    2026-12-22_just-chatting_christmas-qna.mkv
```

You should now have a folder tree you would be happy to browse in the bucket, because the copy keeps it as it is.

## Step 3 — Create the Copy job

Pick **Copy**, not **Sync**. You are going to delete local recordings, and a Sync would then delete them from the bucket to match.

1. Open `D:\Recordings` in one pane and the bucket, for example `StreamArchive:my-streams/recordings`, in the other.
2. On the **Home** tab, click **Copy**. In **Configure Storage**, check that **Source** is the local folder and **Destination** is the bucket.
3. Click **Next** to open **Advanced Settings** and find **Upload concurrency (backend)**. It sets how many pieces of one file upload at once, for this job alone. Use the table below.
4. Click **Save to Jobs** and name the job, for example `stream-archive`.

You should now see `stream-archive` in **Job Manager**. [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explains the other fields.

Those pieces wait in memory, which matters on a PC that also runs a game. The amount is **Number of file transfers** × upload concurrency × chunk size. With rclone's defaults (as of December 2026):

| Backend | Defaults | Memory for large files, up to |
|---|---|---|
| Backblaze B2 ([docs](https://rclone.org/b2/)) | 4 transfers × 4 pieces × 96 MiB | About 1.5 GiB |
| Wasabi, R2 ([S3 docs](https://rclone.org/s3/)) | 4 transfers × 4 pieces × 5 MiB | About 80 MiB, more for very large files |

If the PC stutters, set **Number of file transfers** to `1` or `2`. With memory to spare and an upload line that isn't full, raise **Upload concurrency (backend)** to `8` and see if it helps.

## Step 4 — Preview, then upload

1. Stop your recording software first. rclone refuses a file that changes while it is being read.
2. In **Job Manager**, select `stream-archive` and click **Dry run**. The preview shows the amount to transfer and the number of files. The deleted count should be 0.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView Dry run result showing 7 MB to be transferred, 0 files and 0 dirs to be deleted, 10 of 10 files, a See details link, and the Cancel and Run buttons" class="img-large img-center" />

3. Click **Run**.

You should now see each recording in the **Transfer** tab with its progress. The screenshot shows a small Sync between two clouds; your totals will be far larger. If the upload is interrupted, run the job again: files that already arrived complete are skipped.

## Step 5 — Compare, then clear the game drive

A finished job is a good sign. A comparison is what you want to see before you delete an original.

1. Open `D:\Recordings\2026-12` on the left and the same folder in the bucket on the right.
2. On the **Home** tab, click **Compare**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView Compare window with two folders side by side, green arrows marking files that exist on the left side alone, equal signs on matching files, and the Copy and delete buttons above the list" class="img-large img-center" />

3. A green arrow marks a recording that is missing from the bucket. Select those files and click **Copy →**.
4. Compare matches files by size. For a stricter check, tick **Use hashes for comparison**. It takes longer, because every local file has to be read in full.
5. When nothing is missing or different, select the recordings on the left and click the trash icon on the left side. This deletion is permanent, so make sure you are on the local side.

You should now have the space back on your game drive, and the bucket still holds every file. The [Compare guide](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) explains each icon.

## Check that it worked

1. Before you delete, read the **Comparison Completed** summary. You want **Left Only: 0 files** and **Different Files: 0 files**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Comparison Completed summary in RcloneView listing Left Only 10 files, Right Only 0 files, Different Files 0 files and Identical Files 27 files" class="img-large img-center" />

This example is not ready for deletion: **Left Only: 10 files** means ten files have no copy on the other side.

2. In **Job Manager**, click the **History** icon next to the job. **Status** should read **Completed**.
3. Download one recording from the bucket to another folder and play a minute from the middle.

<RvCta title="Move finished streams off your game drive" subtitle="RcloneView copies your recordings to Backblaze B2, Wasabi or Cloudflare R2 and shows you what is missing before you delete anything." bullets={["Copy jobs never delete files from the bucket", "Folder Compare is free", "Uploads at a set time (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

- **Upload while you sleep.** Job Scheduling (PLUS — included in the 14-day free trial) runs the job every day at an hour when you are never live. RcloneView has to be running at that time. The [scheduling guide](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) has the screens.
- **Hear about it on Discord.** Remote Control (PLUS) sends job notifications to you as a Discord direct message. Follow the [Discord tutorial](https://rcloneview.com/support/tutorials/discord-remote-control).

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| `can't copy - source file is being updated` | The recording is still being written ([rclone docs](https://rclone.org/local/)) | Stop recording and run the job again |
| B2 answers with 401 | The account ID is in **account** instead of the Application Key ID | Edit the remote. See [Fix Backblaze B2 upload errors](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Wasabi remote connects, but the bucket won't open | The endpoint belongs to another region | Enter the endpoint of the bucket's region. See [Fix Wasabi sync errors](https://rcloneview.com/support/blog/fix-wasabi-sync-errors-rcloneview) |
| The game or stream stutters during an upload | The job is using memory and your upload line | Upload after the stream, or lower **Number of file transfers** |
| The same recording is in the bucket twice | It was renamed or moved after the upload | Delete the old copy in the bucket, and rename before uploading (Step 2) |

## FAQ

**Can RcloneView save a VOD straight from Twitch?** No. It works with files on your disk. Record locally, or download your own VOD with Twitch's tools before it expires, then archive that file.

**Can I keep the archive in two places?** Yes. **Add Destination** in **Configure Storage** sends one job to B2 and Wasabi. This is Free.

## What's free and what needs PLUS

- B2, Wasabi and R2 remotes: Free.
- Copy job, several destinations, Upload concurrency, Dry Run and Job History: Free.
- Folder Compare, with or without hashes: Free.
- Job Scheduling: PLUS.
- Remote Control for Discord: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Work through the backlog month by month: copy, compare, delete. If you also edit for YouTube, [this nightly footage backup](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview) sets up the schedule and an email report.

RcloneView Mobile opens the same bucket on your phone: Free lets you browse & transfer across 68 clouds, and PLUS adds streaming, sync, photo backup & free up space. Read [what RcloneView Mobile does](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), or get it from [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Streamlabs: How to Watch Old Twitch Streams](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) · [rclone: Backblaze B2](https://rclone.org/b2/) · [rclone: S3 storage providers](https://rclone.org/s3/) · [rclone: Local filesystem](https://rclone.org/local/)

---

**Related Guides:**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Back Up Your YouTube Channel's Raw Footage Every Night](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [3-2-1 Backup at Home: a NAS Plus One Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Hand Off Footage to Your Video Editor](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
