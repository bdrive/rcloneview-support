---
slug: laptop-storage-full-mount-cloud-instead-of-syncing-rcloneview
title: "Laptop SSD Full? Mount Your Cloud as a Drive Instead of Syncing Everything"
authors:
  - tayson
description: "Laptop SSD full of synced cloud files? Mount Google Drive, OneDrive or Dropbox as a drive with RcloneView, cap the cache, then remove the local copies safely."
keywords:
  - laptop SSD full mount your cloud as a drive
  - laptop storage full cloud sync
  - mount cloud storage instead of syncing
  - mount Google Drive without syncing
  - mount OneDrive as a drive letter
  - mount Dropbox as a network drive
  - stop cloud sync filling up SSD
  - rclone mount cache size laptop
  - RcloneView mount
tags:
  - RcloneView
  - mount
  - google-drive
  - onedrive
  - dropbox
---

import CloudSupportGrid from '../src/components/CloudSupportGrid';
import cloudIcons from '../src/contexts/cloudIcons';
import RvCta from '../src/components/RvCta';

# Laptop SSD Full? Mount Your Cloud as a Drive Instead of Syncing Everything

:::tip[Quick answer]

- Mount Google Drive, OneDrive or Dropbox in RcloneView. The files stay in the cloud, you open them from File Explorer or Finder, and the disk holds a cache whose size you choose.
- Five steps, no terminal: connect the cloud, create the mount, cap the cache, mount it, then remove the old synced copies in the right order. You need an internet connection to open files.
- Mounting and the cache settings are free. Mounting again by itself at startup is Auto mount (PLUS).

:::

Your laptop has a 256 GB SSD, and the sync folders for Google Drive, OneDrive and Dropbox have eaten most of it. You open maybe a dozen of those files in a week, but every one of them has a full copy on the disk. You want them within reach, just not all stored twice.

<!-- truncate -->

## Before you start

- **RcloneView 1.7 or later** on Windows, macOS or Linux.
- **A mount driver, if your system needs one.** Windows mounts use WinFsp; the mount window shows its address if you still have to install it. Linux needs FUSE (fuse3 recommended) and a desktop session. macOS uses its built-in NFS client, so there is nothing to add.
- **A few GB of free space** for the cache.
- **A list of folders you need offline.** Those should stay synced. A mount can't open a file without a connection.

## Sync, online-only or mount: what uses your disk

| Method | What sits on the SSD | Works offline |
|---|---|---|
| Full sync, or "mirroring" in Google Drive | A complete copy of every file | Yes |
| Online-only files in the cloud's own app | Files you opened, until you set them back to online-only | Opened files only |
| RcloneView mount | A cache with a size limit you set | No, treat it as online |

If you use one cloud and like its app, online-only files may be all you need (Step 5). A mount makes more sense when you have several clouds, want a cache limit for each, or would rather not run three sync apps.

A user on the rclone forum wanted a mounted Google Drive to keep everything on disk like Google's client, and was told [a mount can't do that](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). On a full laptop, that is the point.

## Step 1 — Connect your clouds

1. On the **Remote** tab, click **New Remote**.
2. Pick **Google Drive**, **Microsoft OneDrive** or **Dropbox** and give it a name.
3. Sign in to your account in the browser window that opens and allow access.

You should now see each cloud in **Remote Manager**. The [Auto Login guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) shows the sign-in screens. For a Google Drive you'll use daily, [create your own client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id), because rclone's shared one can be slow.

## Step 2 — Create the mount

1. On the **Remote** tab, click **Mount Manager**, then **New mount**.
2. Select the remote. Leave the path empty for the whole cloud, or use **Browse** to choose one folder.
3. Choose the **Standard** card, meant for opening and saving documents and photos. **Media streaming** mounts read-only, so skip it here.
4. Under **Basic**, set **Mount location**. On Windows, keep `Auto` or pick a free drive letter.
5. Enter a **Volume name**, such as `Work Drive`.

You should now see your remote and location filled in. Don't save yet.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="RcloneView Mount window on Windows with the Mount location list open, showing Auto, free drive letters, C: and D: marked as local drives and M: already used by a Google Drive mount" class="img-large img-center" />

*Windows screen. On macOS and Linux, the mount location is a folder rather than a drive letter: use **Browse** to pick an empty one.*

The [mount guide](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) covers the other options.

## Step 3 — Cap the cache so the mount stays small

A mount still uses some disk. These three fields in the **Cache** group decide how much.

| Field | For a nearly full SSD | What it does |
|---|---|---|
| **Cache mode** | `writes` (RcloneView's default) | Files you only read come straight from the cloud. Files you edit or save go through the disk before upload |
| **Maximum cache size** | `5G` | Without a value, rclone sets no limit |
| **Cache retention time** | Leave empty (rclone's default is `1h`) | A cached file nobody has touched for this long is dropped |

1. Open the **Cache** group and check that **Cache mode** is `writes`.
2. Enter `5G` in **Maximum cache size**.

You should now see your size in the field, and rclone's defaults in grey in the empty ones.

The limit isn't a hard wall. rclone checks it at intervals and can't evict a file that is open ([rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching), as of December 2026). Leave some headroom.

## Step 4 — Mount it and test with a real file

1. Click **Save and mount**.
2. In **Mount Manager**, check the row's **Status**.
3. Open the ⋯ menu and click **Open folder**.
4. Open a document from the mount, change a word, save and close it.
5. Look at the same file on the cloud's website.

You should now see **Mounted** in the list and your edit online. rclone uploads a file once it is closed and has been left alone for a few seconds, so give it a moment.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager on Windows with a Google Drive Music folder mounted at M: and a Home NAS Family Photos folder mounted at P:, both showing the status Mounted" class="img-large img-center" />

*Windows screen. On macOS and Linux, the **Mount point** column shows a folder path.*

Repeat Steps 1 to 4 for each cloud that is filling your disk.

## Step 5 — Remove the synced copies in the right order

:::danger Don't delete files from a folder that is still syncing
While the sync app is connected, deleting a file in its folder deletes it in the cloud too. The same goes for the mounted drive: it shows the real cloud files.
:::

1. Let each sync app finish. Its status should show nothing pending.
2. Open the cloud's website and check that your recent files are there.
3. Choose one column for each cloud:

| Cloud | Keep the app, free the space | Stop using the app |
|---|---|---|
| Google Drive | Settings > Preferences > Folders from Drive > **Stream files**, quit Drive for desktop, then delete the old mirrored folder ([Google](https://support.google.com/drive/answer/13401938)) | Do the same, then leave Drive for desktop closed |
| OneDrive | Right-click a folder > **Free up space** ([Microsoft](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)) | OneDrive settings > **Account** > **Unlink this PC** (**Unlink this Mac** on macOS) ([Microsoft](https://support.microsoft.com/en-us/office/turn-off-disable-or-uninstall-onedrive-f32a17ce-3336-40fe-9c38-6efb09f944b0)), then delete the local folder |
| Dropbox | Right-click a folder > **Make online-only** ([Dropbox](https://help.dropbox.com/sync/make-files-online-only)) | Uninstall the app, which leaves the folder on disk, then delete it ([Dropbox](https://help.dropbox.com/installs/uninstall-dropbox)) |

*Vendor menus as of December 2026.*

**Check this before you delete a OneDrive folder.** If OneDrive backs up your Desktop, Documents or Pictures, those files live inside the OneDrive folder. When you stop the backup, Windows asks whether to keep them only in OneDrive or only on your PC; on a Mac they stay in the OneDrive folder ([Microsoft](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)). Move what you want to keep on the laptop out first, or use **Free up space** and keep the app.

You should now see more free space once the trash is emptied, with every file still on the cloud's website.

## Check that it worked

1. Open the mounted drive in File Explorer or Finder and browse a few folders.
2. Check the free space on your system disk now and again after a few days. If it shrinks steadily, lower **Maximum cache size**.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Windows File Explorer open on a drive mounted by RcloneView, Home NAS Family Photos (P:), showing twelve photo thumbnails in the 2025 Summer folder" class="img-large img-center" />

*A mounted NAS folder in Windows File Explorer; a cloud mount opens the same way. On macOS and Linux it opens as a folder.*

<RvCta title="Your clouds as drives, not copies" subtitle="RcloneView mounts Google Drive, OneDrive and Dropbox from one window and lets you set a separate cache limit for each." bullets={["Manual mount is free", "Cache size limit for each mount", "Auto mount at startup (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Go further — have the drives ready after a restart

A manual mount has to be started again after a reboot, from **Mount Manager** or the tray icon. To skip that:

1. In **General settings**, turn on **Launch at login**.
2. In **Mount Manager**, unmount the drive, open the ⋯ menu and click **Edit**.
3. Turn on **Auto mount** (PLUS — included in the 14-day free trial) and save.

You should now see the drive come back after the next sign-in. If it doesn't, Mount Manager marks the row **Disconnected**.

With the synced copies gone, the cloud may hold the last copy of your files. Back it up with a **Copy** job to an external disk or second cloud: free to run yourself, or weekly with Job Scheduling (PLUS).

## When it fails

| Symptom | Cause | Fix |
|---|---|---|
| The disk fills up again | **Maximum cache size** is empty, or **Cache mode** is `full` with a high limit | Set a smaller size and remount. See [Fix VFS cache disk full errors](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| A 30 MB PDF opens slowly every time | In `writes` mode each read comes from the cloud | Use `full`, which also keeps what you read, with a size limit. See [Fix slow file opening](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| Files won't open on a train or plane | The mount has no connection | Keep those folders synced, or copy them to the disk before you leave |
| Status shows **Error** | rclone couldn't mount, for example because the drive letter is taken | Read the reason in the row, fix it with **Edit**, then click **Remount** |
| An edit isn't online yet | The laptop slept or RcloneView closed before the upload finished | Mount the drive again with the same settings; rclone resumes pending uploads |

## FAQ

**Can I run programs or edit video from the mount?** Documents and photos suit it well. For video projects and databases, copy the working files to the SSD and put them back when you're done.

## What's free and what needs PLUS

- Connecting clouds, manual mount and Mount Manager: Free.
- Cache mode, size and retention settings: Free.
- Auto mount on startup: PLUS.
- Copy jobs you run yourself: Free. Job Scheduling: PLUS.

PLUS features are included in the 14-day free trial. See [pricing](https://rcloneview.com/src/pricing.html).

## Next step

Start with the cloud that takes the most space, use its mount for a few days, and then remove that one's local copy. When you're ready to make it permanent, follow [Auto Mount on Startup](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

**[Download RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — free on Windows, macOS and Linux.

**Sources:** [rclone mount](https://rclone.org/commands/rclone_mount/) · [Google Drive Help: Stream & mirror files](https://support.google.com/drive/answer/13401938) · [Microsoft: OneDrive Files On-Demand](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e) · [Dropbox: online-only files](https://help.dropbox.com/sync/make-files-online-only)

---

**Related Guides:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Auto Mount on Startup — Always-Ready Cloud Drives in RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Make a Mounted Google Drive Feel Like Drive for Desktop: Cache Settings That Matter](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Fix VFS Cache Disk Full Errors](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
