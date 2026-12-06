---
slug: 3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview
title: "3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop"
authors:
  - kai
description: "3-2-1 backup at home with RcloneView: copy your NAS to Backblaze B2 and a USB drive in one job from your desktop, check the result, then schedule it."
keywords:
  - 3-2-1 backup at home NAS plus one cloud
  - 3-2-1 backup Synology Backblaze B2
  - NAS offsite backup to cloud
  - back up NAS to external USB drive and cloud
  - rclone copy NAS to Backblaze B2 GUI
  - one source multiple destinations backup
  - home NAS backup from desktop
  - RcloneView 1:N copy job
  - schedule NAS backup to B2
tags:
  - RcloneView
  - nas
  - synology
  - backblaze-b2
  - backup
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# 3-2-1 Backup at Home: A NAS Plus One Cloud, Set Up from Your Desktop

:::tip[Quick answer]

- Keep the originals on your NAS, and run one Copy job from your desktop that writes the same folder to a USB drive and to a Backblaze B2 bucket. That is three copies, on two kinds of media, with one off-site.
- 6 steps, no terminal: connect the NAS, connect B2, pick the USB folder, build the job with two destinations, Dry Run, run.
- Remotes, the 1:N job, Dry Run and Job History are Free. Running it every night needs Job Scheduling (PLUS).

:::

Your family photos, scanned documents and media all sit on one NAS at home. RAID covers a failed disk, but not a fire, a theft, or a ransomware infection that encrypts the shares. You want one more copy outside the house, without learning the command line.

<!-- truncate -->

## Before you start

The 3-2-1 rule, as Backblaze [describes it](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) (as of December 2026): three copies of your data, on two different storage media, with one copy off-site. Here that means the NAS (copy 1), a USB drive (copy 2) and Backblaze B2 (copy 3, off-site).

- **A desktop or laptop** with RcloneView 1.7 or later (Windows, macOS or Linux). RcloneView is a desktop GUI app, not a NAS package: it runs on your computer and reaches the NAS over the network. Data travels NAS → computer → USB drive and B2, so the computer must be on during a run.
- **A file service on the NAS**: SMB, SFTP or WebDAV turned on, and a NAS account that can read the shares you back up.
- **A Backblaze B2 bucket** and an application key (Key ID + Application Key). Backblaze explains keys in [Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys).
- **A USB drive** plugged into the computer, with enough free space for the folders you back up.

## Step 1 — Connect the NAS

1. If you have a Synology NAS on the same network, RcloneView lists it automatically (**Auto-detect Synology NAS** in General settings). Pick it and choose a connection method: **WebDAV**, **SMB**, **FTP** or **SFTP**.
2. Otherwise click **+ New Remote** on the **Remote** tab and choose SMB, SFTP or WebDAV yourself.
3. Enter the host (for example `192.168.1.100`) and port (for WebDAV, the full URL), plus your NAS **Username** and **Password**. Change the **Remote Name** to something clear, such as `HomeNAS`.
4. Click **Add Remote**.

You should now see your NAS shares when you open the remote in an Explorer pane. Our tutorial [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) covers each connection method.

<img src="/support/images/en/tutorials/synology-nas-auto-detect.png" alt="RcloneView list of Synology NAS devices detected on the local network, with device name, IP address and DSM port" class="img-large img-center" />

## Step 2 — Connect Backblaze B2

1. Click **+ New Remote** and type `b2` in the search bar. Select **Backblaze B2**.
2. Enter a **Remote name** (for example `B2Offsite`).
3. Paste the Key ID into **account** and the Application Key into **key**.
4. Click **Add Remote**.

You should now see your bucket when you open `B2Offsite` in an Explorer pane. Details: [Backblaze B2 guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

<img src="/support/images/en/howto/remote-storage-connection-settings/remote-configure-backblaze-b2.png" alt="RcloneView Backblaze B2 remote form with the Remote name, account and key fields and the Add Remote button" class="img-large img-center" />

## Step 3 — Pick the folder on the USB drive

1. Open a second Explorer pane and choose your local disks.
2. Open the USB drive and create a folder for the backup, such as `NAS-Backup` (right-click › **New Folder**).

You should now see the empty folder in the pane. On macOS, if the drive does not appear, browse `/Volumes` and create an Alias remote to it (see [External SSD on macOS](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Step 4 — Build one Copy job with two destinations

Use **Copy**, not **Sync**. A one-way sync makes each destination match the NAS, so a file deleted or encrypted on the NAS is deleted or overwritten in the backup on the next run. Copy only adds and updates; it never removes files from the destination.

1. On the **Home** tab, click **Copy**. The job dialog opens at **Configure Storage**.
2. Select the source: `HomeNAS` and the share to protect, for example `/photo`.
3. Select the first destination: `B2Offsite` and a folder in your bucket, for example `home-nas/photo`.
4. Click **Add Destination** and select the USB folder from Step 3.
5. Enter a **Job Name** using letters, numbers, `-` or `_` only, for example `nas-photo-321`.
6. Click **Next** through **Advanced Settings** and **Filtering Settings**; the defaults are fine for a first run. Click **Save to Jobs**.

You should now see `nas-photo-321` in Job Manager. One source to several destinations (1:N) is Free, and every destination gets the same content.

<img src="/support/images/en/captures/macos/one-to-many-mac-dark-01.png" alt="RcloneView job dialog, Configure Storage step on macOS, showing one source and two destinations with the Add Destination button; this example uses Google Drive:Photos as the source and Home NAS:Backups and MEGA:Photos as destinations" class="img-large img-center" />

*Example from the Sync dialog with demo folders. The Copy job uses the same Configure Storage step; your source is the NAS share, and your destinations are B2 and the USB folder.*

## Step 5 — Preview with Dry run

1. In **Job Manager**, select the job and click **Dry run** (see [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Read the preview: the list of files to be copied to each destination. A Copy job lists nothing to delete.
3. If the list looks right, click **Run** in the preview. It runs exactly the job you previewed.

You should now see the job running in the **Transfer** tab at the bottom, with progress, file count and size. The first run copies everything and takes the longest; later runs copy only new and changed files.

## Step 6 — Check that it worked

1. In **Job Manager**, click the **History** icon next to the job. With several destinations, each destination has its own tab. The run's **Status** should be **Completed**, with **Files** and **Total Size** filled in.
2. Open the job details: **Changed Items** lists every file with the action **Transferred** (or **Failed**).
3. Browse `B2Offsite` and the USB folder in Explorer panes and open a few files.

If the status is **Errored**, the details show which files failed. Rerun the job: files already copied are skipped.

<RvCta title="One job, three copies of your NAS" subtitle="RcloneView copies a NAS share to a USB drive and a Backblaze B2 bucket in one job from your desktop, with a preview before anything is written." bullets={["One source, several destinations, free", "Dry Run preview before every run", "Nightly runs with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further

A backup you have to remember to run gets skipped. Job Scheduling (PLUS — included in the 14-day free trial) runs the job for you:

1. In Job Manager, edit `nas-photo-321` and go to the **Scheduling** step.
2. Choose **Simple** and **Every day**, or choose **Advanced** to set an exact time with the crontab fields (for example Minute `0` and Hour `2` for 2:00 every night, when the computer is on but idle).
3. Click **Simulate** to see the next run times, then save.

Scheduled jobs run from RcloneView's main window, so keep the app running (it can sit in the system tray) and stop the computer from sleeping at that hour.

Copy keeps every file, but a file overwritten on the NAS replaces the old version in the backup. **Keep old versions** (PLUS) in **Advanced Settings** moves the replaced file to a time-stamped backup folder, and **Versions to keep** limits how many of those folders stay. The backup folder must not overlap the destination. See [Versioned backups with backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview).

To hear when a run fails, email notifications through your own SMTP server are Free; see [Email job notifications](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| **Sign-in failed** on the NAS remote | Wrong NAS password; RcloneView stops retrying so the NAS does not block your IP | Click **Edit Remote**, correct the password, then **Retry** |
| The NAS is not in the detected list | The NAS is on a VLAN or another network segment, where auto-detection may not find it | Add the remote by IP with **+ New Remote**. See [Fix Synology NAS detection errors](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| USB drive missing on macOS | macOS file permissions, or the volume is not listed | Browse `/Volumes` and create an Alias remote |
| B2 run ends **Errored** | Key without access to the bucket, or a bucket cap | Check the key's bucket access. See [Fix Backblaze B2 upload errors](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| The nightly run never happened | Computer asleep, or the app was closed | See [Fix scheduled sync not running](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |

## FAQ

**Can I install RcloneView on the NAS instead?** No. RcloneView is a GUI desktop app and cannot run headless. For a server, run rclone itself there and connect RcloneView to it through **Rclone Connections** in the Settings tab.

**Why not a Sync job with two destinations?** Sync mirrors deletions. For a backup, Copy is the safer choice; add **Keep old versions** if you also want old file versions.

**Can I back up several shares?** Yes. Create one Copy job per share, or pick a parent folder as the source.

## What's free and what needs PLUS

- NAS and Backblaze B2 remotes, Explorer: Free.
- Copy job with several destinations (1:N), Dry Run, Job History: Free.
- Email notifications with your own SMTP server: Free.
- Job Scheduling: PLUS.
- Keep old versions (Backup Versioning): PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Practice a restore before you need one: copy one folder back from B2 to a test folder. [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) walks through every page of the job dialog.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [Backblaze: The 3-2-1 backup strategy](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) · [Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Related Guides:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Versioned backups with backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)
- [Fix scheduled sync not running](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
