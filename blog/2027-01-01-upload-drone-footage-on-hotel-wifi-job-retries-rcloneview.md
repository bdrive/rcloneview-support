---
slug: upload-drone-footage-on-hotel-wifi-job-retries-rcloneview
title: "Uploading Drone or GoPro Footage on Hotel Wi-Fi? Let the Job Retry Itself"
authors:
  - robin
description: "Upload drone or GoPro footage on hotel Wi-Fi with an RcloneView Copy job that retries itself after a dropout. Set the retries, the wait and a second cloud."
keywords:
  - Uploading drone or GoPro footage on hotel Wi-Fi
  - upload drone footage to Google Drive
  - upload GoPro videos to cloud while traveling
  - upload keeps failing on hotel Wi-Fi
  - retry failed cloud upload automatically
  - rclone retries-sleep GUI
  - back up SD card to SSD and cloud
  - travel video backup workflow
  - copy footage to Google Drive and OneDrive
  - RcloneView job retries
tags:
  - RcloneView
  - feature
  - video-production
  - google-drive
  - onedrive
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Uploading Drone or GoPro Footage on Hotel Wi-Fi? Let the Job Retry Itself

:::tip[Quick answer]

- Upload with a saved Copy job instead of dragging files. In RcloneView 1.7 or later, a job that fails runs again by itself, skips the clips already copied and sends the rest.
- 5 steps, no terminal: card to SSD, connect the cloud, build the Copy job, set the retries and the wait between them, run it. Have a portable SSD and your cloud login ready.
- Copy jobs, retries, a second cloud destination, Dry Run and Job History are Free. Starting the upload at a set hour needs Job Scheduling (PLUS).

:::

You are back from a day of flying with full cards, a laptop and a connection that drops every time the building gets busy. You start the upload, go to sleep, and wake up to a job that failed an hour in. Meanwhile, tomorrow's shoot needs those cards empty.

<!-- truncate -->

## What's new

From version 1.7, RcloneView on Windows, macOS and Linux re-runs a failed Sync or Copy job on its own. The setting is **Retry the entire operation if it fails this many times**, and it is used even if you never touch it, with a default of 3. While the job waits for its next attempt, it shows `Retrying in {n}s`.

The field existed in older versions but did nothing there, so update first. Retries don't apply to bidirectional sync.

Each attempt skips the clips that arrived complete. A clip that was cut off is sent again from its beginning, not from where it stopped.

## Before you start

- **RcloneView 1.7 or later** on the laptop.
- **A portable SSD** with room for the day's footage, and a card reader.
- **A Google Drive or OneDrive account** with enough free space. Connect it before the trip if you can.
- **Power and no sleep.** A sleeping laptop uploads nothing, so plug it in and turn off automatic sleep for the night.

Keep every card unformatted until Step 1 is checked.

## Step 1 — Copy the card to the SSD and check it

1. Insert the card and connect the SSD. In RcloneView, open the card's footage folder in the left pane.
2. In the right pane, open the SSD and create a folder for the day, for example `Footage/2027-01-01-coast`.
3. Select the clips on the left, right-click and choose **Copy**, then right-click in the right pane and choose **Paste**. Don't drag them: the card and the SSD both belong to your local disk, and dragging within one storage moves files off the card.
4. When the **Transfer** tab shows the copy as finished, click **Compare** on the **Home** tab. The option **Use hashes for comparison** checks content instead of size.
5. Turn on **Show left-only files** and **Show different files**.

You should now see no files in the list, which means every clip on the card is on the SSD. On a Mac, if the SSD doesn't show up, browse to `/Volumes` ([guide](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Step 2 — Connect Google Drive or OneDrive

1. On the **Remote** tab, click **New Remote** and select **Google Drive** or **Microsoft OneDrive**.
2. Enter a name, such as `TripDrive`, and save.
3. Sign in on the page that opens in your browser and allow access.

You should now see the cloud's folders in an Explorer pane. The [auto login guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) has the details.

For Google Drive, RcloneView shows a notice if the remote has no client ID of its own, because rclone's shared one can be slow or return a 403 error. Before the trip, [create your own](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Step 3 — Build the Copy job

Choose **Copy**, not **Sync**. Sync makes the destination match the source, so once you clear the SSD for the next trip, a Sync would delete the same clips from the cloud. Copy only adds and updates.

1. Open the SSD's `Footage` folder on the left and the cloud folder for the trip on the right. The same job then also picks up tomorrow's footage.
2. On the **Home** tab, click **Copy**.
3. Under **Configure Storage**, check **Source** and **Destination**.
4. Optional: click **Add Destination** and choose a folder in a second cloud. This is free, but every clip is then uploaded once per cloud. On a weak connection, finish one cloud first and add the other at home.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView Sync dialog on Windows at step 1 Configure Storage, with Source and Destination rows, folder buttons and the Add Destination button" class="img-large img-center" />

The screenshot shows the Sync dialog with two cloud folders. In your Copy job, **Source** is the folder on the SSD.

## Step 4 — Set the retries and the wait

1. Click **Next** to open **Advanced Settings** and scroll down to **Error control**.
2. In **Retry the entire operation if it fails this many times**, enter `10` for a night on bad Wi-Fi. An empty field uses rclone's default of 3.
3. In **Custom Flags**, add a pause between attempts:

```
--retries-sleep 2m
```

4. Near the top of the same page, lower **Number of file transfers** to `1` or `2`. Fewer clips are then in flight when the connection drops, so fewer start over.
5. Click **Save to Jobs** and name the job, for example `trip-upload` (letters, numbers, `-` and `_` only).

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="RcloneView Advanced Settings on macOS scrolled to Error control, with the field Retry the entire operation if it fails this many times showing rclone's default of 3, and the Custom Flags box below" class="img-large img-center" />

By default rclone leaves no gap between attempts ([rclone docs](https://rclone.org/docs/#retries-int), as of January 2027), so a short outage can use up all of them at once. Two minutes gives the connection time to return.

You should now see `trip-upload` in **Job Manager**. The other fields are explained in [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

## Step 5 — Preview, run and leave it

1. In **Job Manager**, select the job and click **Dry run**. The preview lists the clips that would be copied, so a wrong folder shows up now and not in the morning.
2. Click **Run** in the preview.
3. Open the **Transfer** tab at the bottom and check that the first clip is moving.

You should now see progress, file count and size. After a failed attempt it says `Retrying in {n}s`. Leave it alone: the ✕ next to it cancels the whole run.

## Check that it worked

1. In the morning, open **Job Manager** and click the **History** icon next to the job. **Status** should be **Completed**.
2. Open the run's details. **Changed Items** lists each clip as **Transferred** or **Failed**.
3. If the status is **Errored**, run the job again. Clips that are already in the cloud are skipped.
4. For a last check, open the SSD folder and the cloud folder side by side and click **Compare**. No left-only or different files means the upload is complete.

The day's footage is now on the SSD and in the cloud, and the card can be formatted.

<RvCta title="Let a failed upload retry itself" subtitle="RcloneView runs a failed Copy job again after a Wi-Fi dropout and skips the clips that already arrived." bullets={["Job retries work in 1.7 or later", "Two clouds from one Copy job", "Job Scheduling for overnight uploads (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

- **Start when the network is quiet.** With Job Scheduling (PLUS — included in the 14-day free trial), click **Edit Job**, go to the **Scheduling** step, turn on **Enable schedule**, choose **Simple** and **Every day**, and pick a quiet hour. RcloneView must be running at that time. See the [scheduling guide](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Get the result on your phone.** Remote Control (PLUS) sends job status messages to Telegram, Slack or Discord. See the [Telegram guide](https://rcloneview.com/support/tutorials/telegram-remote-control).

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| Every attempt fails within minutes | The Wi-Fi wants you to sign in again on its web page | Open a browser, sign in, then run the job again |
| The job ends **Errored** although retries are set | The outage lasted longer than all attempts and pauses together | Raise the retry count or `--retries-sleep`, then run it again |
| The same large clip restarts each time | The connection never holds long enough for that file | Set **Number of file transfers** to `1`, or leave that clip for a better connection |
| "Google Drive daily upload limit reached" | Google allows 750 GB of uploads per user within 24 hours ([Google](https://support.google.com/a/answer/172541), as of January 2027) | RcloneView stops the job. Run it again [after the limit refreshes](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |

## FAQ

**Can I format the card once the clips are on the SSD?** You can, but the SSD is then your only copy until the upload finishes. If you have spare cards, use a fresh one the next day and keep the full one until the job shows **Completed**.

## What's free and what needs PLUS

- Copy jobs, job retries and custom flags: Free
- A second destination in the same job (1:N): Free
- Dry Run, Job History and Folder Compare: Free
- Job Scheduling: PLUS
- Remote Control (Telegram, Slack, Discord): PLUS

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Once the footage is in the cloud, you can [send it to your editor's Google Drive](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview) without downloading it again.

For the clips you pulled onto your phone, there is RcloneView Mobile: Free covers browse & transfer across 68 clouds, and PLUS adds streaming, sync, photo backup & free up space. Read [what it does](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) or get it on [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone documentation: retries](https://rclone.org/docs/#retries-int) · [Google Workspace Admin Help: storage and upload limits](https://support.google.com/a/answer/172541)

---

**Related Guides:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Send Raw Footage to Your Video Editor's Google Drive Without Downloading It First](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Back Up Your YouTube Channel's Raw Footage to Backblaze B2 or Wasabi Every Night](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [GoPro Subscription Alternative: Back Up the Clips on Your Phone to Your Own Cloud](https://rcloneview.com/support/blog/gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview)

<CloudSupportGrid />
