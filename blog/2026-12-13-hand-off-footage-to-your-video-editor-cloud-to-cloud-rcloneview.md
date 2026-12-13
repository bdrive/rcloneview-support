---
slug: hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview
title: "Send Raw Footage to Your Video Editor's Google Drive Without Downloading It First — Copy Straight from Dropbox or Your NAS"
authors:
  - jay
description: "Send raw footage to your video editor's Google Drive without downloading it first: with RcloneView, drag clips from Dropbox or a Synology NAS straight into the shared folder."
keywords:
  - send raw footage to your video editor's Google Drive without downloading it first
  - send large video files to editor Google Drive
  - copy Dropbox to Google Drive without downloading
  - share raw footage with video editor
  - NAS to Google Drive shared folder copy
  - Google Drive shared with me upload rclone
  - cloud to cloud transfer video files
  - Google Drive 750 GB daily upload limit footage
  - RcloneView drag and drop between clouds
tags:
  - RcloneView
  - video-production
  - google-drive
  - dropbox
  - cloud-to-cloud
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Send Raw Footage to Your Video Editor's Google Drive Without Downloading It First — Copy Straight from Dropbox or Your NAS

:::tip[Quick answer]

- Add the editor's shared Google Drive folder as a remote in RcloneView, open your Dropbox or NAS in the other pane, and drag the clips across. RcloneView copies remote to remote, so there is no local download-then-upload round trip.
- Six steps, no terminal. You need: the editor to share the folder with your Google account (with edit access), your Dropbox or NAS sign-in, and RcloneView 1.7 or later.
- The drag-and-drop copy, the Transfer tab and the daily-limit stop are Free. Re-sending a "to editor" folder on a timer uses Job Scheduling (PLUS).

:::

You finished a shoot, the A-cam and B-cam cards are already offloaded to Dropbox or your Synology NAS, and the editor works out of their own Google Drive. The usual route is to download 200 GB of clips to a laptop that has no room for them, then upload them again and hope the browser tab survives the night.

<!-- truncate -->

## Before you start

- **A shared folder from the editor.** Sharing happens in Google Drive, not in RcloneView: the editor shares a folder such as `Incoming – Episode 42` with the Google account you will sign in with, and gives you **Editor** access ([Google's sharing help](https://support.google.com/drive/answer/2494822)). Viewer access lets you see the folder but not copy into it.
- **Your source.** A Dropbox account, or a Synology NAS on the same network with WebDAV, SMB or SFTP turned on in DSM.
- **RcloneView 1.7 or later** on Windows, macOS or Linux. The daily-limit stop described below arrived in 1.7.
- **Time.** Setup takes a few minutes. The copy itself depends on your upload bandwidth: the data travels from the source through your computer's connection to Google, so leave the computer awake until the Transfer tab says Success.

## Step 1 — Connect your footage source

1. Click **+ New Remote**.
2. For Dropbox, pick **Dropbox** on the **Provider** tab, skip **Options**, click **Save** and sign in on the browser page that opens.
3. For a Synology NAS, let RcloneView's auto-detection list the NAS, choose **WebDAV** (the default), then enter the URL, port and your DSM username and password. The [Synology NAS tutorial](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) has every field.

You should now see the new remote in an Explorer pane, with your footage folders listed.

## Step 2 — Add the editor's folder as a "Shared with me" remote

A folder that someone else owns does not sit in your own My Drive, so a normal Google Drive remote won't show it. Make a second Google Drive remote that reads your "Shared with me" list instead.

1. Click **+ New Remote** and select **Google Drive** on the **Provider** tab.
2. Name it something you will recognise, for example `editor-shared`.
3. On the **Options** tab, click **Show advanced options**, find `shared_with_me` and set it to **true**.
4. Click **Save** and sign in with the Google account the editor shared the folder with.

You should now see the editor's folder at the top level of the new remote. rclone documents this option for both listing and copying into shared items ([rclone Google Drive docs](https://rclone.org/drive/)). The [Auto Login guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) shows the same Advanced Options screen.

If New Remote shows a notice that rclone's shared client ID can be slow or return 403, follow **How to create your own client ID** before you send a large job. Our [own client ID guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) walks through it.

## Step 3 — Open source and destination side by side

1. In the left pane, open your Dropbox or NAS remote and go to the shoot folder, e.g. `2026/Episode-42/RAW`.
2. In the right pane, click the **+** tab, select `editor-shared`, and open the editor's incoming folder.
3. If the panes stack the wrong way, switch with **Settings > Layout**.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView on Windows with two Explorer panes side by side: a Google Drive root on the left and a second remote's folder list on the right" class="img-large img-center" />

You should now see your clips on one side and the editor's (probably empty) folder on the other.

## Step 4 — Select the clips

1. Click the first clip, then **Shift + Click** the last one to select a range.
2. Use **Ctrl + Click** to add or drop single files, such as a corrupted take you don't want to send.
3. To check the total before you commit, right-click the selection and choose **Get Size**.

You should now see the selected files highlighted and, after **Get Size**, the total the editor will receive.

## Step 5 — Drag them into the editor's folder

1. Drag the selection from the left pane and drop it on the right pane.
2. Dragging between two different remotes is always a **Copy**, so nothing is removed from Dropbox or the NAS.
3. Confirm the dialog that asks whether you are sure you want to copy the items to the target folder.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="Confirmation dialog in RcloneView reading Are you sure you want to copy 6 items to 2025 Summer? with the Confirm drag and drop checkbox ticked" class="img-large img-center" />

You should now see a new Copy row appear in the **Transfer** tab at the bottom of the window. To skip the dialog next time, untick **Confirm drag and drop**; you can turn it back on in **Settings > General settings**.

## Step 6 — Watch the Transfer tab

The **Transfer** tab shows progress, speed, file count and size for the copy, and an ✕ to cancel it. Hour-long recordings of a few gigabytes each take a while, so let it run. If you cancel an explorer transfer by mistake, it gets a **Retry** button.

## Check that it worked

1. In the **Transfer** tab, wait for the Copy row to show **Success** and 100%.
2. Press F5 (Cmd+R on a Mac) in the right pane to reload the editor's folder.
3. Select the copied clips there, right-click and choose **Get Size**, and compare the total with the number you noted in Step 4.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="After a drag-and-drop copy in RcloneView: the destination pane lists the copied photos and the Transfer tab shows a Copy job at Success 100% with one row per file" class="img-large img-center" />

When the sizes match, message the editor. They open the folder in their own Google Drive as usual; they don't need RcloneView.

<RvCta title="Hand off footage cloud to cloud" subtitle="Copy clips from Dropbox or your NAS into an editor's shared Google Drive folder by dragging them between two panes." bullets={["Drag between remotes copies, never moves", "Stops cleanly at Google's daily upload limit", "Free on Windows, macOS and Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Google Drive's daily upload limit

Google lets each user upload and copy 750 GB to Drive within 24 hours, as of December 2026 ([Google Drive limits](https://support.google.com/a/answer/172541)). The limit counts against the account doing the copying, which is yours. A full season of 6K footage can cross it.

Since version 1.7, RcloneView stops the job at that point with "Google Drive daily upload limit reached" instead of retrying for days. Run the same copy again after the limit refreshes: files already copied are skipped, and only the rest goes up. There is no setting that gets around the limit, so plan big hand-offs over two days. Our post on the [750 GB limit](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) covers the details.

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| The editor's folder doesn't appear in `editor-shared` | The remote doesn't have `shared_with_me` set, or you signed in with a different Google account than the one the editor shared with | Edit the remote, set `shared_with_me` to **true**, and re-authenticate with the right account |
| The folder shows, but files fail in the Transfer tab | You have Viewer access only | Ask the editor to change your access to Editor in Google Drive, then drag again |
| "Google Drive daily upload limit reached" | You hit the 750 GB per-user daily quota | Wait for it to refresh, then repeat the copy; copied files are skipped ([details](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Slow listing or 403 errors on Google Drive | The remote uses rclone's shared client ID | Create your own client ID ([guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)) |
| **Sign-in failed** on the NAS remote | The NAS rejected the password; RcloneView stops retrying to avoid an IP ban | Click **Edit Remote**, fix the password, then **Retry** ([NAS connection errors](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)) |

## Go further

If you send the editor new material every few days, drop it into a `to-editor` folder on the NAS and turn the hand-off into a saved Copy job from that folder to `editor-shared` ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). Running a saved job by hand is free, and a **Dry Run** shows what would be copied first. **Job Scheduling** (PLUS — included in the 14-day free trial) then runs it every hour or every night on its own, and **Email Notifications** can tell you when it's done: with your own SMTP server that's free, or the RcloneView Email Relay (PLUS) needs no mail setup.

## FAQ

**Do I have to download the clips to my computer first?** No. RcloneView copies from one remote to the other in a single step. The data passes through your computer's internet connection on the way, not through a third-party server, so keep the computer online until the copy finishes.

**Does the editor need an RcloneView account or the app?** No. They share a folder from Google Drive and work in it as usual.

**Can I send from Dropbox and the NAS in one go?** Run two drags, one per source. Both copies show up as separate rows in the Transfer tab.

## What's free and what needs PLUS

- Adding remotes, dual-pane Explorer and drag-and-drop copy between remotes: Free
- Transfer tab, Retry on cancelled transfers and the daily-limit stop: Free
- Saved Copy jobs run by hand, and Dry Run: Free
- Job Scheduling: PLUS
- Email Notifications: Free with your own SMTP server; RcloneView Email Relay is PLUS

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

For a recurring hand-off, save the copy as a job with [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs). Shooting B-roll on a phone? RcloneView Mobile lets you browse & transfer across 68 clouds for free, and adds streaming, sync, photo backup & free up space with PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — see [RcloneView Mobile for your phone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Google Drive storage and upload limits](https://support.google.com/a/answer/172541) · [Share files from Google Drive](https://support.google.com/drive/answer/2494822) · [rclone Google Drive backend (`shared_with_me`)](https://rclone.org/drive/)

---

**Related Guides:**

- [File Management with RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Effortless Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Back Up Your YouTube Channel's Raw Footage to Backblaze B2 or Wasabi Every Night](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Manage Google Drive Shared With Me — Sync and Backup Files with RcloneView](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Google Drive Daily Upload Limit Explained](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
