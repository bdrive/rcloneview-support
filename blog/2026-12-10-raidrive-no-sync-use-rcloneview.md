---
slug: raidrive-no-sync-use-rcloneview
title: "RaiDrive Doesn't Sync: Mount and Sync Your Clouds in One App"
authors:
  - kai
description: "RaiDrive doesn't sync — it mounts. See how RcloneView mounts Google Drive as a drive letter and syncs it to OneDrive or Amazon S3 on the FREE license."
keywords:
  - RaiDrive doesn't sync
  - RaiDrive sync alternative
  - mount and sync cloud storage in one app
  - RaiDrive vs RcloneView
  - map Google Drive as drive letter and sync to OneDrive
  - RaiDrive Amazon S3 read-only
  - mount cloud drive Windows free
  - sync Google Drive to Amazon S3 Windows
  - compare cloud folders Windows
  - RaiDrive alternative for macOS and Linux
tags:
  - RcloneView
  - comparison
  - mount
  - cloud-sync
  - windows
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# RaiDrive Doesn't Sync: Mount and Sync Your Clouds in One App

:::tip[Quick answer]

- RaiDrive maps clouds as network drives in Windows Explorer, but has no sync feature (as of June 2026). If you only need drive letters for consumer clouds, its free tier does that.
- If you also want a folder kept in step with another cloud, RcloneView does both in one window: mount Google Drive as a drive letter, then sync it to OneDrive or Amazon S3, and check the result with Folder Compare. No terminal needed.
- Mount, one-way sync, Dry Run and basic Folder Compare are Free, including write access to Amazon S3. Nightly runs need Job Scheduling (PLUS).

:::

You use RaiDrive so Google Drive shows up as a drive letter in File Explorer, and that part works. Then you want the same folder copied to OneDrive or an Amazon S3 bucket every week, and you find out there is nothing to set up: RaiDrive mounts, it doesn't sync. Copying by hand between two drive letters works once, but you can't tell what changed the next time.

<!-- truncate -->

## At a glance

Competitor facts are from RaiDrive's pricing page, as of June 2026. Tiers and prices change, so check the [RaiDrive pricing](https://www.raidrive.com/pricing) page before you decide.

| | RaiDrive (as of June 2026) | RcloneView |
|---|---|---|
| Platforms | Windows-focused, no macOS app | Windows, macOS and Linux |
| Mount clouds as a drive | Yes (network drive) | Yes, free (drive letter on Windows, folder on macOS and Linux) |
| Folder sync | No sync feature | One-way sync, free; Bidirection in Beta |
| Free tier | Ads, up to 8 drives, forum support | No ads; mount and sync included |
| Amazon S3, Azure, Backblaze B2 write access | Read-only on the free tier; writable from the Team tier or as a paid add-on on Essential | Read/write on the FREE license |
| Several accounts of one provider at once | Not possible | Yes, 1–4 Explorer panels |
| Command-line control | None | rclone engine with a built-in Terminal tab |
| Providers | Broad catalog | 90+ via rclone |

## Where RaiDrive is stronger

RaiDrive is a capable Windows mount tool. Reviewers credit it with strong media streaming from the cloud without downloading first, and its provider catalog is broad. Its free tier writes to Google Drive, OneDrive, Dropbox, WebDAV, SFTP and FTP. If all you want is a drive letter for one of those on a Windows PC, RaiDrive's free tier covers it.

RcloneView mounts with rclone's VFS options and offers a **Media streaming** mount kind for Plex, Jellyfin and video players, but if streaming from a drive letter is the whole job, either tool can do it.

## Where RcloneView fits

The workflow below keeps what you use RaiDrive for — Google Drive as a drive letter — and adds the missing half: a saved job that copies a Google Drive folder to OneDrive or an Amazon S3 bucket, previewed before it runs. It takes four steps and works on the FREE license.

### Step 1 — Mount Google Drive as a drive letter

1. Add your Google Drive remote if you haven't yet (**Remote** tab → **New Remote**, then sign in in the browser).
2. On the **Remote** tab, click **Mount Manager**, then **New mount**.
3. Pick the Google Drive remote and a folder (click **Browse** to choose one).
4. Choose the mount kind: **Standard** for documents and photos, **Media streaming** for videos and music.
5. Under **Mount location**, keep **Auto** or pick a drive letter, then click **Save and mount**.

You should now see the mount in **Mount Manager** with the status **Mounted**, and the drive letter in File Explorer. The screenshot was taken on Windows; on macOS and Linux the mount point is a folder, not a drive letter.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager on Windows showing Google Drive Music mounted as drive M: with the Media streaming tag and a Home NAS Family Photos folder mounted as drive P:, both with the status Mounted" class="img-large img-center" />

The full option list is in [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Step 2 — Create a sync job to the second cloud

1. Add the destination remote: OneDrive signs in in the browser; Amazon S3 needs an Access Key ID, Secret Access Key and Region ([how to get them](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)).
2. On the **Home** tab, open **Job Manager** and click **Add Job**.
3. In **Configure Storage**, select the Google Drive folder as the source and the OneDrive or S3 folder as the destination.
4. Enter a **Job Name**, for example `gdrive-to-s3` (letters, numbers, `-` and `_` only).
5. Keep the direction **Modifying destination only**. The destination is made identical to the source, so files that exist only in the destination are deleted.
6. Click **Next** through **Advanced Settings** and **Filtering Settings** (the defaults are fine), then save the job.

You should now see the source and destination side by side in **Configure Storage**. In the screenshot the destination is a MEGA remote (shown with the star icon of an Alias remote); with OneDrive or S3 you see that remote's name instead.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView Sync dialog on Windows at step 1 Configure Storage with Google Drive as the source, a MEGA alias remote as the destination, and the sync direction notice" class="img-large img-center" />

### Step 3 — Preview with Dry Run, then run

1. In **Job Manager**, select the job and click **Dry run**.
2. Check the preview: which files will be copied, and which will be deleted from the destination. Click **See details** for the full list.
3. If the list looks right, click **Run** in the preview to run exactly what you previewed.

You should now see the job's progress in the **Transfer** tab. The steps match our [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) guide.

### Step 4 — Check both sides with Folder Compare

1. Open the Google Drive folder in the left Explorer panel and the destination folder in the right panel.
2. Click **Compare** on the **Home** tab.
3. Click **Show left-only files** to list anything that is still missing on the right.
4. To fix a gap by hand, select the files and click **Copy →**.

You should now see matching files marked as the same on both sides, and nothing left under left-only after a successful sync.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView Compare window on Windows with the Google Drive root on the left and a MEGA alias remote on the right, three music files and summer_010 to summer_012 marked Left Only and the rest identical" class="img-large img-center" />

<RvCta title="Keep your drive letter, add the sync" subtitle="RcloneView mounts Google Drive in File Explorer and keeps a copy in OneDrive or Amazon S3 from the same window." bullets={["Mount and one-way sync on FREE", "Write to S3, Azure and B2 free", "Nightly runs with Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Switching

Moving over takes less than it sounds, because RcloneView doesn't need RaiDrive's settings:

1. **Remotes.** Add each cloud once in RcloneView (**New Remote**). OAuth clouds sign in in the browser; S3, Azure and Backblaze B2 take their keys.
2. **Drive letters.** Recreate each RaiDrive drive as a mount in **Mount Manager**. To have them mount when RcloneView starts, turn on **Auto mount** (PLUS — included in the 14-day free trial). Without it, you mount by hand or from the tray menu.
3. **Avoid two drives for one folder.** Once a folder is mounted in RcloneView, stop using its RaiDrive drive, so you don't edit one cloud folder through two mounts at the same time.
4. **Jobs.** Create the sync jobs from Step 2. To run them every night, add a schedule in the job's **Scheduling** step; Job Scheduling (PLUS) needs RcloneView running.

## Choose RaiDrive if …

- You only work on Windows.
- You only need drive letters for Google Drive, OneDrive, Dropbox, WebDAV, SFTP or FTP, and the free tier's ads and 8-drive limit don't bother you.
- Streaming media from a mapped drive is your main use.

## Choose RcloneView if …

- You need a folder copied or synced to a second cloud, previewed with Dry Run and checked with Folder Compare.
- You write to Amazon S3, Azure or Backblaze B2 and don't want a paid tier for it.
- You also use a Mac or Linux PC, or open two accounts of the same cloud side by side.

## FAQ

**Can RcloneView sync in both directions like a desktop sync client?** Its two-way mode, **Bidirection**, is Beta and experimental. For a backup copy, use **Modifying destination only**, which is the stable, official mode.

**Do I need to uninstall RaiDrive?** No. Both can be installed; just don't mount the same cloud folder in both at once.

## What's free and what needs PLUS

- Mount and unmount (manual), the **Media streaming** mount kind and Mount Manager: Free.
- One-way sync jobs, Dry Run, Job History and basic Folder Compare: Free.
- Write access to Amazon S3, Azure and Backblaze B2: Free.
- Auto mount at startup and Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Start with the mount you already rely on in RaiDrive, then add one sync job and preview it with Dry Run; [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) walks through every mount option.

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [RaiDrive pricing](https://www.raidrive.com/pricing)

---

**Related Guides:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Preview Sync Changes with Dry Run Before Transferring](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)
- [Make a Mounted Google Drive Feel Like Drive for Desktop: Cache Settings That Matter](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Fix Auto Mount Not Working at Startup](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
